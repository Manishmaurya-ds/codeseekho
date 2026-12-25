export default {
  id: 'css-master-cq',
  title: { en: 'Master: Cards that ask their box', hi: 'Master: Cards jo apne box se poochhen' },
  blocks: [
    { en: 'The parent says `container-type: inline-size`. The child asks `@container (min-width: 400px)`. So the same card is narrow in the side bar and wide in the middle, on the same screen.', hi: 'Parent kehta hai `container-type: inline-size`. Bachcha poochhta hai `@container (min-width: 400px)`. Wahi card sidebar mein patla, beech mein chauda, ek hi screen par.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 11px;
}
@container (min-width: 248px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .card b {
    font-size: 25px;
  }
}
.card img {
  border-radius: 12px;
}`, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #f2d8ca;
    color: #4a2415;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/cafe.jpg" alt="Small cafe">
    <b>Corner Seven</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/cafe.jpg" alt="Small cafe">
    <b>Corner Seven</b>
  </article>
</div>` },
    { how: { en: `- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`11px\` between them
- In \`@container (min-width: 248px)\`: **\`.card\`**: two equal columns, middle from top to bottom
- In \`@container (min-width: 248px)\`: **\`.card b\`**: letters \`25px\` big
- **\`.card img\`**: corners \`12px\``, hi: `- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`11px\`
- \`@container (min-width: 248px)\` mein: **\`.card\`**: do barabar column, upar-neeche se beech mein
- \`@container (min-width: 248px)\` mein: **\`.card b\`**: akshar \`25px\` bade
- **\`.card img\`**: kone \`12px\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`8px\` between them
- In \`@container (min-width: 240px)\`: **\`.card\`**: two equal columns, middle from top to bottom
- In \`@container (min-width: 240px)\`: **\`.card b\`**: letters \`22px\` big
- **\`.card img\`**: corners \`12px\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`8px\`
- \`@container (min-width: 240px)\` mein: **\`.card\`**: do barabar column, upar-neeche se beech mein
- \`@container (min-width: 240px)\` mein: **\`.card b\`**: akshar \`22px\` bade
- **\`.card img\`**: kone \`12px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #d5e3ff;
    color: #10264f;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/code.jpg" alt="Code on a screen">
    <b>Kite</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/code.jpg" alt="Code on a screen">
    <b>Kite</b>
  </article>
</div>`, starter: `.slot {
  container-type: inline-size;
}
.card {
  ___: grid;
  gap: 8px;
}
@container (min-width: 240px) {
  .card {
    grid-template-columns: ___;
    align-items: center;
  }
  .card b {
    ___: 22px;
  }
}
.card img {
  border-radius: 12px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 8px;\\n}\\n@container (min-width: 240px) {\\n  .card {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n  }\\n  .card b {\\n    font-size: 22px;\\n  }\\n}\\n.card img {\\n  border-radius: 12px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 8px;
}
@container (min-width: 240px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .card b {
    font-size: 22px;
  }
}
.card img {
  border-radius: 12px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`9px\` between them
- In \`@container (min-width: 248px)\`: **\`.card\`**: columns \`2fr 1fr\`, all stand at the bottom
- In \`@container (min-width: 248px)\`: **\`.card b\`**: letters \`23px\` big
- **\`.card img\`**: corners \`0px\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`9px\`
- \`@container (min-width: 248px)\` mein: **\`.card\`**: column \`2fr 1fr\`, sab neeche khade
- \`@container (min-width: 248px)\` mein: **\`.card b\`**: akshar \`23px\` bade
- **\`.card img\`**: kone \`0px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #d9e6d2;
    color: #1f3324;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/paper.jpg" alt="Paper">
    <b>Leaf</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/paper.jpg" alt="Paper">
    <b>Leaf</b>
  </article>
</div>`, starter: `.slot {
  container-type: ___;
}
.card {
  display: grid;
  gap: 9px;
}
@container (min-width: 248px) {
  .card {
    grid-template-columns: ___;
    align-items: end;
  }
  .card b {
    ___: 23px;
  }
}
.card img {
  border-radius: 0px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 9px;\\n}\\n@container (min-width: 248px) {\\n  .card {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: end;\\n  }\\n  .card b {\\n    font-size: 23px;\\n  }\\n}\\n.card img {\\n  border-radius: 0px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 9px;
}
@container (min-width: 248px) {
  .card {
    grid-template-columns: 2fr 1fr;
    align-items: end;
  }
  .card b {
    font-size: 23px;
  }
}
.card img {
  border-radius: 0px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`10px\` between them
- In \`@container (min-width: 256px)\`: **\`.card\`**: columns \`110px 1fr\`, all begin at the top
- In \`@container (min-width: 256px)\`: **\`.card b\`**: letters \`24px\` big
- **\`.card img\`**: corners \`20px\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`10px\`
- \`@container (min-width: 256px)\` mein: **\`.card\`**: column \`110px 1fr\`, sab upar se shuru
- \`@container (min-width: 256px)\` mein: **\`.card b\`**: akshar \`24px\` bade
- **\`.card img\`**: kone \`20px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #ffd6df;
    color: #571430;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/telephone.jpg" alt="Old telephone">
    <b>CALL YOUR MOTHER</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/telephone.jpg" alt="Old telephone">
    <b>CALL YOUR MOTHER</b>
  </article>
</div>`, starter: `.slot {
  container-type: ___;
}
.card {
  display: grid;
  ___: 10px;
}
@container (min-width: 256px) {
  .card {
    grid-template-columns: 110px 1fr;
    align-items: start;
  }
  .card b {
    ___: 24px;
  }
}
.card img {
  border-radius: 20px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 10px;\\n}\\n@container (min-width: 256px) {\\n  .card {\\n    grid-template-columns: 110px 1fr;\\n    align-items: start;\\n  }\\n  .card b {\\n    font-size: 24px;\\n  }\\n}\\n.card img {\\n  border-radius: 20px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 10px;
}
@container (min-width: 256px) {
  .card {
    grid-template-columns: 110px 1fr;
    align-items: start;
  }
  .card b {
    font-size: 24px;
  }
}
.card img {
  border-radius: 20px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`11px\` between them
- In \`@container (min-width: 264px)\`: **\`.card\`**: two equal columns, middle from top to bottom
- In \`@container (min-width: 264px)\`: **\`.card b\`**: letters \`25px\` big
- **\`.card img\`**: corners \`12px\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`11px\`
- \`@container (min-width: 264px)\` mein: **\`.card\`**: do barabar column, upar-neeche se beech mein
- \`@container (min-width: 264px)\` mein: **\`.card b\`**: akshar \`25px\` bade
- **\`.card img\`**: kone \`12px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #d9e6d2;
    color: #1f3324;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <b>FREE TEA</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <b>FREE TEA</b>
  </article>
</div>`, starter: `.slot {
  container-type: ___;
}
.card {
  display: grid;
  ___: 11px;
}
@container (min-width: 264px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: ___;
  }
  .card b {
    font-size: 25px;
  }
}
.card img {
  border-radius: 12px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 11px;\\n}\\n@container (min-width: 264px) {\\n  .card {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n  }\\n  .card b {\\n    font-size: 25px;\\n  }\\n}\\n.card img {\\n  border-radius: 12px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 11px;
}
@container (min-width: 264px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .card b {
    font-size: 25px;
  }
}
.card img {
  border-radius: 12px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.card\`**: a grid
- In \`@container (min-width: 272px)\`: **\`.card\`**: columns \`2fr 1fr\`
- In \`@container (min-width: 272px)\`: **\`.card b\`**: letters \`26px\` big`, hi: `Ye lines abhi baaki hain:

- **\`.card\`**: ek grid
- \`@container (min-width: 272px)\` mein: **\`.card\`**: column \`2fr 1fr\`
- \`@container (min-width: 272px)\` mein: **\`.card b\`**: akshar \`26px\` bade` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #1f2450;
    color: #e9ebff;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/guitar.jpg" alt="Guitar player">
    <b>Backstage</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/guitar.jpg" alt="Guitar player">
    <b>Backstage</b>
  </article>
</div>`, starter: `.slot {
  container-type: inline-size;
}
.card {
  gap: 12px;
}
@container (min-width: 272px) {
  .card {
    align-items: end;
  }
  .card b {
  }
}
.card img {
  border-radius: 0px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 12px;\\n}\\n@container (min-width: 272px) {\\n  .card {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: end;\\n  }\\n  .card b {\\n    font-size: 26px;\\n  }\\n}\\n.card img {\\n  border-radius: 0px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 12px;
}
@container (min-width: 272px) {
  .card {
    grid-template-columns: 2fr 1fr;
    align-items: end;
  }
  .card b {
    font-size: 26px;
  }
}
.card img {
  border-radius: 0px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: \`13px\` between them
- In \`@container (min-width: 240px)\`: **\`.card\`**: all begin at the top
- **\`.card img\`**: corners \`20px\``, hi: `Ye lines abhi baaki hain:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: beech mein \`13px\`
- \`@container (min-width: 240px)\` mein: **\`.card\`**: sab upar se shuru
- **\`.card img\`**: kone \`20px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #24262d;
    color: #f1efe9;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/coffee.jpg" alt="Eight cups of coffee">
    <b>Night Shift</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/coffee.jpg" alt="Eight cups of coffee">
    <b>Night Shift</b>
  </article>
</div>`, starter: `.slot {
}
.card {
  display: grid;
}
@container (min-width: 240px) {
  .card {
    grid-template-columns: 110px 1fr;
  }
  .card b {
    font-size: 27px;
  }
}
.card img {
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 13px;\\n}\\n@container (min-width: 240px) {\\n  .card {\\n    grid-template-columns: 110px 1fr;\\n    align-items: start;\\n  }\\n  .card b {\\n    font-size: 27px;\\n  }\\n}\\n.card img {\\n  border-radius: 20px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 13px;
}
@container (min-width: 240px) {
  .card {
    grid-template-columns: 110px 1fr;
    align-items: start;
  }
  .card b {
    font-size: 27px;
  }
}
.card img {
  border-radius: 20px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.card\`**: a grid
- In \`@container (min-width: 248px)\`: **\`.card\`**: two equal columns
- In \`@container (min-width: 248px)\`: **\`.card b\`**: letters \`22px\` big`, hi: `Ye lines abhi baaki hain:

- **\`.card\`**: ek grid
- \`@container (min-width: 248px)\` mein: **\`.card\`**: do barabar column
- \`@container (min-width: 248px)\` mein: **\`.card b\`**: akshar \`22px\` bade` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #f2d8ca;
    color: #4a2415;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/cameras.jpg" alt="Old cameras">
    <b>Photo Kiosk</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/cameras.jpg" alt="Old cameras">
    <b>Photo Kiosk</b>
  </article>
</div>`, starter: `.slot {
  container-type: inline-size;
}
.card {
  gap: 8px;
}
@container (min-width: 248px) {
  .card {
    align-items: center;
  }
  .card b {
  }
}
.card img {
  border-radius: 12px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 8px;\\n}\\n@container (min-width: 248px) {\\n  .card {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n  }\\n  .card b {\\n    font-size: 22px;\\n  }\\n}\\n.card img {\\n  border-radius: 12px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 8px;
}
@container (min-width: 248px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .card b {
    font-size: 22px;
  }
}
.card img {
  border-radius: 12px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: \`9px\` between them
- In \`@container (min-width: 256px)\`: **\`.card\`**: all stand at the bottom
- **\`.card img\`**: corners \`0px\``, hi: `Ye lines abhi baaki hain:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: beech mein \`9px\`
- \`@container (min-width: 256px)\` mein: **\`.card\`**: sab neeche khade
- **\`.card img\`**: kone \`0px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #ffdcc6;
    color: #5a2a14;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/croissant.jpg" alt="Croissant on a board">
    <b>Bread Fair</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/croissant.jpg" alt="Croissant on a board">
    <b>Bread Fair</b>
  </article>
</div>`, starter: `.slot {
}
.card {
  display: grid;
}
@container (min-width: 256px) {
  .card {
    grid-template-columns: 2fr 1fr;
  }
  .card b {
    font-size: 23px;
  }
}
.card img {
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 9px;\\n}\\n@container (min-width: 256px) {\\n  .card {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: end;\\n  }\\n  .card b {\\n    font-size: 23px;\\n  }\\n}\\n.card img {\\n  border-radius: 0px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 9px;
}
@container (min-width: 256px) {
  .card {
    grid-template-columns: 2fr 1fr;
    align-items: end;
  }
  .card b {
    font-size: 23px;
  }
}
.card img {
  border-radius: 0px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`10px\` between them
- In \`@container (min-width: 264px)\`: **\`.card\`**: columns \`110px 1fr\`, all begin at the top
- In \`@container (min-width: 264px)\`: **\`.card b\`**: letters \`24px\` big
- **\`.card img\`**: corners \`20px\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`10px\`
- \`@container (min-width: 264px)\` mein: **\`.card\`**: column \`110px 1fr\`, sab upar se shuru
- \`@container (min-width: 264px)\` mein: **\`.card b\`**: akshar \`24px\` bade
- **\`.card img\`**: kone \`20px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #f0e0c8;
    color: #3b2a1a;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <b>Kiln Street</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <b>Kiln Street</b>
  </article>
</div>`, starter: `.slot {
  container-type: inline-size;
}
.card {
  display grid;
  gap: 10px;
}
@container (min-width: 264px) {
  .card {
    grid-template-columns: 110px 1fr;
    alin-items: start;
  }
  .card b {
    font-size: 24px;
  }
}
.card img {
  border-radius: 20px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 10px;\\n}\\n@container (min-width: 264px) {\\n  .card {\\n    grid-template-columns: 110px 1fr;\\n    align-items: start;\\n  }\\n  .card b {\\n    font-size: 24px;\\n  }\\n}\\n.card img {\\n  border-radius: 20px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 10px;
}
@container (min-width: 264px) {
  .card {
    grid-template-columns: 110px 1fr;
    align-items: start;
  }
  .card b {
    font-size: 24px;
  }
}
.card img {
  border-radius: 20px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`11px\` between them
- In \`@container (min-width: 272px)\`: **\`.card\`**: two equal columns, middle from top to bottom
- In \`@container (min-width: 272px)\`: **\`.card b\`**: letters \`25px\` big
- **\`.card img\`**: corners \`12px\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`11px\`
- \`@container (min-width: 272px)\` mein: **\`.card\`**: do barabar column, upar-neeche se beech mein
- \`@container (min-width: 272px)\` mein: **\`.card b\`**: akshar \`25px\` bade
- **\`.card img\`**: kone \`12px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #d9e6d2;
    color: #1f3324;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/sacks.jpg" alt="Sacks">
    <b>Grain and Berry</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/sacks.jpg" alt="Sacks">
    <b>Grain and Berry</b>
  </article>
</div>`, starter: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap = 11px;
}
@container (min-width: 272px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .card b {
    font-size: "25px";
  }
}
.card img {
  border-radius: 12px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 11px;\\n}\\n@container (min-width: 272px) {\\n  .card {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n  }\\n  .card b {\\n    font-size: 25px;\\n  }\\n}\\n.card img {\\n  border-radius: 12px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 11px;
}
@container (min-width: 272px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .card b {
    font-size: 25px;
  }
}
.card img {
  border-radius: 12px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`12px\` between them
- In \`@container (min-width: 240px)\`: **\`.card\`**: columns \`2fr 1fr\`, all stand at the bottom
- In \`@container (min-width: 240px)\`: **\`.card b\`**: letters \`26px\` big
- **\`.card img\`**: corners \`0px\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`12px\`
- \`@container (min-width: 240px)\` mein: **\`.card\`**: column \`2fr 1fr\`, sab neeche khade
- \`@container (min-width: 240px)\` mein: **\`.card b\`**: akshar \`26px\` bade
- **\`.card img\`**: kone \`0px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #d9e6d2;
    color: #1f3324;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/larch.jpg" alt="Yellow trees">
    <b>Trailhead</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/larch.jpg" alt="Yellow trees">
    <b>Trailhead</b>
  </article>
</div>`, starter: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 12px;
}
@container (min-width: 240px) {
  .card {
    gri-template-columns: 2fr 1fr;
    align-items: end;
  }
  .card b {
    font-size: 26px;
  }
}
.card img {
  border-radius 0px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 12px;\\n}\\n@container (min-width: 240px) {\\n  .card {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: end;\\n  }\\n  .card b {\\n    font-size: 26px;\\n  }\\n}\\n.card img {\\n  border-radius: 0px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 12px;
}
@container (min-width: 240px) {
  .card {
    grid-template-columns: 2fr 1fr;
    align-items: end;
  }
  .card b {
    font-size: 26px;
  }
}
.card img {
  border-radius: 0px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`13px\` between them
- In \`@container (min-width: 248px)\`: **\`.card\`**: columns \`110px 1fr\`, all begin at the top
- In \`@container (min-width: 248px)\`: **\`.card b\`**: letters \`27px\` big
- **\`.card img\`**: corners \`20px\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`13px\`
- \`@container (min-width: 248px)\` mein: **\`.card\`**: column \`110px 1fr\`, sab upar se shuru
- \`@container (min-width: 248px)\` mein: **\`.card b\`**: akshar \`27px\` bade
- **\`.card img\`**: kone \`20px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #24262d;
    color: #f1efe9;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/headphones.jpg" alt="Headphones">
    <b>Silence Works</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/headphones.jpg" alt="Headphones">
    <b>Silence Works</b>
  </article>
</div>`, starter: `.slot {
  container-type = inline-size;
}
.card {
  display: grid;
  gap: 13px;
}
@container (min-width: 248px) {
  .card {
    grid-template-columns: 110px 1fr;
    align-items: "start";
  }
  .card b {
    font-size: 27px;
  }
}
.card img {
  border-radius: 20px;
}`, test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 13px;\\n}\\n@container (min-width: 248px) {\\n  .card {\\n    grid-template-columns: 110px 1fr;\\n    align-items: start;\\n  }\\n  .card b {\\n    font-size: 27px;\\n  }\\n}\\n.card img {\\n  border-radius: 20px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 13px;
}
@container (min-width: 248px) {
  .card {
    grid-template-columns: 110px 1fr;
    align-items: start;
  }
  .card b {
    font-size: 27px;
  }
}
.card img {
  border-radius: 20px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`8px\` between them
- In \`@container (min-width: 256px)\`: **\`.card\`**: two equal columns, middle from top to bottom
- In \`@container (min-width: 256px)\`: **\`.card b\`**: letters \`22px\` big
- **\`.card img\`**: corners \`12px\``, hi: `Sab likho:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`8px\`
- \`@container (min-width: 256px)\` mein: **\`.card\`**: do barabar column, upar-neeche se beech mein
- \`@container (min-width: 256px)\` mein: **\`.card b\`**: akshar \`22px\` bade
- **\`.card img\`**: kone \`12px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #f2d8ca;
    color: #4a2415;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/cafe.jpg" alt="Small cafe">
    <b>Corner Seven</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/cafe.jpg" alt="Small cafe">
    <b>Corner Seven</b>
  </article>
</div>`, starter: '', test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 8px;\\n}\\n@container (min-width: 256px) {\\n  .card {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n  }\\n  .card b {\\n    font-size: 22px;\\n  }\\n}\\n.card img {\\n  border-radius: 12px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 8px;
}
@container (min-width: 256px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .card b {
    font-size: 22px;
  }
}
.card img {
  border-radius: 12px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`9px\` between them
- In \`@container (min-width: 264px)\`: **\`.card\`**: columns \`2fr 1fr\`, all stand at the bottom
- In \`@container (min-width: 264px)\`: **\`.card b\`**: letters \`23px\` big
- **\`.card img\`**: corners \`0px\``, hi: `Sab likho:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`9px\`
- \`@container (min-width: 264px)\` mein: **\`.card\`**: column \`2fr 1fr\`, sab neeche khade
- \`@container (min-width: 264px)\` mein: **\`.card b\`**: akshar \`23px\` bade
- **\`.card img\`**: kone \`0px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #eeeeee;
    color: #111111;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/car.jpg" alt="Red car in the dark">
    <b>Night Drive</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/car.jpg" alt="Red car in the dark">
    <b>Night Drive</b>
  </article>
</div>`, starter: '', test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 9px;\\n}\\n@container (min-width: 264px) {\\n  .card {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: end;\\n  }\\n  .card b {\\n    font-size: 23px;\\n  }\\n}\\n.card img {\\n  border-radius: 0px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 9px;
}
@container (min-width: 264px) {
  .card {
    grid-template-columns: 2fr 1fr;
    align-items: end;
  }
  .card b {
    font-size: 23px;
  }
}
.card img {
  border-radius: 0px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`10px\` between them
- In \`@container (min-width: 272px)\`: **\`.card\`**: columns \`110px 1fr\`, all begin at the top
- In \`@container (min-width: 272px)\`: **\`.card b\`**: letters \`24px\` big
- **\`.card img\`**: corners \`20px\``, hi: `Sab likho:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`10px\`
- \`@container (min-width: 272px)\` mein: **\`.card\`**: column \`110px 1fr\`, sab upar se shuru
- \`@container (min-width: 272px)\` mein: **\`.card b\`**: akshar \`24px\` bade
- **\`.card img\`**: kone \`20px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #e8d6f0;
    color: #371645;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/cameras.jpg" alt="Old cameras">
    <b>Old Glass</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/cameras.jpg" alt="Old cameras">
    <b>Old Glass</b>
  </article>
</div>`, starter: '', test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 10px;\\n}\\n@container (min-width: 272px) {\\n  .card {\\n    grid-template-columns: 110px 1fr;\\n    align-items: start;\\n  }\\n  .card b {\\n    font-size: 24px;\\n  }\\n}\\n.card img {\\n  border-radius: 20px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 10px;
}
@container (min-width: 272px) {
  .card {
    grid-template-columns: 110px 1fr;
    align-items: start;
  }
  .card b {
    font-size: 24px;
  }
}
.card img {
  border-radius: 20px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: a grid, \`11px\` between them
- In \`@container (min-width: 240px)\`: **\`.card\`**: two equal columns, middle from top to bottom
- In \`@container (min-width: 240px)\`: **\`.card b\`**: letters \`25px\` big
- **\`.card img\`**: corners \`12px\``, hi: `Sab likho:

- **\`.slot\`**: \`container-type: inline-size\`
- **\`.card\`**: ek grid, beech mein \`11px\`
- \`@container (min-width: 240px)\` mein: **\`.card\`**: do barabar column, upar-neeche se beech mein
- \`@container (min-width: 240px)\` mein: **\`.card b\`**: akshar \`25px\` bade
- **\`.card img\`**: kone \`12px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #ffdcc6;
    color: #5a2a14;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/croissant.jpg" alt="Croissant on a board">
    <b>Oven</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/croissant.jpg" alt="Croissant on a board">
    <b>Oven</b>
  </article>
</div>`, starter: '', test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 11px;\\n}\\n@container (min-width: 240px) {\\n  .card {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n  }\\n  .card b {\\n    font-size: 25px;\\n  }\\n}\\n.card img {\\n  border-radius: 12px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 11px;
}
@container (min-width: 240px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .card b {
    font-size: 25px;
  }
}
.card img {
  border-radius: 12px;
}`, hint: { en: 'Properties: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`', hi: 'Ye properties lagengi: `container-type`, `display`, `gap`, `grid-template-columns`, `align-items`, `font-size`, `border-radius`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.slot\`, \`.card\`, \`@container (min-width: 248px)\`, \`.card img\`

The numbers and colours, not in order: \`0px\`, \`12px\`, \`26px\`, \`2fr 1fr\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.slot\`, \`.card\`, \`@container (min-width: 248px)\`, \`.card img\`

Number aur rang, bina kram ke: \`0px\`, \`12px\`, \`26px\`, \`2fr 1fr\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #fbefad;
    color: #3a3204;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/shapes.jpg" alt="Shapes">
    <b>SHAPE CLUB</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/shapes.jpg" alt="Shapes">
    <b>SHAPE CLUB</b>
  </article>
</div>`, starter: '', test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 12px;\\n}\\n@container (min-width: 248px) {\\n  .card {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: end;\\n  }\\n  .card b {\\n    font-size: 26px;\\n  }\\n}\\n.card img {\\n  border-radius: 0px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 12px;
}
@container (min-width: 248px) {
  .card {
    grid-template-columns: 2fr 1fr;
    align-items: end;
  }
  .card b {
    font-size: 26px;
  }
}
.card img {
  border-radius: 0px;
}`, hint: { en: 'First step: **`.slot`**: `container-type: inline-size`', hi: 'Pehla kadam: **`.slot`**: `container-type: inline-size`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.slot\`, \`.card\`, \`@container (min-width: 256px)\`, \`.card img\`

The numbers and colours, not in order: \`110px 1fr\`, \`13px\`, \`20px\`, \`27px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.slot\`, \`.card\`, \`@container (min-width: 256px)\`, \`.card img\`

Number aur rang, bina kram ke: \`110px 1fr\`, \`13px\`, \`20px\`, \`27px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #d5e3ff;
    color: #10264f;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/code.jpg" alt="Code on a screen">
    <b>BUG ZOO</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/code.jpg" alt="Code on a screen">
    <b>BUG ZOO</b>
  </article>
</div>`, starter: '', test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 13px;\\n}\\n@container (min-width: 256px) {\\n  .card {\\n    grid-template-columns: 110px 1fr;\\n    align-items: start;\\n  }\\n  .card b {\\n    font-size: 27px;\\n  }\\n}\\n.card img {\\n  border-radius: 20px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 13px;
}
@container (min-width: 256px) {
  .card {
    grid-template-columns: 110px 1fr;
    align-items: start;
  }
  .card b {
    font-size: 27px;
  }
}
.card img {
  border-radius: 20px;
}`, hint: { en: 'First step: **`.slot`**: `container-type: inline-size`', hi: 'Pehla kadam: **`.slot`**: `container-type: inline-size`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.slot\`, \`.card\`, \`@container (min-width: 264px)\`, \`.card img\`

The numbers and colours, not in order: \`12px\`, \`1fr 1fr\`, \`22px\`, \`8px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.slot\`, \`.card\`, \`@container (min-width: 264px)\`, \`.card img\`

Number aur rang, bina kram ke: \`12px\`, \`1fr 1fr\`, \`22px\`, \`8px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #24262d;
    color: #f1efe9;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/villa.jpg" alt="House with a pool">
    <b>Lumen</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/villa.jpg" alt="House with a pool">
    <b>Lumen</b>
  </article>
</div>`, starter: '', test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 8px;\\n}\\n@container (min-width: 264px) {\\n  .card {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n  }\\n  .card b {\\n    font-size: 22px;\\n  }\\n}\\n.card img {\\n  border-radius: 12px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 8px;
}
@container (min-width: 264px) {
  .card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .card b {
    font-size: 22px;
  }
}
.card img {
  border-radius: 12px;
}`, hint: { en: 'First step: **`.slot`**: `container-type: inline-size`', hi: 'Pehla kadam: **`.slot`**: `container-type: inline-size`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.slot\`, \`.card\`, \`@container (min-width: 272px)\`, \`.card img\`

The numbers and colours, not in order: \`0px\`, \`23px\`, \`2fr 1fr\`, \`9px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.slot\`, \`.card\`, \`@container (min-width: 272px)\`, \`.card img\`

Number aur rang, bina kram ke: \`0px\`, \`23px\`, \`2fr 1fr\`, \`9px\`` }, html: `<style data-cs>
@layer base {
  .small {
    width: 170px;
    margin-bottom: 20px;
  }
  .card {
    padding: 12px;
    background: #d5e3ff;
    color: #10264f;
    font: 17px system-ui, sans-serif;
  }
  .card img {
    display: block;
    width: 100%;
    height: 110px;
    object-fit: cover;
  }
}
</style>
<div class="slot small">
  <article class="card">
    <img src="photos/spacewalk.jpg" alt="Astronaut">
    <b>Outside</b>
  </article>
</div>
<div class="slot">
  <article class="card">
    <img src="photos/spacewalk.jpg" alt="Astronaut">
    <b>Outside</b>
  </article>
</div>`, starter: '', test: 'return sheet(".slot {\\n  container-type: inline-size;\\n}\\n.card {\\n  display: grid;\\n  gap: 9px;\\n}\\n@container (min-width: 272px) {\\n  .card {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: end;\\n  }\\n  .card b {\\n    font-size: 23px;\\n  }\\n}\\n.card img {\\n  border-radius: 0px;\\n}");', solution: `.slot {
  container-type: inline-size;
}
.card {
  display: grid;
  gap: 9px;
}
@container (min-width: 272px) {
  .card {
    grid-template-columns: 2fr 1fr;
    align-items: end;
  }
  .card b {
    font-size: 23px;
  }
}
.card img {
  border-radius: 0px;
}`, hint: { en: 'First step: **`.slot`**: `container-type: inline-size`', hi: 'Pehla kadam: **`.slot`**: `container-type: inline-size`' } } },
  ],
};
