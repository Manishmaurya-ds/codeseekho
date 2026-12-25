export default {
  id: 'css-master-fluid',
  title: { en: 'Master: Units and clamp', hi: 'Master: Units aur clamp' },
  blocks: [
    { en: '`rem` follows the wish of the visitor, `em` the letters of the box, `%` the parent, `vw` the screen. `clamp(24px, 6vw, 60px)`: never below 24, never above 60, in between 6 % of the screen.', hi: '`rem` visitor ki ichchha, `em` box ke akshar, `%` parent, `vw` screen. `clamp(24px, 6vw, 60px)`: 24 se kam nahi, 60 se zyada nahi, beech mein screen ka 6 %.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.s {
  padding: clamp(33px, 4vw, 82px);
  font-size: 1rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(43px, 8vw, 113px);
  line-height: 1em;
}
.s p {
  margin: 0.5em 0 0;
  width: min(100%, 47em);
}`, html: `<style data-cs>
@layer base {
  .s {
    background: #24262d;
    color: #f1efe9;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>Hear less, notice more</h2>
  <p>Headphones that switch the train off and leave the birds on.</p>
</section>` },
    { how: { en: `- **\`.s\`**: \`clamp(33px, 4vw, 82px)\` air inside, letters \`1rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(43px, 8vw, 113px)\` big, line height \`1em\`
- **\`.s p\`**: outer distance \`0.5em 0 0\`, \`min(100%, 47em)\` wide`, hi: `- **\`.s\`**: andar \`clamp(33px, 4vw, 82px)\` hawa, akshar \`1rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(43px, 8vw, 113px)\` bade, line height \`1em\`
- **\`.s p\`**: bahar \`0.5em 0 0\` doori, \`min(100%, 47em)\` chauda` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s\`**: \`clamp(12px, 3vw, 40px)\` air inside, letters \`1rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(22px, 5vw, 50px)\` big, line height \`1em\`
- **\`.s p\`**: outer distance \`0.5em 0 0\`, \`min(100%, 26em)\` wide`, hi: `Teen khaali jagah bharo. Plan:

- **\`.s\`**: andar \`clamp(12px, 3vw, 40px)\` hawa, akshar \`1rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(22px, 5vw, 50px)\` bade, line height \`1em\`
- **\`.s p\`**: bahar \`0.5em 0 0\` doori, \`min(100%, 26em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #ffd6df;
    color: #571430;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>A summer that lasted eleven days</h2>
  <p>This year the berries came late and left early, and we ate standing.</p>
</section>`, starter: `.s {
  padding: clamp(12px, 3vw, 40px);
  ___: 1rem;
}
.s h2 {
  margin: 0;
  font-size: ___;
  line-height: 1em;
}
.s p {
  ___: 0.5em 0 0;
  width: min(100%, 26em);
}`, test: 'return sheet(".s {\\n  padding: clamp(12px, 3vw, 40px);\\n  font-size: 1rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(22px, 5vw, 50px);\\n  line-height: 1em;\\n}\\n.s p {\\n  margin: 0.5em 0 0;\\n  width: min(100%, 26em);\\n}");', solution: `.s {
  padding: clamp(12px, 3vw, 40px);
  font-size: 1rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(22px, 5vw, 50px);
  line-height: 1em;
}
.s p {
  margin: 0.5em 0 0;
  width: min(100%, 26em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s\`**: \`clamp(13px, 4vw, 42px)\` air inside, letters \`1.125rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(23px, 6vw, 53px)\` big, line height \`1.1em\`
- **\`.s p\`**: outer distance \`1em 0 0\`, \`min(100%, 27em)\` wide`, hi: `Teen khaali jagah bharo. Plan:

- **\`.s\`**: andar \`clamp(13px, 4vw, 42px)\` hawa, akshar \`1.125rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(23px, 6vw, 53px)\` bade, line height \`1.1em\`
- **\`.s p\`**: bahar \`1em 0 0\` doori, \`min(100%, 27em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d5e3ff;
    color: #10264f;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>Your week, on one small page</h2>
  <p>Kite puts mails, dates and things to do into one list and hides the rest.</p>
</section>`, starter: `.s {
  padding: ___;
  font-size: 1.125rem;
}
.s h2 {
  margin: 0;
  font-size: ___;
  line-height: 1.1em;
}
.s p {
  ___: 1em 0 0;
  width: min(100%, 27em);
}`, test: 'return sheet(".s {\\n  padding: clamp(13px, 4vw, 42px);\\n  font-size: 1.125rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(23px, 6vw, 53px);\\n  line-height: 1.1em;\\n}\\n.s p {\\n  margin: 1em 0 0;\\n  width: min(100%, 27em);\\n}");', solution: `.s {
  padding: clamp(13px, 4vw, 42px);
  font-size: 1.125rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(23px, 6vw, 53px);
  line-height: 1.1em;
}
.s p {
  margin: 1em 0 0;
  width: min(100%, 27em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s\`**: \`clamp(14px, 5vw, 44px)\` air inside, letters \`1.25rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(24px, 7vw, 56px)\` big, line height \`1.2em\`
- **\`.s p\`**: outer distance \`0.75em 0 0\`, \`min(100%, 28em)\` wide`, hi: `Teen khaali jagah bharo. Plan:

- **\`.s\`**: andar \`clamp(14px, 5vw, 44px)\` hawa, akshar \`1.25rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(24px, 7vw, 56px)\` bade, line height \`1.2em\`
- **\`.s p\`**: bahar \`0.75em 0 0\` doori, \`min(100%, 28em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d9e6d2;
    color: #1f3324;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>Notes that grow with you</h2>
  <p>Every note can have children. After a year you own a tree.</p>
</section>`, starter: `.s {
  padding: ___;
  font-size: 1.25rem;
}
.s h2 {
  ___: 0;
  font-size: clamp(24px, 7vw, 56px);
  line-height: 1.2em;
}
.s p {
  ___: 0.75em 0 0;
  width: min(100%, 28em);
}`, test: 'return sheet(".s {\\n  padding: clamp(14px, 5vw, 44px);\\n  font-size: 1.25rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(24px, 7vw, 56px);\\n  line-height: 1.2em;\\n}\\n.s p {\\n  margin: 0.75em 0 0;\\n  width: min(100%, 28em);\\n}");', solution: `.s {
  padding: clamp(14px, 5vw, 44px);
  font-size: 1.25rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(24px, 7vw, 56px);
  line-height: 1.2em;
}
.s p {
  margin: 0.75em 0 0;
  width: min(100%, 28em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s\`**: \`clamp(15px, 6vw, 46px)\` air inside, letters \`1rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(25px, 8vw, 59px)\` big, line height \`1em\`
- **\`.s p\`**: outer distance \`0.5em 0 0\`, \`min(100%, 29em)\` wide`, hi: `Teen khaali jagah bharo. Plan:

- **\`.s\`**: andar \`clamp(15px, 6vw, 46px)\` hawa, akshar \`1rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(25px, 8vw, 59px)\` bade, line height \`1em\`
- **\`.s p\`**: bahar \`0.5em 0 0\` doori, \`min(100%, 29em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #ffd6df;
    color: #571430;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>She is waiting</h2>
  <p>A service that calls you until you call her.</p>
</section>`, starter: `.s {
  padding: ___;
  font-size: 1rem;
}
.s h2 {
  ___: 0;
  font-size: clamp(25px, 8vw, 59px);
  line-height: ___;
}
.s p {
  margin: 0.5em 0 0;
  width: min(100%, 29em);
}`, test: 'return sheet(".s {\\n  padding: clamp(15px, 6vw, 46px);\\n  font-size: 1rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(25px, 8vw, 59px);\\n  line-height: 1em;\\n}\\n.s p {\\n  margin: 0.5em 0 0;\\n  width: min(100%, 29em);\\n}");', solution: `.s {
  padding: clamp(15px, 6vw, 46px);
  font-size: 1rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(25px, 8vw, 59px);
  line-height: 1em;
}
.s p {
  margin: 0.5em 0 0;
  width: min(100%, 29em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s\`**: letters \`1.125rem\` big
- **\`.s h2\`**: letters \`clamp(26px, 9vw, 62px)\` big
- **\`.s p\`**: outer distance \`1em 0 0\``, hi: `Ye lines abhi baaki hain:

- **\`.s\`**: akshar \`1.125rem\` bade
- **\`.s h2\`**: akshar \`clamp(26px, 9vw, 62px)\` bade
- **\`.s p\`**: bahar \`1em 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d9e6d2;
    color: #1f3324;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>There is no catch</h2>
  <p>Really. A table, a pot, a street. Sit down.</p>
</section>`, starter: `.s {
  padding: clamp(16px, 7vw, 48px);
}
.s h2 {
  margin: 0;
  line-height: 1.1em;
}
.s p {
  width: min(100%, 30em);
}`, test: 'return sheet(".s {\\n  padding: clamp(16px, 7vw, 48px);\\n  font-size: 1.125rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(26px, 9vw, 62px);\\n  line-height: 1.1em;\\n}\\n.s p {\\n  margin: 1em 0 0;\\n  width: min(100%, 30em);\\n}");', solution: `.s {
  padding: clamp(16px, 7vw, 48px);
  font-size: 1.125rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(26px, 9vw, 62px);
  line-height: 1.1em;
}
.s p {
  margin: 1em 0 0;
  width: min(100%, 30em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s\`**: \`clamp(17px, 3vw, 50px)\` air inside
- **\`.s h2\`**: no margin, line height \`1.2em\`
- **\`.s p\`**: \`min(100%, 31em)\` wide`, hi: `Ye lines abhi baaki hain:

- **\`.s\`**: andar \`clamp(17px, 3vw, 50px)\` hawa
- **\`.s h2\`**: bina margin, line height \`1.2em\`
- **\`.s p\`**: \`min(100%, 31em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #1f2450;
    color: #e9ebff;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>Your band, sorted</h2>
  <p>Dates, songs, who drives, who owes whom a pizza.</p>
</section>`, starter: `.s {
  font-size: 1.25rem;
}
.s h2 {
  font-size: clamp(27px, 10vw, 65px);
}
.s p {
  margin: 0.75em 0 0;
}`, test: 'return sheet(".s {\\n  padding: clamp(17px, 3vw, 50px);\\n  font-size: 1.25rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(27px, 10vw, 65px);\\n  line-height: 1.2em;\\n}\\n.s p {\\n  margin: 0.75em 0 0;\\n  width: min(100%, 31em);\\n}");', solution: `.s {
  padding: clamp(17px, 3vw, 50px);
  font-size: 1.25rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(27px, 10vw, 65px);
  line-height: 1.2em;
}
.s p {
  margin: 0.75em 0 0;
  width: min(100%, 31em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s\`**: letters \`1rem\` big
- **\`.s h2\`**: letters \`clamp(28px, 5vw, 68px)\` big
- **\`.s p\`**: outer distance \`0.5em 0 0\``, hi: `Ye lines abhi baaki hain:

- **\`.s\`**: akshar \`1rem\` bade
- **\`.s h2\`**: akshar \`clamp(28px, 5vw, 68px)\` bade
- **\`.s p\`**: bahar \`0.5em 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .s {
    background: #24262d;
    color: #f1efe9;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>Coffee for people who are awake</h2>
  <p>Open from ten in the evening until the last nurse has gone home.</p>
</section>`, starter: `.s {
  padding: clamp(18px, 4vw, 52px);
}
.s h2 {
  margin: 0;
  line-height: 1em;
}
.s p {
  width: min(100%, 32em);
}`, test: 'return sheet(".s {\\n  padding: clamp(18px, 4vw, 52px);\\n  font-size: 1rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(28px, 5vw, 68px);\\n  line-height: 1em;\\n}\\n.s p {\\n  margin: 0.5em 0 0;\\n  width: min(100%, 32em);\\n}");', solution: `.s {
  padding: clamp(18px, 4vw, 52px);
  font-size: 1rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(28px, 5vw, 68px);
  line-height: 1em;
}
.s p {
  margin: 0.5em 0 0;
  width: min(100%, 32em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s\`**: \`clamp(19px, 5vw, 54px)\` air inside
- **\`.s h2\`**: no margin, line height \`1.1em\`
- **\`.s p\`**: \`min(100%, 33em)\` wide`, hi: `Ye lines abhi baaki hain:

- **\`.s\`**: andar \`clamp(19px, 5vw, 54px)\` hawa
- **\`.s h2\`**: bina margin, line height \`1.1em\`
- **\`.s p\`**: \`min(100%, 33em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #f2d8ca;
    color: #4a2415;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>Films, developed by hand</h2>
  <p>Three days, or one if you ask nicely.</p>
</section>`, starter: `.s {
  font-size: 1.125rem;
}
.s h2 {
  font-size: clamp(29px, 6vw, 71px);
}
.s p {
  margin: 1em 0 0;
}`, test: 'return sheet(".s {\\n  padding: clamp(19px, 5vw, 54px);\\n  font-size: 1.125rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(29px, 6vw, 71px);\\n  line-height: 1.1em;\\n}\\n.s p {\\n  margin: 1em 0 0;\\n  width: min(100%, 33em);\\n}");', solution: `.s {
  padding: clamp(19px, 5vw, 54px);
  font-size: 1.125rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(29px, 6vw, 71px);
  line-height: 1.1em;
}
.s p {
  margin: 1em 0 0;
  width: min(100%, 33em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s\`**: \`clamp(20px, 6vw, 56px)\` air inside, letters \`1.25rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(30px, 7vw, 74px)\` big, line height \`1.2em\`
- **\`.s p\`**: outer distance \`0.75em 0 0\`, \`min(100%, 34em)\` wide`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s\`**: andar \`clamp(20px, 6vw, 56px)\` hawa, akshar \`1.25rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(30px, 7vw, 74px)\` bade, line height \`1.2em\`
- **\`.s p\`**: bahar \`0.75em 0 0\` doori, \`min(100%, 34em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #ffdcc6;
    color: #5a2a14;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>Crust Is Culture</h2>
  <p>forty ovens in one street</p>
</section>`, starter: `.s {
  padding: clamp(20px, 6vw, 56px);
  font-size 1.25rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(30px, 7vw, 74px);
  lin-height: 1.2em;
}
.s p {
  margin: 0.75em 0 0;
  width: min(100%, 34em);
}`, test: 'return sheet(".s {\\n  padding: clamp(20px, 6vw, 56px);\\n  font-size: 1.25rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(30px, 7vw, 74px);\\n  line-height: 1.2em;\\n}\\n.s p {\\n  margin: 0.75em 0 0;\\n  width: min(100%, 34em);\\n}");', solution: `.s {
  padding: clamp(20px, 6vw, 56px);
  font-size: 1.25rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(30px, 7vw, 74px);
  line-height: 1.2em;
}
.s p {
  margin: 0.75em 0 0;
  width: min(100%, 34em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s\`**: \`clamp(21px, 7vw, 58px)\` air inside, letters \`1rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(31px, 8vw, 77px)\` big, line height \`1em\`
- **\`.s p\`**: outer distance \`0.5em 0 0\`, \`min(100%, 35em)\` wide`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s\`**: andar \`clamp(21px, 7vw, 58px)\` hawa, akshar \`1rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(31px, 8vw, 77px)\` bade, line height \`1em\`
- **\`.s p\`**: bahar \`0.5em 0 0\` doori, \`min(100%, 35em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #f0e0c8;
    color: #3b2a1a;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>Things for slow mornings</h2>
  <p>Everything in this shop was made by somebody whose name we know.</p>
</section>`, starter: `.s {
  padding: clamp(21px, 7vw, 58px);
  font-size: 1rem;
}
.s h2 {
  margin = 0;
  font-size: clamp(31px, 8vw, 77px);
  line-height: 1em;
}
.s p {
  margin: "0.5em 0 0";
  width: min(100%, 35em);
}`, test: 'return sheet(".s {\\n  padding: clamp(21px, 7vw, 58px);\\n  font-size: 1rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(31px, 8vw, 77px);\\n  line-height: 1em;\\n}\\n.s p {\\n  margin: 0.5em 0 0;\\n  width: min(100%, 35em);\\n}");', solution: `.s {
  padding: clamp(21px, 7vw, 58px);
  font-size: 1rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(31px, 8vw, 77px);
  line-height: 1em;
}
.s p {
  margin: 0.5em 0 0;
  width: min(100%, 35em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s\`**: \`clamp(22px, 3vw, 60px)\` air inside, letters \`1.125rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(32px, 9vw, 80px)\` big, line height \`1.1em\`
- **\`.s p\`**: outer distance \`1em 0 0\`, \`min(100%, 36em)\` wide`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s\`**: andar \`clamp(22px, 3vw, 60px)\` hawa, akshar \`1.125rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(32px, 9vw, 80px)\` bade, line height \`1.1em\`
- **\`.s p\`**: bahar \`1em 0 0\` doori, \`min(100%, 36em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d9e6d2;
    color: #1f3324;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>Food without a story on the bag</h2>
  <p>The story is on a card in the bag. You read it while it cooks.</p>
</section>`, starter: `.s {
  padding: clamp(22px, 3vw, 60px);
  font-size: 1.125rem;
}
.s h2 {
  margin: 0;
  fon-size: clamp(32px, 9vw, 80px);
  line-height: 1.1em;
}
.s p {
  margin: 1em 0 0;
  width min(100%, 36em);
}`, test: 'return sheet(".s {\\n  padding: clamp(22px, 3vw, 60px);\\n  font-size: 1.125rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(32px, 9vw, 80px);\\n  line-height: 1.1em;\\n}\\n.s p {\\n  margin: 1em 0 0;\\n  width: min(100%, 36em);\\n}");', solution: `.s {
  padding: clamp(22px, 3vw, 60px);
  font-size: 1.125rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(32px, 9vw, 80px);
  line-height: 1.1em;
}
.s p {
  margin: 1em 0 0;
  width: min(100%, 36em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s\`**: \`clamp(23px, 4vw, 62px)\` air inside, letters \`1.25rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(33px, 10vw, 83px)\` big, line height \`1.2em\`
- **\`.s p\`**: outer distance \`0.75em 0 0\`, \`min(100%, 37em)\` wide`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s\`**: andar \`clamp(23px, 4vw, 62px)\` hawa, akshar \`1.25rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(33px, 10vw, 83px)\` bade, line height \`1.2em\`
- **\`.s p\`**: bahar \`0.75em 0 0\` doori, \`min(100%, 37em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d9e6d2;
    color: #1f3324;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>Walk until the phone is quiet</h2>
  <p>Guided walks for people who sit too much, in groups of eight.</p>
</section>`, starter: `.s {
  padding = clamp(23px, 4vw, 62px);
  font-size: 1.25rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(33px, 10vw, 83px);
  line-height: "1.2em";
}
.s p {
  margin: 0.75em 0 0;
  width: min(100%, 37em);
}`, test: 'return sheet(".s {\\n  padding: clamp(23px, 4vw, 62px);\\n  font-size: 1.25rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(33px, 10vw, 83px);\\n  line-height: 1.2em;\\n}\\n.s p {\\n  margin: 0.75em 0 0;\\n  width: min(100%, 37em);\\n}");', solution: `.s {
  padding: clamp(23px, 4vw, 62px);
  font-size: 1.25rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(33px, 10vw, 83px);
  line-height: 1.2em;
}
.s p {
  margin: 0.75em 0 0;
  width: min(100%, 37em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.s\`**: \`clamp(24px, 5vw, 64px)\` air inside, letters \`1rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(34px, 5vw, 86px)\` big, line height \`1em\`
- **\`.s p\`**: outer distance \`0.5em 0 0\`, \`min(100%, 38em)\` wide`, hi: `Sab likho:

- **\`.s\`**: andar \`clamp(24px, 5vw, 64px)\` hawa, akshar \`1rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(34px, 5vw, 86px)\` bade, line height \`1em\`
- **\`.s p\`**: bahar \`0.5em 0 0\` doori, \`min(100%, 38em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #24262d;
    color: #f1efe9;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>Hear less, notice more</h2>
  <p>Headphones that switch the train off and leave the birds on.</p>
</section>`, starter: '', test: 'return sheet(".s {\\n  padding: clamp(24px, 5vw, 64px);\\n  font-size: 1rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(34px, 5vw, 86px);\\n  line-height: 1em;\\n}\\n.s p {\\n  margin: 0.5em 0 0;\\n  width: min(100%, 38em);\\n}");', solution: `.s {
  padding: clamp(24px, 5vw, 64px);
  font-size: 1rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(34px, 5vw, 86px);
  line-height: 1em;
}
.s p {
  margin: 0.5em 0 0;
  width: min(100%, 38em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.s\`**: \`clamp(25px, 6vw, 66px)\` air inside, letters \`1.125rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(35px, 6vw, 89px)\` big, line height \`1.1em\`
- **\`.s p\`**: outer distance \`1em 0 0\`, \`min(100%, 39em)\` wide`, hi: `Sab likho:

- **\`.s\`**: andar \`clamp(25px, 6vw, 66px)\` hawa, akshar \`1.125rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(35px, 6vw, 89px)\` bade, line height \`1.1em\`
- **\`.s p\`**: bahar \`1em 0 0\` doori, \`min(100%, 39em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #f2d8ca;
    color: #4a2415;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>Coffee, slowly</h2>
  <p>Eight tables, no music, and a cat with opinions.</p>
</section>`, starter: '', test: 'return sheet(".s {\\n  padding: clamp(25px, 6vw, 66px);\\n  font-size: 1.125rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(35px, 6vw, 89px);\\n  line-height: 1.1em;\\n}\\n.s p {\\n  margin: 1em 0 0;\\n  width: min(100%, 39em);\\n}");', solution: `.s {
  padding: clamp(25px, 6vw, 66px);
  font-size: 1.125rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(35px, 6vw, 89px);
  line-height: 1.1em;
}
.s p {
  margin: 1em 0 0;
  width: min(100%, 39em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.s\`**: \`clamp(26px, 7vw, 68px)\` air inside, letters \`1.25rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(36px, 7vw, 92px)\` big, line height \`1.2em\`
- **\`.s p\`**: outer distance \`0.75em 0 0\`, \`min(100%, 40em)\` wide`, hi: `Sab likho:

- **\`.s\`**: andar \`clamp(26px, 7vw, 68px)\` hawa, akshar \`1.25rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(36px, 7vw, 92px)\` bade, line height \`1.2em\`
- **\`.s p\`**: bahar \`0.75em 0 0\` doori, \`min(100%, 40em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #eeeeee;
    color: #111111;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>The car that nobody was allowed to drive</h2>
  <p>It stood in a garage for nineteen years, covered with a bed sheet.</p>
</section>`, starter: '', test: 'return sheet(".s {\\n  padding: clamp(26px, 7vw, 68px);\\n  font-size: 1.25rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(36px, 7vw, 92px);\\n  line-height: 1.2em;\\n}\\n.s p {\\n  margin: 0.75em 0 0;\\n  width: min(100%, 40em);\\n}");', solution: `.s {
  padding: clamp(26px, 7vw, 68px);
  font-size: 1.25rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(36px, 7vw, 92px);
  line-height: 1.2em;
}
.s p {
  margin: 0.75em 0 0;
  width: min(100%, 40em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.s\`**: \`clamp(27px, 3vw, 70px)\` air inside, letters \`1rem\` big
- **\`.s h2\`**: no margin, letters \`clamp(37px, 8vw, 95px)\` big, line height \`1em\`
- **\`.s p\`**: outer distance \`0.5em 0 0\`, \`min(100%, 41em)\` wide`, hi: `Sab likho:

- **\`.s\`**: andar \`clamp(27px, 3vw, 70px)\` hawa, akshar \`1rem\` bade
- **\`.s h2\`**: bina margin, akshar \`clamp(37px, 8vw, 95px)\` bade, line height \`1em\`
- **\`.s p\`**: bahar \`0.5em 0 0\` doori, \`min(100%, 41em)\` chauda` }, html: `<style data-cs>
@layer base {
  .s {
    background: #e8d6f0;
    color: #371645;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>Cameras that saw more than we did</h2>
  <p>A collector shows his shelf, and every camera has a missing person in it.</p>
</section>`, starter: '', test: 'return sheet(".s {\\n  padding: clamp(27px, 3vw, 70px);\\n  font-size: 1rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(37px, 8vw, 95px);\\n  line-height: 1em;\\n}\\n.s p {\\n  margin: 0.5em 0 0;\\n  width: min(100%, 41em);\\n}");', solution: `.s {
  padding: clamp(27px, 3vw, 70px);
  font-size: 1rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(37px, 8vw, 95px);
  line-height: 1em;
}
.s p {
  margin: 0.5em 0 0;
  width: min(100%, 41em);
}`, hint: { en: 'Properties: `padding`, `font-size`, `margin`, `line-height`, `width`', hi: 'Ye properties lagengi: `padding`, `font-size`, `margin`, `line-height`, `width`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s\`, \`.s h2\`, \`.s p\`

The numbers and colours, not in order: \`0\`, \`1.125rem\`, \`1.1em\`, \`1em 0 0\`, \`clamp(28px, 4vw, 72px)\`, \`clamp(38px, 9vw, 98px)\`, \`min(100%, 42em)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s\`, \`.s h2\`, \`.s p\`

Number aur rang, bina kram ke: \`0\`, \`1.125rem\`, \`1.1em\`, \`1em 0 0\`, \`clamp(28px, 4vw, 72px)\`, \`clamp(38px, 9vw, 98px)\`, \`min(100%, 42em)\`` }, html: `<style data-cs>
@layer base {
  .s {
    background: #ffdcc6;
    color: #5a2a14;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>Bread on a schedule</h2>
  <p>Tell us when you want to eat. We tell you when to begin.</p>
</section>`, starter: '', test: 'return sheet(".s {\\n  padding: clamp(28px, 4vw, 72px);\\n  font-size: 1.125rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(38px, 9vw, 98px);\\n  line-height: 1.1em;\\n}\\n.s p {\\n  margin: 1em 0 0;\\n  width: min(100%, 42em);\\n}");', solution: `.s {
  padding: clamp(28px, 4vw, 72px);
  font-size: 1.125rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(38px, 9vw, 98px);
  line-height: 1.1em;
}
.s p {
  margin: 1em 0 0;
  width: min(100%, 42em);
}`, hint: { en: 'First step: **`.s`**: `clamp(28px, 4vw, 72px)` air inside, letters `1.125rem` big', hi: 'Pehla kadam: **`.s`**: andar `clamp(28px, 4vw, 72px)` hawa, akshar `1.125rem` bade' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s\`, \`.s h2\`, \`.s p\`

The numbers and colours, not in order: \`0\`, \`0.75em 0 0\`, \`1.25rem\`, \`1.2em\`, \`clamp(29px, 5vw, 74px)\`, \`clamp(39px, 10vw, 101px)\`, \`min(100%, 43em)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s\`, \`.s h2\`, \`.s p\`

Number aur rang, bina kram ke: \`0\`, \`0.75em 0 0\`, \`1.25rem\`, \`1.2em\`, \`clamp(29px, 5vw, 74px)\`, \`clamp(39px, 10vw, 101px)\`, \`min(100%, 43em)\`` }, html: `<style data-cs>
@layer base {
  .s {
    background: #fbefad;
    color: #3a3204;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>Draw bad circles</h2>
  <p>A drawing class for people who say they cannot draw. We do not teach. We draw.</p>
</section>`, starter: '', test: 'return sheet(".s {\\n  padding: clamp(29px, 5vw, 74px);\\n  font-size: 1.25rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(39px, 10vw, 101px);\\n  line-height: 1.2em;\\n}\\n.s p {\\n  margin: 0.75em 0 0;\\n  width: min(100%, 43em);\\n}");', solution: `.s {
  padding: clamp(29px, 5vw, 74px);
  font-size: 1.25rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(39px, 10vw, 101px);
  line-height: 1.2em;
}
.s p {
  margin: 0.75em 0 0;
  width: min(100%, 43em);
}`, hint: { en: 'First step: **`.s`**: `clamp(29px, 5vw, 74px)` air inside, letters `1.25rem` big', hi: 'Pehla kadam: **`.s`**: andar `clamp(29px, 5vw, 74px)` hawa, akshar `1.25rem` bade' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s\`, \`.s h2\`, \`.s p\`

The numbers and colours, not in order: \`0\`, \`0.5em 0 0\`, \`1em\`, \`1rem\`, \`clamp(30px, 6vw, 76px)\`, \`clamp(40px, 5vw, 104px)\`, \`min(100%, 44em)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s\`, \`.s h2\`, \`.s p\`

Number aur rang, bina kram ke: \`0\`, \`0.5em 0 0\`, \`1em\`, \`1rem\`, \`clamp(30px, 6vw, 76px)\`, \`clamp(40px, 5vw, 104px)\`, \`min(100%, 44em)\`` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d5e3ff;
    color: #10264f;
    font-family: system-ui, sans-serif;
  }
}
</style>
<section class="s">
  <h2>Show us your worst code</h2>
  <p>Once a month, on a big screen, with popcorn and without names.</p>
</section>`, starter: '', test: 'return sheet(".s {\\n  padding: clamp(30px, 6vw, 76px);\\n  font-size: 1rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(40px, 5vw, 104px);\\n  line-height: 1em;\\n}\\n.s p {\\n  margin: 0.5em 0 0;\\n  width: min(100%, 44em);\\n}");', solution: `.s {
  padding: clamp(30px, 6vw, 76px);
  font-size: 1rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(40px, 5vw, 104px);
  line-height: 1em;
}
.s p {
  margin: 0.5em 0 0;
  width: min(100%, 44em);
}`, hint: { en: 'First step: **`.s`**: `clamp(30px, 6vw, 76px)` air inside, letters `1rem` big', hi: 'Pehla kadam: **`.s`**: andar `clamp(30px, 6vw, 76px)` hawa, akshar `1rem` bade' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s\`, \`.s h2\`, \`.s p\`

The numbers and colours, not in order: \`0\`, \`1.125rem\`, \`1.1em\`, \`1em 0 0\`, \`clamp(31px, 7vw, 78px)\`, \`clamp(41px, 6vw, 107px)\`, \`min(100%, 45em)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s\`, \`.s h2\`, \`.s p\`

Number aur rang, bina kram ke: \`0\`, \`1.125rem\`, \`1.1em\`, \`1em 0 0\`, \`clamp(31px, 7vw, 78px)\`, \`clamp(41px, 6vw, 107px)\`, \`min(100%, 45em)\`` }, html: `<style data-cs>
@layer base {
  .s {
    background: #24262d;
    color: #f1efe9;
    font-family: Georgia, serif;
  }
}
</style>
<section class="s">
  <h2>A house that turns itself off</h2>
  <p>It knows when you sleep, leave, or read, and does the rest.</p>
</section>`, starter: '', test: 'return sheet(".s {\\n  padding: clamp(31px, 7vw, 78px);\\n  font-size: 1.125rem;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: clamp(41px, 6vw, 107px);\\n  line-height: 1.1em;\\n}\\n.s p {\\n  margin: 1em 0 0;\\n  width: min(100%, 45em);\\n}");', solution: `.s {
  padding: clamp(31px, 7vw, 78px);
  font-size: 1.125rem;
}
.s h2 {
  margin: 0;
  font-size: clamp(41px, 6vw, 107px);
  line-height: 1.1em;
}
.s p {
  margin: 1em 0 0;
  width: min(100%, 45em);
}`, hint: { en: 'First step: **`.s`**: `clamp(31px, 7vw, 78px)` air inside, letters `1.125rem` big', hi: 'Pehla kadam: **`.s`**: andar `clamp(31px, 7vw, 78px)` hawa, akshar `1.125rem` bade' } } },
  ],
};
