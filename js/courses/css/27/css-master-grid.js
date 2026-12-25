export default {
  id: 'css-master-grid',
  title: { en: 'Master: Columns', hi: 'Master: Columns' },
  blocks: [
    { en: '`display: grid` and `grid-template-columns: repeat(3, 1fr)` make three equal columns. `repeat(auto-fit, minmax(160px, 1fr))` makes as many as fit, without any media query.', hi: '`display: grid` aur `grid-template-columns: repeat(3, 1fr)` teen barabar column. `repeat(auto-fit, minmax(160px, 1fr))` jitne aayen, bina media query.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.g {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(204px, 1fr));
  gap: 27px;
}
.g section {
  padding: 12px;
  background: #24262d;
  border-radius: 0px;
}
.g section:first-child {
  background: #e8b04b;
  color: #1a1303;
}`, html: `<style data-cs>
@layer base {
  .g {
    color: #f1efe9;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>212 bands</b>
    <br>you have never heard of</section>
    <section>
      <b>Friday</b>
      <br>is the new list</section>
      <section>
        <b>Offline</b>
        <br>for the train</section>
        <section>
          <b>Tin Roof</b>
          <br>Listen now</section>
        </main>` },
    { how: { en: `- **\`.g\`**: a grid, as many equal columns as fit, each at least \`204px\` (\`auto-fit\`), \`27px\` between them
- **\`.g section\`**: \`12px\` air inside, ground \`#24262d\`, corners \`0px\`
- **\`.g section:first-child\`**: ground \`#e8b04b\`, letters \`#1a1303\``, hi: `- **\`.g\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`204px\` (\`auto-fit\`), beech mein \`27px\`
- **\`.g section\`**: andar \`12px\` hawa, zameen \`#24262d\`, kone \`0px\`
- **\`.g section:first-child\`**: zameen \`#e8b04b\`, akshar \`#1a1303\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.g\`**: a grid, two equal columns, \`6px\` between them
- **\`.g section\`**: \`10px\` air inside, ground \`#ffd6df\`, corners \`14px\`
- **\`.g section:first-child\`**: ground \`#c92a5f\`, letters \`#ffffff\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.g\`**: ek grid, do barabar column, beech mein \`6px\`
- **\`.g section\`**: andar \`10px\` hawa, zameen \`#ffd6df\`, kone \`14px\`
- **\`.g section:first-child\`**: zameen \`#c92a5f\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #571430;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Judge</b>
    <br>also a cat</section>
    <section>
      <b>Appeal</b>
      <br>refused</section>
      <section>
        <b>Costs</b>
        <br>one fish</section>
        <section>
          <b>CAT COURT</b>
          <br>File a case</section>
        </main>`, starter: `.g {
  display: grid;
  ___: repeat(2, 1fr);
  gap: 6px;
}
.g section {
  padding: ___;
  background: #ffd6df;
  border-radius: 14px;
}
.g section:first-child {
  ___: #c92a5f;
  color: #ffffff;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 6px;\\n}\\n.g section {\\n  padding: 10px;\\n  background: #ffd6df;\\n  border-radius: 14px;\\n}\\n.g section:first-child {\\n  background: #c92a5f;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
}
.g section {
  padding: 10px;
  background: #ffd6df;
  border-radius: 14px;
}
.g section:first-child {
  background: #c92a5f;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.g\`**: a grid, as many equal columns as fit, each at least \`124px\` (\`auto-fit\`), \`7px\` between them
- **\`.g section\`**: \`12px\` air inside, ground \`#d5e3ff\`, corners \`0px\`
- **\`.g section:last-child\`**: ground \`#2459d6\`, letters \`#ffffff\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.g\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`124px\` (\`auto-fit\`), beech mein \`7px\`
- **\`.g section\`**: andar \`12px\` hawa, zameen \`#d5e3ff\`, kone \`0px\`
- **\`.g section:last-child\`**: zameen \`#2459d6\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #10264f;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>42</b>
    <br>is late by three minutes</section>
    <section>
      <b>Air</b>
      <br>good until noon</section>
      <section>
        <b>Bridge</b>
        <br>open at six</section>
        <section>
          <b>Pulse</b>
          <br>Open the map</section>
        </main>`, starter: `.g {
  display: ___;
  grid-template-columns: repeat(auto-fit, minmax(124px, 1fr));
  gap: 7px;
}
.g section {
  padding: ___;
  background: #d5e3ff;
  ___: 0px;
}
.g section:last-child {
  background: #2459d6;
  color: #ffffff;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(124px, 1fr));\\n  gap: 7px;\\n}\\n.g section {\\n  padding: 12px;\\n  background: #d5e3ff;\\n  border-radius: 0px;\\n}\\n.g section:last-child {\\n  background: #2459d6;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(124px, 1fr));
  gap: 7px;
}
.g section {
  padding: 12px;
  background: #d5e3ff;
  border-radius: 0px;
}
.g section:last-child {
  background: #2459d6;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.g\`**: a grid, columns \`2fr 1fr\`, \`8px\` between them
- **\`.g section\`**: \`14px\` air inside, ground \`#f0e0c8\`, corners \`8px\`
- **\`.g section:nth-child(2)\`**: ground \`#a8501f\`, letters \`#ffffff\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.g\`**: ek grid, column \`2fr 1fr\`, beech mein \`8px\`
- **\`.g section\`**: andar \`14px\` hawa, zameen \`#f0e0c8\`, kone \`8px\`
- **\`.g section:nth-child(2)\`**: zameen \`#a8501f\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #3b2a1a;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Lemon rice</b>
    <br>₹180</section>
    <section>
      <b>Fish with raw mango</b>
      <br>₹420</section>
      <section>
        <b>Banana, burnt sugar</b>
        <br>₹150</section>
        <section>
          <b>Kitchen Table</b>
          <br>Keep a chair for me</section>
        </main>`, starter: `.g {
  display: grid;
  grid-template-columns: 2fr 1fr;
  ___: 8px;
}
.g section {
  padding: 14px;
  background: #f0e0c8;
  ___: 8px;
}
.g section:nth-child(2) {
  background: #a8501f;
  color: ___;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr;\\n  gap: 8px;\\n}\\n.g section {\\n  padding: 14px;\\n  background: #f0e0c8;\\n  border-radius: 8px;\\n}\\n.g section:nth-child(2) {\\n  background: #a8501f;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 8px;
}
.g section {
  padding: 14px;
  background: #f0e0c8;
  border-radius: 8px;
}
.g section:nth-child(2) {
  background: #a8501f;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.g\`**: a grid, columns \`96px 1fr\`, \`9px\` between them
- **\`.g section\`**: \`16px\` air inside, ground \`#e8d6f0\`, corners \`22px\`
- **\`.g section:first-child\`**: ground \`#8a35a8\`, letters \`#ffffff\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.g\`**: ek grid, column \`96px 1fr\`, beech mein \`9px\`
- **\`.g section\`**: andar \`16px\` hawa, zameen \`#e8d6f0\`, kone \`22px\`
- **\`.g section:first-child\`**: zameen \`#8a35a8\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #371645;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>One evening</b>
    <br>₹600</section>
    <section>
      <b>Ten evenings</b>
      <br>₹5,200</section>
      <section>
        <b>Children, Saturday</b>
        <br>₹350</section>
        <section>
          <b>Drawing Room</b>
          <br>Sign up</section>
        </main>`, starter: `.g {
  display: grid;
  ___: 96px 1fr;
  gap: 9px;
}
.g section {
  padding: 16px;
  background: ___;
  border-radius: 22px;
}
.g section:first-child {
  background: #8a35a8;
  color: ___;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 96px 1fr;\\n  gap: 9px;\\n}\\n.g section {\\n  padding: 16px;\\n  background: #e8d6f0;\\n  border-radius: 22px;\\n}\\n.g section:first-child {\\n  background: #8a35a8;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 9px;
}
.g section {
  padding: 16px;
  background: #e8d6f0;
  border-radius: 22px;
}
.g section:first-child {
  background: #8a35a8;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.g\`**: columns \`1fr 1fr 1fr\`
- **\`.g section\`**: \`18px\` air inside, corners \`14px\`
- **\`.g section:last-child\`**: letters \`#ffffff\``, hi: `Ye lines abhi baaki hain:

- **\`.g\`**: column \`1fr 1fr 1fr\`
- **\`.g section\`**: andar \`18px\` hawa, kone \`14px\`
- **\`.g section:last-child\`**: akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #10264f;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>T-3 h</b>
    <br>Picnic</section>
    <section>
      <b>T-1 h</b>
      <br>Quiet, please</section>
      <section>
        <b>T+0</b>
        <br>Louder than you think</section>
        <section>
          <b>Lift-off</b>
          <br>Stand on the hill</section>
        </main>`, starter: `.g {
  display: grid;
  gap: 10px;
}
.g section {
  background: #d5e3ff;
}
.g section:last-child {
  background: #2459d6;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr 1fr;\\n  gap: 10px;\\n}\\n.g section {\\n  padding: 18px;\\n  background: #d5e3ff;\\n  border-radius: 14px;\\n}\\n.g section:last-child {\\n  background: #2459d6;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
}
.g section {
  padding: 18px;
  background: #d5e3ff;
  border-radius: 14px;
}
.g section:last-child {
  background: #2459d6;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.g\`**: a grid, \`11px\` between them
- **\`.g section\`**: ground \`#f2d8ca\`
- **\`.g section:nth-child(2)\`**: ground \`#b34a25\``, hi: `Ye lines abhi baaki hain:

- **\`.g\`**: ek grid, beech mein \`11px\`
- **\`.g section\`**: zameen \`#f2d8ca\`
- **\`.g section:nth-child(2)\`**: zameen \`#b34a25\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #4a2415;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Sat</b>
    <br>Until noon</section>
    <section>
      <b>Sun</b>
      <br>Until empty</section>
      <section>
        <b>Rain</b>
        <br>Also good</section>
        <section>
          <b>Red Market</b>
          <br>Bring a basket</section>
        </main>`, starter: `.g {
  grid-template-columns: repeat(2, 1fr);
}
.g section {
  padding: 10px;
  border-radius: 0px;
}
.g section:nth-child(2) {
  color: #ffffff;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 11px;\\n}\\n.g section {\\n  padding: 10px;\\n  background: #f2d8ca;\\n  border-radius: 0px;\\n}\\n.g section:nth-child(2) {\\n  background: #b34a25;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 11px;
}
.g section {
  padding: 10px;
  background: #f2d8ca;
  border-radius: 0px;
}
.g section:nth-child(2) {
  background: #b34a25;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.g\`**: as many equal columns as fit, each at least \`144px\` (\`auto-fit\`)
- **\`.g section\`**: \`12px\` air inside, corners \`8px\`
- **\`.g section:first-child\`**: letters \`#ffffff\``, hi: `Ye lines abhi baaki hain:

- **\`.g\`**: jitne aayen utne barabar column, har ek kam se kam \`144px\` (\`auto-fit\`)
- **\`.g section\`**: andar \`12px\` hawa, kone \`8px\`
- **\`.g section:first-child\`**: akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #371645;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Twelve colours</b>
    <br>₹240</section>
    <section>
      <b>Letter set</b>
      <br>₹420</section>
      <section>
        <b>One good pencil</b>
        <br>₹35</section>
        <section>
          <b>Paper and Lead</b>
          <br>Bag (5)</section>
        </main>`, starter: `.g {
  display: grid;
  gap: 12px;
}
.g section {
  background: #e8d6f0;
}
.g section:first-child {
  background: #8a35a8;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(144px, 1fr));\\n  gap: 12px;\\n}\\n.g section {\\n  padding: 12px;\\n  background: #e8d6f0;\\n  border-radius: 8px;\\n}\\n.g section:first-child {\\n  background: #8a35a8;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(144px, 1fr));
  gap: 12px;
}
.g section {
  padding: 12px;
  background: #e8d6f0;
  border-radius: 8px;
}
.g section:first-child {
  background: #8a35a8;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.g\`**: a grid, \`13px\` between them
- **\`.g section\`**: ground \`#f0e0c8\`
- **\`.g section:last-child\`**: ground \`#a8501f\``, hi: `Ye lines abhi baaki hain:

- **\`.g\`**: ek grid, beech mein \`13px\`
- **\`.g section\`**: zameen \`#f0e0c8\`
- **\`.g section:last-child\`**: zameen \`#a8501f\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #3b2a1a;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Butter</b>
    <br>from one farm</section>
    <section>
      <b>Time</b>
      <br>two days</section>
      <section>
        <b>Shelf</b>
        <br>empty by eleven</section>
        <section>
          <b>Butterfield</b>
          <br>See what is left</section>
        </main>`, starter: `.g {
  grid-template-columns: 2fr 1fr;
}
.g section {
  padding: 14px;
  border-radius: 22px;
}
.g section:last-child {
  color: #ffffff;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr;\\n  gap: 13px;\\n}\\n.g section {\\n  padding: 14px;\\n  background: #f0e0c8;\\n  border-radius: 22px;\\n}\\n.g section:last-child {\\n  background: #a8501f;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 13px;
}
.g section {
  padding: 14px;
  background: #f0e0c8;
  border-radius: 22px;
}
.g section:last-child {
  background: #a8501f;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.g\`**: a grid, columns \`106px 1fr\`, \`14px\` between them
- **\`.g section\`**: \`16px\` air inside, ground \`#cdeee2\`, corners \`14px\`
- **\`.g section:nth-child(2)\`**: ground \`#0f7f69\`, letters \`#ffffff\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.g\`**: ek grid, column \`106px 1fr\`, beech mein \`14px\`
- **\`.g section\`**: andar \`16px\` hawa, zameen \`#cdeee2\`, kone \`14px\`
- **\`.g section:nth-child(2)\`**: zameen \`#0f7f69\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #0f3d36;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Aloe</b>
    <br>from our garden</section>
    <section>
      <b>Oil</b>
      <br>cold pressed</section>
      <section>
        <b>Nothing</b>
        <br>no perfume, no colour</section>
        <section>
          <b>Leaf and Water</b>
          <br>Read the label</section>
        </main>`, starter: `.g {
  display grid;
  grid-template-columns: 106px 1fr;
  gap: 14px;
}
.g section {
  padding: 16px;
  bacground: #cdeee2;
  border-radius: 14px;
}
.g section:nth-child(2) {
  background: #0f7f69;
  color: #ffffff;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 106px 1fr;\\n  gap: 14px;\\n}\\n.g section {\\n  padding: 16px;\\n  background: #cdeee2;\\n  border-radius: 14px;\\n}\\n.g section:nth-child(2) {\\n  background: #0f7f69;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 106px 1fr;
  gap: 14px;
}
.g section {
  padding: 16px;
  background: #cdeee2;
  border-radius: 14px;
}
.g section:nth-child(2) {
  background: #0f7f69;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.g\`**: a grid, columns \`1fr 1fr 1fr\`, \`15px\` between them
- **\`.g section\`**: \`18px\` air inside, ground \`#1f2450\`, corners \`0px\`
- **\`.g section:first-child\`**: ground \`#8ea2ff\`, letters \`#0d1030\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.g\`**: ek grid, column \`1fr 1fr 1fr\`, beech mein \`15px\`
- **\`.g section\`**: andar \`18px\` hawa, zameen \`#1f2450\`, kone \`0px\`
- **\`.g section:first-child\`**: zameen \`#8ea2ff\`, akshar \`#0d1030\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #e9ebff;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>May</b>
    <br>Jupiter, high and bright</section>
    <section>
      <b>August</b>
      <br>falling stars, make a list</section>
      <section>
        <b>December</b>
        <br>Orion, and hot soup</section>
        <section>
          <b>Dark Valley</b>
          <br>New moon nights only.</section>
        </main>`, starter: `.g {
  display: grid;
  grid-template-columns = 1fr 1fr 1fr;
  gap: 15px;
}
.g section {
  padding: 18px;
  background: #1f2450;
  border-radius: "0px";
}
.g section:first-child {
  background: #8ea2ff;
  color: #0d1030;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr 1fr;\\n  gap: 15px;\\n}\\n.g section {\\n  padding: 18px;\\n  background: #1f2450;\\n  border-radius: 0px;\\n}\\n.g section:first-child {\\n  background: #8ea2ff;\\n  color: #0d1030;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 15px;
}
.g section {
  padding: 18px;
  background: #1f2450;
  border-radius: 0px;
}
.g section:first-child {
  background: #8ea2ff;
  color: #0d1030;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.g\`**: a grid, two equal columns, \`16px\` between them
- **\`.g section\`**: \`10px\` air inside, ground \`#f0e0c8\`, corners \`8px\`
- **\`.g section:last-child\`**: ground \`#a8501f\`, letters \`#ffffff\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.g\`**: ek grid, do barabar column, beech mein \`16px\`
- **\`.g section\`**: andar \`10px\` hawa, zameen \`#f0e0c8\`, kone \`8px\`
- **\`.g section:last-child\`**: zameen \`#a8501f\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #3b2a1a;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>The table is from an old boat</b>
    <br>you can still see the holes</section>
    <section>
      <b>The cups do not match</b>
      <br>that is the point</section>
      <section>
        <b>We asked eight people for one story</b>
        <br>we got eleven</section>
        <section>
          <b>The Table, issue 9</b>
          <br>Whoever pours the tea leads the meeting.</section>
        </main>`, starter: `.g {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gaps: 16px;
}
.g section {
  padding: 10px;
  background: #f0e0c8;
  border-radius: 8px;
}
.g section:last-child {
  background #a8501f;
  color: #ffffff;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 16px;\\n}\\n.g section {\\n  padding: 10px;\\n  background: #f0e0c8;\\n  border-radius: 8px;\\n}\\n.g section:last-child {\\n  background: #a8501f;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.g section {
  padding: 10px;
  background: #f0e0c8;
  border-radius: 8px;
}
.g section:last-child {
  background: #a8501f;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.g\`**: a grid, as many equal columns as fit, each at least \`164px\` (\`auto-fit\`), \`17px\` between them
- **\`.g section\`**: \`12px\` air inside, ground \`#cfe7f2\`, corners \`22px\`
- **\`.g section:nth-child(2)\`**: ground \`#0f7ea8\`, letters \`#ffffff\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.g\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`164px\` (\`auto-fit\`), beech mein \`17px\`
- **\`.g section\`**: andar \`12px\` hawa, zameen \`#cfe7f2\`, kone \`22px\`
- **\`.g section:nth-child(2)\`**: zameen \`#0f7ea8\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #0b3954;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Water is for drinking</b>
    <br>you wash with salt</section>
    <section>
      <b>Sleep comes in small pieces</b>
      <br>four of them</section>
      <section>
        <b>Land smells first</b>
        <br>then you see it</section>
        <section>
          <b>Salt Diary</b>
          <br>The sea does not care about your plans.</section>
        </main>`, starter: `.g {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(164px, 1fr));
  gap: 17px;
}
.g section {
  padding: "12px";
  background: #cfe7f2;
  border-radius: 22px;
}
.g section:nth-child(2) {
  background: #0f7ea8;
  color = #ffffff;
}`, test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(164px, 1fr));\\n  gap: 17px;\\n}\\n.g section {\\n  padding: 12px;\\n  background: #cfe7f2;\\n  border-radius: 22px;\\n}\\n.g section:nth-child(2) {\\n  background: #0f7ea8;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(164px, 1fr));
  gap: 17px;
}
.g section {
  padding: 12px;
  background: #cfe7f2;
  border-radius: 22px;
}
.g section:nth-child(2) {
  background: #0f7ea8;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.g\`**: a grid, columns \`2fr 1fr\`, \`18px\` between them
- **\`.g section\`**: \`14px\` air inside, ground \`#24262d\`, corners \`14px\`
- **\`.g section:first-child\`**: ground \`#e8b04b\`, letters \`#1a1303\``, hi: `Sab likho:

- **\`.g\`**: ek grid, column \`2fr 1fr\`, beech mein \`18px\`
- **\`.g section\`**: andar \`14px\` hawa, zameen \`#24262d\`, kone \`14px\`
- **\`.g section:first-child\`**: zameen \`#e8b04b\`, akshar \`#1a1303\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #f1efe9;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>212 bands</b>
    <br>you have never heard of</section>
    <section>
      <b>Friday</b>
      <br>is the new list</section>
      <section>
        <b>Offline</b>
        <br>for the train</section>
        <section>
          <b>Tin Roof</b>
          <br>Listen now</section>
        </main>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr;\\n  gap: 18px;\\n}\\n.g section {\\n  padding: 14px;\\n  background: #24262d;\\n  border-radius: 14px;\\n}\\n.g section:first-child {\\n  background: #e8b04b;\\n  color: #1a1303;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 18px;
}
.g section {
  padding: 14px;
  background: #24262d;
  border-radius: 14px;
}
.g section:first-child {
  background: #e8b04b;
  color: #1a1303;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.g\`**: a grid, columns \`116px 1fr\`, \`19px\` between them
- **\`.g section\`**: \`16px\` air inside, ground \`#f2d8ca\`, corners \`0px\`
- **\`.g section:last-child\`**: ground \`#b34a25\`, letters \`#ffffff\``, hi: `Sab likho:

- **\`.g\`**: ek grid, column \`116px 1fr\`, beech mein \`19px\`
- **\`.g section\`**: andar \`16px\` hawa, zameen \`#f2d8ca\`, kone \`0px\`
- **\`.g section:last-child\`**: zameen \`#b34a25\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #4a2415;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>3,400</b>
    <br>things saved</section>
    <section>
      <b>12 min</b>
      <br>until the first answer</section>
      <section>
        <b>1 rule</b>
        <br>put it back</section>
        <section>
          <b>Fixit</b>
          <br>Ask for help</section>
        </main>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 116px 1fr;\\n  gap: 19px;\\n}\\n.g section {\\n  padding: 16px;\\n  background: #f2d8ca;\\n  border-radius: 0px;\\n}\\n.g section:last-child {\\n  background: #b34a25;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 116px 1fr;
  gap: 19px;
}
.g section {
  padding: 16px;
  background: #f2d8ca;
  border-radius: 0px;
}
.g section:last-child {
  background: #b34a25;
  color: #ffffff;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.g\`**: a grid, columns \`1fr 1fr 1fr\`, \`20px\` between them
- **\`.g section\`**: \`18px\` air inside, ground \`#fbefad\`, corners \`8px\`
- **\`.g section:nth-child(2)\`**: ground \`#f2c200\`, letters \`#2a2300\``, hi: `Sab likho:

- **\`.g\`**: ek grid, column \`1fr 1fr 1fr\`, beech mein \`20px\`
- **\`.g section\`**: andar \`18px\` hawa, zameen \`#fbefad\`, kone \`8px\`
- **\`.g section:nth-child(2)\`**: zameen \`#f2c200\`, akshar \`#2a2300\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #3a3204;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Saved</b>
    <br>8,112 pencils</section>
    <section>
      <b>Returned</b>
      <br>3</section>
      <section>
        <b>Poems</b>
        <br>940, two of them good</section>
        <section>
          <b>PENCIL BANK</b>
          <br>Open an account</section>
        </main>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr 1fr;\\n  gap: 20px;\\n}\\n.g section {\\n  padding: 18px;\\n  background: #fbefad;\\n  border-radius: 8px;\\n}\\n.g section:nth-child(2) {\\n  background: #f2c200;\\n  color: #2a2300;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
}
.g section {
  padding: 18px;
  background: #fbefad;
  border-radius: 8px;
}
.g section:nth-child(2) {
  background: #f2c200;
  color: #2a2300;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.g\`**: a grid, two equal columns, \`21px\` between them
- **\`.g section\`**: \`10px\` air inside, ground \`#163530\`, corners \`22px\`
- **\`.g section:first-child\`**: ground \`#5fd3a2\`, letters \`#06231a\``, hi: `Sab likho:

- **\`.g\`**: ek grid, do barabar column, beech mein \`21px\`
- **\`.g section\`**: andar \`10px\` hawa, zameen \`#163530\`, kone \`22px\`
- **\`.g section:first-child\`**: zameen \`#5fd3a2\`, akshar \`#06231a\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #e4f3ec;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Rain</b>
    <br>on leaves, not on a roof</section>
    <section>
      <b>Birds</b>
      <br>eleven kinds</section>
      <section>
        <b>Nobody</b>
        <br>talks</section>
        <section>
          <b>Breathe</b>
          <br>Press play</section>
        </main>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 21px;\\n}\\n.g section {\\n  padding: 10px;\\n  background: #163530;\\n  border-radius: 22px;\\n}\\n.g section:first-child {\\n  background: #5fd3a2;\\n  color: #06231a;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 21px;
}
.g section {
  padding: 10px;
  background: #163530;
  border-radius: 22px;
}
.g section:first-child {
  background: #5fd3a2;
  color: #06231a;
}`, hint: { en: 'Properties: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `border-radius`, `color`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.g\`, \`.g section\`, \`.g section:last-child\`

The numbers and colours, not in order: \`#1a1303\`, \`#24262d\`, \`#e8b04b\`, \`12px\`, \`14px\`, \`22px\`, \`repeat(auto-fit, minmax(184px, 1fr))\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.g\`, \`.g section\`, \`.g section:last-child\`

Number aur rang, bina kram ke: \`#1a1303\`, \`#24262d\`, \`#e8b04b\`, \`12px\`, \`14px\`, \`22px\`, \`repeat(auto-fit, minmax(184px, 1fr))\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #f1efe9;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>One hand</b>
    <br>shows the hour</section>
    <section>
      <b>Colour</b>
      <br>shows the light outside</section>
      <section>
        <b>Nothing</b>
        <br>rings</section>
        <section>
          <b>Second</b>
          <br>See the watch</section>
        </main>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(184px, 1fr));\\n  gap: 22px;\\n}\\n.g section {\\n  padding: 12px;\\n  background: #24262d;\\n  border-radius: 14px;\\n}\\n.g section:last-child {\\n  background: #e8b04b;\\n  color: #1a1303;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(184px, 1fr));
  gap: 22px;
}
.g section {
  padding: 12px;
  background: #24262d;
  border-radius: 14px;
}
.g section:last-child {
  background: #e8b04b;
  color: #1a1303;
}`, hint: { en: 'First step: **`.g`**: a grid, as many equal columns as fit, each at least `184px` (`auto-fit`), `22px` between them', hi: 'Pehla kadam: **`.g`**: ek grid, jitne aayen utne barabar column, har ek kam se kam `184px` (`auto-fit`), beech mein `22px`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.g\`, \`.g section\`, \`.g section:nth-child(2)\`

The numbers and colours, not in order: \`#3c7a45\`, \`#d9e6d2\`, \`#ffffff\`, \`0px\`, \`14px\`, \`23px\`, \`2fr 1fr\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.g\`, \`.g section\`, \`.g section:nth-child(2)\`

Number aur rang, bina kram ke: \`#3c7a45\`, \`#d9e6d2\`, \`#ffffff\`, \`0px\`, \`14px\`, \`23px\`, \`2fr 1fr\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #1f3324;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>Lamp, new cable</b>
    <br>₹250</section>
    <section>
      <b>Radio, sound is back</b>
      <br>₹700</section>
      <section>
        <b>Chair, stops talking</b>
        <br>₹400</section>
        <section>
          <b>Workshop 12</b>
          <br>Bring it in</section>
        </main>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 2fr 1fr;\\n  gap: 23px;\\n}\\n.g section {\\n  padding: 14px;\\n  background: #d9e6d2;\\n  border-radius: 0px;\\n}\\n.g section:nth-child(2) {\\n  background: #3c7a45;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 23px;
}
.g section {
  padding: 14px;
  background: #d9e6d2;
  border-radius: 0px;
}
.g section:nth-child(2) {
  background: #3c7a45;
  color: #ffffff;
}`, hint: { en: 'First step: **`.g`**: a grid, columns `2fr 1fr`, `23px` between them', hi: 'Pehla kadam: **`.g`**: ek grid, column `2fr 1fr`, beech mein `23px`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.g\`, \`.g section\`, \`.g section:first-child\`

The numbers and colours, not in order: \`#2a2300\`, \`#f2c200\`, \`#fbefad\`, \`126px 1fr\`, \`16px\`, \`24px\`, \`8px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.g\`, \`.g section\`, \`.g section:first-child\`

Number aur rang, bina kram ke: \`#2a2300\`, \`#f2c200\`, \`#fbefad\`, \`126px 1fr\`, \`16px\`, \`24px\`, \`8px\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #3a3204;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>18:00</b>
    <br>Tin Roof Trio</section>
    <section>
      <b>19:30</b>
      <br>Farida and the Lifts</section>
      <section>
        <b>21:00</b>
        <br>DJ Umbrella</section>
        <section>
          <b>Monsoon Loud</b>
          <br>Tickets at the gate</section>
        </main>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 126px 1fr;\\n  gap: 24px;\\n}\\n.g section {\\n  padding: 16px;\\n  background: #fbefad;\\n  border-radius: 8px;\\n}\\n.g section:first-child {\\n  background: #f2c200;\\n  color: #2a2300;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 126px 1fr;
  gap: 24px;
}
.g section {
  padding: 16px;
  background: #fbefad;
  border-radius: 8px;
}
.g section:first-child {
  background: #f2c200;
  color: #2a2300;
}`, hint: { en: 'First step: **`.g`**: a grid, columns `126px 1fr`, `24px` between them', hi: 'Pehla kadam: **`.g`**: ek grid, column `126px 1fr`, beech mein `24px`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.g\`, \`.g section\`, \`.g section:last-child\`

The numbers and colours, not in order: \`#8a35a8\`, \`#e8d6f0\`, \`#ffffff\`, \`18px\`, \`1fr 1fr 1fr\`, \`22px\`, \`25px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.g\`, \`.g section\`, \`.g section:last-child\`

Number aur rang, bina kram ke: \`#8a35a8\`, \`#e8d6f0\`, \`#ffffff\`, \`18px\`, \`1fr 1fr 1fr\`, \`22px\`, \`25px\`` }, html: `<style data-cs>
@layer base {
  .g {
    color: #371645;
    font: 16px/1.4 system-ui, sans-serif;
  }
}
</style>
<main class="g">
  <section>
    <b>14:00</b>
    <br>Sleeping</section>
    <section>
      <b>15:00</b>
      <br>Looking</section>
      <section>
        <b>16:00</b>
        <br>Leaving</section>
        <section>
          <b>Whisker Fest</b>
          <br>Do nothing with us</section>
        </main>`, starter: '', test: 'return sheet(".g {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr 1fr;\\n  gap: 25px;\\n}\\n.g section {\\n  padding: 18px;\\n  background: #e8d6f0;\\n  border-radius: 22px;\\n}\\n.g section:last-child {\\n  background: #8a35a8;\\n  color: #ffffff;\\n}");', solution: `.g {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 25px;
}
.g section {
  padding: 18px;
  background: #e8d6f0;
  border-radius: 22px;
}
.g section:last-child {
  background: #8a35a8;
  color: #ffffff;
}`, hint: { en: 'First step: **`.g`**: a grid, columns `1fr 1fr 1fr`, `25px` between them', hi: 'Pehla kadam: **`.g`**: ek grid, column `1fr 1fr 1fr`, beech mein `25px`' } } },
  ],
};
