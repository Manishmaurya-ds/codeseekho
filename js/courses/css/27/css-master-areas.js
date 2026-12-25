export default {
  id: 'css-master-areas',
  title: { en: 'Master: A plan with names', hi: 'Master: Naam wala plan' },
  blocks: [
    { en: 'Draw the page with words: `grid-template-areas: "head head" "side main"`. Each part says where it lives: `grid-area: head`. Or lines: `grid-column: 1 / -1` from the first to the last.', hi: 'Page shabdon se banao: `grid-template-areas: "head head" "side main"`. Har hissa batata hai kahan rehta hai: `grid-area: head`. Ya lines: `grid-column: 1 / -1`.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.page {
  display: grid;
  grid-template-columns: 1fr 142px;
  grid-template-areas: "head head" "main side" "foot foot";
  gap: 4px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 205px;
}
footer {
  grid-area: foot;
}`, html: `<style data-cs>
@layer base {
  .page {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #d9e6d2;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>FREE TEA</header>
  <nav>Since</nav>
  <main>Really. A table, a pot, a street. Sit down.</main>
  <footer>Sit down</footer>
</div>` },
    { how: { en: `- **\`.page\`**: a grid, columns \`1fr 142px\`, \`grid-template-areas: "head head" "main side" "foot foot"\`, \`4px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`205px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `- **\`.page\`**: ek grid, column \`1fr 142px\`, \`grid-template-areas: "head head" "main side" "foot foot"\`, beech mein \`4px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`205px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.page\`**: a grid, columns \`90px 1fr\`, \`grid-template-areas: "head head" "side main" "foot foot"\`, \`4px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`100px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.page\`**: ek grid, column \`90px 1fr\`, \`grid-template-areas: "head head" "side main" "foot foot"\`, beech mein \`4px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`100px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #d9e6d2;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Workshop 12</header>
  <nav>Lamp, new cable</nav>
  <main>We tell you the price before we open it. Sometimes it only needs dust off.</main>
  <footer>Bring it in</footer>
</div>`, starter: `.page {
  display: grid;
  ___: 90px 1fr;
  grid-template-areas: "head head" "side main" "foot foot";
  gap: 4px;
}
header {
  grid-area: ___;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  ___: 100px;
}
footer {
  grid-area: foot;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 90px 1fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"foot foot\\";\\n  gap: 4px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 100px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 90px 1fr;
  grid-template-areas: "head head" "side main" "foot foot";
  gap: 4px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 100px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.page\`**: a grid, columns \`1fr 102px\`, \`grid-template-areas: "head head" "main side" "foot foot"\`, \`6px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`105px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.page\`**: ek grid, column \`1fr 102px\`, \`grid-template-areas: "head head" "main side" "foot foot"\`, beech mein \`6px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`105px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #3a3204;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #fbefad;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Monsoon Loud</header>
  <nav>18:00</nav>
  <main>bring boots</main>
  <footer>Tickets at the gate</footer>
</div>`, starter: `.page {
  display: ___;
  grid-template-columns: 1fr 102px;
  grid-template-areas: "head head" "main side" "foot foot";
  gap: ___;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  ___: main;
  min-height: 105px;
}
footer {
  grid-area: foot;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 102px;\\n  grid-template-areas: \\"head head\\" \\"main side\\" \\"foot foot\\";\\n  gap: 6px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 105px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 102px;
  grid-template-areas: "head head" "main side" "foot foot";
  gap: 6px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 105px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.page\`**: a grid, columns \`1fr 2fr\`, \`grid-template-areas: "head head" "side main" "side foot"\`, \`8px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`110px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.page\`**: ek grid, column \`1fr 2fr\`, \`grid-template-areas: "head head" "side main" "side foot"\`, beech mein \`8px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`110px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #371645;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #e8d6f0;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Whisker Fest</header>
  <nav>14:00</nav>
  <main>and thousands watch</main>
  <footer>Do nothing with us</footer>
</div>`, starter: `.page {
  display: grid;
  grid-template-columns: 1fr 2fr;
  ___: "head head" "side main" "side foot";
  gap: 8px;
}
header {
  grid-area: head;
}
nav {
  ___: side;
}
main {
  grid-area: main;
  min-height: 110px;
}
footer {
  grid-area: ___;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 2fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"side foot\\";\\n  gap: 8px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 110px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-areas: "head head" "side main" "side foot";
  gap: 8px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 110px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.page\`**: a grid, columns \`2fr 1fr\`, \`grid-template-areas: "head side" "main side" "foot foot"\`, \`10px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`115px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.page\`**: ek grid, column \`2fr 1fr\`, \`grid-template-areas: "head side" "main side" "foot foot"\`, beech mein \`10px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`115px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #571430;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #ffd6df;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Petal</header>
  <nav>Serum</nav>
  <main>Five ingredients at most. We counted.</main>
  <footer>Bag (1)</footer>
</div>`, starter: `.page {
  display: grid;
  ___: 2fr 1fr;
  grid-template-areas: "head side" "main side" "foot foot";
  gap: 10px;
}
header {
  grid-area: ___;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: ___;
}
footer {
  grid-area: foot;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr;\\n  grid-template-areas: \\"head side\\" \\"main side\\" \\"foot foot\\";\\n  gap: 10px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 115px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-areas: "head side" "main side" "foot foot";
  gap: 10px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 115px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.page\`**: columns \`98px 1fr\`, \`12px\` between them
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: at least \`120px\` high`, hi: `Ye lines abhi baaki hain:

- **\`.page\`**: column \`98px 1fr\`, beech mein \`12px\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: kam se kam \`120px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    color: #f1efe9;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #24262d;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Loud and Clear</header>
  <nav>Red guitar</nav>
  <main>Played, repaired, played again.</main>
  <footer>Bag (2)</footer>
</div>`, starter: `.page {
  display: grid;
  grid-template-areas: "head head" "side main" "foot foot";
}
header {
  grid-area: head;
}
nav {
}
main {
  grid-area: main;
}
footer {
  grid-area: foot;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 98px 1fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"foot foot\\";\\n  gap: 12px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 120px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 98px 1fr;
  grid-template-areas: "head head" "side main" "foot foot";
  gap: 12px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 120px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.page\`**: a grid, \`grid-template-areas: "head head" "main side" "foot foot"\`
- **\`header\`**: its place in the grid \`head\`
- **\`main\`**: its place in the grid \`main\`
- **\`footer\`**: its place in the grid \`foot\``, hi: `Ye lines abhi baaki hain:

- **\`.page\`**: ek grid, \`grid-template-areas: "head head" "main side" "foot foot"\`
- **\`header\`**: grid mein jagah \`head\`
- **\`main\`**: grid mein jagah \`main\`
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #10264f;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #d5e3ff;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Paperplane</header>
  <nav>Reads</nav>
  <main>We read them, sort them, and remind you before it costs extra.</main>
  <footer>Try it for a month</footer>
</div>`, starter: `.page {
  grid-template-columns: 1fr 110px;
  gap: 14px;
}
header {
}
nav {
  grid-area: side;
}
main {
  min-height: 125px;
}
footer {
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 110px;\\n  grid-template-areas: \\"head head\\" \\"main side\\" \\"foot foot\\";\\n  gap: 14px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 125px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 110px;
  grid-template-areas: "head head" "main side" "foot foot";
  gap: 14px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 125px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.page\`**: columns \`1fr 2fr\`, \`16px\` between them
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: at least \`130px\` high`, hi: `Ye lines abhi baaki hain:

- **\`.page\`**: column \`1fr 2fr\`, beech mein \`16px\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: kam se kam \`130px\` ooncha` }, html: `<style data-cs>
@layer base {
  .page {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #d9e6d2;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Two Passes</header>
  <nav>Nights</nav>
  <main>A walk through the valleys that have no road yet.</main>
  <footer>Next group: 9 October, three places left.</footer>
</div>`, starter: `.page {
  display: grid;
  grid-template-areas: "head head" "side main" "side foot";
}
header {
  grid-area: head;
}
nav {
}
main {
  grid-area: main;
}
footer {
  grid-area: foot;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 2fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"side foot\\";\\n  gap: 16px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 130px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-areas: "head head" "side main" "side foot";
  gap: 16px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 130px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.page\`**: a grid, \`grid-template-areas: "head side" "main side" "foot foot"\`
- **\`header\`**: its place in the grid \`head\`
- **\`main\`**: its place in the grid \`main\`
- **\`footer\`**: its place in the grid \`foot\``, hi: `Ye lines abhi baaki hain:

- **\`.page\`**: ek grid, \`grid-template-areas: "head side" "main side" "foot foot"\`
- **\`header\`**: grid mein jagah \`head\`
- **\`main\`**: grid mein jagah \`main\`
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #f8e9ee;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #38151f;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Red Room</header>
  <nav>Tue</nav>
  <main>Live music in a cellar for eighty people.</main>
  <footer>Doors open at eight, the band at some point.</footer>
</div>`, starter: `.page {
  grid-template-columns: 2fr 1fr;
  gap: 4px;
}
header {
}
nav {
  grid-area: side;
}
main {
  min-height: 135px;
}
footer {
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr;\\n  grid-template-areas: \\"head side\\" \\"main side\\" \\"foot foot\\";\\n  gap: 4px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 135px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-areas: "head side" "main side" "foot foot";
  gap: 4px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 135px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.page\`**: a grid, columns \`106px 1fr\`, \`grid-template-areas: "head head" "side main" "foot foot"\`, \`6px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`140px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.page\`**: ek grid, column \`106px 1fr\`, \`grid-template-areas: "head head" "side main" "foot foot"\`, beech mein \`6px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`140px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #571430;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #ffd6df;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Small Red Things</header>
  <nav>Pick them before nine</nav>
  <main>This year the berries came late and left early, and we ate standing.</main>
  <footer>Never wash them before the photo.</footer>
</div>`, starter: `.page {
  display: grid;
  grid-template-columns: 106px 1fr;
  grid-template-areas: "head head" "side main" "foot foot";
  gaps: 6px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 140px;
}
footer {
  grid-area foot;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 106px 1fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"foot foot\\";\\n  gap: 6px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 140px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 106px 1fr;
  grid-template-areas: "head head" "side main" "foot foot";
  gap: 6px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 140px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.page\`**: a grid, columns \`1fr 118px\`, \`grid-template-areas: "head head" "main side" "foot foot"\`, \`8px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`145px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.page\`**: ek grid, column \`1fr 118px\`, \`grid-template-areas: "head head" "main side" "foot foot"\`, beech mein \`8px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`145px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #10264f;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #d5e3ff;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Kite</header>
  <nav>14</nav>
  <main>Kite puts mails, dates and things to do into one list and hides the rest.</main>
  <footer>Start free</footer>
</div>`, starter: `.page {
  display = grid;
  grid-template-columns: 1fr 118px;
  grid-template-areas: "head head" "main side" "foot foot";
  gap: 8px;
}
header {
  grid-area: "head";
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 145px;
}
footer {
  grid-area: foot;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 118px;\\n  grid-template-areas: \\"head head\\" \\"main side\\" \\"foot foot\\";\\n  gap: 8px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 145px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 118px;
  grid-template-areas: "head head" "main side" "foot foot";
  gap: 8px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 145px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.page\`**: a grid, columns \`1fr 2fr\`, \`grid-template-areas: "head head" "side main" "side foot"\`, \`10px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`150px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.page\`**: ek grid, column \`1fr 2fr\`, \`grid-template-areas: "head head" "side main" "side foot"\`, beech mein \`10px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`150px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #d9e6d2;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Leaf</header>
  <nav>Search</nav>
  <main>Every note can have children. After a year you own a tree.</main>
  <footer>Plant the first</footer>
</div>`, starter: `.page {
  display: grid;
  gri-template-columns: 1fr 2fr;
  grid-template-areas: "head head" "side main" "side foot";
  gap: 10px;
}
header {
  grid-area: head;
}
nav {
  grid-area side;
}
main {
  grid-area: main;
  min-height: 150px;
}
footer {
  grid-area: foot;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 2fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"side foot\\";\\n  gap: 10px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 150px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-areas: "head head" "side main" "side foot";
  gap: 10px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 150px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.page\`**: a grid, columns \`2fr 1fr\`, \`grid-template-areas: "head side" "main side" "foot foot"\`, \`12px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`155px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.page\`**: ek grid, column \`2fr 1fr\`, \`grid-template-areas: "head side" "main side" "foot foot"\`, beech mein \`12px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`155px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #571430;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #ffd6df;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>CALL YOUR MOTHER</header>
  <nav>Reminder one</nav>
  <main>A service that calls you until you call her.</main>
  <footer>I promise</footer>
</div>`, starter: `.page {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-areas "head side" "main side" "foot foot";
  gap: 12px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area = main;
  min-height: 155px;
}
footer {
  grid-area: foot;
}`, test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr;\\n  grid-template-areas: \\"head side\\" \\"main side\\" \\"foot foot\\";\\n  gap: 12px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 155px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-areas: "head side" "main side" "foot foot";
  gap: 12px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 155px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.page\`**: a grid, columns \`114px 1fr\`, \`grid-template-areas: "head head" "side main" "foot foot"\`, \`14px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`160px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Sab likho:

- **\`.page\`**: ek grid, column \`114px 1fr\`, \`grid-template-areas: "head head" "side main" "foot foot"\`, beech mein \`14px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`160px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #d9e6d2;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>FREE TEA</header>
  <nav>Since</nav>
  <main>Really. A table, a pot, a street. Sit down.</main>
  <footer>Sit down</footer>
</div>`, starter: '', test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 114px 1fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"foot foot\\";\\n  gap: 14px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 160px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 114px 1fr;
  grid-template-areas: "head head" "side main" "foot foot";
  gap: 14px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 160px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.page\`**: a grid, columns \`1fr 126px\`, \`grid-template-areas: "head head" "main side" "foot foot"\`, \`16px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`165px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Sab likho:

- **\`.page\`**: ek grid, column \`1fr 126px\`, \`grid-template-areas: "head head" "main side" "foot foot"\`, beech mein \`16px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`165px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #e9ebff;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #1f2450;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Backstage</header>
  <nav>Songs</nav>
  <main>Dates, songs, who drives, who owes whom a pizza.</main>
  <footer>Bring the band</footer>
</div>`, starter: '', test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 126px;\\n  grid-template-areas: \\"head head\\" \\"main side\\" \\"foot foot\\";\\n  gap: 16px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 165px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 126px;
  grid-template-areas: "head head" "main side" "foot foot";
  gap: 16px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 165px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.page\`**: a grid, columns \`1fr 2fr\`, \`grid-template-areas: "head head" "side main" "side foot"\`, \`4px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`170px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Sab likho:

- **\`.page\`**: ek grid, column \`1fr 2fr\`, \`grid-template-areas: "head head" "side main" "side foot"\`, beech mein \`4px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`170px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #f1efe9;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #24262d;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Night Shift</header>
  <nav>Double, no talk</nav>
  <main>Open from ten in the evening until the last nurse has gone home.</main>
  <footer>Come by</footer>
</div>`, starter: '', test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 2fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"side foot\\";\\n  gap: 4px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 170px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-areas: "head head" "side main" "side foot";
  gap: 4px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 170px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.page\`**: a grid, columns \`2fr 1fr\`, \`grid-template-areas: "head side" "main side" "foot foot"\`, \`6px\` between them
- **\`header\`**: its place in the grid \`head\`
- **\`nav\`**: its place in the grid \`side\`
- **\`main\`**: its place in the grid \`main\`, at least \`175px\` high
- **\`footer\`**: its place in the grid \`foot\``, hi: `Sab likho:

- **\`.page\`**: ek grid, column \`2fr 1fr\`, \`grid-template-areas: "head side" "main side" "foot foot"\`, beech mein \`6px\`
- **\`header\`**: grid mein jagah \`head\`
- **\`nav\`**: grid mein jagah \`side\`
- **\`main\`**: grid mein jagah \`main\`, kam se kam \`175px\` ooncha
- **\`footer\`**: grid mein jagah \`foot\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #4a2415;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #f2d8ca;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Photo Kiosk</header>
  <nav>Black and white</nav>
  <main>Three days, or one if you ask nicely.</main>
  <footer>Leave a film</footer>
</div>`, starter: '', test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr;\\n  grid-template-areas: \\"head side\\" \\"main side\\" \\"foot foot\\";\\n  gap: 6px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 175px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-areas: "head side" "main side" "foot foot";
  gap: 6px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 175px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `grid-template-areas`, `gap`, `grid-area`, `min-height`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.page\`, \`header\`, \`nav\`, \`main\`, \`footer\`

The numbers and colours, not in order: \`122px 1fr\`, \`180px\`, \`8px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.page\`, \`header\`, \`nav\`, \`main\`, \`footer\`

Number aur rang, bina kram ke: \`122px 1fr\`, \`180px\`, \`8px\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #5a2a14;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #ffdcc6;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Bread Fair</header>
  <nav>7:00</nav>
  <main>forty ovens in one street</main>
  <footer>Smell it first</footer>
</div>`, starter: '', test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 122px 1fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"foot foot\\";\\n  gap: 8px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 180px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 122px 1fr;
  grid-template-areas: "head head" "side main" "foot foot";
  gap: 8px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 180px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'First step: **`.page`**: a grid, columns `122px 1fr`, `grid-template-areas: "head head" "side main" "foot foot"`, `8px` between them', hi: 'Pehla kadam: **`.page`**: ek grid, column `122px 1fr`, `grid-template-areas: "head head" "side main" "foot foot"`, beech mein `8px`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.page\`, \`header\`, \`nav\`, \`main\`, \`footer\`

The numbers and colours, not in order: \`10px\`, \`185px\`, \`1fr 134px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.page\`, \`header\`, \`nav\`, \`main\`, \`footer\`

Number aur rang, bina kram ke: \`10px\`, \`185px\`, \`1fr 134px\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #3b2a1a;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #f0e0c8;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Kiln Street</header>
  <nav>Morning cup</nav>
  <main>Everything in this shop was made by somebody whose name we know.</main>
  <footer>Bag (2)</footer>
</div>`, starter: '', test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 134px;\\n  grid-template-areas: \\"head head\\" \\"main side\\" \\"foot foot\\";\\n  gap: 10px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 185px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 134px;
  grid-template-areas: "head head" "main side" "foot foot";
  gap: 10px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 185px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'First step: **`.page`**: a grid, columns `1fr 134px`, `grid-template-areas: "head head" "main side" "foot foot"`, `10px` between them', hi: 'Pehla kadam: **`.page`**: ek grid, column `1fr 134px`, `grid-template-areas: "head head" "main side" "foot foot"`, beech mein `10px`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.page\`, \`header\`, \`nav\`, \`main\`, \`footer\`

The numbers and colours, not in order: \`12px\`, \`190px\`, \`1fr 2fr\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.page\`, \`header\`, \`nav\`, \`main\`, \`footer\`

Number aur rang, bina kram ke: \`12px\`, \`190px\`, \`1fr 2fr\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #d9e6d2;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Grain and Berry</header>
  <nav>Rice, 5 kg</nav>
  <main>The story is on a card in the bag. You read it while it cooks.</main>
  <footer>Bag (4)</footer>
</div>`, starter: '', test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 1fr 2fr;\\n  grid-template-areas: \\"head head\\" \\"side main\\" \\"side foot\\";\\n  gap: 12px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 190px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-areas: "head head" "side main" "side foot";
  gap: 12px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 190px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'First step: **`.page`**: a grid, columns `1fr 2fr`, `grid-template-areas: "head head" "side main" "side foot"`, `12px` between them', hi: 'Pehla kadam: **`.page`**: ek grid, column `1fr 2fr`, `grid-template-areas: "head head" "side main" "side foot"`, beech mein `12px`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.page\`, \`header\`, \`nav\`, \`main\`, \`footer\`

The numbers and colours, not in order: \`14px\`, \`195px\`, \`2fr 1fr\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.page\`, \`header\`, \`nav\`, \`main\`, \`footer\`

Number aur rang, bina kram ke: \`14px\`, \`195px\`, \`2fr 1fr\`` }, html: `<style data-cs>
@layer base {
  .page {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .page > * {
    padding: 14px;
    background: #d9e6d2;
  }
  header {
    font-weight: 800;
  }
}
</style>
<div class="page">
  <header>Trailhead</header>
  <nav>Easy</nav>
  <main>Guided walks for people who sit too much, in groups of eight.</main>
  <footer>Choose a walk</footer>
</div>`, starter: '', test: 'return sheet(".page {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr;\\n  grid-template-areas: \\"head side\\" \\"main side\\" \\"foot foot\\";\\n  gap: 14px;\\n}\\nheader {\\n  grid-area: head;\\n}\\nnav {\\n  grid-area: side;\\n}\\nmain {\\n  grid-area: main;\\n  min-height: 195px;\\n}\\nfooter {\\n  grid-area: foot;\\n}");', solution: `.page {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-areas: "head side" "main side" "foot foot";
  gap: 14px;
}
header {
  grid-area: head;
}
nav {
  grid-area: side;
}
main {
  grid-area: main;
  min-height: 195px;
}
footer {
  grid-area: foot;
}`, hint: { en: 'First step: **`.page`**: a grid, columns `2fr 1fr`, `grid-template-areas: "head side" "main side" "foot foot"`, `14px` between them', hi: 'Pehla kadam: **`.page`**: ek grid, column `2fr 1fr`, `grid-template-areas: "head side" "main side" "foot foot"`, beech mein `14px`' } } },
  ],
};
