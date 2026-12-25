export default {
  id: 'css-master-row',
  title: { en: 'Master: Things in a row', hi: 'Master: Cheezein ek line mein' },
  blocks: [
    { en: 'The parent gets `display: flex`. `gap` is the air between, `justify-content` spreads along the row, `align-items` across it, `flex-wrap: wrap` allows a second line, `margin-left: auto` pushes one thing away.', hi: 'Parent ko `display: flex`. `gap` beech ki hawa, `justify-content` row ke saath phailata, `align-items` aar-paar, `flex-wrap: wrap` doosri line, `margin-left: auto` ek cheez door dhakelta.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 29px;
  padding: 16px 37px;
  background: #cfe7f2;
}
.bar b {
  margin-right: auto;
}
.bar a {
  color: #0f7ea8;
}`, html: `<style data-cs>
@layer base {
  .bar {
    color: #0b3954;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #0f7ea8;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Low Tide</b>
  <a href="#1">Warm</a>
  <a href="#2">Safe</a>
  <button>Reserve a morning</button>
</header>` },
    { how: { en: `- **\`.bar\`**: its children side by side, what does not fit goes to the next line, all letters on one line (baseline), \`29px\` between them, \`16px 37px\` air inside, ground \`#cfe7f2\`
- **\`.bar b\`**: pushes all others to the right (automatic margin)
- **\`.bar a\`**: letters \`#0f7ea8\``, hi: `- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, saare akshar ek line par (baseline), beech mein \`29px\`, andar \`16px 37px\` hawa, zameen \`#cfe7f2\`
- **\`.bar b\`**: baaki sabko right dhakele (automatic margin)
- **\`.bar a\`**: akshar \`#0f7ea8\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, middle from top to bottom, \`8px\` between them, \`10px 16px\` air inside, ground \`#f2d8ca\`
- **\`.bar button\`**: pushed to the far right (automatic margin)
- **\`.bar a\`**: letters \`#b34a25\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, upar-neeche se beech mein, beech mein \`8px\`, andar \`10px 16px\` hawa, zameen \`#f2d8ca\`
- **\`.bar button\`**: sabse right dhakela (automatic margin)
- **\`.bar a\`**: akshar \`#b34a25\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #4a2415;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #b34a25;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Corner Seven</b>
  <a href="#1">Filter</a>
  <a href="#2">Cake</a>
  <button>Open from seven until the cake is gone.</button>
</header>`, starter: `.bar {
  display: flex;
  ___: wrap;
  align-items: center;
  gap: ___;
  padding: 10px 16px;
  background: #f2d8ca;
}
.bar button {
  ___: auto;
}
.bar a {
  color: #b34a25;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 8px;\\n  padding: 10px 16px;\\n  background: #f2d8ca;\\n}\\n.bar button {\\n  margin-left: auto;\\n}\\n.bar a {\\n  color: #b34a25;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #f2d8ca;
}
.bar button {
  margin-left: auto;
}
.bar a {
  color: #b34a25;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-left`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-left`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, all letters on one line (baseline), \`9px\` between them, \`12px 17px\` air inside, ground \`#eeeeee\`
- **\`.bar b\`**: pushes all others to the right (automatic margin)
- **\`.bar a\`**: letters \`#d7261b\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, saare akshar ek line par (baseline), beech mein \`9px\`, andar \`12px 17px\` hawa, zameen \`#eeeeee\`
- **\`.bar b\`**: baaki sabko right dhakele (automatic margin)
- **\`.bar a\`**: akshar \`#d7261b\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #111111;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #d7261b;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Night Drive</b>
  <a href="#1">The engine started at the first try</a>
  <a href="#2">The seats still smell of 1987</a>
  <button>He sold the house and kept the garage.</button>
</header>`, starter: `.bar {
  display: ___;
  flex-wrap: wrap;
  align-items: baseline;
  gap: ___;
  padding: 12px 17px;
  ___: #eeeeee;
}
.bar b {
  margin-right: auto;
}
.bar a {
  color: #d7261b;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: baseline;\\n  gap: 9px;\\n  padding: 12px 17px;\\n  background: #eeeeee;\\n}\\n.bar b {\\n  margin-right: auto;\\n}\\n.bar a {\\n  color: #d7261b;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 9px;
  padding: 12px 17px;
  background: #eeeeee;
}
.bar b {
  margin-right: auto;
}
.bar a {
  color: #d7261b;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-right`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-right`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, middle from top to bottom, \`10px\` between them, \`14px 18px\` air inside, ground \`#e8d6f0\`
- **\`.bar b\`**: flex \`1 1 100%\`
- **\`.bar a\`**: letters \`#8a35a8\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, upar-neeche se beech mein, beech mein \`10px\`, andar \`14px 18px\` hawa, zameen \`#e8d6f0\`
- **\`.bar b\`**: flex \`1 1 100%\`
- **\`.bar a\`**: akshar \`#8a35a8\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #371645;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #8a35a8;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Old Glass</b>
  <a href="#1">The smallest one belonged to a doctor</a>
  <a href="#2">The heaviest one fell from a roof</a>
  <button>Film makes you honest: you have twelve tries.</button>
</header>`, starter: `.bar {
  display: flex;
  flex-wrap: wrap;
  ___: center;
  gap: 10px;
  padding: 14px 18px;
  ___: #e8d6f0;
}
.bar b {
  flex: 1 1 100%;
}
.bar a {
  color: ___;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 10px;\\n  padding: 14px 18px;\\n  background: #e8d6f0;\\n}\\n.bar b {\\n  flex: 1 1 100%;\\n}\\n.bar a {\\n  color: #8a35a8;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  background: #e8d6f0;
}
.bar b {
  flex: 1 1 100%;
}
.bar a {
  color: #8a35a8;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `flex`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `flex`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, \`align-items: stretch\`, \`11px\` between them, \`16px 19px\` air inside, ground \`#ffdcc6\`
- **\`.bar\`**: the first at the very left, the last at the very right
- **\`.bar a\`**: letters \`#d9531e\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, \`align-items: stretch\`, beech mein \`11px\`, andar \`16px 19px\` hawa, zameen \`#ffdcc6\`
- **\`.bar\`**: pehla bilkul left, aakhri bilkul right
- **\`.bar a\`**: akshar \`#d9531e\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #5a2a14;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #d9531e;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Oven</b>
  <a href="#1">06:10</a>
  <a href="#2">72%</a>
  <button>Bake tomorrow</button>
</header>`, starter: `.bar {
  display: flex;
  ___: wrap;
  align-items: stretch;
  gap: 11px;
  padding: ___;
  background: #ffdcc6;
}
.bar {
  justify-content: space-between;
}
.bar a {
  color: ___;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: stretch;\\n  gap: 11px;\\n  padding: 16px 19px;\\n  background: #ffdcc6;\\n}\\n.bar {\\n  justify-content: space-between;\\n}\\n.bar a {\\n  color: #d9531e;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 11px;
  padding: 16px 19px;
  background: #ffdcc6;
}
.bar {
  justify-content: space-between;
}
.bar a {
  color: #d9531e;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `justify-content`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `justify-content`, `color`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.bar\`**: what does not fit goes to the next line, \`12px\` between them, ground \`#fbefad\`
- **\`.bar a\`**: letters \`#f2c200\``, hi: `Ye lines abhi baaki hain:

- **\`.bar\`**: jo na aaye wo agli line mein, beech mein \`12px\`, zameen \`#fbefad\`
- **\`.bar a\`**: akshar \`#f2c200\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #3a3204;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #f2c200;
    color: #2a2300;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>SHAPE CLUB</b>
  <a href="#1">Monday</a>
  <a href="#2">Tuesday</a>
  <button>I come on Monday</button>
</header>`, starter: `.bar {
  display: flex;
  align-items: center;
  padding: 18px 20px;
}
.bar button {
  margin-left: auto;
}
.bar a {
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 12px;\\n  padding: 18px 20px;\\n  background: #fbefad;\\n}\\n.bar button {\\n  margin-left: auto;\\n}\\n.bar a {\\n  color: #f2c200;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 18px 20px;
  background: #fbefad;
}
.bar button {
  margin-left: auto;
}
.bar a {
  color: #f2c200;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-left`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-left`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.bar\`**: its children side by side, all letters on one line (baseline), \`20px 21px\` air inside
- **\`.bar b\`**: pushes all others to the right (automatic margin)`, hi: `Ye lines abhi baaki hain:

- **\`.bar\`**: bachche saath-saath, saare akshar ek line par (baseline), andar \`20px 21px\` hawa
- **\`.bar b\`**: baaki sabko right dhakele (automatic margin)` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #10264f;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #2459d6;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>BUG ZOO</b>
  <a href="#1">Rule 1</a>
  <a href="#2">Rule 2</a>
  <button>Send a bug</button>
</header>`, starter: `.bar {
  flex-wrap: wrap;
  gap: 13px;
  background: #d5e3ff;
}
.bar b {
}
.bar a {
  color: #2459d6;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: baseline;\\n  gap: 13px;\\n  padding: 20px 21px;\\n  background: #d5e3ff;\\n}\\n.bar b {\\n  margin-right: auto;\\n}\\n.bar a {\\n  color: #2459d6;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 13px;
  padding: 20px 21px;
  background: #d5e3ff;
}
.bar b {
  margin-right: auto;
}
.bar a {
  color: #2459d6;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-right`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-right`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.bar\`**: what does not fit goes to the next line, \`14px\` between them, ground \`#24262d\`
- **\`.bar a\`**: letters \`#e8b04b\``, hi: `Ye lines abhi baaki hain:

- **\`.bar\`**: jo na aaye wo agli line mein, beech mein \`14px\`, zameen \`#24262d\`
- **\`.bar a\`**: akshar \`#e8b04b\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #f1efe9;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #e8b04b;
    color: #1a1303;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Lumen</b>
  <a href="#1">Light</a>
  <a href="#2">Heat</a>
  <button>See how it works</button>
</header>`, starter: `.bar {
  display: flex;
  align-items: center;
  padding: 10px 22px;
}
.bar b {
  flex: 1 1 100%;
}
.bar a {
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 10px 22px;\\n  background: #24262d;\\n}\\n.bar b {\\n  flex: 1 1 100%;\\n}\\n.bar a {\\n  color: #e8b04b;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  padding: 10px 22px;
  background: #24262d;
}
.bar b {
  flex: 1 1 100%;
}
.bar a {
  color: #e8b04b;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `flex`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `flex`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.bar\`**: its children side by side, \`align-items: stretch\`, \`12px 23px\` air inside
- **\`.bar\`**: the first at the very left, the last at the very right`, hi: `Ye lines abhi baaki hain:

- **\`.bar\`**: bachche saath-saath, \`align-items: stretch\`, andar \`12px 23px\` hawa
- **\`.bar\`**: pehla bilkul left, aakhri bilkul right` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #10264f;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #2459d6;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Outside</b>
  <a href="#1">Live</a>
  <a href="#2">400 km</a>
  <button>Take a seat</button>
</header>`, starter: `.bar {
  flex-wrap: wrap;
  gap: 15px;
  background: #d5e3ff;
}
.bar {
}
.bar a {
  color: #2459d6;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: stretch;\\n  gap: 15px;\\n  padding: 12px 23px;\\n  background: #d5e3ff;\\n}\\n.bar {\\n  justify-content: space-between;\\n}\\n.bar a {\\n  color: #2459d6;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 15px;
  padding: 12px 23px;
  background: #d5e3ff;
}
.bar {
  justify-content: space-between;
}
.bar a {
  color: #2459d6;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `justify-content`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `justify-content`, `color`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, middle from top to bottom, \`16px\` between them, \`14px 24px\` air inside, ground \`#cfe7f2\`
- **\`.bar button\`**: pushed to the far right (automatic margin)
- **\`.bar a\`**: letters \`#0f7ea8\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, upar-neeche se beech mein, beech mein \`16px\`, andar \`14px 24px\` hawa, zameen \`#cfe7f2\`
- **\`.bar button\`**: sabse right dhakela (automatic margin)
- **\`.bar a\`**: akshar \`#0f7ea8\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #0b3954;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #0f7ea8;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Harbour Boats</b>
  <a href="#1">Rowing boat, two hours</a>
  <a href="#2">Sail, half a day</a>
  <button>Reserve a boat</button>
</header>`, starter: `.bar {
  display flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  pading: 14px 24px;
  background: #cfe7f2;
}
.bar button {
  margin-left: auto;
}
.bar a {
  color: #0f7ea8;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 16px;\\n  padding: 14px 24px;\\n  background: #cfe7f2;\\n}\\n.bar button {\\n  margin-left: auto;\\n}\\n.bar a {\\n  color: #0f7ea8;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding: 14px 24px;
  background: #cfe7f2;
}
.bar button {
  margin-left: auto;
}
.bar a {
  color: #0f7ea8;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-left`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-left`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, all letters on one line (baseline), \`17px\` between them, \`16px 25px\` air inside, ground \`#ffd6df\`
- **\`.bar b\`**: pushes all others to the right (automatic margin)
- **\`.bar a\`**: letters \`#c92a5f\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, saare akshar ek line par (baseline), beech mein \`17px\`, andar \`16px 25px\` hawa, zameen \`#ffd6df\`
- **\`.bar b\`**: baaki sabko right dhakele (automatic margin)
- **\`.bar a\`**: akshar \`#c92a5f\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #571430;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #c92a5f;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Red Thread</b>
  <a href="#1">Fri</a>
  <a href="#2">Sat</a>
  <button>Come and dance</button>
</header>`, starter: `.bar {
  display: flex;
  flex-wrap = wrap;
  align-items: baseline;
  gap: 17px;
  padding: 16px 25px;
  background: "#ffd6df";
}
.bar b {
  margin-right: auto;
}
.bar a {
  color: #c92a5f;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: baseline;\\n  gap: 17px;\\n  padding: 16px 25px;\\n  background: #ffd6df;\\n}\\n.bar b {\\n  margin-right: auto;\\n}\\n.bar a {\\n  color: #c92a5f;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 17px;
  padding: 16px 25px;
  background: #ffd6df;
}
.bar b {
  margin-right: auto;
}
.bar a {
  color: #c92a5f;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-right`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-right`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, middle from top to bottom, \`18px\` between them, \`18px 26px\` air inside, ground \`#eeeeee\`
- **\`.bar b\`**: flex \`1 1 100%\`
- **\`.bar a\`**: letters \`#d7261b\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, upar-neeche se beech mein, beech mein \`18px\`, andar \`18px 26px\` hawa, zameen \`#eeeeee\`
- **\`.bar b\`**: flex \`1 1 100%\`
- **\`.bar a\`**: akshar \`#d7261b\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #111111;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #d7261b;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Night Run</b>
  <a href="#1">21:00</a>
  <a href="#2">21:30</a>
  <button>Run with us</button>
</header>`, starter: `.bar {
  display: flex;
  flex-wrap: wrap;
  alin-items: center;
  gap: 18px;
  padding: 18px 26px;
  background: #eeeeee;
}
.bar b {
  flex 1 1 100%;
}
.bar a {
  color: #d7261b;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 18px;\\n  padding: 18px 26px;\\n  background: #eeeeee;\\n}\\n.bar b {\\n  flex: 1 1 100%;\\n}\\n.bar a {\\n  color: #d7261b;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  padding: 18px 26px;
  background: #eeeeee;
}
.bar b {
  flex: 1 1 100%;
}
.bar a {
  color: #d7261b;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `flex`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `flex`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, \`align-items: stretch\`, \`19px\` between them, \`20px 27px\` air inside, ground \`#d5e3ff\`
- **\`.bar\`**: the first at the very left, the last at the very right
- **\`.bar a\`**: letters \`#2459d6\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, \`align-items: stretch\`, beech mein \`19px\`, andar \`20px 27px\` hawa, zameen \`#d5e3ff\`
- **\`.bar\`**: pehla bilkul left, aakhri bilkul right
- **\`.bar a\`**: akshar \`#2459d6\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #10264f;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #2459d6;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Second Life</b>
  <a href="#1">Headphones</a>
  <a href="#2">Laptop</a>
  <button>Bag (3)</button>
</header>`, starter: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: "19px";
  padding: 20px 27px;
  background: #d5e3ff;
}
.bar {
  justify-content: space-between;
}
.bar a {
  color = #2459d6;
}`, test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: stretch;\\n  gap: 19px;\\n  padding: 20px 27px;\\n  background: #d5e3ff;\\n}\\n.bar {\\n  justify-content: space-between;\\n}\\n.bar a {\\n  color: #2459d6;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 19px;
  padding: 20px 27px;
  background: #d5e3ff;
}
.bar {
  justify-content: space-between;
}
.bar a {
  color: #2459d6;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `justify-content`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `justify-content`, `color`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, middle from top to bottom, \`20px\` between them, \`10px 28px\` air inside, ground \`#cfe7f2\`
- **\`.bar button\`**: pushed to the far right (automatic margin)
- **\`.bar a\`**: letters \`#0f7ea8\``, hi: `Sab likho:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, upar-neeche se beech mein, beech mein \`20px\`, andar \`10px 28px\` hawa, zameen \`#cfe7f2\`
- **\`.bar button\`**: sabse right dhakela (automatic margin)
- **\`.bar a\`**: akshar \`#0f7ea8\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #0b3954;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #0f7ea8;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Low Tide</b>
  <a href="#1">Warm</a>
  <a href="#2">Safe</a>
  <button>Reserve a morning</button>
</header>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 20px;\\n  padding: 10px 28px;\\n  background: #cfe7f2;\\n}\\n.bar button {\\n  margin-left: auto;\\n}\\n.bar a {\\n  color: #0f7ea8;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  padding: 10px 28px;
  background: #cfe7f2;
}
.bar button {
  margin-left: auto;
}
.bar a {
  color: #0f7ea8;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-left`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-left`, `color`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, all letters on one line (baseline), \`21px\` between them, \`12px 29px\` air inside, ground \`#f2d8ca\`
- **\`.bar b\`**: pushes all others to the right (automatic margin)
- **\`.bar a\`**: letters \`#b34a25\``, hi: `Sab likho:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, saare akshar ek line par (baseline), beech mein \`21px\`, andar \`12px 29px\` hawa, zameen \`#f2d8ca\`
- **\`.bar b\`**: baaki sabko right dhakele (automatic margin)
- **\`.bar a\`**: akshar \`#b34a25\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #4a2415;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #b34a25;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Slow Kitchen</b>
  <a href="#1">Week 1</a>
  <a href="#2">Week 6</a>
  <button>Join on Thursday</button>
</header>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: baseline;\\n  gap: 21px;\\n  padding: 12px 29px;\\n  background: #f2d8ca;\\n}\\n.bar b {\\n  margin-right: auto;\\n}\\n.bar a {\\n  color: #b34a25;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 21px;
  padding: 12px 29px;
  background: #f2d8ca;
}
.bar b {
  margin-right: auto;
}
.bar a {
  color: #b34a25;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-right`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `margin-right`, `color`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, middle from top to bottom, \`22px\` between them, \`14px 30px\` air inside, ground \`#eeeeee\`
- **\`.bar b\`**: flex \`1 1 100%\`
- **\`.bar a\`**: letters \`#d7261b\``, hi: `Sab likho:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, upar-neeche se beech mein, beech mein \`22px\`, andar \`14px 30px\` hawa, zameen \`#eeeeee\`
- **\`.bar b\`**: flex \`1 1 100%\`
- **\`.bar a\`**: akshar \`#d7261b\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #111111;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #d7261b;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>City on Foot</b>
  <a href="#1">Roofs</a>
  <a href="#2">Signs</a>
  <button>Every Sunday at eight, at the old post office.</button>
</header>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 22px;\\n  padding: 14px 30px;\\n  background: #eeeeee;\\n}\\n.bar b {\\n  flex: 1 1 100%;\\n}\\n.bar a {\\n  color: #d7261b;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
  padding: 14px 30px;
  background: #eeeeee;
}
.bar b {
  flex: 1 1 100%;
}
.bar a {
  color: #d7261b;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `flex`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `flex`, `color`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.bar\`**: its children side by side, what does not fit goes to the next line, \`align-items: stretch\`, \`23px\` between them, \`16px 31px\` air inside, ground \`#dde2e9\`
- **\`.bar\`**: the first at the very left, the last at the very right
- **\`.bar a\`**: letters \`#4a5f7d\``, hi: `Sab likho:

- **\`.bar\`**: bachche saath-saath, jo na aaye wo agli line mein, \`align-items: stretch\`, beech mein \`23px\`, andar \`16px 31px\` hawa, zameen \`#dde2e9\`
- **\`.bar\`**: pehla bilkul left, aakhri bilkul right
- **\`.bar a\`**: akshar \`#4a5f7d\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #1f2733;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #4a5f7d;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Weather House</b>
  <a href="#1">Since 1931</a>
  <a href="#2">Instruments</a>
  <button>Visitors on Saturdays, if they can find us.</button>
</header>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: stretch;\\n  gap: 23px;\\n  padding: 16px 31px;\\n  background: #dde2e9;\\n}\\n.bar {\\n  justify-content: space-between;\\n}\\n.bar a {\\n  color: #4a5f7d;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 23px;
  padding: 16px 31px;
  background: #dde2e9;
}
.bar {
  justify-content: space-between;
}
.bar a {
  color: #4a5f7d;
}`, hint: { en: 'Properties: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `justify-content`, `color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `align-items`, `gap`, `padding`, `background`, `justify-content`, `color`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.bar\`, \`.bar button\`, \`.bar a\`

The numbers and colours, not in order: \`#4a5f7d\`, \`#dde2e9\`, \`18px 32px\`, \`24px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.bar\`, \`.bar button\`, \`.bar a\`

Number aur rang, bina kram ke: \`#4a5f7d\`, \`#dde2e9\`, \`18px 32px\`, \`24px\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #1f2733;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #4a5f7d;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Hold the Line</b>
  <a href="#1">The number is known by nine people</a>
  <a href="#2">It is never a wrong number</a>
  <button>Somebody always picks up.</button>
</header>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 24px;\\n  padding: 18px 32px;\\n  background: #dde2e9;\\n}\\n.bar button {\\n  margin-left: auto;\\n}\\n.bar a {\\n  color: #4a5f7d;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  padding: 18px 32px;
  background: #dde2e9;
}
.bar button {
  margin-left: auto;
}
.bar a {
  color: #4a5f7d;
}`, hint: { en: 'First step: **`.bar`**: its children side by side, what does not fit goes to the next line, middle from top to bottom, `24px` between them, `18px 32px` air inside, ground `#dde2e9`', hi: 'Pehla kadam: **`.bar`**: bachche saath-saath, jo na aaye wo agli line mein, upar-neeche se beech mein, beech mein `24px`, andar `18px 32px` hawa, zameen `#dde2e9`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.bar\`, \`.bar b\`, \`.bar a\`

The numbers and colours, not in order: \`#0f7f69\`, \`#cdeee2\`, \`20px 33px\`, \`25px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.bar\`, \`.bar b\`, \`.bar a\`

Number aur rang, bina kram ke: \`#0f7f69\`, \`#cdeee2\`, \`20px 33px\`, \`25px\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #0f3d36;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #0f7f69;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Pantry</b>
  <a href="#1">9 meals</a>
  <a href="#2">1 list</a>
  <button>Get the app</button>
</header>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: baseline;\\n  gap: 25px;\\n  padding: 20px 33px;\\n  background: #cdeee2;\\n}\\n.bar b {\\n  margin-right: auto;\\n}\\n.bar a {\\n  color: #0f7f69;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 25px;
  padding: 20px 33px;
  background: #cdeee2;
}
.bar b {
  margin-right: auto;
}
.bar a {
  color: #0f7f69;
}`, hint: { en: 'First step: **`.bar`**: its children side by side, what does not fit goes to the next line, all letters on one line (baseline), `25px` between them, `20px 33px` air inside, ground `#cdeee2`', hi: 'Pehla kadam: **`.bar`**: bachche saath-saath, jo na aaye wo agli line mein, saare akshar ek line par (baseline), beech mein `25px`, andar `20px 33px` hawa, zameen `#cdeee2`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.bar\`, \`.bar b\`, \`.bar a\`

The numbers and colours, not in order: \`#1f2450\`, \`#8ea2ff\`, \`1 1 100%\`, \`10px 34px\`, \`26px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.bar\`, \`.bar b\`, \`.bar a\`

Number aur rang, bina kram ke: \`#1f2450\`, \`#8ea2ff\`, \`1 1 100%\`, \`10px 34px\`, \`26px\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #e9ebff;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #8ea2ff;
    color: #0d1030;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>Launchpad</b>
  <a href="#1">T-4 days</a>
  <a href="#2">80%</a>
  <button>Remind me</button>
</header>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: center;\\n  gap: 26px;\\n  padding: 10px 34px;\\n  background: #1f2450;\\n}\\n.bar b {\\n  flex: 1 1 100%;\\n}\\n.bar a {\\n  color: #8ea2ff;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 26px;
  padding: 10px 34px;
  background: #1f2450;
}
.bar b {
  flex: 1 1 100%;
}
.bar a {
  color: #8ea2ff;
}`, hint: { en: 'First step: **`.bar`**: its children side by side, what does not fit goes to the next line, middle from top to bottom, `26px` between them, `10px 34px` air inside, ground `#1f2450`', hi: 'Pehla kadam: **`.bar`**: bachche saath-saath, jo na aaye wo agli line mein, upar-neeche se beech mein, beech mein `26px`, andar `10px 34px` hawa, zameen `#1f2450`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.bar\`, \`.bar\`, \`.bar a\`

The numbers and colours, not in order: \`#3c7a45\`, \`#d9e6d2\`, \`12px 35px\`, \`27px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.bar\`, \`.bar\`, \`.bar a\`

Number aur rang, bina kram ke: \`#3c7a45\`, \`#d9e6d2\`, \`12px 35px\`, \`27px\`` }, html: `<style data-cs>
@layer base {
  .bar {
    color: #1f3324;
    font: 17px/1.4 system-ui, sans-serif;
  }
  .bar button {
    padding: 10px 18px;
    border: 0;
    border-radius: 10px;
    background: #3c7a45;
    color: #ffffff;
    font: 600 15px system-ui, sans-serif;
  }
}
</style>
<header class="bar">
  <b>RICE NOT NICE</b>
  <a href="#1">1 kg</a>
  <a href="#2">5 kg</a>
  <button>Take a bag</button>
</header>`, starter: '', test: 'return sheet(".bar {\\n  display: flex;\\n  flex-wrap: wrap;\\n  align-items: stretch;\\n  gap: 27px;\\n  padding: 12px 35px;\\n  background: #d9e6d2;\\n}\\n.bar {\\n  justify-content: space-between;\\n}\\n.bar a {\\n  color: #3c7a45;\\n}");', solution: `.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 27px;
  padding: 12px 35px;
  background: #d9e6d2;
}
.bar {
  justify-content: space-between;
}
.bar a {
  color: #3c7a45;
}`, hint: { en: 'First step: **`.bar`**: its children side by side, what does not fit goes to the next line, `align-items: stretch`, `27px` between them, `12px 35px` air inside, ground `#d9e6d2`', hi: 'Pehla kadam: **`.bar`**: bachche saath-saath, jo na aaye wo agli line mein, `align-items: stretch`, beech mein `27px`, andar `12px 35px` hawa, zameen `#d9e6d2`' } } },
  ],
};
