export default {
  id: 'css-master-nth',
  title: { en: 'Master: Every second, the first three', hi: 'Master: Har doosra, pehle teen' },
  blocks: [
    { en: '`:nth-child(even)` every second, `:nth-child(3n)` every third, `:nth-child(-n + 3)` the first three, `:last-child` the last, `li + li` all but the first.', hi: '`:nth-child(even)` har doosra, `:nth-child(3n)` har teesra, `:nth-child(-n + 3)` pehle teen, `:last-child` aakhri, `li + li` pehle ke siva sab.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.l li:nth-child(odd) {
  background: #ffd6df;
}
.l li:nth-child(n + 5) {
  color: #c92a5f;
  font-weight: 700;
}
.l li + li {
  border-top: 1px solid #c92a5f;
}
.l li:first-child {
  font-size: 22px;
}`, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Small Red Things</li>
  <li>Pick them before nine</li>
  <li>the sun takes the sugar</li>
  <li>Do not stack them</li>
  <li>they remember it</li>
  <li>Eat the ugly ones first</li>
  <li>Never wash them before the photo.</li>
</ul>` },
    { how: { en: `- **\`.l li:nth-child(odd)\`**: ground \`#ffd6df\`
- **\`.l li:nth-child(n + 5)\`**: letters \`#c92a5f\`, weight \`700\`
- **\`.l li + li\`**: line above \`1px solid #c92a5f\`
- **\`.l li:first-child\`**: letters \`22px\` big`, hi: `- **\`.l li:nth-child(odd)\`**: zameen \`#ffd6df\`
- **\`.l li:nth-child(n + 5)\`**: akshar \`#c92a5f\`, motai \`700\`
- **\`.l li + li\`**: upar line \`1px solid #c92a5f\`
- **\`.l li:first-child\`**: akshar \`22px\` bade` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.l li:nth-child(even)\`**: ground \`#f2d8ca\`
- **\`.l li:nth-child(-n + 2)\`**: letters \`#b34a25\`, weight \`700\`
- **\`.l li + li\`**: line above \`1px solid #b34a25\`
- **\`.l li:last-child\`**: letters \`19px\` big`, hi: `Teen khaali jagah bharo. Plan:

- **\`.l li:nth-child(even)\`**: zameen \`#f2d8ca\`
- **\`.l li:nth-child(-n + 2)\`**: akshar \`#b34a25\`, motai \`700\`
- **\`.l li + li\`**: upar line \`1px solid #b34a25\`
- **\`.l li:last-child\`**: akshar \`19px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Fixit</li>
  <li>3,400</li>
  <li>things saved</li>
  <li>12 min</li>
  <li>until the first answer</li>
  <li>1 rule</li>
  <li>Ask for help</li>
</ul>`, starter: `.l li:nth-child(even) {
  background: #f2d8ca;
}
.l li:nth-child(-n + 2) {
  ___: #b34a25;
  font-weight: ___;
}
.l li + li {
  border-top: 1px solid #b34a25;
}
.l li:last-child {
  ___: 19px;
}`, test: 'return sheet(".l li:nth-child(even) {\\n  background: #f2d8ca;\\n}\\n.l li:nth-child(-n + 2) {\\n  color: #b34a25;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 1px solid #b34a25;\\n}\\n.l li:last-child {\\n  font-size: 19px;\\n}");', solution: `.l li:nth-child(even) {
  background: #f2d8ca;
}
.l li:nth-child(-n + 2) {
  color: #b34a25;
  font-weight: 700;
}
.l li + li {
  border-top: 1px solid #b34a25;
}
.l li:last-child {
  font-size: 19px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.l li:nth-child(odd)\`**: ground \`#fbefad\`
- **\`.l li:nth-child(n + 5)\`**: letters \`#f2c200\`, weight \`700\`
- **\`.l li + li\`**: line above \`2px dashed #f2c200\`
- **\`.l li:first-child\`**: letters \`20px\` big`, hi: `Teen khaali jagah bharo. Plan:

- **\`.l li:nth-child(odd)\`**: zameen \`#fbefad\`
- **\`.l li:nth-child(n + 5)\`**: akshar \`#f2c200\`, motai \`700\`
- **\`.l li + li\`**: upar line \`2px dashed #f2c200\`
- **\`.l li:first-child\`**: akshar \`20px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>PENCIL BANK</li>
  <li>Saved</li>
  <li>8,112 pencils</li>
  <li>Returned</li>
  <li>3</li>
  <li>Poems</li>
  <li>Open an account</li>
</ul>`, starter: `.l li:nth-child(odd) {
  background: #fbefad;
}
.l li:nth-child(n + 5) {
  color: ___;
  font-weight: 700;
}
.l li + li {
  border-top: ___;
}
.l li:first-child {
  ___: 20px;
}`, test: 'return sheet(".l li:nth-child(odd) {\\n  background: #fbefad;\\n}\\n.l li:nth-child(n + 5) {\\n  color: #f2c200;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 2px dashed #f2c200;\\n}\\n.l li:first-child {\\n  font-size: 20px;\\n}");', solution: `.l li:nth-child(odd) {
  background: #fbefad;
}
.l li:nth-child(n + 5) {
  color: #f2c200;
  font-weight: 700;
}
.l li + li {
  border-top: 2px dashed #f2c200;
}
.l li:first-child {
  font-size: 20px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.l li:nth-child(3n)\`**: ground \`#163530\`
- **\`.l li:nth-child(4)\`**: letters \`#5fd3a2\`, weight \`700\`
- **\`.l li + li\`**: line above \`3px dotted #5fd3a2\`
- **\`.l li:last-child\`**: letters \`21px\` big`, hi: `Teen khaali jagah bharo. Plan:

- **\`.l li:nth-child(3n)\`**: zameen \`#163530\`
- **\`.l li:nth-child(4)\`**: akshar \`#5fd3a2\`, motai \`700\`
- **\`.l li + li\`**: upar line \`3px dotted #5fd3a2\`
- **\`.l li:last-child\`**: akshar \`21px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Breathe</li>
  <li>Rain</li>
  <li>on leaves, not on a roof</li>
  <li>Birds</li>
  <li>eleven kinds</li>
  <li>Nobody</li>
  <li>Press play</li>
</ul>`, starter: `.l li:nth-child(3n) {
  ___: #163530;
}
.l li:nth-child(4) {
  color: ___;
  font-weight: 700;
}
.l li + li {
  ___: 3px dotted #5fd3a2;
}
.l li:last-child {
  font-size: 21px;
}`, test: 'return sheet(".l li:nth-child(3n) {\\n  background: #163530;\\n}\\n.l li:nth-child(4) {\\n  color: #5fd3a2;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 3px dotted #5fd3a2;\\n}\\n.l li:last-child {\\n  font-size: 21px;\\n}");', solution: `.l li:nth-child(3n) {
  background: #163530;
}
.l li:nth-child(4) {
  color: #5fd3a2;
  font-weight: 700;
}
.l li + li {
  border-top: 3px dotted #5fd3a2;
}
.l li:last-child {
  font-size: 21px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.l li:nth-child(3n + 1)\`**: ground \`#24262d\`
- **\`.l li:nth-child(-n + 3)\`**: letters \`#e8b04b\`, weight \`700\`
- **\`.l li + li\`**: line above \`1px solid #e8b04b\`
- **\`.l li:first-child\`**: letters \`22px\` big`, hi: `Teen khaali jagah bharo. Plan:

- **\`.l li:nth-child(3n + 1)\`**: zameen \`#24262d\`
- **\`.l li:nth-child(-n + 3)\`**: akshar \`#e8b04b\`, motai \`700\`
- **\`.l li + li\`**: upar line \`1px solid #e8b04b\`
- **\`.l li:first-child\`**: akshar \`22px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Second</li>
  <li>One hand</li>
  <li>shows the hour</li>
  <li>Colour</li>
  <li>shows the light outside</li>
  <li>Nothing</li>
  <li>See the watch</li>
</ul>`, starter: `.l li:nth-child(3n + 1) {
  background: ___;
}
.l li:nth-child(-n + 3) {
  color: #e8b04b;
  font-weight: ___;
}
.l li + li {
  ___: 1px solid #e8b04b;
}
.l li:first-child {
  font-size: 22px;
}`, test: 'return sheet(".l li:nth-child(3n + 1) {\\n  background: #24262d;\\n}\\n.l li:nth-child(-n + 3) {\\n  color: #e8b04b;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 1px solid #e8b04b;\\n}\\n.l li:first-child {\\n  font-size: 22px;\\n}");', solution: `.l li:nth-child(3n + 1) {
  background: #24262d;
}
.l li:nth-child(-n + 3) {
  color: #e8b04b;
  font-weight: 700;
}
.l li + li {
  border-top: 1px solid #e8b04b;
}
.l li:first-child {
  font-size: 22px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.l li:nth-child(-n + 2)\`**: letters \`#3c7a45\`
- **\`.l li + li\`**: line above \`2px dashed #3c7a45\``, hi: `Ye lines abhi baaki hain:

- **\`.l li:nth-child(-n + 2)\`**: akshar \`#3c7a45\`
- **\`.l li + li\`**: upar line \`2px dashed #3c7a45\`` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Workshop 12</li>
  <li>Lamp, new cable</li>
  <li>₹250</li>
  <li>Radio, sound is back</li>
  <li>₹700</li>
  <li>Chair, stops talking</li>
  <li>Bring it in</li>
</ul>`, starter: `.l li:nth-child(even) {
  background: #d9e6d2;
}
.l li:nth-child(-n + 2) {
  font-weight: 700;
}
.l li + li {
}
.l li:last-child {
  font-size: 23px;
}`, test: 'return sheet(".l li:nth-child(even) {\\n  background: #d9e6d2;\\n}\\n.l li:nth-child(-n + 2) {\\n  color: #3c7a45;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 2px dashed #3c7a45;\\n}\\n.l li:last-child {\\n  font-size: 23px;\\n}");', solution: `.l li:nth-child(even) {
  background: #d9e6d2;
}
.l li:nth-child(-n + 2) {
  color: #3c7a45;
  font-weight: 700;
}
.l li + li {
  border-top: 2px dashed #3c7a45;
}
.l li:last-child {
  font-size: 23px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.l li:nth-child(odd)\`**: ground \`#fbefad\`
- **\`.l li:nth-child(n + 5)\`**: weight \`700\`
- **\`.l li:first-child\`**: letters \`24px\` big`, hi: `Ye lines abhi baaki hain:

- **\`.l li:nth-child(odd)\`**: zameen \`#fbefad\`
- **\`.l li:nth-child(n + 5)\`**: motai \`700\`
- **\`.l li:first-child\`**: akshar \`24px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Monsoon Loud</li>
  <li>18:00</li>
  <li>Tin Roof Trio</li>
  <li>19:30</li>
  <li>Farida and the Lifts</li>
  <li>21:00</li>
  <li>Tickets at the gate</li>
</ul>`, starter: `.l li:nth-child(odd) {
}
.l li:nth-child(n + 5) {
  color: #f2c200;
}
.l li + li {
  border-top: 3px dotted #f2c200;
}
.l li:first-child {
}`, test: 'return sheet(".l li:nth-child(odd) {\\n  background: #fbefad;\\n}\\n.l li:nth-child(n + 5) {\\n  color: #f2c200;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 3px dotted #f2c200;\\n}\\n.l li:first-child {\\n  font-size: 24px;\\n}");', solution: `.l li:nth-child(odd) {
  background: #fbefad;
}
.l li:nth-child(n + 5) {
  color: #f2c200;
  font-weight: 700;
}
.l li + li {
  border-top: 3px dotted #f2c200;
}
.l li:first-child {
  font-size: 24px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.l li:nth-child(4)\`**: letters \`#8a35a8\`
- **\`.l li + li\`**: line above \`1px solid #8a35a8\``, hi: `Ye lines abhi baaki hain:

- **\`.l li:nth-child(4)\`**: akshar \`#8a35a8\`
- **\`.l li + li\`**: upar line \`1px solid #8a35a8\`` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Whisker Fest</li>
  <li>14:00</li>
  <li>Sleeping</li>
  <li>15:00</li>
  <li>Looking</li>
  <li>16:00</li>
  <li>Do nothing with us</li>
</ul>`, starter: `.l li:nth-child(3n) {
  background: #e8d6f0;
}
.l li:nth-child(4) {
  font-weight: 700;
}
.l li + li {
}
.l li:last-child {
  font-size: 19px;
}`, test: 'return sheet(".l li:nth-child(3n) {\\n  background: #e8d6f0;\\n}\\n.l li:nth-child(4) {\\n  color: #8a35a8;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 1px solid #8a35a8;\\n}\\n.l li:last-child {\\n  font-size: 19px;\\n}");', solution: `.l li:nth-child(3n) {
  background: #e8d6f0;
}
.l li:nth-child(4) {
  color: #8a35a8;
  font-weight: 700;
}
.l li + li {
  border-top: 1px solid #8a35a8;
}
.l li:last-child {
  font-size: 19px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.l li:nth-child(3n + 1)\`**: ground \`#ffd6df\`
- **\`.l li:nth-child(-n + 3)\`**: weight \`700\`
- **\`.l li:first-child\`**: letters \`20px\` big`, hi: `Ye lines abhi baaki hain:

- **\`.l li:nth-child(3n + 1)\`**: zameen \`#ffd6df\`
- **\`.l li:nth-child(-n + 3)\`**: motai \`700\`
- **\`.l li:first-child\`**: akshar \`20px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Petal</li>
  <li>Serum</li>
  <li>₹890</li>
  <li>Dusk</li>
  <li>₹3,200</li>
  <li>Berry balm</li>
  <li>Bag (1)</li>
</ul>`, starter: `.l li:nth-child(3n + 1) {
}
.l li:nth-child(-n + 3) {
  color: #c92a5f;
}
.l li + li {
  border-top: 2px dashed #c92a5f;
}
.l li:first-child {
}`, test: 'return sheet(".l li:nth-child(3n + 1) {\\n  background: #ffd6df;\\n}\\n.l li:nth-child(-n + 3) {\\n  color: #c92a5f;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 2px dashed #c92a5f;\\n}\\n.l li:first-child {\\n  font-size: 20px;\\n}");', solution: `.l li:nth-child(3n + 1) {
  background: #ffd6df;
}
.l li:nth-child(-n + 3) {
  color: #c92a5f;
  font-weight: 700;
}
.l li + li {
  border-top: 2px dashed #c92a5f;
}
.l li:first-child {
  font-size: 20px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.l li:nth-child(even)\`**: ground \`#24262d\`
- **\`.l li:nth-child(-n + 2)\`**: letters \`#e8b04b\`, weight \`700\`
- **\`.l li + li\`**: line above \`3px dotted #e8b04b\`
- **\`.l li:last-child\`**: letters \`21px\` big`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.l li:nth-child(even)\`**: zameen \`#24262d\`
- **\`.l li:nth-child(-n + 2)\`**: akshar \`#e8b04b\`, motai \`700\`
- **\`.l li + li\`**: upar line \`3px dotted #e8b04b\`
- **\`.l li:last-child\`**: akshar \`21px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Loud and Clear</li>
  <li>Red guitar</li>
  <li>₹31,000</li>
  <li>Studio ears</li>
  <li>₹8,900</li>
  <li>Telephone, rings</li>
  <li>Bag (2)</li>
</ul>`, starter: `.l li:nth-child(even) {
  bacground: #24262d;
}
.l li:nth-child(-n + 2) {
  color: #e8b04b;
  font-weight: 700;
}
.l li + li {
  border-top 3px dotted #e8b04b;
}
.l li:last-child {
  font-size: 21px;
}`, test: 'return sheet(".l li:nth-child(even) {\\n  background: #24262d;\\n}\\n.l li:nth-child(-n + 2) {\\n  color: #e8b04b;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 3px dotted #e8b04b;\\n}\\n.l li:last-child {\\n  font-size: 21px;\\n}");', solution: `.l li:nth-child(even) {
  background: #24262d;
}
.l li:nth-child(-n + 2) {
  color: #e8b04b;
  font-weight: 700;
}
.l li + li {
  border-top: 3px dotted #e8b04b;
}
.l li:last-child {
  font-size: 21px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.l li:nth-child(odd)\`**: ground \`#d5e3ff\`
- **\`.l li:nth-child(n + 5)\`**: letters \`#2459d6\`, weight \`700\`
- **\`.l li + li\`**: line above \`1px solid #2459d6\`
- **\`.l li:first-child\`**: letters \`22px\` big`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.l li:nth-child(odd)\`**: zameen \`#d5e3ff\`
- **\`.l li:nth-child(n + 5)\`**: akshar \`#2459d6\`, motai \`700\`
- **\`.l li + li\`**: upar line \`1px solid #2459d6\`
- **\`.l li:first-child\`**: akshar \`22px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Paperplane</li>
  <li>Reads</li>
  <li>photos and mails</li>
  <li>Sorts</li>
  <li>by house and month</li>
  <li>Warns</li>
  <li>Try it for a month</li>
</ul>`, starter: `.l li:nth-child(odd) {
  background: #d5e3ff;
}
.l li:nth-child(n + 5) {
  color: "#2459d6";
  font-weight: 700;
}
.l li + li {
  border-top: 1px solid #2459d6;
}
.l li:first-child {
  font-size = 22px;
}`, test: 'return sheet(".l li:nth-child(odd) {\\n  background: #d5e3ff;\\n}\\n.l li:nth-child(n + 5) {\\n  color: #2459d6;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 1px solid #2459d6;\\n}\\n.l li:first-child {\\n  font-size: 22px;\\n}");', solution: `.l li:nth-child(odd) {
  background: #d5e3ff;
}
.l li:nth-child(n + 5) {
  color: #2459d6;
  font-weight: 700;
}
.l li + li {
  border-top: 1px solid #2459d6;
}
.l li:first-child {
  font-size: 22px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.l li:nth-child(3n)\`**: ground \`#d9e6d2\`
- **\`.l li:nth-child(4)\`**: letters \`#3c7a45\`, weight \`700\`
- **\`.l li + li\`**: line above \`2px dashed #3c7a45\`
- **\`.l li:last-child\`**: letters \`23px\` big`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.l li:nth-child(3n)\`**: zameen \`#d9e6d2\`
- **\`.l li:nth-child(4)\`**: akshar \`#3c7a45\`, motai \`700\`
- **\`.l li + li\`**: upar line \`2px dashed #3c7a45\`
- **\`.l li:last-child\`**: akshar \`23px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Two Passes</li>
  <li>Nights</li>
  <li>five in houses, one in a tent</li>
  <li>Weight</li>
  <li>your bag travels by mule</li>
  <li>Food</li>
  <li>Next group: 9 October, three places left.</li>
</ul>`, starter: `.l li:nth-child(3n) {
  bacground: #d9e6d2;
}
.l li:nth-child(4) {
  color: #3c7a45;
  font-weight 700;
}
.l li + li {
  border-top: 2px dashed #3c7a45;
}
.l li:last-child {
  font-size: 23px;
}`, test: 'return sheet(".l li:nth-child(3n) {\\n  background: #d9e6d2;\\n}\\n.l li:nth-child(4) {\\n  color: #3c7a45;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 2px dashed #3c7a45;\\n}\\n.l li:last-child {\\n  font-size: 23px;\\n}");', solution: `.l li:nth-child(3n) {
  background: #d9e6d2;
}
.l li:nth-child(4) {
  color: #3c7a45;
  font-weight: 700;
}
.l li + li {
  border-top: 2px dashed #3c7a45;
}
.l li:last-child {
  font-size: 23px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.l li:nth-child(3n + 1)\`**: ground \`#38151f\`
- **\`.l li:nth-child(-n + 3)\`**: letters \`#f0668e\`, weight \`700\`
- **\`.l li + li\`**: line above \`3px dotted #f0668e\`
- **\`.l li:first-child\`**: letters \`24px\` big`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.l li:nth-child(3n + 1)\`**: zameen \`#38151f\`
- **\`.l li:nth-child(-n + 3)\`**: akshar \`#f0668e\`, motai \`700\`
- **\`.l li + li\`**: upar line \`3px dotted #f0668e\`
- **\`.l li:first-child\`**: akshar \`24px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Red Room</li>
  <li>Tue</li>
  <li>open stage, be kind</li>
  <li>Fri</li>
  <li>blues with a lot of rain</li>
  <li>Sat</li>
  <li>Doors open at eight, the band at some point.</li>
</ul>`, starter: `.l li:nth-child(3n + 1) {
  background: #38151f;
}
.l li:nth-child(-n + 3) {
  color: "#f0668e";
  font-weight: 700;
}
.l li + li {
  border-top = 3px dotted #f0668e;
}
.l li:first-child {
  font-size: 24px;
}`, test: 'return sheet(".l li:nth-child(3n + 1) {\\n  background: #38151f;\\n}\\n.l li:nth-child(-n + 3) {\\n  color: #f0668e;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 3px dotted #f0668e;\\n}\\n.l li:first-child {\\n  font-size: 24px;\\n}");', solution: `.l li:nth-child(3n + 1) {
  background: #38151f;
}
.l li:nth-child(-n + 3) {
  color: #f0668e;
  font-weight: 700;
}
.l li + li {
  border-top: 3px dotted #f0668e;
}
.l li:first-child {
  font-size: 24px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.l li:nth-child(even)\`**: ground \`#ffd6df\`
- **\`.l li:nth-child(-n + 2)\`**: letters \`#c92a5f\`, weight \`700\`
- **\`.l li + li\`**: line above \`1px solid #c92a5f\`
- **\`.l li:last-child\`**: letters \`19px\` big`, hi: `Sab likho:

- **\`.l li:nth-child(even)\`**: zameen \`#ffd6df\`
- **\`.l li:nth-child(-n + 2)\`**: akshar \`#c92a5f\`, motai \`700\`
- **\`.l li + li\`**: upar line \`1px solid #c92a5f\`
- **\`.l li:last-child\`**: akshar \`19px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Small Red Things</li>
  <li>Pick them before nine</li>
  <li>the sun takes the sugar</li>
  <li>Do not stack them</li>
  <li>they remember it</li>
  <li>Eat the ugly ones first</li>
  <li>Never wash them before the photo.</li>
</ul>`, starter: '', test: 'return sheet(".l li:nth-child(even) {\\n  background: #ffd6df;\\n}\\n.l li:nth-child(-n + 2) {\\n  color: #c92a5f;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 1px solid #c92a5f;\\n}\\n.l li:last-child {\\n  font-size: 19px;\\n}");', solution: `.l li:nth-child(even) {
  background: #ffd6df;
}
.l li:nth-child(-n + 2) {
  color: #c92a5f;
  font-weight: 700;
}
.l li + li {
  border-top: 1px solid #c92a5f;
}
.l li:last-child {
  font-size: 19px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.l li:nth-child(odd)\`**: ground \`#d5e3ff\`
- **\`.l li:nth-child(n + 5)\`**: letters \`#2459d6\`, weight \`700\`
- **\`.l li + li\`**: line above \`2px dashed #2459d6\`
- **\`.l li:first-child\`**: letters \`20px\` big`, hi: `Sab likho:

- **\`.l li:nth-child(odd)\`**: zameen \`#d5e3ff\`
- **\`.l li:nth-child(n + 5)\`**: akshar \`#2459d6\`, motai \`700\`
- **\`.l li + li\`**: upar line \`2px dashed #2459d6\`
- **\`.l li:first-child\`**: akshar \`20px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Kite</li>
  <li>14</li>
  <li>things done this week</li>
  <li>2 h</li>
  <li>saved each day</li>
  <li>0</li>
  <li>Start free</li>
</ul>`, starter: '', test: 'return sheet(".l li:nth-child(odd) {\\n  background: #d5e3ff;\\n}\\n.l li:nth-child(n + 5) {\\n  color: #2459d6;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 2px dashed #2459d6;\\n}\\n.l li:first-child {\\n  font-size: 20px;\\n}");', solution: `.l li:nth-child(odd) {
  background: #d5e3ff;
}
.l li:nth-child(n + 5) {
  color: #2459d6;
  font-weight: 700;
}
.l li + li {
  border-top: 2px dashed #2459d6;
}
.l li:first-child {
  font-size: 20px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.l li:nth-child(3n)\`**: ground \`#d9e6d2\`
- **\`.l li:nth-child(4)\`**: letters \`#3c7a45\`, weight \`700\`
- **\`.l li + li\`**: line above \`3px dotted #3c7a45\`
- **\`.l li:last-child\`**: letters \`21px\` big`, hi: `Sab likho:

- **\`.l li:nth-child(3n)\`**: zameen \`#d9e6d2\`
- **\`.l li:nth-child(4)\`**: akshar \`#3c7a45\`, motai \`700\`
- **\`.l li + li\`**: upar line \`3px dotted #3c7a45\`
- **\`.l li:last-child\`**: akshar \`21px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Leaf</li>
  <li>Search</li>
  <li>finds half a word</li>
  <li>Print</li>
  <li>gives you a book</li>
  <li>Yours</li>
  <li>Plant the first</li>
</ul>`, starter: '', test: 'return sheet(".l li:nth-child(3n) {\\n  background: #d9e6d2;\\n}\\n.l li:nth-child(4) {\\n  color: #3c7a45;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 3px dotted #3c7a45;\\n}\\n.l li:last-child {\\n  font-size: 21px;\\n}");', solution: `.l li:nth-child(3n) {
  background: #d9e6d2;
}
.l li:nth-child(4) {
  color: #3c7a45;
  font-weight: 700;
}
.l li + li {
  border-top: 3px dotted #3c7a45;
}
.l li:last-child {
  font-size: 21px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.l li:nth-child(3n + 1)\`**: ground \`#ffd6df\`
- **\`.l li:nth-child(-n + 3)\`**: letters \`#c92a5f\`, weight \`700\`
- **\`.l li + li\`**: line above \`1px solid #c92a5f\`
- **\`.l li:first-child\`**: letters \`22px\` big`, hi: `Sab likho:

- **\`.l li:nth-child(3n + 1)\`**: zameen \`#ffd6df\`
- **\`.l li:nth-child(-n + 3)\`**: akshar \`#c92a5f\`, motai \`700\`
- **\`.l li + li\`**: upar line \`1px solid #c92a5f\`
- **\`.l li:first-child\`**: akshar \`22px\` bade` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>CALL YOUR MOTHER</li>
  <li>Reminder one</li>
  <li>friendly</li>
  <li>Reminder two</li>
  <li>less friendly</li>
  <li>Reminder three</li>
  <li>I promise</li>
</ul>`, starter: '', test: 'return sheet(".l li:nth-child(3n + 1) {\\n  background: #ffd6df;\\n}\\n.l li:nth-child(-n + 3) {\\n  color: #c92a5f;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 1px solid #c92a5f;\\n}\\n.l li:first-child {\\n  font-size: 22px;\\n}");', solution: `.l li:nth-child(3n + 1) {
  background: #ffd6df;
}
.l li:nth-child(-n + 3) {
  color: #c92a5f;
  font-weight: 700;
}
.l li + li {
  border-top: 1px solid #c92a5f;
}
.l li:first-child {
  font-size: 22px;
}`, hint: { en: 'Properties: `background`, `color`, `font-weight`, `border-top`, `font-size`', hi: 'Ye properties lagengi: `background`, `color`, `font-weight`, `border-top`, `font-size`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.l li:nth-child(even)\`, \`.l li:nth-child(-n + 2)\`, \`.l li + li\`, \`.l li:last-child\`

The numbers and colours, not in order: \`#3c7a45\`, \`#d9e6d2\`, \`23px\`, \`2px dashed #3c7a45\`, \`700\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.l li:nth-child(even)\`, \`.l li:nth-child(-n + 2)\`, \`.l li + li\`, \`.l li:last-child\`

Number aur rang, bina kram ke: \`#3c7a45\`, \`#d9e6d2\`, \`23px\`, \`2px dashed #3c7a45\`, \`700\`` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>FREE TEA</li>
  <li>Since</li>
  <li>2019</li>
  <li>Cups given</li>
  <li>61,000</li>
  <li>Cups stolen</li>
  <li>Sit down</li>
</ul>`, starter: '', test: 'return sheet(".l li:nth-child(even) {\\n  background: #d9e6d2;\\n}\\n.l li:nth-child(-n + 2) {\\n  color: #3c7a45;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 2px dashed #3c7a45;\\n}\\n.l li:last-child {\\n  font-size: 23px;\\n}");', solution: `.l li:nth-child(even) {
  background: #d9e6d2;
}
.l li:nth-child(-n + 2) {
  color: #3c7a45;
  font-weight: 700;
}
.l li + li {
  border-top: 2px dashed #3c7a45;
}
.l li:last-child {
  font-size: 23px;
}`, hint: { en: 'First step: **`.l li:nth-child(even)`**: ground `#d9e6d2`', hi: 'Pehla kadam: **`.l li:nth-child(even)`**: zameen `#d9e6d2`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.l li:nth-child(odd)\`, \`.l li:nth-child(n + 5)\`, \`.l li + li\`, \`.l li:first-child\`

The numbers and colours, not in order: \`#1f2450\`, \`#8ea2ff\`, \`24px\`, \`3px dotted #8ea2ff\`, \`700\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.l li:nth-child(odd)\`, \`.l li:nth-child(n + 5)\`, \`.l li + li\`, \`.l li:first-child\`

Number aur rang, bina kram ke: \`#1f2450\`, \`#8ea2ff\`, \`24px\`, \`3px dotted #8ea2ff\`, \`700\`` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Backstage</li>
  <li>Songs</li>
  <li>34, nine of them ready</li>
  <li>Next</li>
  <li>Friday, Red Room</li>
  <li>Van</li>
  <li>Bring the band</li>
</ul>`, starter: '', test: 'return sheet(".l li:nth-child(odd) {\\n  background: #1f2450;\\n}\\n.l li:nth-child(n + 5) {\\n  color: #8ea2ff;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 3px dotted #8ea2ff;\\n}\\n.l li:first-child {\\n  font-size: 24px;\\n}");', solution: `.l li:nth-child(odd) {
  background: #1f2450;
}
.l li:nth-child(n + 5) {
  color: #8ea2ff;
  font-weight: 700;
}
.l li + li {
  border-top: 3px dotted #8ea2ff;
}
.l li:first-child {
  font-size: 24px;
}`, hint: { en: 'First step: **`.l li:nth-child(odd)`**: ground `#1f2450`', hi: 'Pehla kadam: **`.l li:nth-child(odd)`**: zameen `#1f2450`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.l li:nth-child(3n)\`, \`.l li:nth-child(4)\`, \`.l li + li\`, \`.l li:last-child\`

The numbers and colours, not in order: \`#24262d\`, \`#e8b04b\`, \`19px\`, \`1px solid #e8b04b\`, \`700\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.l li:nth-child(3n)\`, \`.l li:nth-child(4)\`, \`.l li + li\`, \`.l li:last-child\`

Number aur rang, bina kram ke: \`#24262d\`, \`#e8b04b\`, \`19px\`, \`1px solid #e8b04b\`, \`700\`` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Night Shift</li>
  <li>Double, no talk</li>
  <li>₹90</li>
  <li>Long, with a biscuit</li>
  <li>₹120</li>
  <li>Tea for the brave</li>
  <li>Come by</li>
</ul>`, starter: '', test: 'return sheet(".l li:nth-child(3n) {\\n  background: #24262d;\\n}\\n.l li:nth-child(4) {\\n  color: #e8b04b;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 1px solid #e8b04b;\\n}\\n.l li:last-child {\\n  font-size: 19px;\\n}");', solution: `.l li:nth-child(3n) {
  background: #24262d;
}
.l li:nth-child(4) {
  color: #e8b04b;
  font-weight: 700;
}
.l li + li {
  border-top: 1px solid #e8b04b;
}
.l li:last-child {
  font-size: 19px;
}`, hint: { en: 'First step: **`.l li:nth-child(3n)`**: ground `#24262d`', hi: 'Pehla kadam: **`.l li:nth-child(3n)`**: zameen `#24262d`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.l li:nth-child(3n + 1)\`, \`.l li:nth-child(-n + 3)\`, \`.l li + li\`, \`.l li:first-child\`

The numbers and colours, not in order: \`#b34a25\`, \`#f2d8ca\`, \`20px\`, \`2px dashed #b34a25\`, \`700\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.l li:nth-child(3n + 1)\`, \`.l li:nth-child(-n + 3)\`, \`.l li + li\`, \`.l li:first-child\`

Number aur rang, bina kram ke: \`#b34a25\`, \`#f2d8ca\`, \`20px\`, \`2px dashed #b34a25\`, \`700\`` }, html: `<style data-cs>
@layer base {
  .l {
    max-width: 320px;
    margin: 0;
    padding: 0;
    list-style: none;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .l li {
    padding: 10px 14px;
  }
}
</style>
<ul class="l">
  <li>Photo Kiosk</li>
  <li>Black and white</li>
  <li>₹380</li>
  <li>Colour</li>
  <li>₹450</li>
  <li>Found in a drawer</li>
  <li>Leave a film</li>
</ul>`, starter: '', test: 'return sheet(".l li:nth-child(3n + 1) {\\n  background: #f2d8ca;\\n}\\n.l li:nth-child(-n + 3) {\\n  color: #b34a25;\\n  font-weight: 700;\\n}\\n.l li + li {\\n  border-top: 2px dashed #b34a25;\\n}\\n.l li:first-child {\\n  font-size: 20px;\\n}");', solution: `.l li:nth-child(3n + 1) {
  background: #f2d8ca;
}
.l li:nth-child(-n + 3) {
  color: #b34a25;
  font-weight: 700;
}
.l li + li {
  border-top: 2px dashed #b34a25;
}
.l li:first-child {
  font-size: 20px;
}`, hint: { en: 'First step: **`.l li:nth-child(3n + 1)`**: ground `#f2d8ca`', hi: 'Pehla kadam: **`.l li:nth-child(3n + 1)`**: zameen `#f2d8ca`' } } },
  ],
};
