export default {
  id: 'css-master-dark',
  title: { en: 'Master: Light and dark', hi: 'Master: Halka aur gehra' },
  blocks: [
    { en: '`color-scheme: light dark` allows both. `light-dark(white, black)` gives one value for each. Or with variables: normal in `:root`, dark in `@media (prefers-color-scheme: dark)`.', hi: '`color-scheme: light dark` dono ki izaazat. `light-dark(white, black)` dono ke liye ek-ek value. Ya variables se: aam `:root` mein, gehra `@media (prefers-color-scheme: dark)` mein.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#fffaf0, #14121f);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 39px;
}
.p h2 {
  color: light-dark(#9a3412, #fdba74);
}`, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Kiln Street</h2>
  <p>Everything in this shop was made by somebody whose name we know.</p>
</main>` },
    { how: { en: `- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: ground \`light-dark(#fffaf0, #14121f)\`, letters \`light-dark(#1f2937, #e8ebf5)\`, \`39px\` air inside
- **\`.p h2\`**: letters \`light-dark(#9a3412, #fdba74)\``, hi: `- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: zameen \`light-dark(#fffaf0, #14121f)\`, akshar \`light-dark(#1f2937, #e8ebf5)\`, andar \`39px\` hawa
- **\`.p h2\`**: akshar \`light-dark(#9a3412, #fdba74)\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`:root\`**: the variable \`--ground\` is \`#fff7ed\`, the variable \`--text\` is \`#1f2937\`
- In dark mode: **\`:root\`**: the variable \`--ground\` is \`#1c1410\`, the variable \`--text\` is \`#f1f5f9\`
- **\`.p\`**: \`18px\` air inside, corners \`10px\`, ground \`var(--ground)\`, letters \`var(--text)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`:root\`**: variable \`--ground\` \`#fff7ed\`, variable \`--text\` \`#1f2937\`
- Dark mode mein: **\`:root\`**: variable \`--ground\` \`#1c1410\`, variable \`--text\` \`#f1f5f9\`
- **\`.p\`**: andar \`18px\` hawa, kone \`10px\`, zameen \`var(--ground)\`, akshar \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Paperplane</h2>
  <p>We read them, sort them, and remind you before it costs extra.</p>
</main>`, starter: `:root {
  --ground: #fff7ed;
  ___: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #1c1410;
    --text: ___;
  }
}
.p {
  padding: 18px;
  border-radius: 10px;
  ___: var(--ground);
  color: var(--text);
}`, test: 'return sheet(":root {\\n  --ground: #fff7ed;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #1c1410;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 18px;\\n  border-radius: 10px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #fff7ed;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #1c1410;
    --text: #f1f5f9;
  }
}
.p {
  padding: 18px;
  border-radius: 10px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: ground \`light-dark(#f0f7ff, #0e1a24)\`, letters \`light-dark(#1f2937, #e8ebf5)\`, \`19px\` air inside
- **\`.p h2\`**: letters \`light-dark(#1d4ed8, #93c5fd)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: zameen \`light-dark(#f0f7ff, #0e1a24)\`, akshar \`light-dark(#1f2937, #e8ebf5)\`, andar \`19px\` hawa
- **\`.p h2\`**: akshar \`light-dark(#1d4ed8, #93c5fd)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Two Passes</h2>
  <p>A walk through the valleys that have no road yet.</p>
</main>`, starter: `:root {
  color-scheme: light dark;
}
.p {
  background: ___;
  color: light-dark(#1f2937, #e8ebf5);
  padding: ___;
}
.p h2 {
  ___: light-dark(#1d4ed8, #93c5fd);
}`, test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#f0f7ff, #0e1a24);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 19px;\\n}\\n.p h2 {\\n  color: light-dark(#1d4ed8, #93c5fd);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#f0f7ff, #0e1a24);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 19px;
}
.p h2 {
  color: light-dark(#1d4ed8, #93c5fd);
}`, hint: { en: 'Properties: `color-scheme`, `background`, `color`, `padding`', hi: 'Ye properties lagengi: `color-scheme`, `background`, `color`, `padding`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`:root\`**: the variable \`--ground\` is \`#f0fdf4\`, the variable \`--text\` is \`#1f2937\`
- In dark mode: **\`:root\`**: the variable \`--ground\` is \`#0c1a12\`, the variable \`--text\` is \`#f1f5f9\`
- **\`.p\`**: \`20px\` air inside, corners \`12px\`, ground \`var(--ground)\`, letters \`var(--text)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`:root\`**: variable \`--ground\` \`#f0fdf4\`, variable \`--text\` \`#1f2937\`
- Dark mode mein: **\`:root\`**: variable \`--ground\` \`#0c1a12\`, variable \`--text\` \`#f1f5f9\`
- **\`.p\`**: andar \`20px\` hawa, kone \`12px\`, zameen \`var(--ground)\`, akshar \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Red Room</h2>
  <p>Live music in a cellar for eighty people.</p>
</main>`, starter: `:root {
  --ground: #f0fdf4;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    ___: #0c1a12;
    --text: #f1f5f9;
  }
}
.p {
  padding: 20px;
  ___: 12px;
  background: var(--ground);
  color: ___;
}`, test: 'return sheet(":root {\\n  --ground: #f0fdf4;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #0c1a12;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 20px;\\n  border-radius: 12px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #f0fdf4;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #0c1a12;
    --text: #f1f5f9;
  }
}
.p {
  padding: 20px;
  border-radius: 12px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: ground \`light-dark(#fffaf0, #14121f)\`, letters \`light-dark(#1f2937, #e8ebf5)\`, \`21px\` air inside
- **\`.p h2\`**: letters \`light-dark(#9a3412, #fdba74)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: zameen \`light-dark(#fffaf0, #14121f)\`, akshar \`light-dark(#1f2937, #e8ebf5)\`, andar \`21px\` hawa
- **\`.p h2\`**: akshar \`light-dark(#9a3412, #fdba74)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Small Red Things</h2>
  <p>This year the berries came late and left early, and we ate standing.</p>
</main>`, starter: `:root {
  color-scheme: ___;
}
.p {
  background: light-dark(#fffaf0, #14121f);
  color: ___;
  ___: 21px;
}
.p h2 {
  color: light-dark(#9a3412, #fdba74);
}`, test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#fffaf0, #14121f);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 21px;\\n}\\n.p h2 {\\n  color: light-dark(#9a3412, #fdba74);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#fffaf0, #14121f);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 21px;
}
.p h2 {
  color: light-dark(#9a3412, #fdba74);
}`, hint: { en: 'Properties: `color-scheme`, `background`, `color`, `padding`', hi: 'Ye properties lagengi: `color-scheme`, `background`, `color`, `padding`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`:root\`**: the variable \`--text\` is \`#1f2937\`
- In dark mode: **\`:root\`**: the variable \`--text\` is \`#f1f5f9\`
- **\`.p\`**: corners \`14px\`, letters \`var(--text)\``, hi: `Ye lines abhi baaki hain:

- **\`:root\`**: variable \`--text\` \`#1f2937\`
- Dark mode mein: **\`:root\`**: variable \`--text\` \`#f1f5f9\`
- **\`.p\`**: kone \`14px\`, akshar \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Kite</h2>
  <p>Kite puts mails, dates and things to do into one list and hides the rest.</p>
</main>`, starter: `:root {
  --ground: #eff6ff;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #0b1220;
  }
}
.p {
  padding: 22px;
  background: var(--ground);
}`, test: 'return sheet(":root {\\n  --ground: #eff6ff;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #0b1220;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 22px;\\n  border-radius: 14px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #eff6ff;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #0b1220;
    --text: #f1f5f9;
  }
}
.p {
  padding: 22px;
  border-radius: 14px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: letters \`light-dark(#1f2937, #e8ebf5)\`
- **\`.p h2\`**: letters \`light-dark(#15803d, #86efac)\``, hi: `Ye lines abhi baaki hain:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: akshar \`light-dark(#1f2937, #e8ebf5)\`
- **\`.p h2\`**: akshar \`light-dark(#15803d, #86efac)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Leaf</h2>
  <p>Every note can have children. After a year you own a tree.</p>
</main>`, starter: `:root {
}
.p {
  background: light-dark(#f4fff6, #101a14);
  padding: 23px;
}
.p h2 {
}`, test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#f4fff6, #101a14);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 23px;\\n}\\n.p h2 {\\n  color: light-dark(#15803d, #86efac);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#f4fff6, #101a14);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 23px;
}
.p h2 {
  color: light-dark(#15803d, #86efac);
}`, hint: { en: 'Properties: `color-scheme`, `background`, `color`, `padding`', hi: 'Ye properties lagengi: `color-scheme`, `background`, `color`, `padding`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`:root\`**: the variable \`--text\` is \`#1f2937\`
- In dark mode: **\`:root\`**: the variable \`--text\` is \`#f1f5f9\`
- **\`.p\`**: corners \`16px\`, letters \`var(--text)\``, hi: `Ye lines abhi baaki hain:

- **\`:root\`**: variable \`--text\` \`#1f2937\`
- Dark mode mein: **\`:root\`**: variable \`--text\` \`#f1f5f9\`
- **\`.p\`**: kone \`16px\`, akshar \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>CALL YOUR MOTHER</h2>
  <p>A service that calls you until you call her.</p>
</main>`, starter: `:root {
  --ground: #fff7ed;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #1c1410;
  }
}
.p {
  padding: 24px;
  background: var(--ground);
}`, test: 'return sheet(":root {\\n  --ground: #fff7ed;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #1c1410;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 24px;\\n  border-radius: 16px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #fff7ed;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #1c1410;
    --text: #f1f5f9;
  }
}
.p {
  padding: 24px;
  border-radius: 16px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: letters \`light-dark(#1f2937, #e8ebf5)\`
- **\`.p h2\`**: letters \`light-dark(#1d4ed8, #93c5fd)\``, hi: `Ye lines abhi baaki hain:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: akshar \`light-dark(#1f2937, #e8ebf5)\`
- **\`.p h2\`**: akshar \`light-dark(#1d4ed8, #93c5fd)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>FREE TEA</h2>
  <p>Really. A table, a pot, a street. Sit down.</p>
</main>`, starter: `:root {
}
.p {
  background: light-dark(#f0f7ff, #0e1a24);
  padding: 25px;
}
.p h2 {
}`, test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#f0f7ff, #0e1a24);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 25px;\\n}\\n.p h2 {\\n  color: light-dark(#1d4ed8, #93c5fd);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#f0f7ff, #0e1a24);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 25px;
}
.p h2 {
  color: light-dark(#1d4ed8, #93c5fd);
}`, hint: { en: 'Properties: `color-scheme`, `background`, `color`, `padding`', hi: 'Ye properties lagengi: `color-scheme`, `background`, `color`, `padding`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`:root\`**: the variable \`--ground\` is \`#f0fdf4\`, the variable \`--text\` is \`#1f2937\`
- In dark mode: **\`:root\`**: the variable \`--ground\` is \`#0c1a12\`, the variable \`--text\` is \`#f1f5f9\`
- **\`.p\`**: \`26px\` air inside, corners \`18px\`, ground \`var(--ground)\`, letters \`var(--text)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`:root\`**: variable \`--ground\` \`#f0fdf4\`, variable \`--text\` \`#1f2937\`
- Dark mode mein: **\`:root\`**: variable \`--ground\` \`#0c1a12\`, variable \`--text\` \`#f1f5f9\`
- **\`.p\`**: andar \`26px\` hawa, kone \`18px\`, zameen \`var(--ground)\`, akshar \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Backstage</h2>
  <p>Dates, songs, who drives, who owes whom a pizza.</p>
</main>`, starter: `:root {
  --ground #f0fdf4;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #0c1a12;
    --text: #f1f5f9;
  }
}
.p {
  pading: 26px;
  border-radius: 18px;
  background: var(--ground);
  color: var(--text);
}`, test: 'return sheet(":root {\\n  --ground: #f0fdf4;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #0c1a12;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 26px;\\n  border-radius: 18px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #f0fdf4;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #0c1a12;
    --text: #f1f5f9;
  }
}
.p {
  padding: 26px;
  border-radius: 18px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: ground \`light-dark(#fffaf0, #14121f)\`, letters \`light-dark(#1f2937, #e8ebf5)\`, \`27px\` air inside
- **\`.p h2\`**: letters \`light-dark(#9a3412, #fdba74)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: zameen \`light-dark(#fffaf0, #14121f)\`, akshar \`light-dark(#1f2937, #e8ebf5)\`, andar \`27px\` hawa
- **\`.p h2\`**: akshar \`light-dark(#9a3412, #fdba74)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Night Shift</h2>
  <p>Open from ten in the evening until the last nurse has gone home.</p>
</main>`, starter: `:root {
  color-scheme: light dark;
}
.p {
  background: "light-dark(#fffaf0, #14121f)";
  color: light-dark(#1f2937, #e8ebf5);
  padding: 27px;
}
.p h2 {
  color = light-dark(#9a3412, #fdba74);
}`, test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#fffaf0, #14121f);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 27px;\\n}\\n.p h2 {\\n  color: light-dark(#9a3412, #fdba74);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#fffaf0, #14121f);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 27px;
}
.p h2 {
  color: light-dark(#9a3412, #fdba74);
}`, hint: { en: 'Properties: `color-scheme`, `background`, `color`, `padding`', hi: 'Ye properties lagengi: `color-scheme`, `background`, `color`, `padding`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`:root\`**: the variable \`--ground\` is \`#eff6ff\`, the variable \`--text\` is \`#1f2937\`
- In dark mode: **\`:root\`**: the variable \`--ground\` is \`#0b1220\`, the variable \`--text\` is \`#f1f5f9\`
- **\`.p\`**: \`28px\` air inside, corners \`20px\`, ground \`var(--ground)\`, letters \`var(--text)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`:root\`**: variable \`--ground\` \`#eff6ff\`, variable \`--text\` \`#1f2937\`
- Dark mode mein: **\`:root\`**: variable \`--ground\` \`#0b1220\`, variable \`--text\` \`#f1f5f9\`
- **\`.p\`**: andar \`28px\` hawa, kone \`20px\`, zameen \`var(--ground)\`, akshar \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Photo Kiosk</h2>
  <p>Three days, or one if you ask nicely.</p>
</main>`, starter: `:root {
  --ground: #eff6ff;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --gound: #0b1220;
    --text: #f1f5f9;
  }
}
.p {
  padding: 28px;
  border-radius: 20px;
  background var(--ground);
  color: var(--text);
}`, test: 'return sheet(":root {\\n  --ground: #eff6ff;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #0b1220;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 28px;\\n  border-radius: 20px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #eff6ff;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #0b1220;
    --text: #f1f5f9;
  }
}
.p {
  padding: 28px;
  border-radius: 20px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: ground \`light-dark(#f4fff6, #101a14)\`, letters \`light-dark(#1f2937, #e8ebf5)\`, \`29px\` air inside
- **\`.p h2\`**: letters \`light-dark(#15803d, #86efac)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: zameen \`light-dark(#f4fff6, #101a14)\`, akshar \`light-dark(#1f2937, #e8ebf5)\`, andar \`29px\` hawa
- **\`.p h2\`**: akshar \`light-dark(#15803d, #86efac)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Bread Fair</h2>
  <p>forty ovens in one street</p>
</main>`, starter: `:root {
  color-scheme: light dark;
}
.p {
  background: "light-dark(#f4fff6, #101a14)";
  color: light-dark(#1f2937, #e8ebf5);
  padding = 29px;
}
.p h2 {
  color: light-dark(#15803d, #86efac);
}`, test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#f4fff6, #101a14);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 29px;\\n}\\n.p h2 {\\n  color: light-dark(#15803d, #86efac);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#f4fff6, #101a14);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 29px;
}
.p h2 {
  color: light-dark(#15803d, #86efac);
}`, hint: { en: 'Properties: `color-scheme`, `background`, `color`, `padding`', hi: 'Ye properties lagengi: `color-scheme`, `background`, `color`, `padding`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`:root\`**: the variable \`--ground\` is \`#fff7ed\`, the variable \`--text\` is \`#1f2937\`
- In dark mode: **\`:root\`**: the variable \`--ground\` is \`#1c1410\`, the variable \`--text\` is \`#f1f5f9\`
- **\`.p\`**: \`30px\` air inside, corners \`22px\`, ground \`var(--ground)\`, letters \`var(--text)\``, hi: `Sab likho:

- **\`:root\`**: variable \`--ground\` \`#fff7ed\`, variable \`--text\` \`#1f2937\`
- Dark mode mein: **\`:root\`**: variable \`--ground\` \`#1c1410\`, variable \`--text\` \`#f1f5f9\`
- **\`.p\`**: andar \`30px\` hawa, kone \`22px\`, zameen \`var(--ground)\`, akshar \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Kiln Street</h2>
  <p>Everything in this shop was made by somebody whose name we know.</p>
</main>`, starter: '', test: 'return sheet(":root {\\n  --ground: #fff7ed;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #1c1410;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 30px;\\n  border-radius: 22px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #fff7ed;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #1c1410;
    --text: #f1f5f9;
  }
}
.p {
  padding: 30px;
  border-radius: 22px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: ground \`light-dark(#f0f7ff, #0e1a24)\`, letters \`light-dark(#1f2937, #e8ebf5)\`, \`31px\` air inside
- **\`.p h2\`**: letters \`light-dark(#1d4ed8, #93c5fd)\``, hi: `Sab likho:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: zameen \`light-dark(#f0f7ff, #0e1a24)\`, akshar \`light-dark(#1f2937, #e8ebf5)\`, andar \`31px\` hawa
- **\`.p h2\`**: akshar \`light-dark(#1d4ed8, #93c5fd)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Grain and Berry</h2>
  <p>The story is on a card in the bag. You read it while it cooks.</p>
</main>`, starter: '', test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#f0f7ff, #0e1a24);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 31px;\\n}\\n.p h2 {\\n  color: light-dark(#1d4ed8, #93c5fd);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#f0f7ff, #0e1a24);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 31px;
}
.p h2 {
  color: light-dark(#1d4ed8, #93c5fd);
}`, hint: { en: 'Properties: `color-scheme`, `background`, `color`, `padding`', hi: 'Ye properties lagengi: `color-scheme`, `background`, `color`, `padding`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`:root\`**: the variable \`--ground\` is \`#f0fdf4\`, the variable \`--text\` is \`#1f2937\`
- In dark mode: **\`:root\`**: the variable \`--ground\` is \`#0c1a12\`, the variable \`--text\` is \`#f1f5f9\`
- **\`.p\`**: \`32px\` air inside, corners \`24px\`, ground \`var(--ground)\`, letters \`var(--text)\``, hi: `Sab likho:

- **\`:root\`**: variable \`--ground\` \`#f0fdf4\`, variable \`--text\` \`#1f2937\`
- Dark mode mein: **\`:root\`**: variable \`--ground\` \`#0c1a12\`, variable \`--text\` \`#f1f5f9\`
- **\`.p\`**: andar \`32px\` hawa, kone \`24px\`, zameen \`var(--ground)\`, akshar \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Trailhead</h2>
  <p>Guided walks for people who sit too much, in groups of eight.</p>
</main>`, starter: '', test: 'return sheet(":root {\\n  --ground: #f0fdf4;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #0c1a12;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 32px;\\n  border-radius: 24px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #f0fdf4;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #0c1a12;
    --text: #f1f5f9;
  }
}
.p {
  padding: 32px;
  border-radius: 24px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: ground \`light-dark(#fffaf0, #14121f)\`, letters \`light-dark(#1f2937, #e8ebf5)\`, \`33px\` air inside
- **\`.p h2\`**: letters \`light-dark(#9a3412, #fdba74)\``, hi: `Sab likho:

- **\`:root\`**: \`color-scheme: light dark\`
- **\`.p\`**: zameen \`light-dark(#fffaf0, #14121f)\`, akshar \`light-dark(#1f2937, #e8ebf5)\`, andar \`33px\` hawa
- **\`.p h2\`**: akshar \`light-dark(#9a3412, #fdba74)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Silence Works</h2>
  <p>Headphones that switch the train off and leave the birds on.</p>
</main>`, starter: '', test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#fffaf0, #14121f);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 33px;\\n}\\n.p h2 {\\n  color: light-dark(#9a3412, #fdba74);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#fffaf0, #14121f);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 33px;
}
.p h2 {
  color: light-dark(#9a3412, #fdba74);
}`, hint: { en: 'Properties: `color-scheme`, `background`, `color`, `padding`', hi: 'Ye properties lagengi: `color-scheme`, `background`, `color`, `padding`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`:root\`, \`@media (prefers-color-scheme: dark)\`, \`.p\`

The numbers and colours, not in order: \`#0b1220\`, \`#1f2937\`, \`#eff6ff\`, \`#f1f5f9\`, \`26px\`, \`34px\`, \`var(--ground)\`, \`var(--text)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`:root\`, \`@media (prefers-color-scheme: dark)\`, \`.p\`

Number aur rang, bina kram ke: \`#0b1220\`, \`#1f2937\`, \`#eff6ff\`, \`#f1f5f9\`, \`26px\`, \`34px\`, \`var(--ground)\`, \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Corner Seven</h2>
  <p>Eight tables, no music, and a cat with opinions.</p>
</main>`, starter: '', test: 'return sheet(":root {\\n  --ground: #eff6ff;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #0b1220;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 34px;\\n  border-radius: 26px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #eff6ff;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #0b1220;
    --text: #f1f5f9;
  }
}
.p {
  padding: 34px;
  border-radius: 26px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'First step: **`:root`**: the variable `--ground` is `#eff6ff`, the variable `--text` is `#1f2937`', hi: 'Pehla kadam: **`:root`**: variable `--ground` `#eff6ff`, variable `--text` `#1f2937`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`:root\`, \`.p\`, \`.p h2\`

The numbers and colours, not in order: \`35px\`, \`light-dark(#15803d, #86efac)\`, \`light-dark(#1f2937, #e8ebf5)\`, \`light-dark(#f4fff6, #101a14)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`:root\`, \`.p\`, \`.p h2\`

Number aur rang, bina kram ke: \`35px\`, \`light-dark(#15803d, #86efac)\`, \`light-dark(#1f2937, #e8ebf5)\`, \`light-dark(#f4fff6, #101a14)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Night Drive</h2>
  <p>It stood in a garage for nineteen years, covered with a bed sheet.</p>
</main>`, starter: '', test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#f4fff6, #101a14);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 35px;\\n}\\n.p h2 {\\n  color: light-dark(#15803d, #86efac);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#f4fff6, #101a14);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 35px;
}
.p h2 {
  color: light-dark(#15803d, #86efac);
}`, hint: { en: 'First step: **`:root`**: `color-scheme: light dark`', hi: 'Pehla kadam: **`:root`**: `color-scheme: light dark`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`:root\`, \`@media (prefers-color-scheme: dark)\`, \`.p\`

The numbers and colours, not in order: \`#1c1410\`, \`#1f2937\`, \`#f1f5f9\`, \`#fff7ed\`, \`28px\`, \`36px\`, \`var(--ground)\`, \`var(--text)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`:root\`, \`@media (prefers-color-scheme: dark)\`, \`.p\`

Number aur rang, bina kram ke: \`#1c1410\`, \`#1f2937\`, \`#f1f5f9\`, \`#fff7ed\`, \`28px\`, \`36px\`, \`var(--ground)\`, \`var(--text)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Old Glass</h2>
  <p>A collector shows his shelf, and every camera has a missing person in it.</p>
</main>`, starter: '', test: 'return sheet(":root {\\n  --ground: #fff7ed;\\n  --text: #1f2937;\\n}\\n@media (prefers-color-scheme: dark) {\\n  :root {\\n    --ground: #1c1410;\\n    --text: #f1f5f9;\\n  }\\n}\\n.p {\\n  padding: 36px;\\n  border-radius: 28px;\\n  background: var(--ground);\\n  color: var(--text);\\n}");', solution: `:root {
  --ground: #fff7ed;
  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ground: #1c1410;
    --text: #f1f5f9;
  }
}
.p {
  padding: 36px;
  border-radius: 28px;
  background: var(--ground);
  color: var(--text);
}`, hint: { en: 'First step: **`:root`**: the variable `--ground` is `#fff7ed`, the variable `--text` is `#1f2937`', hi: 'Pehla kadam: **`:root`**: variable `--ground` `#fff7ed`, variable `--text` `#1f2937`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`:root\`, \`.p\`, \`.p h2\`

The numbers and colours, not in order: \`37px\`, \`light-dark(#1d4ed8, #93c5fd)\`, \`light-dark(#1f2937, #e8ebf5)\`, \`light-dark(#f0f7ff, #0e1a24)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`:root\`, \`.p\`, \`.p h2\`

Number aur rang, bina kram ke: \`37px\`, \`light-dark(#1d4ed8, #93c5fd)\`, \`light-dark(#1f2937, #e8ebf5)\`, \`light-dark(#f0f7ff, #0e1a24)\`` }, html: `<style data-cs>
@layer base {
  .p {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<main class="p">
  <h2>Oven</h2>
  <p>Tell us when you want to eat. We tell you when to begin.</p>
</main>`, starter: '', test: 'return sheet(":root {\\n  color-scheme: light dark;\\n}\\n.p {\\n  background: light-dark(#f0f7ff, #0e1a24);\\n  color: light-dark(#1f2937, #e8ebf5);\\n  padding: 37px;\\n}\\n.p h2 {\\n  color: light-dark(#1d4ed8, #93c5fd);\\n}");', solution: `:root {
  color-scheme: light dark;
}
.p {
  background: light-dark(#f0f7ff, #0e1a24);
  color: light-dark(#1f2937, #e8ebf5);
  padding: 37px;
}
.p h2 {
  color: light-dark(#1d4ed8, #93c5fd);
}`, hint: { en: 'First step: **`:root`**: `color-scheme: light dark`', hi: 'Pehla kadam: **`:root`**: `color-scheme: light dark`' } } },
  ],
};
