export default {
  id: 'css-master-column',
  title: { en: 'Master: Cards with a foot at the bottom', hi: 'Master: Neeche pair wale cards' },
  blocks: [
    { en: 'A card is a flex column. The foot gets `margin-top: auto`: it stays at the bottom, no matter how short the text is. Neighbours in one row are equally high by themselves.', hi: 'Card flex column hai. Pair ko `margin-top: auto`: text chhota ho tab bhi neeche. Ek row ke padosi khud barabar oonche.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.row {
  display: flex;
  gap: 31px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
  border-radius: 0px;
  background: #163530;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: stretch;
}`, html: `<style data-cs>
@layer base {
  .row {
    color: #e4f3ec;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #5fd3a2;
    color: #06231a;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Cabin</h3>
    <p>stove, bed, silence. Six cabins between old trees. The wifi is at the gate and stays there.</p>
    <button>Two nights at least, dogs welcome.</button>
  </article>
  <article class="card">
    <h3>Walk</h3>
    <p>marked with blue stones</p>
    <button>Two nights at least, dogs welcome.</button>
  </article>
</div>` },
    { how: { en: `- **\`.row\`**: its children side by side, \`31px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`8px\` between them, \`20px\` air inside, corners \`0px\`, ground \`#163530\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: stretch\``, hi: `- **\`.row\`**: bachche saath-saath, beech mein \`31px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`8px\`, andar \`20px\` hawa, kone \`0px\`, zameen \`#163530\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: stretch\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.row\`**: its children side by side, \`10px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`6px\` between them, \`14px\` air inside, corners \`18px\`, ground \`#cdeee2\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: flex-start\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.row\`**: bachche saath-saath, beech mein \`10px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`6px\`, andar \`14px\` hawa, kone \`18px\`, zameen \`#cdeee2\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: flex-start\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #0f3d36;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #0f7f69;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>9 meals</h3>
    <p>from what you have. Take a photo of the shelf. Pantry tells you what to cook before it goes bad.</p>
    <button>Get the app</button>
  </article>
  <article class="card">
    <h3>1 list</h3>
    <p>for the whole family</p>
    <button>Get the app</button>
  </article>
</div>`, starter: `.row {
  display: flex;
  ___: 10px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ___;
  padding: 14px;
  border-radius: 18px;
  background: #cdeee2;
}
.card h3, .card p {
  ___: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-start;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 10px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 6px;\\n  padding: 14px;\\n  border-radius: 18px;\\n  background: #cdeee2;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-start;\\n}");', solution: `.row {
  display: flex;
  gap: 10px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
  border-radius: 18px;
  background: #cdeee2;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-start;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.row\`**: its children side by side, \`11px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`8px\` between them, \`16px\` air inside, corners \`0px\`, ground \`#1f2450\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: stretch\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.row\`**: bachche saath-saath, beech mein \`11px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`8px\`, andar \`16px\` hawa, kone \`0px\`, zameen \`#1f2450\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: stretch\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #e9ebff;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #8ea2ff;
    color: #0d1030;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>T-4 days</h3>
    <p>until the next one. Countdown, weather and the best hill to stand on.</p>
    <button>Remind me</button>
  </article>
  <article class="card">
    <h3>80%</h3>
    <p>chance of clear sky</p>
    <button>Remind me</button>
  </article>
</div>`, starter: `.row {
  display: flex;
  gap: 11px;
}
.card {
  flex: 1;
  display: ___;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  ___: 0px;
  background: #1f2450;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: ___;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 11px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 8px;\\n  padding: 16px;\\n  border-radius: 0px;\\n  background: #1f2450;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: stretch;\\n}");', solution: `.row {
  display: flex;
  gap: 11px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  border-radius: 0px;
  background: #1f2450;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: stretch;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.row\`**: its children side by side, \`12px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`10px\` between them, \`18px\` air inside, corners \`26px\`, ground \`#d9e6d2\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: center\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.row\`**: bachche saath-saath, beech mein \`12px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`10px\`, andar \`18px\` hawa, kone \`26px\`, zameen \`#d9e6d2\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: center\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #3c7a45;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>1 kg</h3>
    <p>₹90. We spend nothing on the bag. Look at it.</p>
    <button>Take a bag</button>
  </article>
  <article class="card">
    <h3>5 kg</h3>
    <p>₹430</p>
    <button>Take a bag</button>
  </article>
</div>`, starter: `.row {
  display: flex;
  ___: 12px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  ___: 10px;
  padding: 18px;
  border-radius: 26px;
  background: #d9e6d2;
}
.card h3, .card p {
  margin: ___;
}
.card button {
  margin-top: auto;
  align-self: center;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 12px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 10px;\\n  padding: 18px;\\n  border-radius: 26px;\\n  background: #d9e6d2;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: center;\\n}");', solution: `.row {
  display: flex;
  gap: 12px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px;
  border-radius: 26px;
  background: #d9e6d2;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: center;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.row\`**: its children side by side, \`13px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`12px\` between them, \`20px\` air inside, corners \`8px\`, ground \`#1f2450\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: flex-end\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.row\`**: bachche saath-saath, beech mein \`13px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`12px\`, andar \`20px\` hawa, kone \`8px\`, zameen \`#1f2450\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: flex-end\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #e9ebff;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #8ea2ff;
    color: #0d1030;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>18°</h3>
    <p>at night. A glass dome in the desert, four beds, one telescope.</p>
    <button>Look for a free night</button>
  </article>
  <article class="card">
    <h3>4,000</h3>
    <p>stars without a lamp</p>
    <button>Look for a free night</button>
  </article>
</div>`, starter: `.row {
  display: flex;
  gap: 13px;
}
.card {
  flex: 1;
  display: ___;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border-radius: ___;
  background: #1f2450;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  ___: flex-end;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 13px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  padding: 20px;\\n  border-radius: 8px;\\n  background: #1f2450;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-end;\\n}");', solution: `.row {
  display: flex;
  gap: 13px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border-radius: 8px;
  background: #1f2450;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-end;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.row\`**: \`14px\` between them
- **\`.card\`**: its children side by side, \`14px\` between them, corners \`18px\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: \`align-self: flex-start\``, hi: `Ye lines abhi baaki hain:

- **\`.row\`**: beech mein \`14px\`
- **\`.card\`**: bachche saath-saath, beech mein \`14px\`, kone \`18px\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: \`align-self: flex-start\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #e4f3ec;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #5fd3a2;
    color: #06231a;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>06:00</h3>
    <p>clear, minus four. Weather for each hour and each hundred metres.</p>
    <button>Check a mountain</button>
  </article>
  <article class="card">
    <h3>11:00</h3>
    <p>clouds from the west</p>
    <button>Check a mountain</button>
  </article>
</div>`, starter: `.row {
  display: flex;
}
.card {
  flex: 1;
  flex-direction: column;
  padding: 22px;
  background: #163530;
}
.card h3, .card p {
}
.card button {
  margin-top: auto;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 14px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  padding: 22px;\\n  border-radius: 18px;\\n  background: #163530;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-start;\\n}");', solution: `.row {
  display: flex;
  gap: 14px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 22px;
  border-radius: 18px;
  background: #163530;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-start;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.row\`**: its children side by side
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`24px\` air inside, ground \`#ffd6df\`
- **\`.card button\`**: pushed to the bottom (automatic margin)`, hi: `Ye lines abhi baaki hain:

- **\`.row\`**: bachche saath-saath
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), andar \`24px\` hawa, zameen \`#ffd6df\`
- **\`.card button\`**: neeche dhakela (automatic margin)` }, html: `<style data-cs>
@layer base {
  .row {
    color: #571430;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #c92a5f;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Hands, forty minutes</h3>
    <p>₹900. One treatment at a time, one person at a time.</p>
    <button>Choose an hour</button>
  </article>
  <article class="card">
    <h3>Face, one hour</h3>
    <p>₹1,600</p>
    <button>Choose an hour</button>
  </article>
</div>`, starter: `.row {
  gap: 15px;
}
.card {
  display: flex;
  gap: 6px;
  border-radius: 0px;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  align-self: stretch;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 15px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 6px;\\n  padding: 24px;\\n  border-radius: 0px;\\n  background: #ffd6df;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: stretch;\\n}");', solution: `.row {
  display: flex;
  gap: 15px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 24px;
  border-radius: 0px;
  background: #ffd6df;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: stretch;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.row\`**: \`16px\` between them
- **\`.card\`**: its children side by side, \`8px\` between them, corners \`26px\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: \`align-self: center\``, hi: `Ye lines abhi baaki hain:

- **\`.row\`**: beech mein \`16px\`
- **\`.card\`**: bachche saath-saath, beech mein \`8px\`, kone \`26px\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: \`align-self: center\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #111111;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #d7261b;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>An hour</h3>
    <p>₹80. No calls, no music. The rule is on the door and in our faces.</p>
    <button>Take a table</button>
  </article>
  <article class="card">
    <h3>A day with tea</h3>
    <p>₹450</p>
    <button>Take a table</button>
  </article>
</div>`, starter: `.row {
  display: flex;
}
.card {
  flex: 1;
  flex-direction: column;
  padding: 14px;
  background: #eeeeee;
}
.card h3, .card p {
}
.card button {
  margin-top: auto;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 16px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 8px;\\n  padding: 14px;\\n  border-radius: 26px;\\n  background: #eeeeee;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: center;\\n}");', solution: `.row {
  display: flex;
  gap: 16px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
  border-radius: 26px;
  background: #eeeeee;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: center;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.row\`**: its children side by side
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`16px\` air inside, ground \`#cdeee2\`
- **\`.card button\`**: pushed to the bottom (automatic margin)`, hi: `Ye lines abhi baaki hain:

- **\`.row\`**: bachche saath-saath
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), andar \`16px\` hawa, zameen \`#cdeee2\`
- **\`.card button\`**: neeche dhakela (automatic margin)` }, html: `<style data-cs>
@layer base {
  .row {
    color: #0f3d36;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #0f7f69;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Sat</h3>
    <p>Find it. 48 hours for the smallest problem of the city</p>
    <button>Bring your team</button>
  </article>
  <article class="card">
    <h3>Sun</h3>
    <p>Fix it</p>
    <button>Bring your team</button>
  </article>
</div>`, starter: `.row {
  gap: 17px;
}
.card {
  display: flex;
  gap: 10px;
  border-radius: 8px;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  align-self: flex-end;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 17px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 10px;\\n  padding: 16px;\\n  border-radius: 8px;\\n  background: #cdeee2;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-end;\\n}");', solution: `.row {
  display: flex;
  gap: 17px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: 8px;
  background: #cdeee2;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-end;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.row\`**: its children side by side, \`18px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`12px\` between them, \`18px\` air inside, corners \`18px\`, ground \`#dde2e9\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: flex-start\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.row\`**: bachche saath-saath, beech mein \`18px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`12px\`, andar \`18px\` hawa, kone \`18px\`, zameen \`#dde2e9\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: flex-start\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #1f2733;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #4a5f7d;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Watch, black</h3>
    <p>₹18,400. Bought once, repaired often, given to somebody later.</p>
    <button>Bag (0)</button>
  </article>
  <article class="card">
    <h3>Ring, one line</h3>
    <p>₹9,200</p>
    <button>Bag (0)</button>
  </article>
</div>`, starter: `.row {
  display: flex;
  gap: 18px;
}
.card {
  flexs: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px;
  border-radius: 18px;
  background #dde2e9;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-start;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 18px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  padding: 18px;\\n  border-radius: 18px;\\n  background: #dde2e9;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-start;\\n}");', solution: `.row {
  display: flex;
  gap: 18px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px;
  border-radius: 18px;
  background: #dde2e9;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-start;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.row\`**: its children side by side, \`19px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`14px\` between them, \`20px\` air inside, corners \`0px\`, ground \`#f2d8ca\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: stretch\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.row\`**: bachche saath-saath, beech mein \`19px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`14px\`, andar \`20px\` hawa, kone \`0px\`, zameen \`#f2d8ca\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: stretch\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #4a2415;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #b34a25;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Croissants</h3>
    <p>₹260. We hang it on your door at half past six and run away.</p>
    <button>Order (1)</button>
  </article>
  <article class="card">
    <h3>Coffee for two</h3>
    <p>₹180</p>
    <button>Order (1)</button>
  </article>
</div>`, starter: `.row {
  display: flex;
  gap: 19px;
}
.card {
  flex: 1;
  display: "flex";
  flex-direction: column;
  gap: 14px;
  padding: 20px;
  border-radius: 0px;
  background: #f2d8ca;
}
.card h3, .card p {
  margin = 0;
}
.card button {
  margin-top: auto;
  align-self: stretch;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 19px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  padding: 20px;\\n  border-radius: 0px;\\n  background: #f2d8ca;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: stretch;\\n}");', solution: `.row {
  display: flex;
  gap: 19px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px;
  border-radius: 0px;
  background: #f2d8ca;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: stretch;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.row\`**: its children side by side, \`20px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`6px\` between them, \`22px\` air inside, corners \`26px\`, ground \`#e8d6f0\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: center\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.row\`**: bachche saath-saath, beech mein \`20px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`6px\`, andar \`22px\` hawa, kone \`26px\`, zameen \`#e8d6f0\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: center\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #371645;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #8a35a8;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>First</h3>
    <p>green stem. Jasmine, cedar, and the air after a storm.</p>
    <button>Send me a sample</button>
  </article>
  <article class="card">
    <h3>Then</h3>
    <p>a lot of jasmine</p>
    <button>Send me a sample</button>
  </article>
</div>`, starter: `.row {
  display: flex;
  gap: 20px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction column;
  gap: 6px;
  padding: 22px;
  border-radius: 26px;
  background: #e8d6f0;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  marin-top: auto;
  align-self: center;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 20px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 6px;\\n  padding: 22px;\\n  border-radius: 26px;\\n  background: #e8d6f0;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: center;\\n}");', solution: `.row {
  display: flex;
  gap: 20px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 22px;
  border-radius: 26px;
  background: #e8d6f0;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: center;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.row\`**: its children side by side, \`21px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`8px\` between them, \`24px\` air inside, corners \`8px\`, ground \`#cfe7f2\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: flex-end\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.row\`**: bachche saath-saath, beech mein \`21px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`8px\`, andar \`24px\` hawa, kone \`8px\`, zameen \`#cfe7f2\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: flex-end\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #0b3954;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #0f7ea8;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Rooms</h3>
    <p>all with sea, two with a bathtub. Eleven rooms, one long table, and a beach that nobody has found yet.</p>
    <button>Write to us, we answer in the evening.</button>
  </article>
  <article class="card">
    <h3>Kitchen</h3>
    <p>fish until ten, stories until late</p>
    <button>Write to us, we answer in the evening.</button>
  </article>
</div>`, starter: `.row {
  display: flex;
  gap: 21px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap = 8px;
  padding: 24px;
  border-radius: 8px;
  background: #cfe7f2;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: "flex-end";
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 21px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 8px;\\n  padding: 24px;\\n  border-radius: 8px;\\n  background: #cfe7f2;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-end;\\n}");', solution: `.row {
  display: flex;
  gap: 21px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 24px;
  border-radius: 8px;
  background: #cfe7f2;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-end;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.row\`**: its children side by side, \`22px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`10px\` between them, \`14px\` air inside, corners \`18px\`, ground \`#163530\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: flex-start\``, hi: `Sab likho:

- **\`.row\`**: bachche saath-saath, beech mein \`22px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`10px\`, andar \`14px\` hawa, kone \`18px\`, zameen \`#163530\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: flex-start\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #e4f3ec;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #5fd3a2;
    color: #06231a;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Cabin</h3>
    <p>stove, bed, silence. Six cabins between old trees. The wifi is at the gate and stays there.</p>
    <button>Two nights at least, dogs welcome.</button>
  </article>
  <article class="card">
    <h3>Walk</h3>
    <p>marked with blue stones</p>
    <button>Two nights at least, dogs welcome.</button>
  </article>
</div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  gap: 22px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 10px;\\n  padding: 14px;\\n  border-radius: 18px;\\n  background: #163530;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-start;\\n}");', solution: `.row {
  display: flex;
  gap: 22px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border-radius: 18px;
  background: #163530;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-start;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.row\`**: its children side by side, \`23px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`12px\` between them, \`16px\` air inside, corners \`0px\`, ground \`#d9e6d2\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: stretch\``, hi: `Sab likho:

- **\`.row\`**: bachche saath-saath, beech mein \`23px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`12px\`, andar \`16px\` hawa, kone \`0px\`, zameen \`#d9e6d2\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: stretch\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #3c7a45;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>The oldest one stands behind the bank</h3>
    <p>nobody watered it. A botanist and a postman made a list. The postman knew more.</p>
    <button>Trees are slow news.</button>
  </article>
  <article class="card">
    <h3>Two of them bloom at night</h3>
    <p>bring a lamp</p>
    <button>Trees are slow news.</button>
  </article>
</div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  gap: 23px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  padding: 16px;\\n  border-radius: 0px;\\n  background: #d9e6d2;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: stretch;\\n}");', solution: `.row {
  display: flex;
  gap: 23px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border-radius: 0px;
  background: #d9e6d2;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: stretch;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.row\`**: its children side by side, \`24px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`14px\` between them, \`18px\` air inside, corners \`26px\`, ground \`#f2d8ca\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: center\``, hi: `Sab likho:

- **\`.row\`**: bachche saath-saath, beech mein \`24px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`14px\`, andar \`18px\` hawa, kone \`26px\`, zameen \`#f2d8ca\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: center\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #4a2415;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #b34a25;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Every nail has a name</h3>
    <p>written by three generations. A workshop with four hundred tools and one rule: put it back.</p>
    <button>A tool is a sentence that somebody finished before you.</button>
  </article>
  <article class="card">
    <h3>Apprentices sweep for a year</h3>
    <p>then they understand</p>
    <button>A tool is a sentence that somebody finished before you.</button>
  </article>
</div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  gap: 24px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  padding: 18px;\\n  border-radius: 26px;\\n  background: #f2d8ca;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: center;\\n}");', solution: `.row {
  display: flex;
  gap: 24px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px;
  border-radius: 26px;
  background: #f2d8ca;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: center;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.row\`**: its children side by side, \`25px\` between them
- **\`.card\`**: flex \`1\`, its children one below the other (flex), \`6px\` between them, \`20px\` air inside, corners \`8px\`, ground \`#e8d6f0\`
- **\`.card h3, .card p\`**: no margin
- **\`.card button\`**: pushed to the bottom (automatic margin), \`align-self: flex-end\``, hi: `Sab likho:

- **\`.row\`**: bachche saath-saath, beech mein \`25px\`
- **\`.card\`**: flex \`1\`, bachche ek ke neeche ek (flex), beech mein \`6px\`, andar \`20px\` hawa, kone \`8px\`, zameen \`#e8d6f0\`
- **\`.card h3, .card p\`**: bina margin
- **\`.card button\`**: neeche dhakela (automatic margin), \`align-self: flex-end\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #371645;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #8a35a8;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>10 letters</h3>
    <p>a year. One letter a month, a real stamp, and nobody can see if you are online.</p>
    <button>Find a pen friend</button>
  </article>
  <article class="card">
    <h3>41 countries</h3>
    <p>one language of paper</p>
    <button>Find a pen friend</button>
  </article>
</div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  gap: 25px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 6px;\\n  padding: 20px;\\n  border-radius: 8px;\\n  background: #e8d6f0;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-end;\\n}");', solution: `.row {
  display: flex;
  gap: 25px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 20px;
  border-radius: 8px;
  background: #e8d6f0;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-end;
}`, hint: { en: 'Properties: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`', hi: 'Ye properties lagengi: `display`, `gap`, `flex`, `flex-direction`, `padding`, `border-radius`, `background`, `margin`, `margin-top`, `align-self`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.row\`, \`.card\`, \`.card h3, .card p\`, \`.card button\`

The numbers and colours, not in order: \`#d5e3ff\`, \`0\`, \`1\`, \`18px\`, \`22px\`, \`26px\`, \`8px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.row\`, \`.card\`, \`.card h3, .card p\`, \`.card button\`

Number aur rang, bina kram ke: \`#d5e3ff\`, \`0\`, \`1\`, \`18px\`, \`22px\`, \`26px\`, \`8px\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #10264f;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #2459d6;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>10:00</h3>
    <p>cars out. One Sunday a month without cars. Bring chairs.</p>
    <button>Bring a chair</button>
  </article>
  <article class="card">
    <h3>11:00</h3>
    <p>chairs in</p>
    <button>Bring a chair</button>
  </article>
</div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  gap: 26px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 8px;\\n  padding: 22px;\\n  border-radius: 18px;\\n  background: #d5e3ff;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-start;\\n}");', solution: `.row {
  display: flex;
  gap: 26px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 22px;
  border-radius: 18px;
  background: #d5e3ff;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-start;
}`, hint: { en: 'First step: **`.row`**: its children side by side, `26px` between them', hi: 'Pehla kadam: **`.row`**: bachche saath-saath, beech mein `26px`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.row\`, \`.card\`, \`.card h3, .card p\`, \`.card button\`

The numbers and colours, not in order: \`#ffd6df\`, \`0\`, \`0px\`, \`1\`, \`10px\`, \`24px\`, \`27px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.row\`, \`.card\`, \`.card h3, .card p\`, \`.card button\`

Number aur rang, bina kram ke: \`#ffd6df\`, \`0\`, \`0px\`, \`1\`, \`10px\`, \`24px\`, \`27px\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #571430;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #c92a5f;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Judge</h3>
    <p>also a cat. Bring the case, bring the cat, bring the vase in pieces.</p>
    <button>File a case</button>
  </article>
  <article class="card">
    <h3>Appeal</h3>
    <p>refused</p>
    <button>File a case</button>
  </article>
</div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  gap: 27px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 10px;\\n  padding: 24px;\\n  border-radius: 0px;\\n  background: #ffd6df;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: stretch;\\n}");', solution: `.row {
  display: flex;
  gap: 27px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 24px;
  border-radius: 0px;
  background: #ffd6df;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: stretch;
}`, hint: { en: 'First step: **`.row`**: its children side by side, `27px` between them', hi: 'Pehla kadam: **`.row`**: bachche saath-saath, beech mein `27px`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.row\`, \`.card\`, \`.card h3, .card p\`, \`.card button\`

The numbers and colours, not in order: \`#d5e3ff\`, \`0\`, \`1\`, \`12px\`, \`14px\`, \`26px\`, \`28px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.row\`, \`.card\`, \`.card h3, .card p\`, \`.card button\`

Number aur rang, bina kram ke: \`#d5e3ff\`, \`0\`, \`1\`, \`12px\`, \`14px\`, \`26px\`, \`28px\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #10264f;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #2459d6;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>42</h3>
    <p>is late by three minutes. Buses, bridges, air and water on one map.</p>
    <button>Open the map</button>
  </article>
  <article class="card">
    <h3>Air</h3>
    <p>good until noon</p>
    <button>Open the map</button>
  </article>
</div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  gap: 28px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  padding: 14px;\\n  border-radius: 26px;\\n  background: #d5e3ff;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: center;\\n}");', solution: `.row {
  display: flex;
  gap: 28px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border-radius: 26px;
  background: #d5e3ff;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: center;
}`, hint: { en: 'First step: **`.row`**: its children side by side, `28px` between them', hi: 'Pehla kadam: **`.row`**: bachche saath-saath, beech mein `28px`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.row\`, \`.card\`, \`.card h3, .card p\`, \`.card button\`

The numbers and colours, not in order: \`#f0e0c8\`, \`0\`, \`1\`, \`14px\`, \`16px\`, \`29px\`, \`8px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.row\`, \`.card\`, \`.card h3, .card p\`, \`.card button\`

Number aur rang, bina kram ke: \`#f0e0c8\`, \`0\`, \`1\`, \`14px\`, \`16px\`, \`29px\`, \`8px\`` }, html: `<style data-cs>
@layer base {
  .row {
    color: #3b2a1a;
    font: 16px/1.4 system-ui, sans-serif;
  }
  .card button {
    padding: 10px;
    border: 0;
    border-radius: 8px;
    background: #a8501f;
    color: #ffffff;
    font: 600 14px system-ui, sans-serif;
  }
}
</style>
<div class="row">
  <article class="card">
    <h3>Lemon rice</h3>
    <p>₹180. Everything is made from what the market had at five in the morning.</p>
    <button>Keep a chair for me</button>
  </article>
  <article class="card">
    <h3>Fish with raw mango</h3>
    <p>₹420</p>
    <button>Keep a chair for me</button>
  </article>
</div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  gap: 29px;\\n}\\n.card {\\n  flex: 1;\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  padding: 16px;\\n  border-radius: 8px;\\n  background: #f0e0c8;\\n}\\n.card h3, .card p {\\n  margin: 0;\\n}\\n.card button {\\n  margin-top: auto;\\n  align-self: flex-end;\\n}");', solution: `.row {
  display: flex;
  gap: 29px;
}
.card {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px;
  border-radius: 8px;
  background: #f0e0c8;
}
.card h3, .card p {
  margin: 0;
}
.card button {
  margin-top: auto;
  align-self: flex-end;
}`, hint: { en: 'First step: **`.row`**: its children side by side, `29px` between them', hi: 'Pehla kadam: **`.row`**: bachche saath-saath, beech mein `29px`' } } },
  ],
};
