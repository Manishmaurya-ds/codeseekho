export default {
  id: 'css-master-has',
  title: { en: 'Master: Parents that look at their children', hi: 'Master: Parents jo bachchon ko dekhen' },
  blocks: [
    { en: '`label:has(:checked)` is a label whose box is ticked. `form:has(:invalid)` a form with a mistake, `figure:has(figcaption)` one with a caption. Finally CSS can look upwards.', hi: '`label:has(:checked)` wo label jiska box tick hai. `form:has(:invalid)` galti wala form, `figure:has(figcaption)` caption wala. CSS ab upar bhi dekh sakti hai.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.s label:has(:checked) {
  outline: 3px solid #b34a25;
}
.s:has(label:first-child :checked) p {
  color: #b34a25;
  font-size: 41px;
}
.s label:not(:has(:checked)) {
  opacity: 0.6;
}`, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a" checked> Week 1</label>
    <label>
      <input type="checkbox" name="a"> Week 6</label>
      <label>
        <input type="checkbox" name="a"> Week 12</label>
        <p>Join on Thursday</p>
      </div>` },
    { how: { en: `- **\`.s label:has(:checked)\`**: \`outline: 3px solid #b34a25\`
- **\`.s:has(label:first-child :checked) p\`**: letters \`#b34a25\`, letters \`41px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.6\``, hi: `- **\`.s label:has(:checked)\`**: \`outline: 3px solid #b34a25\`
- **\`.s:has(label:first-child :checked) p\`**: akshar \`#b34a25\`, akshar \`41px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.6\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s label:has(:checked)\`**: ground \`#d7261b\`, letters \`#ffffff\`
- **\`.s:has(label:first-child :checked) p\`**: letters \`#d7261b\`, letters \`20px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.5\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.s label:has(:checked)\`**: zameen \`#d7261b\`, akshar \`#ffffff\`
- **\`.s:has(label:first-child :checked) p\`**: akshar \`#d7261b\`, akshar \`20px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.5\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a" checked> The engine started at the first try</label>
    <label>
      <input type="radio" name="a"> The seats still smell of 1987</label>
      <label>
        <input type="radio" name="a"> The owner does not sell</label>
        <p>He sold the house and kept the garage.</p>
      </div>`, starter: `.s label:has(:checked) {
  background: #d7261b;
  ___: #ffffff;
}
.s:has(label:first-child :checked) p {
  color: ___;
  font-size: 20px;
}
.s label:not(:has(:checked)) {
  ___: 0.5;
}`, test: 'return sheet(".s label:has(:checked) {\\n  background: #d7261b;\\n  color: #ffffff;\\n}\\n.s:has(label:first-child :checked) p {\\n  color: #d7261b;\\n  font-size: 20px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.5;\\n}");', solution: `.s label:has(:checked) {
  background: #d7261b;
  color: #ffffff;
}
.s:has(label:first-child :checked) p {
  color: #d7261b;
  font-size: 20px;
}
.s label:not(:has(:checked)) {
  opacity: 0.5;
}`, hint: { en: 'Properties: `background`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `background`, `color`, `font-size`, `opacity`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s label:has(:checked)\`**: \`outline: 3px solid #8a35a8\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: letters \`#8a35a8\`, letters \`21px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.6\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.s label:has(:checked)\`**: \`outline: 3px solid #8a35a8\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: akshar \`#8a35a8\`, akshar \`21px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.6\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a"> The smallest one belonged to a doctor</label>
    <label>
      <input type="checkbox" name="a" checked> The heaviest one fell from a roof</label>
      <label>
        <input type="checkbox" name="a"> The best one is empty</label>
        <p>Film makes you honest: you have twelve tries.</p>
      </div>`, starter: `.s label:has(:checked) {
  ___: 3px solid #8a35a8;
}
.s:has(label:nth-child(2) :checked) p {
  color: ___;
  font-size: 21px;
}
.s label:not(:has(:checked)) {
  opacity: ___;
}`, test: 'return sheet(".s label:has(:checked) {\\n  outline: 3px solid #8a35a8;\\n}\\n.s:has(label:nth-child(2) :checked) p {\\n  color: #8a35a8;\\n  font-size: 21px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.6;\\n}");', solution: `.s label:has(:checked) {
  outline: 3px solid #8a35a8;
}
.s:has(label:nth-child(2) :checked) p {
  color: #8a35a8;
  font-size: 21px;
}
.s label:not(:has(:checked)) {
  opacity: 0.6;
}`, hint: { en: 'Properties: `outline`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `outline`, `color`, `font-size`, `opacity`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s label:has(:checked)\`**: border colour \`#d9531e\`, weight \`700\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: letters \`#d9531e\`, letters \`22px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.7\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.s label:has(:checked)\`**: border ka rang \`#d9531e\`, motai \`700\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: akshar \`#d9531e\`, akshar \`22px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.7\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a"> 06:10</label>
    <label>
      <input type="radio" name="a"> 72%</label>
      <label>
        <input type="radio" name="a" checked> 4 folds</label>
        <p>Bake tomorrow</p>
      </div>`, starter: `.s label:has(:checked) {
  ___: #d9531e;
  font-weight: ___;
}
.s:has(label:nth-child(3) :checked) p {
  color: #d9531e;
  ___: 22px;
}
.s label:not(:has(:checked)) {
  opacity: 0.7;
}`, test: 'return sheet(".s label:has(:checked) {\\n  border-color: #d9531e;\\n  font-weight: 700;\\n}\\n.s:has(label:nth-child(3) :checked) p {\\n  color: #d9531e;\\n  font-size: 22px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.7;\\n}");', solution: `.s label:has(:checked) {
  border-color: #d9531e;
  font-weight: 700;
}
.s:has(label:nth-child(3) :checked) p {
  color: #d9531e;
  font-size: 22px;
}
.s label:not(:has(:checked)) {
  opacity: 0.7;
}`, hint: { en: 'Properties: `border-color`, `font-weight`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `border-color`, `font-weight`, `color`, `font-size`, `opacity`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s label:has(:checked)\`**: ground \`#fbefad\`, distance between the letters \`1px\`
- **\`.s:has(label:first-child :checked) p\`**: letters \`#f2c200\`, letters \`23px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.8\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.s label:has(:checked)\`**: zameen \`#fbefad\`, aksharon ke beech \`1px\`
- **\`.s:has(label:first-child :checked) p\`**: akshar \`#f2c200\`, akshar \`23px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.8\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a" checked> Monday</label>
    <label>
      <input type="checkbox" name="a"> Tuesday</label>
      <label>
        <input type="checkbox" name="a"> Friday</label>
        <p>I come on Monday</p>
      </div>`, starter: `.s label:has(:checked) {
  background: ___;
  letter-spacing: 1px;
}
.s:has(label:first-child :checked) p {
  color: ___;
  ___: 23px;
}
.s label:not(:has(:checked)) {
  opacity: 0.8;
}`, test: 'return sheet(".s label:has(:checked) {\\n  background: #fbefad;\\n  letter-spacing: 1px;\\n}\\n.s:has(label:first-child :checked) p {\\n  color: #f2c200;\\n  font-size: 23px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.8;\\n}");', solution: `.s label:has(:checked) {
  background: #fbefad;
  letter-spacing: 1px;
}
.s:has(label:first-child :checked) p {
  color: #f2c200;
  font-size: 23px;
}
.s label:not(:has(:checked)) {
  opacity: 0.8;
}`, hint: { en: 'Properties: `background`, `letter-spacing`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `background`, `letter-spacing`, `color`, `font-size`, `opacity`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s label:has(:checked)\`**: letters \`#ffffff\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: letters \`24px\` big`, hi: `Ye lines abhi baaki hain:

- **\`.s label:has(:checked)\`**: akshar \`#ffffff\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: akshar \`24px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a"> Rule 1</label>
    <label>
      <input type="radio" name="a" checked> Rule 2</label>
      <label>
        <input type="radio" name="a"> Rule 3</label>
        <p>Send a bug</p>
      </div>`, starter: `.s label:has(:checked) {
  background: #2459d6;
}
.s:has(label:nth-child(2) :checked) p {
  color: #2459d6;
}
.s label:not(:has(:checked)) {
  opacity: 0.5;
}`, test: 'return sheet(".s label:has(:checked) {\\n  background: #2459d6;\\n  color: #ffffff;\\n}\\n.s:has(label:nth-child(2) :checked) p {\\n  color: #2459d6;\\n  font-size: 24px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.5;\\n}");', solution: `.s label:has(:checked) {
  background: #2459d6;
  color: #ffffff;
}
.s:has(label:nth-child(2) :checked) p {
  color: #2459d6;
  font-size: 24px;
}
.s label:not(:has(:checked)) {
  opacity: 0.5;
}`, hint: { en: 'Properties: `background`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `background`, `color`, `font-size`, `opacity`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s label:has(:checked)\`**: \`outline: 3px solid #e8b04b\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: letters \`25px\` big`, hi: `Ye lines abhi baaki hain:

- **\`.s label:has(:checked)\`**: \`outline: 3px solid #e8b04b\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: akshar \`25px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a"> Light</label>
    <label>
      <input type="checkbox" name="a"> Heat</label>
      <label>
        <input type="checkbox" name="a" checked> Quiet</label>
        <p>See how it works</p>
      </div>`, starter: `.s label:has(:checked) {
}
.s:has(label:nth-child(3) :checked) p {
  color: #e8b04b;
}
.s label:not(:has(:checked)) {
  opacity: 0.6;
}`, test: 'return sheet(".s label:has(:checked) {\\n  outline: 3px solid #e8b04b;\\n}\\n.s:has(label:nth-child(3) :checked) p {\\n  color: #e8b04b;\\n  font-size: 25px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.6;\\n}");', solution: `.s label:has(:checked) {
  outline: 3px solid #e8b04b;
}
.s:has(label:nth-child(3) :checked) p {
  color: #e8b04b;
  font-size: 25px;
}
.s label:not(:has(:checked)) {
  opacity: 0.6;
}`, hint: { en: 'Properties: `outline`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `outline`, `color`, `font-size`, `opacity`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s label:has(:checked)\`**: weight \`700\`
- **\`.s:has(label:first-child :checked) p\`**: letters \`26px\` big`, hi: `Ye lines abhi baaki hain:

- **\`.s label:has(:checked)\`**: motai \`700\`
- **\`.s:has(label:first-child :checked) p\`**: akshar \`26px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a" checked> Live</label>
    <label>
      <input type="radio" name="a"> 400 km</label>
      <label>
        <input type="radio" name="a"> 6 h</label>
        <p>Take a seat</p>
      </div>`, starter: `.s label:has(:checked) {
  border-color: #2459d6;
}
.s:has(label:first-child :checked) p {
  color: #2459d6;
}
.s label:not(:has(:checked)) {
  opacity: 0.7;
}`, test: 'return sheet(".s label:has(:checked) {\\n  border-color: #2459d6;\\n  font-weight: 700;\\n}\\n.s:has(label:first-child :checked) p {\\n  color: #2459d6;\\n  font-size: 26px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.7;\\n}");', solution: `.s label:has(:checked) {
  border-color: #2459d6;
  font-weight: 700;
}
.s:has(label:first-child :checked) p {
  color: #2459d6;
  font-size: 26px;
}
.s label:not(:has(:checked)) {
  opacity: 0.7;
}`, hint: { en: 'Properties: `border-color`, `font-weight`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `border-color`, `font-weight`, `color`, `font-size`, `opacity`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s label:has(:checked)\`**: ground \`#cfe7f2\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: letters \`#0f7ea8\`
- **\`.s label:not(:has(:checked))\`**: opacity \`0.8\``, hi: `Ye lines abhi baaki hain:

- **\`.s label:has(:checked)\`**: zameen \`#cfe7f2\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: akshar \`#0f7ea8\`
- **\`.s label:not(:has(:checked))\`**: opacity \`0.8\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a"> Rowing boat, two hours</label>
    <label>
      <input type="checkbox" name="a" checked> Sail, half a day</label>
      <label>
        <input type="checkbox" name="a"> Captain who knows jokes</label>
        <p>Reserve a boat</p>
      </div>`, starter: `.s label:has(:checked) {
  letter-spacing: 1px;
}
.s:has(label:nth-child(2) :checked) p {
  font-size: 27px;
}
.s label:not(:has(:checked)) {
}`, test: 'return sheet(".s label:has(:checked) {\\n  background: #cfe7f2;\\n  letter-spacing: 1px;\\n}\\n.s:has(label:nth-child(2) :checked) p {\\n  color: #0f7ea8;\\n  font-size: 27px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.8;\\n}");', solution: `.s label:has(:checked) {
  background: #cfe7f2;
  letter-spacing: 1px;
}
.s:has(label:nth-child(2) :checked) p {
  color: #0f7ea8;
  font-size: 27px;
}
.s label:not(:has(:checked)) {
  opacity: 0.8;
}`, hint: { en: 'Properties: `background`, `letter-spacing`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `background`, `letter-spacing`, `color`, `font-size`, `opacity`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s label:has(:checked)\`**: ground \`#c92a5f\`, letters \`#ffffff\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: letters \`#c92a5f\`, letters \`28px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.5\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s label:has(:checked)\`**: zameen \`#c92a5f\`, akshar \`#ffffff\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: akshar \`#c92a5f\`, akshar \`28px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.5\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a"> Fri</label>
    <label>
      <input type="radio" name="a"> Sat</label>
      <label>
        <input type="radio" name="a" checked> Sun</label>
        <p>Come and dance</p>
      </div>`, starter: `.s label:has(:checked) {
  bacground: #c92a5f;
  color: #ffffff;
}
.s:has(label:nth-child(3) :checked) p {
  color: #c92a5f;
  font-size 28px;
}
.s label:not(:has(:checked)) {
  opacity: 0.5;
}`, test: 'return sheet(".s label:has(:checked) {\\n  background: #c92a5f;\\n  color: #ffffff;\\n}\\n.s:has(label:nth-child(3) :checked) p {\\n  color: #c92a5f;\\n  font-size: 28px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.5;\\n}");', solution: `.s label:has(:checked) {
  background: #c92a5f;
  color: #ffffff;
}
.s:has(label:nth-child(3) :checked) p {
  color: #c92a5f;
  font-size: 28px;
}
.s label:not(:has(:checked)) {
  opacity: 0.5;
}`, hint: { en: 'Properties: `background`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `background`, `color`, `font-size`, `opacity`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s label:has(:checked)\`**: \`outline: 3px solid #d7261b\`
- **\`.s:has(label:first-child :checked) p\`**: letters \`#d7261b\`, letters \`29px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.6\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s label:has(:checked)\`**: \`outline: 3px solid #d7261b\`
- **\`.s:has(label:first-child :checked) p\`**: akshar \`#d7261b\`, akshar \`29px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.6\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a" checked> 21:00</label>
    <label>
      <input type="checkbox" name="a"> 21:30</label>
      <label>
        <input type="checkbox" name="a"> 23:00</label>
        <p>Run with us</p>
      </div>`, starter: `.s label:has(:checked) {
  outline: 3px solid #d7261b;
}
.s:has(label:first-child :checked) p {
  color = #d7261b;
  font-size: 29px;
}
.s label:not(:has(:checked)) {
  opacity: "0.6";
}`, test: 'return sheet(".s label:has(:checked) {\\n  outline: 3px solid #d7261b;\\n}\\n.s:has(label:first-child :checked) p {\\n  color: #d7261b;\\n  font-size: 29px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.6;\\n}");', solution: `.s label:has(:checked) {
  outline: 3px solid #d7261b;
}
.s:has(label:first-child :checked) p {
  color: #d7261b;
  font-size: 29px;
}
.s label:not(:has(:checked)) {
  opacity: 0.6;
}`, hint: { en: 'Properties: `outline`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `outline`, `color`, `font-size`, `opacity`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s label:has(:checked)\`**: border colour \`#2459d6\`, weight \`700\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: letters \`#2459d6\`, letters \`30px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.7\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s label:has(:checked)\`**: border ka rang \`#2459d6\`, motai \`700\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: akshar \`#2459d6\`, akshar \`30px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.7\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a"> Headphones</label>
    <label>
      <input type="radio" name="a" checked> Laptop</label>
      <label>
        <input type="radio" name="a"> Two cameras</label>
        <p>Bag (3)</p>
      </div>`, starter: `.s label:has(:checked) {
  borer-color: #2459d6;
  font-weight: 700;
}
.s:has(label:nth-child(2) :checked) p {
  color #2459d6;
  font-size: 30px;
}
.s label:not(:has(:checked)) {
  opacity: 0.7;
}`, test: 'return sheet(".s label:has(:checked) {\\n  border-color: #2459d6;\\n  font-weight: 700;\\n}\\n.s:has(label:nth-child(2) :checked) p {\\n  color: #2459d6;\\n  font-size: 30px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.7;\\n}");', solution: `.s label:has(:checked) {
  border-color: #2459d6;
  font-weight: 700;
}
.s:has(label:nth-child(2) :checked) p {
  color: #2459d6;
  font-size: 30px;
}
.s label:not(:has(:checked)) {
  opacity: 0.7;
}`, hint: { en: 'Properties: `border-color`, `font-weight`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `border-color`, `font-weight`, `color`, `font-size`, `opacity`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s label:has(:checked)\`**: ground \`#cfe7f2\`, distance between the letters \`1px\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: letters \`#0f7ea8\`, letters \`31px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.8\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s label:has(:checked)\`**: zameen \`#cfe7f2\`, aksharon ke beech \`1px\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: akshar \`#0f7ea8\`, akshar \`31px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.8\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a"> Warm</label>
    <label>
      <input type="checkbox" name="a"> Safe</label>
      <label>
        <input type="checkbox" name="a" checked> Short</label>
        <p>Reserve a morning</p>
      </div>`, starter: `.s label:has(:checked) {
  background: #cfe7f2;
  letter-spacing: "1px";
}
.s:has(label:nth-child(3) :checked) p {
  color: #0f7ea8;
  font-size = 31px;
}
.s label:not(:has(:checked)) {
  opacity: 0.8;
}`, test: 'return sheet(".s label:has(:checked) {\\n  background: #cfe7f2;\\n  letter-spacing: 1px;\\n}\\n.s:has(label:nth-child(3) :checked) p {\\n  color: #0f7ea8;\\n  font-size: 31px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.8;\\n}");', solution: `.s label:has(:checked) {
  background: #cfe7f2;
  letter-spacing: 1px;
}
.s:has(label:nth-child(3) :checked) p {
  color: #0f7ea8;
  font-size: 31px;
}
.s label:not(:has(:checked)) {
  opacity: 0.8;
}`, hint: { en: 'Properties: `background`, `letter-spacing`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `background`, `letter-spacing`, `color`, `font-size`, `opacity`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.s label:has(:checked)\`**: ground \`#b34a25\`, letters \`#ffffff\`
- **\`.s:has(label:first-child :checked) p\`**: letters \`#b34a25\`, letters \`32px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.5\``, hi: `Sab likho:

- **\`.s label:has(:checked)\`**: zameen \`#b34a25\`, akshar \`#ffffff\`
- **\`.s:has(label:first-child :checked) p\`**: akshar \`#b34a25\`, akshar \`32px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.5\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a" checked> Week 1</label>
    <label>
      <input type="radio" name="a"> Week 6</label>
      <label>
        <input type="radio" name="a"> Week 12</label>
        <p>Join on Thursday</p>
      </div>`, starter: '', test: 'return sheet(".s label:has(:checked) {\\n  background: #b34a25;\\n  color: #ffffff;\\n}\\n.s:has(label:first-child :checked) p {\\n  color: #b34a25;\\n  font-size: 32px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.5;\\n}");', solution: `.s label:has(:checked) {
  background: #b34a25;
  color: #ffffff;
}
.s:has(label:first-child :checked) p {
  color: #b34a25;
  font-size: 32px;
}
.s label:not(:has(:checked)) {
  opacity: 0.5;
}`, hint: { en: 'Properties: `background`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `background`, `color`, `font-size`, `opacity`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.s label:has(:checked)\`**: \`outline: 3px solid #d7261b\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: letters \`#d7261b\`, letters \`33px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.6\``, hi: `Sab likho:

- **\`.s label:has(:checked)\`**: \`outline: 3px solid #d7261b\`
- **\`.s:has(label:nth-child(2) :checked) p\`**: akshar \`#d7261b\`, akshar \`33px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.6\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a"> Roofs</label>
    <label>
      <input type="checkbox" name="a" checked> Signs</label>
      <label>
        <input type="checkbox" name="a"> Trees</label>
        <p>Every Sunday at eight, at the old post office.</p>
      </div>`, starter: '', test: 'return sheet(".s label:has(:checked) {\\n  outline: 3px solid #d7261b;\\n}\\n.s:has(label:nth-child(2) :checked) p {\\n  color: #d7261b;\\n  font-size: 33px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.6;\\n}");', solution: `.s label:has(:checked) {
  outline: 3px solid #d7261b;
}
.s:has(label:nth-child(2) :checked) p {
  color: #d7261b;
  font-size: 33px;
}
.s label:not(:has(:checked)) {
  opacity: 0.6;
}`, hint: { en: 'Properties: `outline`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `outline`, `color`, `font-size`, `opacity`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.s label:has(:checked)\`**: border colour \`#4a5f7d\`, weight \`700\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: letters \`#4a5f7d\`, letters \`34px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.7\``, hi: `Sab likho:

- **\`.s label:has(:checked)\`**: border ka rang \`#4a5f7d\`, motai \`700\`
- **\`.s:has(label:nth-child(3) :checked) p\`**: akshar \`#4a5f7d\`, akshar \`34px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.7\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a"> Since 1931</label>
    <label>
      <input type="radio" name="a"> Instruments</label>
      <label>
        <input type="radio" name="a" checked> View</label>
        <p>Visitors on Saturdays, if they can find us.</p>
      </div>`, starter: '', test: 'return sheet(".s label:has(:checked) {\\n  border-color: #4a5f7d;\\n  font-weight: 700;\\n}\\n.s:has(label:nth-child(3) :checked) p {\\n  color: #4a5f7d;\\n  font-size: 34px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.7;\\n}");', solution: `.s label:has(:checked) {
  border-color: #4a5f7d;
  font-weight: 700;
}
.s:has(label:nth-child(3) :checked) p {
  color: #4a5f7d;
  font-size: 34px;
}
.s label:not(:has(:checked)) {
  opacity: 0.7;
}`, hint: { en: 'Properties: `border-color`, `font-weight`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `border-color`, `font-weight`, `color`, `font-size`, `opacity`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.s label:has(:checked)\`**: ground \`#dde2e9\`, distance between the letters \`1px\`
- **\`.s:has(label:first-child :checked) p\`**: letters \`#4a5f7d\`, letters \`35px\` big
- **\`.s label:not(:has(:checked))\`**: opacity \`0.8\``, hi: `Sab likho:

- **\`.s label:has(:checked)\`**: zameen \`#dde2e9\`, aksharon ke beech \`1px\`
- **\`.s:has(label:first-child :checked) p\`**: akshar \`#4a5f7d\`, akshar \`35px\` bade
- **\`.s label:not(:has(:checked))\`**: opacity \`0.8\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a" checked> The number is known by nine people</label>
    <label>
      <input type="checkbox" name="a"> It is never a wrong number</label>
      <label>
        <input type="checkbox" name="a"> The bill is paid in cash</label>
        <p>Somebody always picks up.</p>
      </div>`, starter: '', test: 'return sheet(".s label:has(:checked) {\\n  background: #dde2e9;\\n  letter-spacing: 1px;\\n}\\n.s:has(label:first-child :checked) p {\\n  color: #4a5f7d;\\n  font-size: 35px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.8;\\n}");', solution: `.s label:has(:checked) {
  background: #dde2e9;
  letter-spacing: 1px;
}
.s:has(label:first-child :checked) p {
  color: #4a5f7d;
  font-size: 35px;
}
.s label:not(:has(:checked)) {
  opacity: 0.8;
}`, hint: { en: 'Properties: `background`, `letter-spacing`, `color`, `font-size`, `opacity`', hi: 'Ye properties lagengi: `background`, `letter-spacing`, `color`, `font-size`, `opacity`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s label:has(:checked)\`, \`.s:has(label:nth-child(2) :checked) p\`, \`.s label:not(:has(:checked))\`

The numbers and colours, not in order: \`#0f7f69\`, \`#ffffff\`, \`0.5\`, \`36px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s label:has(:checked)\`, \`.s:has(label:nth-child(2) :checked) p\`, \`.s label:not(:has(:checked))\`

Number aur rang, bina kram ke: \`#0f7f69\`, \`#ffffff\`, \`0.5\`, \`36px\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a"> 9 meals</label>
    <label>
      <input type="radio" name="a" checked> 1 list</label>
      <label>
        <input type="radio" name="a"> ₹1,900</label>
        <p>Get the app</p>
      </div>`, starter: '', test: 'return sheet(".s label:has(:checked) {\\n  background: #0f7f69;\\n  color: #ffffff;\\n}\\n.s:has(label:nth-child(2) :checked) p {\\n  color: #0f7f69;\\n  font-size: 36px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.5;\\n}");', solution: `.s label:has(:checked) {
  background: #0f7f69;
  color: #ffffff;
}
.s:has(label:nth-child(2) :checked) p {
  color: #0f7f69;
  font-size: 36px;
}
.s label:not(:has(:checked)) {
  opacity: 0.5;
}`, hint: { en: 'First step: **`.s label:has(:checked)`**: ground `#0f7f69`, letters `#ffffff`', hi: 'Pehla kadam: **`.s label:has(:checked)`**: zameen `#0f7f69`, akshar `#ffffff`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s label:has(:checked)\`, \`.s:has(label:nth-child(3) :checked) p\`, \`.s label:not(:has(:checked))\`

The numbers and colours, not in order: \`#8ea2ff\`, \`0.6\`, \`37px\`, \`3px solid #8ea2ff\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s label:has(:checked)\`, \`.s:has(label:nth-child(3) :checked) p\`, \`.s label:not(:has(:checked))\`

Number aur rang, bina kram ke: \`#8ea2ff\`, \`0.6\`, \`37px\`, \`3px solid #8ea2ff\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a"> T-4 days</label>
    <label>
      <input type="checkbox" name="a"> 80%</label>
      <label>
        <input type="checkbox" name="a" checked> 3 hills</label>
        <p>Remind me</p>
      </div>`, starter: '', test: 'return sheet(".s label:has(:checked) {\\n  outline: 3px solid #8ea2ff;\\n}\\n.s:has(label:nth-child(3) :checked) p {\\n  color: #8ea2ff;\\n  font-size: 37px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.6;\\n}");', solution: `.s label:has(:checked) {
  outline: 3px solid #8ea2ff;
}
.s:has(label:nth-child(3) :checked) p {
  color: #8ea2ff;
  font-size: 37px;
}
.s label:not(:has(:checked)) {
  opacity: 0.6;
}`, hint: { en: 'First step: **`.s label:has(:checked)`**: `outline: 3px solid #8ea2ff`', hi: 'Pehla kadam: **`.s label:has(:checked)`**: `outline: 3px solid #8ea2ff`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s label:has(:checked)\`, \`.s:has(label:first-child :checked) p\`, \`.s label:not(:has(:checked))\`

The numbers and colours, not in order: \`#3c7a45\`, \`0.7\`, \`38px\`, \`700\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s label:has(:checked)\`, \`.s:has(label:first-child :checked) p\`, \`.s label:not(:has(:checked))\`

Number aur rang, bina kram ke: \`#3c7a45\`, \`0.7\`, \`38px\`, \`700\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="a" checked> 1 kg</label>
    <label>
      <input type="radio" name="a"> 5 kg</label>
      <label>
        <input type="radio" name="a"> 25 kg</label>
        <p>Take a bag</p>
      </div>`, starter: '', test: 'return sheet(".s label:has(:checked) {\\n  border-color: #3c7a45;\\n  font-weight: 700;\\n}\\n.s:has(label:first-child :checked) p {\\n  color: #3c7a45;\\n  font-size: 38px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.7;\\n}");', solution: `.s label:has(:checked) {
  border-color: #3c7a45;
  font-weight: 700;
}
.s:has(label:first-child :checked) p {
  color: #3c7a45;
  font-size: 38px;
}
.s label:not(:has(:checked)) {
  opacity: 0.7;
}`, hint: { en: 'First step: **`.s label:has(:checked)`**: border colour `#3c7a45`, weight `700`', hi: 'Pehla kadam: **`.s label:has(:checked)`**: border ka rang `#3c7a45`, motai `700`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s label:has(:checked)\`, \`.s:has(label:nth-child(2) :checked) p\`, \`.s label:not(:has(:checked))\`

The numbers and colours, not in order: \`#1f2450\`, \`#8ea2ff\`, \`0.8\`, \`1px\`, \`39px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s label:has(:checked)\`, \`.s:has(label:nth-child(2) :checked) p\`, \`.s label:not(:has(:checked))\`

Number aur rang, bina kram ke: \`#1f2450\`, \`#8ea2ff\`, \`0.8\`, \`1px\`, \`39px\`` }, html: `<style data-cs>
@layer base {
  .s {
    display: grid;
    gap: 10px;
    max-width: 320px;
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
  .s label {
    padding: 14px 16px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" name="a"> 18°</label>
    <label>
      <input type="checkbox" name="a" checked> 4,000</label>
      <label>
        <input type="checkbox" name="a"> 1</label>
        <p>Look for a free night</p>
      </div>`, starter: '', test: 'return sheet(".s label:has(:checked) {\\n  background: #1f2450;\\n  letter-spacing: 1px;\\n}\\n.s:has(label:nth-child(2) :checked) p {\\n  color: #8ea2ff;\\n  font-size: 39px;\\n}\\n.s label:not(:has(:checked)) {\\n  opacity: 0.8;\\n}");', solution: `.s label:has(:checked) {
  background: #1f2450;
  letter-spacing: 1px;
}
.s:has(label:nth-child(2) :checked) p {
  color: #8ea2ff;
  font-size: 39px;
}
.s label:not(:has(:checked)) {
  opacity: 0.8;
}`, hint: { en: 'First step: **`.s label:has(:checked)`**: ground `#1f2450`, distance between the letters `1px`', hi: 'Pehla kadam: **`.s label:has(:checked)`**: zameen `#1f2450`, aksharon ke beech `1px`' } } },
  ],
};
