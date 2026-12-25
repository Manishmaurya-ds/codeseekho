export default {
  id: 'css-master-nest',
  title: { en: 'Master: Nesting and who wins', hi: 'Master: Nesting aur kaun jeeta' },
  blocks: [
    { en: 'Inside of a rule `& .part` is a part of it, `&:hover` a state, `&.big` a version. If two rules fight: more ids, then more classes, then more tags wins, and at last the later one.', hi: 'Rule ke andar `& .part` uska hissa, `&:hover` haalat, `&.big` roop. Do rule ladein: zyada id, phir zyada class, phir zyada tag, aur ant mein baad wala jeet-ta hai.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.card {
  padding: 35px;
  border-radius: 29px;
  background: #d5e3ff;
  color: #10264f;
  & h3 {
    margin: 0;
    font-size: 21px;
  }
  & p {
    margin: 6px 0 0;
  }
  &:hover {
    outline: 2px solid #2459d6;
  }
  &.hot {
    background: #2459d6;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 31px;
}`, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>WALK WALK WALK</h3>
  <p>One Sunday a month without cars. Bring chairs.</p>
</article>
<article class="card">
  <h3>11:00</h3>
  <p>chairs in</p>
</article>` },
    { how: { en: `- **\`.card\`**: \`35px\` air inside, corners \`29px\`, ground \`#d5e3ff\`, letters \`#10264f\`
- \`.card\` › **\`& h3\`**: no margin, letters \`21px\` big
- \`.card\` › **\`& p\`**: outer distance \`6px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #2459d6\`
- \`.card\` › **\`&.hot\`**: ground \`#2459d6\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`31px\` distance above`, hi: `- **\`.card\`**: andar \`35px\` hawa, kone \`29px\`, zameen \`#d5e3ff\`, akshar \`#10264f\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`21px\` bade
- \`.card\` › **\`& p\`**: bahar \`6px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #2459d6\`
- \`.card\` › **\`&.hot\`**: zameen \`#2459d6\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`31px\` doori` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.card\`**: \`14px\` air inside, corners \`8px\`, ground \`#163530\`, letters \`#e4f3ec\`
- \`.card\` › **\`& h3\`**: no margin, letters \`18px\` big
- \`.card\` › **\`& p\`**: outer distance \`4px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #5fd3a2\`
- \`.card\` › **\`&.hot\`**: ground \`#5fd3a2\`, letters \`#06231a\`
- **\`.card + .card\`**: \`10px\` distance above`, hi: `Teen khaali jagah bharo. Plan:

- **\`.card\`**: andar \`14px\` hawa, kone \`8px\`, zameen \`#163530\`, akshar \`#e4f3ec\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`18px\` bade
- \`.card\` › **\`& p\`**: bahar \`4px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #5fd3a2\`
- \`.card\` › **\`&.hot\`**: zameen \`#5fd3a2\`, akshar \`#06231a\`
- **\`.card + .card\`**: upar \`10px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Altitude</h3>
  <p>Weather for each hour and each hundred metres.</p>
</article>
<article class="card">
  <h3>11:00</h3>
  <p>clouds from the west</p>
</article>`, starter: `.card {
  padding: 14px;
  ___: 8px;
  background: #163530;
  color: #e4f3ec;
  & h3 {
    margin: ___;
    font-size: 18px;
  }
  & p {
    margin: 4px 0 0;
  }
  &:hover {
    outline: 2px solid #5fd3a2;
  }
  &.hot {
    ___: #5fd3a2;
    color: #06231a;
  }
}
.card + .card {
  margin-top: 10px;
}`, test: 'return sheet(".card {\\n  padding: 14px;\\n  border-radius: 8px;\\n  background: #163530;\\n  color: #e4f3ec;\\n  & h3 {\\n    margin: 0;\\n    font-size: 18px;\\n  }\\n  & p {\\n    margin: 4px 0 0;\\n  }\\n  &:hover {\\n    outline: 2px solid #5fd3a2;\\n  }\\n  &.hot {\\n    background: #5fd3a2;\\n    color: #06231a;\\n  }\\n}\\n.card + .card {\\n  margin-top: 10px;\\n}");', solution: `.card {
  padding: 14px;
  border-radius: 8px;
  background: #163530;
  color: #e4f3ec;
  & h3 {
    margin: 0;
    font-size: 18px;
  }
  & p {
    margin: 4px 0 0;
  }
  &:hover {
    outline: 2px solid #5fd3a2;
  }
  &.hot {
    background: #5fd3a2;
    color: #06231a;
  }
}
.card + .card {
  margin-top: 10px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.card\`**: \`15px\` air inside, corners \`9px\`, ground \`#ffd6df\`, letters \`#571430\`
- \`.card\` › **\`& h3\`**: no margin, letters \`19px\` big
- \`.card\` › **\`& p\`**: outer distance \`6px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 3px solid #c92a5f\`
- \`.card\` › **\`&.hot\`**: ground \`#c92a5f\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`11px\` distance above`, hi: `Teen khaali jagah bharo. Plan:

- **\`.card\`**: andar \`15px\` hawa, kone \`9px\`, zameen \`#ffd6df\`, akshar \`#571430\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`19px\` bade
- \`.card\` › **\`& p\`**: bahar \`6px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 3px solid #c92a5f\`
- \`.card\` › **\`&.hot\`**: zameen \`#c92a5f\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`11px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Studio Fern</h3>
  <p>One treatment at a time, one person at a time.</p>
</article>
<article class="card">
  <h3>Face, one hour</h3>
  <p>₹1,600</p>
</article>`, starter: `.card {
  padding: 15px;
  border-radius: 9px;
  background: #ffd6df;
  color: ___;
  & h3 {
    margin: 0;
    font-size: 19px;
  }
  & p {
    ___: 6px 0 0;
  }
  &:hover {
    outline: 3px solid #c92a5f;
  }
  &.hot {
    background: #c92a5f;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: ___;
}`, test: 'return sheet(".card {\\n  padding: 15px;\\n  border-radius: 9px;\\n  background: #ffd6df;\\n  color: #571430;\\n  & h3 {\\n    margin: 0;\\n    font-size: 19px;\\n  }\\n  & p {\\n    margin: 6px 0 0;\\n  }\\n  &:hover {\\n    outline: 3px solid #c92a5f;\\n  }\\n  &.hot {\\n    background: #c92a5f;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 11px;\\n}");', solution: `.card {
  padding: 15px;
  border-radius: 9px;
  background: #ffd6df;
  color: #571430;
  & h3 {
    margin: 0;
    font-size: 19px;
  }
  & p {
    margin: 6px 0 0;
  }
  &:hover {
    outline: 3px solid #c92a5f;
  }
  &.hot {
    background: #c92a5f;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 11px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.card\`**: \`16px\` air inside, corners \`10px\`, ground \`#eeeeee\`, letters \`#111111\`
- \`.card\` › **\`& h3\`**: no margin, letters \`20px\` big
- \`.card\` › **\`& p\`**: outer distance \`8px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 4px solid #d7261b\`
- \`.card\` › **\`&.hot\`**: ground \`#d7261b\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`12px\` distance above`, hi: `Teen khaali jagah bharo. Plan:

- **\`.card\`**: andar \`16px\` hawa, kone \`10px\`, zameen \`#eeeeee\`, akshar \`#111111\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`20px\` bade
- \`.card\` › **\`& p\`**: bahar \`8px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 4px solid #d7261b\`
- \`.card\` › **\`&.hot\`**: zameen \`#d7261b\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`12px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Quiet Desk</h3>
  <p>No calls, no music. The rule is on the door and in our faces.</p>
</article>
<article class="card">
  <h3>A day with tea</h3>
  <p>₹450</p>
</article>`, starter: `.card {
  padding: 16px;
  ___: 10px;
  background: #eeeeee;
  color: #111111;
  & h3 {
    margin: 0;
    ___: 20px;
  }
  & p {
    margin: 8px 0 0;
  }
  &:hover {
    outline: 4px solid #d7261b;
  }
  &.hot {
    background: ___;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 12px;
}`, test: 'return sheet(".card {\\n  padding: 16px;\\n  border-radius: 10px;\\n  background: #eeeeee;\\n  color: #111111;\\n  & h3 {\\n    margin: 0;\\n    font-size: 20px;\\n  }\\n  & p {\\n    margin: 8px 0 0;\\n  }\\n  &:hover {\\n    outline: 4px solid #d7261b;\\n  }\\n  &.hot {\\n    background: #d7261b;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 12px;\\n}");', solution: `.card {
  padding: 16px;
  border-radius: 10px;
  background: #eeeeee;
  color: #111111;
  & h3 {
    margin: 0;
    font-size: 20px;
  }
  & p {
    margin: 8px 0 0;
  }
  &:hover {
    outline: 4px solid #d7261b;
  }
  &.hot {
    background: #d7261b;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 12px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.card\`**: \`17px\` air inside, corners \`11px\`, ground \`#cdeee2\`, letters \`#0f3d36\`
- \`.card\` › **\`& h3\`**: no margin, letters \`21px\` big
- \`.card\` › **\`& p\`**: outer distance \`10px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #0f7f69\`
- \`.card\` › **\`&.hot\`**: ground \`#0f7f69\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`13px\` distance above`, hi: `Teen khaali jagah bharo. Plan:

- **\`.card\`**: andar \`17px\` hawa, kone \`11px\`, zameen \`#cdeee2\`, akshar \`#0f3d36\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`21px\` bade
- \`.card\` › **\`& p\`**: bahar \`10px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #0f7f69\`
- \`.card\` › **\`&.hot\`**: zameen \`#0f7f69\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`13px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Hack the Drain</h3>
  <p>48 hours for the smallest problem of the city</p>
</article>
<article class="card">
  <h3>Sun</h3>
  <p>Fix it</p>
</article>`, starter: `.card {
  padding: 17px;
  border-radius: 11px;
  background: #cdeee2;
  color: ___;
  & h3 {
    margin: 0;
    font-size: 21px;
  }
  & p {
    margin: 10px 0 0;
  }
  &:hover {
    outline: ___;
  }
  &.hot {
    background: #0f7f69;
    color: #ffffff;
  }
}
.card + .card {
  ___: 13px;
}`, test: 'return sheet(".card {\\n  padding: 17px;\\n  border-radius: 11px;\\n  background: #cdeee2;\\n  color: #0f3d36;\\n  & h3 {\\n    margin: 0;\\n    font-size: 21px;\\n  }\\n  & p {\\n    margin: 10px 0 0;\\n  }\\n  &:hover {\\n    outline: 2px solid #0f7f69;\\n  }\\n  &.hot {\\n    background: #0f7f69;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 13px;\\n}");', solution: `.card {
  padding: 17px;
  border-radius: 11px;
  background: #cdeee2;
  color: #0f3d36;
  & h3 {
    margin: 0;
    font-size: 21px;
  }
  & p {
    margin: 10px 0 0;
  }
  &:hover {
    outline: 2px solid #0f7f69;
  }
  &.hot {
    background: #0f7f69;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 13px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.card\`**: corners \`12px\`, letters \`#1f2733\`
- \`.card\` › **\`& h3\`**: letters \`22px\` big
- \`.card\` › **\`&:hover\`**: \`outline: 3px solid #4a5f7d\`
- \`.card\` › **\`&.hot\`**: letters \`#ffffff\``, hi: `Ye lines abhi baaki hain:

- **\`.card\`**: kone \`12px\`, akshar \`#1f2733\`
- \`.card\` › **\`& h3\`**: akshar \`22px\` bade
- \`.card\` › **\`&:hover\`**: \`outline: 3px solid #4a5f7d\`
- \`.card\` › **\`&.hot\`**: akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Meridian</h3>
  <p>Bought once, repaired often, given to somebody later.</p>
</article>
<article class="card">
  <h3>Ring, one line</h3>
  <p>₹9,200</p>
</article>`, starter: `.card {
  padding: 18px;
  background: #dde2e9;
  & h3 {
    margin: 0;
  }
  & p {
    margin: 4px 0 0;
  }
  &:hover {
  }
  &.hot {
    background: #4a5f7d;
  }
}
.card + .card {
  margin-top: 14px;
}`, test: 'return sheet(".card {\\n  padding: 18px;\\n  border-radius: 12px;\\n  background: #dde2e9;\\n  color: #1f2733;\\n  & h3 {\\n    margin: 0;\\n    font-size: 22px;\\n  }\\n  & p {\\n    margin: 4px 0 0;\\n  }\\n  &:hover {\\n    outline: 3px solid #4a5f7d;\\n  }\\n  &.hot {\\n    background: #4a5f7d;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 14px;\\n}");', solution: `.card {
  padding: 18px;
  border-radius: 12px;
  background: #dde2e9;
  color: #1f2733;
  & h3 {
    margin: 0;
    font-size: 22px;
  }
  & p {
    margin: 4px 0 0;
  }
  &:hover {
    outline: 3px solid #4a5f7d;
  }
  &.hot {
    background: #4a5f7d;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 14px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.card\`**: \`19px\` air inside, ground \`#f2d8ca\`
- \`.card\` › **\`& h3\`**: no margin
- \`.card\` › **\`& p\`**: outer distance \`6px 0 0\`
- \`.card\` › **\`&.hot\`**: ground \`#b34a25\`
- **\`.card + .card\`**: \`15px\` distance above`, hi: `Ye lines abhi baaki hain:

- **\`.card\`**: andar \`19px\` hawa, zameen \`#f2d8ca\`
- \`.card\` › **\`& h3\`**: bina margin
- \`.card\` › **\`& p\`**: bahar \`6px 0 0\` doori
- \`.card\` › **\`&.hot\`**: zameen \`#b34a25\`
- **\`.card + .card\`**: upar \`15px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Morning Box</h3>
  <p>We hang it on your door at half past six and run away.</p>
</article>
<article class="card">
  <h3>Coffee for two</h3>
  <p>₹180</p>
</article>`, starter: `.card {
  border-radius: 13px;
  color: #4a2415;
  & h3 {
    font-size: 23px;
  }
  & p {
  }
  &:hover {
    outline: 4px solid #b34a25;
  }
  &.hot {
    color: #ffffff;
  }
}
.card + .card {
}`, test: 'return sheet(".card {\\n  padding: 19px;\\n  border-radius: 13px;\\n  background: #f2d8ca;\\n  color: #4a2415;\\n  & h3 {\\n    margin: 0;\\n    font-size: 23px;\\n  }\\n  & p {\\n    margin: 6px 0 0;\\n  }\\n  &:hover {\\n    outline: 4px solid #b34a25;\\n  }\\n  &.hot {\\n    background: #b34a25;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 15px;\\n}");', solution: `.card {
  padding: 19px;
  border-radius: 13px;
  background: #f2d8ca;
  color: #4a2415;
  & h3 {
    margin: 0;
    font-size: 23px;
  }
  & p {
    margin: 6px 0 0;
  }
  &:hover {
    outline: 4px solid #b34a25;
  }
  &.hot {
    background: #b34a25;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 15px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.card\`**: corners \`14px\`, letters \`#371645\`
- \`.card\` › **\`& h3\`**: letters \`18px\` big
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #8a35a8\`
- \`.card\` › **\`&.hot\`**: letters \`#ffffff\``, hi: `Ye lines abhi baaki hain:

- **\`.card\`**: kone \`14px\`, akshar \`#371645\`
- \`.card\` › **\`& h3\`**: akshar \`18px\` bade
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #8a35a8\`
- \`.card\` › **\`&.hot\`**: akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Maison Dusk</h3>
  <p>Jasmine, cedar, and the air after a storm.</p>
</article>
<article class="card">
  <h3>Then</h3>
  <p>a lot of jasmine</p>
</article>`, starter: `.card {
  padding: 20px;
  background: #e8d6f0;
  & h3 {
    margin: 0;
  }
  & p {
    margin: 8px 0 0;
  }
  &:hover {
  }
  &.hot {
    background: #8a35a8;
  }
}
.card + .card {
  margin-top: 16px;
}`, test: 'return sheet(".card {\\n  padding: 20px;\\n  border-radius: 14px;\\n  background: #e8d6f0;\\n  color: #371645;\\n  & h3 {\\n    margin: 0;\\n    font-size: 18px;\\n  }\\n  & p {\\n    margin: 8px 0 0;\\n  }\\n  &:hover {\\n    outline: 2px solid #8a35a8;\\n  }\\n  &.hot {\\n    background: #8a35a8;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 16px;\\n}");', solution: `.card {
  padding: 20px;
  border-radius: 14px;
  background: #e8d6f0;
  color: #371645;
  & h3 {
    margin: 0;
    font-size: 18px;
  }
  & p {
    margin: 8px 0 0;
  }
  &:hover {
    outline: 2px solid #8a35a8;
  }
  &.hot {
    background: #8a35a8;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 16px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.card\`**: \`21px\` air inside, ground \`#cfe7f2\`
- \`.card\` › **\`& h3\`**: no margin
- \`.card\` › **\`& p\`**: outer distance \`10px 0 0\`
- \`.card\` › **\`&.hot\`**: ground \`#0f7ea8\`
- **\`.card + .card\`**: \`17px\` distance above`, hi: `Ye lines abhi baaki hain:

- **\`.card\`**: andar \`21px\` hawa, zameen \`#cfe7f2\`
- \`.card\` › **\`& h3\`**: bina margin
- \`.card\` › **\`& p\`**: bahar \`10px 0 0\` doori
- \`.card\` › **\`&.hot\`**: zameen \`#0f7ea8\`
- **\`.card + .card\`**: upar \`17px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>House Tidewater</h3>
  <p>Eleven rooms, one long table, and a beach that nobody has found yet.</p>
</article>
<article class="card">
  <h3>Kitchen</h3>
  <p>fish until ten, stories until late</p>
</article>`, starter: `.card {
  border-radius: 15px;
  color: #0b3954;
  & h3 {
    font-size: 19px;
  }
  & p {
  }
  &:hover {
    outline: 3px solid #0f7ea8;
  }
  &.hot {
    color: #ffffff;
  }
}
.card + .card {
}`, test: 'return sheet(".card {\\n  padding: 21px;\\n  border-radius: 15px;\\n  background: #cfe7f2;\\n  color: #0b3954;\\n  & h3 {\\n    margin: 0;\\n    font-size: 19px;\\n  }\\n  & p {\\n    margin: 10px 0 0;\\n  }\\n  &:hover {\\n    outline: 3px solid #0f7ea8;\\n  }\\n  &.hot {\\n    background: #0f7ea8;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 17px;\\n}");', solution: `.card {
  padding: 21px;
  border-radius: 15px;
  background: #cfe7f2;
  color: #0b3954;
  & h3 {
    margin: 0;
    font-size: 19px;
  }
  & p {
    margin: 10px 0 0;
  }
  &:hover {
    outline: 3px solid #0f7ea8;
  }
  &.hot {
    background: #0f7ea8;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 17px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.card\`**: \`22px\` air inside, corners \`16px\`, ground \`#163530\`, letters \`#e4f3ec\`
- \`.card\` › **\`& h3\`**: no margin, letters \`20px\` big
- \`.card\` › **\`& p\`**: outer distance \`4px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 4px solid #5fd3a2\`
- \`.card\` › **\`&.hot\`**: ground \`#5fd3a2\`, letters \`#06231a\`
- **\`.card + .card\`**: \`18px\` distance above`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.card\`**: andar \`22px\` hawa, kone \`16px\`, zameen \`#163530\`, akshar \`#e4f3ec\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`20px\` bade
- \`.card\` › **\`& p\`**: bahar \`4px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 4px solid #5fd3a2\`
- \`.card\` › **\`&.hot\`**: zameen \`#5fd3a2\`, akshar \`#06231a\`
- **\`.card + .card\`**: upar \`18px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Moss and Fern</h3>
  <p>Six cabins between old trees. The wifi is at the gate and stays there.</p>
</article>
<article class="card">
  <h3>Walk</h3>
  <p>marked with blue stones</p>
</article>`, starter: `.card {
  padding: 22px;
  border-radius: 16px;
  bacground: #163530;
  color: #e4f3ec;
  & h3 {
    margin: 0;
    font-size: 20px;
  }
  & p {
    margin: 4px 0 0;
  }
  &:hover {
    outline: 4px solid #5fd3a2;
  }
  &.hot {
    background #5fd3a2;
    color: #06231a;
  }
}
.card + .card {
  margin-top: 18px;
}`, test: 'return sheet(".card {\\n  padding: 22px;\\n  border-radius: 16px;\\n  background: #163530;\\n  color: #e4f3ec;\\n  & h3 {\\n    margin: 0;\\n    font-size: 20px;\\n  }\\n  & p {\\n    margin: 4px 0 0;\\n  }\\n  &:hover {\\n    outline: 4px solid #5fd3a2;\\n  }\\n  &.hot {\\n    background: #5fd3a2;\\n    color: #06231a;\\n  }\\n}\\n.card + .card {\\n  margin-top: 18px;\\n}");', solution: `.card {
  padding: 22px;
  border-radius: 16px;
  background: #163530;
  color: #e4f3ec;
  & h3 {
    margin: 0;
    font-size: 20px;
  }
  & p {
    margin: 4px 0 0;
  }
  &:hover {
    outline: 4px solid #5fd3a2;
  }
  &.hot {
    background: #5fd3a2;
    color: #06231a;
  }
}
.card + .card {
  margin-top: 18px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.card\`**: \`23px\` air inside, corners \`17px\`, ground \`#d9e6d2\`, letters \`#1f3324\`
- \`.card\` › **\`& h3\`**: no margin, letters \`21px\` big
- \`.card\` › **\`& p\`**: outer distance \`6px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #3c7a45\`
- \`.card\` › **\`&.hot\`**: ground \`#3c7a45\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`19px\` distance above`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.card\`**: andar \`23px\` hawa, kone \`17px\`, zameen \`#d9e6d2\`, akshar \`#1f3324\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`21px\` bade
- \`.card\` › **\`& p\`**: bahar \`6px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #3c7a45\`
- \`.card\` › **\`&.hot\`**: zameen \`#3c7a45\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`19px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Green Letters</h3>
  <p>A botanist and a postman made a list. The postman knew more.</p>
</article>
<article class="card">
  <h3>Two of them bloom at night</h3>
  <p>bring a lamp</p>
</article>`, starter: `.card {
  padding: 23px;
  border-radius: 17px;
  background: #d9e6d2;
  color: "#1f3324";
  & h3 {
    margin: 0;
    font-size: 21px;
  }
  & p {
    margin: 6px 0 0;
  }
  &:hover {
    outline: 2px solid #3c7a45;
  }
  &.hot {
    background: #3c7a45;
    color = #ffffff;
  }
}
.card + .card {
  margin-top: 19px;
}`, test: 'return sheet(".card {\\n  padding: 23px;\\n  border-radius: 17px;\\n  background: #d9e6d2;\\n  color: #1f3324;\\n  & h3 {\\n    margin: 0;\\n    font-size: 21px;\\n  }\\n  & p {\\n    margin: 6px 0 0;\\n  }\\n  &:hover {\\n    outline: 2px solid #3c7a45;\\n  }\\n  &.hot {\\n    background: #3c7a45;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 19px;\\n}");', solution: `.card {
  padding: 23px;
  border-radius: 17px;
  background: #d9e6d2;
  color: #1f3324;
  & h3 {
    margin: 0;
    font-size: 21px;
  }
  & p {
    margin: 6px 0 0;
  }
  &:hover {
    outline: 2px solid #3c7a45;
  }
  &.hot {
    background: #3c7a45;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 19px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.card\`**: \`24px\` air inside, corners \`18px\`, ground \`#f2d8ca\`, letters \`#4a2415\`
- \`.card\` › **\`& h3\`**: no margin, letters \`22px\` big
- \`.card\` › **\`& p\`**: outer distance \`8px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 3px solid #b34a25\`
- \`.card\` › **\`&.hot\`**: ground \`#b34a25\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`20px\` distance above`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.card\`**: andar \`24px\` hawa, kone \`18px\`, zameen \`#f2d8ca\`, akshar \`#4a2415\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`22px\` bade
- \`.card\` › **\`& p\`**: bahar \`8px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 3px solid #b34a25\`
- \`.card\` › **\`&.hot\`**: zameen \`#b34a25\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`20px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Good Hands</h3>
  <p>A workshop with four hundred tools and one rule: put it back.</p>
</article>
<article class="card">
  <h3>Apprentices sweep for a year</h3>
  <p>then they understand</p>
</article>`, starter: `.card {
  padding: 24px;
  border-radius: 18px;
  background: #f2d8ca;
  color: #4a2415;
  & h3 {
    margin 0;
    font-size: 22px;
  }
  & p {
    margin: 8px 0 0;
  }
  &:hover {
    outline: 3px solid #b34a25;
  }
  &.hot {
    background: #b34a25;
    color: #ffffff;
  }
}
.card + .card {
  marin-top: 20px;
}`, test: 'return sheet(".card {\\n  padding: 24px;\\n  border-radius: 18px;\\n  background: #f2d8ca;\\n  color: #4a2415;\\n  & h3 {\\n    margin: 0;\\n    font-size: 22px;\\n  }\\n  & p {\\n    margin: 8px 0 0;\\n  }\\n  &:hover {\\n    outline: 3px solid #b34a25;\\n  }\\n  &.hot {\\n    background: #b34a25;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 20px;\\n}");', solution: `.card {
  padding: 24px;
  border-radius: 18px;
  background: #f2d8ca;
  color: #4a2415;
  & h3 {
    margin: 0;
    font-size: 22px;
  }
  & p {
    margin: 8px 0 0;
  }
  &:hover {
    outline: 3px solid #b34a25;
  }
  &.hot {
    background: #b34a25;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 20px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.card\`**: \`25px\` air inside, corners \`19px\`, ground \`#e8d6f0\`, letters \`#371645\`
- \`.card\` › **\`& h3\`**: no margin, letters \`23px\` big
- \`.card\` › **\`& p\`**: outer distance \`10px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 4px solid #8a35a8\`
- \`.card\` › **\`&.hot\`**: ground \`#8a35a8\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`21px\` distance above`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.card\`**: andar \`25px\` hawa, kone \`19px\`, zameen \`#e8d6f0\`, akshar \`#371645\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`23px\` bade
- \`.card\` › **\`& p\`**: bahar \`10px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 4px solid #8a35a8\`
- \`.card\` › **\`&.hot\`**: zameen \`#8a35a8\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`21px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Letterbox</h3>
  <p>One letter a month, a real stamp, and nobody can see if you are online.</p>
</article>
<article class="card">
  <h3>41 countries</h3>
  <p>one language of paper</p>
</article>`, starter: `.card {
  padding: "25px";
  border-radius: 19px;
  background: #e8d6f0;
  color: #371645;
  & h3 {
    margin: 0;
    font-size = 23px;
  }
  & p {
    margin: 10px 0 0;
  }
  &:hover {
    outline: 4px solid #8a35a8;
  }
  &.hot {
    background: #8a35a8;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 21px;
}`, test: 'return sheet(".card {\\n  padding: 25px;\\n  border-radius: 19px;\\n  background: #e8d6f0;\\n  color: #371645;\\n  & h3 {\\n    margin: 0;\\n    font-size: 23px;\\n  }\\n  & p {\\n    margin: 10px 0 0;\\n  }\\n  &:hover {\\n    outline: 4px solid #8a35a8;\\n  }\\n  &.hot {\\n    background: #8a35a8;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 21px;\\n}");', solution: `.card {
  padding: 25px;
  border-radius: 19px;
  background: #e8d6f0;
  color: #371645;
  & h3 {
    margin: 0;
    font-size: 23px;
  }
  & p {
    margin: 10px 0 0;
  }
  &:hover {
    outline: 4px solid #8a35a8;
  }
  &.hot {
    background: #8a35a8;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 21px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.card\`**: \`26px\` air inside, corners \`20px\`, ground \`#d5e3ff\`, letters \`#10264f\`
- \`.card\` › **\`& h3\`**: no margin, letters \`18px\` big
- \`.card\` › **\`& p\`**: outer distance \`4px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #2459d6\`
- \`.card\` › **\`&.hot\`**: ground \`#2459d6\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`22px\` distance above`, hi: `Sab likho:

- **\`.card\`**: andar \`26px\` hawa, kone \`20px\`, zameen \`#d5e3ff\`, akshar \`#10264f\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`18px\` bade
- \`.card\` › **\`& p\`**: bahar \`4px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #2459d6\`
- \`.card\` › **\`&.hot\`**: zameen \`#2459d6\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`22px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>WALK WALK WALK</h3>
  <p>One Sunday a month without cars. Bring chairs.</p>
</article>
<article class="card">
  <h3>11:00</h3>
  <p>chairs in</p>
</article>`, starter: '', test: 'return sheet(".card {\\n  padding: 26px;\\n  border-radius: 20px;\\n  background: #d5e3ff;\\n  color: #10264f;\\n  & h3 {\\n    margin: 0;\\n    font-size: 18px;\\n  }\\n  & p {\\n    margin: 4px 0 0;\\n  }\\n  &:hover {\\n    outline: 2px solid #2459d6;\\n  }\\n  &.hot {\\n    background: #2459d6;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 22px;\\n}");', solution: `.card {
  padding: 26px;
  border-radius: 20px;
  background: #d5e3ff;
  color: #10264f;
  & h3 {
    margin: 0;
    font-size: 18px;
  }
  & p {
    margin: 4px 0 0;
  }
  &:hover {
    outline: 2px solid #2459d6;
  }
  &.hot {
    background: #2459d6;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 22px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.card\`**: \`27px\` air inside, corners \`21px\`, ground \`#ffd6df\`, letters \`#571430\`
- \`.card\` › **\`& h3\`**: no margin, letters \`19px\` big
- \`.card\` › **\`& p\`**: outer distance \`6px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 3px solid #c92a5f\`
- \`.card\` › **\`&.hot\`**: ground \`#c92a5f\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`23px\` distance above`, hi: `Sab likho:

- **\`.card\`**: andar \`27px\` hawa, kone \`21px\`, zameen \`#ffd6df\`, akshar \`#571430\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`19px\` bade
- \`.card\` › **\`& p\`**: bahar \`6px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 3px solid #c92a5f\`
- \`.card\` › **\`&.hot\`**: zameen \`#c92a5f\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`23px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>CAT COURT</h3>
  <p>Bring the case, bring the cat, bring the vase in pieces.</p>
</article>
<article class="card">
  <h3>Appeal</h3>
  <p>refused</p>
</article>`, starter: '', test: 'return sheet(".card {\\n  padding: 27px;\\n  border-radius: 21px;\\n  background: #ffd6df;\\n  color: #571430;\\n  & h3 {\\n    margin: 0;\\n    font-size: 19px;\\n  }\\n  & p {\\n    margin: 6px 0 0;\\n  }\\n  &:hover {\\n    outline: 3px solid #c92a5f;\\n  }\\n  &.hot {\\n    background: #c92a5f;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 23px;\\n}");', solution: `.card {
  padding: 27px;
  border-radius: 21px;
  background: #ffd6df;
  color: #571430;
  & h3 {
    margin: 0;
    font-size: 19px;
  }
  & p {
    margin: 6px 0 0;
  }
  &:hover {
    outline: 3px solid #c92a5f;
  }
  &.hot {
    background: #c92a5f;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 23px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.card\`**: \`28px\` air inside, corners \`22px\`, ground \`#d5e3ff\`, letters \`#10264f\`
- \`.card\` › **\`& h3\`**: no margin, letters \`20px\` big
- \`.card\` › **\`& p\`**: outer distance \`8px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 4px solid #2459d6\`
- \`.card\` › **\`&.hot\`**: ground \`#2459d6\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`24px\` distance above`, hi: `Sab likho:

- **\`.card\`**: andar \`28px\` hawa, kone \`22px\`, zameen \`#d5e3ff\`, akshar \`#10264f\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`20px\` bade
- \`.card\` › **\`& p\`**: bahar \`8px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 4px solid #2459d6\`
- \`.card\` › **\`&.hot\`**: zameen \`#2459d6\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`24px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Pulse</h3>
  <p>Buses, bridges, air and water on one map.</p>
</article>
<article class="card">
  <h3>Air</h3>
  <p>good until noon</p>
</article>`, starter: '', test: 'return sheet(".card {\\n  padding: 28px;\\n  border-radius: 22px;\\n  background: #d5e3ff;\\n  color: #10264f;\\n  & h3 {\\n    margin: 0;\\n    font-size: 20px;\\n  }\\n  & p {\\n    margin: 8px 0 0;\\n  }\\n  &:hover {\\n    outline: 4px solid #2459d6;\\n  }\\n  &.hot {\\n    background: #2459d6;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 24px;\\n}");', solution: `.card {
  padding: 28px;
  border-radius: 22px;
  background: #d5e3ff;
  color: #10264f;
  & h3 {
    margin: 0;
    font-size: 20px;
  }
  & p {
    margin: 8px 0 0;
  }
  &:hover {
    outline: 4px solid #2459d6;
  }
  &.hot {
    background: #2459d6;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 24px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.card\`**: \`29px\` air inside, corners \`23px\`, ground \`#f0e0c8\`, letters \`#3b2a1a\`
- \`.card\` › **\`& h3\`**: no margin, letters \`21px\` big
- \`.card\` › **\`& p\`**: outer distance \`10px 0 0\`
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #a8501f\`
- \`.card\` › **\`&.hot\`**: ground \`#a8501f\`, letters \`#ffffff\`
- **\`.card + .card\`**: \`25px\` distance above`, hi: `Sab likho:

- **\`.card\`**: andar \`29px\` hawa, kone \`23px\`, zameen \`#f0e0c8\`, akshar \`#3b2a1a\`
- \`.card\` › **\`& h3\`**: bina margin, akshar \`21px\` bade
- \`.card\` › **\`& p\`**: bahar \`10px 0 0\` doori
- \`.card\` › **\`&:hover\`**: \`outline: 2px solid #a8501f\`
- \`.card\` › **\`&.hot\`**: zameen \`#a8501f\`, akshar \`#ffffff\`
- **\`.card + .card\`**: upar \`25px\` doori` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Kitchen Table</h3>
  <p>Everything is made from what the market had at five in the morning.</p>
</article>
<article class="card">
  <h3>Fish with raw mango</h3>
  <p>₹420</p>
</article>`, starter: '', test: 'return sheet(".card {\\n  padding: 29px;\\n  border-radius: 23px;\\n  background: #f0e0c8;\\n  color: #3b2a1a;\\n  & h3 {\\n    margin: 0;\\n    font-size: 21px;\\n  }\\n  & p {\\n    margin: 10px 0 0;\\n  }\\n  &:hover {\\n    outline: 2px solid #a8501f;\\n  }\\n  &.hot {\\n    background: #a8501f;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 25px;\\n}");', solution: `.card {
  padding: 29px;
  border-radius: 23px;
  background: #f0e0c8;
  color: #3b2a1a;
  & h3 {
    margin: 0;
    font-size: 21px;
  }
  & p {
    margin: 10px 0 0;
  }
  &:hover {
    outline: 2px solid #a8501f;
  }
  &.hot {
    background: #a8501f;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 25px;
}`, hint: { en: 'Properties: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`', hi: 'Ye properties lagengi: `padding`, `border-radius`, `background`, `color`, `margin`, `font-size`, `outline`, `margin-top`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.card\`, \`.card + .card\`

The numbers and colours, not in order: \`#371645\`, \`#8a35a8\`, \`#e8d6f0\`, \`#ffffff\`, \`0\`, \`22px\`, \`24px\`, \`26px\`, \`30px\`, \`3px solid #8a35a8\`, \`4px 0 0\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.card\`, \`.card + .card\`

Number aur rang, bina kram ke: \`#371645\`, \`#8a35a8\`, \`#e8d6f0\`, \`#ffffff\`, \`0\`, \`22px\`, \`24px\`, \`26px\`, \`30px\`, \`3px solid #8a35a8\`, \`4px 0 0\`` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Drawing Room</h3>
  <p>Paper and pencils are here. Bring old clothes.</p>
</article>
<article class="card">
  <h3>Ten evenings</h3>
  <p>₹5,200</p>
</article>`, starter: '', test: 'return sheet(".card {\\n  padding: 30px;\\n  border-radius: 24px;\\n  background: #e8d6f0;\\n  color: #371645;\\n  & h3 {\\n    margin: 0;\\n    font-size: 22px;\\n  }\\n  & p {\\n    margin: 4px 0 0;\\n  }\\n  &:hover {\\n    outline: 3px solid #8a35a8;\\n  }\\n  &.hot {\\n    background: #8a35a8;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 26px;\\n}");', solution: `.card {
  padding: 30px;
  border-radius: 24px;
  background: #e8d6f0;
  color: #371645;
  & h3 {
    margin: 0;
    font-size: 22px;
  }
  & p {
    margin: 4px 0 0;
  }
  &:hover {
    outline: 3px solid #8a35a8;
  }
  &.hot {
    background: #8a35a8;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 26px;
}`, hint: { en: 'First step: **`.card`**: `30px` air inside, corners `24px`, ground `#e8d6f0`, letters `#371645`', hi: 'Pehla kadam: **`.card`**: andar `30px` hawa, kone `24px`, zameen `#e8d6f0`, akshar `#371645`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.card\`, \`.card + .card\`

The numbers and colours, not in order: \`#10264f\`, \`#2459d6\`, \`#d5e3ff\`, \`#ffffff\`, \`0\`, \`23px\`, \`25px\`, \`27px\`, \`31px\`, \`4px solid #2459d6\`, \`6px 0 0\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.card\`, \`.card + .card\`

Number aur rang, bina kram ke: \`#10264f\`, \`#2459d6\`, \`#d5e3ff\`, \`#ffffff\`, \`0\`, \`23px\`, \`25px\`, \`27px\`, \`31px\`, \`4px solid #2459d6\`, \`6px 0 0\`` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Lift-off</h3>
  <p>the hill opens at four</p>
</article>
<article class="card">
  <h3>T-1 h</h3>
  <p>Quiet, please</p>
</article>`, starter: '', test: 'return sheet(".card {\\n  padding: 31px;\\n  border-radius: 25px;\\n  background: #d5e3ff;\\n  color: #10264f;\\n  & h3 {\\n    margin: 0;\\n    font-size: 23px;\\n  }\\n  & p {\\n    margin: 6px 0 0;\\n  }\\n  &:hover {\\n    outline: 4px solid #2459d6;\\n  }\\n  &.hot {\\n    background: #2459d6;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 27px;\\n}");', solution: `.card {
  padding: 31px;
  border-radius: 25px;
  background: #d5e3ff;
  color: #10264f;
  & h3 {
    margin: 0;
    font-size: 23px;
  }
  & p {
    margin: 6px 0 0;
  }
  &:hover {
    outline: 4px solid #2459d6;
  }
  &.hot {
    background: #2459d6;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 27px;
}`, hint: { en: 'First step: **`.card`**: `31px` air inside, corners `25px`, ground `#d5e3ff`, letters `#10264f`', hi: 'Pehla kadam: **`.card`**: andar `31px` hawa, kone `25px`, zameen `#d5e3ff`, akshar `#10264f`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.card\`, \`.card + .card\`

The numbers and colours, not in order: \`#4a2415\`, \`#b34a25\`, \`#f2d8ca\`, \`#ffffff\`, \`0\`, \`18px\`, \`26px\`, \`28px\`, \`2px solid #b34a25\`, \`32px\`, \`8px 0 0\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.card\`, \`.card + .card\`

Number aur rang, bina kram ke: \`#4a2415\`, \`#b34a25\`, \`#f2d8ca\`, \`#ffffff\`, \`0\`, \`18px\`, \`26px\`, \`28px\`, \`2px solid #b34a25\`, \`32px\`, \`8px 0 0\`` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Red Market</h3>
  <p>one street, sixty baskets, no plastic</p>
</article>
<article class="card">
  <h3>Sun</h3>
  <p>Until empty</p>
</article>`, starter: '', test: 'return sheet(".card {\\n  padding: 32px;\\n  border-radius: 26px;\\n  background: #f2d8ca;\\n  color: #4a2415;\\n  & h3 {\\n    margin: 0;\\n    font-size: 18px;\\n  }\\n  & p {\\n    margin: 8px 0 0;\\n  }\\n  &:hover {\\n    outline: 2px solid #b34a25;\\n  }\\n  &.hot {\\n    background: #b34a25;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 28px;\\n}");', solution: `.card {
  padding: 32px;
  border-radius: 26px;
  background: #f2d8ca;
  color: #4a2415;
  & h3 {
    margin: 0;
    font-size: 18px;
  }
  & p {
    margin: 8px 0 0;
  }
  &:hover {
    outline: 2px solid #b34a25;
  }
  &.hot {
    background: #b34a25;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 28px;
}`, hint: { en: 'First step: **`.card`**: `32px` air inside, corners `26px`, ground `#f2d8ca`, letters `#4a2415`', hi: 'Pehla kadam: **`.card`**: andar `32px` hawa, kone `26px`, zameen `#f2d8ca`, akshar `#4a2415`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.card\`, \`.card + .card\`

The numbers and colours, not in order: \`#371645\`, \`#8a35a8\`, \`#e8d6f0\`, \`#ffffff\`, \`0\`, \`10px 0 0\`, \`19px\`, \`27px\`, \`29px\`, \`33px\`, \`3px solid #8a35a8\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.card\`, \`.card + .card\`

Number aur rang, bina kram ke: \`#371645\`, \`#8a35a8\`, \`#e8d6f0\`, \`#ffffff\`, \`0\`, \`10px 0 0\`, \`19px\`, \`27px\`, \`29px\`, \`33px\`, \`3px solid #8a35a8\`` }, html: `<style data-cs>
@layer base {
  .card {
    max-width: 340px;
    font: 17px/1.45 system-ui, sans-serif;
  }
}
</style>
<article class="card hot">
  <h3>Paper and Lead</h3>
  <p>Pencils, sharpened by hand. Yes, we have a machine. No, we do not use it.</p>
</article>
<article class="card">
  <h3>Letter set</h3>
  <p>₹420</p>
</article>`, starter: '', test: 'return sheet(".card {\\n  padding: 33px;\\n  border-radius: 27px;\\n  background: #e8d6f0;\\n  color: #371645;\\n  & h3 {\\n    margin: 0;\\n    font-size: 19px;\\n  }\\n  & p {\\n    margin: 10px 0 0;\\n  }\\n  &:hover {\\n    outline: 3px solid #8a35a8;\\n  }\\n  &.hot {\\n    background: #8a35a8;\\n    color: #ffffff;\\n  }\\n}\\n.card + .card {\\n  margin-top: 29px;\\n}");', solution: `.card {
  padding: 33px;
  border-radius: 27px;
  background: #e8d6f0;
  color: #371645;
  & h3 {
    margin: 0;
    font-size: 19px;
  }
  & p {
    margin: 10px 0 0;
  }
  &:hover {
    outline: 3px solid #8a35a8;
  }
  &.hot {
    background: #8a35a8;
    color: #ffffff;
  }
}
.card + .card {
  margin-top: 29px;
}`, hint: { en: 'First step: **`.card`**: `33px` air inside, corners `27px`, ground `#e8d6f0`, letters `#371645`', hi: 'Pehla kadam: **`.card`**: andar `33px` hawa, kone `27px`, zameen `#e8d6f0`, akshar `#371645`' } } },
  ],
};
