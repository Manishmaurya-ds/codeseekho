export default {
  id: 'css-master-media',
  title: { en: 'Master: Phone first, then wide', hi: 'Master: Pehle phone, phir chauda' },
  blocks: [
    { en: 'Without a question the rules are for the phone. `@media (min-width: 700px) { … }` adds what a wide screen can do more. Two or three steps are enough.', hi: 'Bina sawaal ke rules phone ke liye. `@media (min-width: 700px) { … }` wo jodta hai jo chaudi screen zyada kar sakti hai. Do-teen kadam kaafi.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.s {
  display: grid;
  gap: 35px;
  padding: 33px;
}
.s h2 {
  margin: 0;
  font-size: 29px;
}
@media (min-width: 700px) {
  .s {
    grid-template-columns: 2fr 1fr;
    align-items: center;
    padding: 61px;
  }
  .s h2 {
    font-size: 65px;
  }
}`, html: `<style data-cs>
@layer base {
  .s {
    background: #24262d;
    color: #f1efe9;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <div>
    <h2>Old sound, new cables</h2>
    <p>Played, repaired, played again.</p>
  </div>
</section>` },
    { how: { en: `- **\`.s\`**: a grid, \`35px\` between them, \`33px\` air inside
- **\`.s h2\`**: no margin, letters \`29px\` big
- From \`700px\` width on: **\`.s\`**: columns \`2fr 1fr\`, middle from top to bottom, \`61px\` air inside
- From \`700px\` width on: **\`.s h2\`**: letters \`65px\` big`, hi: `- **\`.s\`**: ek grid, beech mein \`35px\`, andar \`33px\` hawa
- **\`.s h2\`**: bina margin, akshar \`29px\` bade
- \`700px\` chaudai se: **\`.s\`**: column \`2fr 1fr\`, upar-neeche se beech mein, andar \`61px\` hawa
- \`700px\` chaudai se: **\`.s h2\`**: akshar \`65px\` bade` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s\`**: a grid, \`14px\` between them, \`12px\` air inside
- **\`.s h2\`**: no margin, letters \`26px\` big
- From \`600px\` width on: **\`.s\`**: two equal columns, middle from top to bottom, \`40px\` air inside
- From \`600px\` width on: **\`.s h2\`**: letters \`44px\` big`, hi: `Teen khaali jagah bharo. Plan:

- **\`.s\`**: ek grid, beech mein \`14px\`, andar \`12px\` hawa
- **\`.s h2\`**: bina margin, akshar \`26px\` bade
- \`600px\` chaudai se: **\`.s\`**: do barabar column, upar-neeche se beech mein, andar \`40px\` hawa
- \`600px\` chaudai se: **\`.s h2\`**: akshar \`44px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #1f2450;
    color: #e9ebff;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/stars.jpg" alt="Galaxies">
  <div>
    <h2>Come and see four thousand stars</h2>
    <p>No lamp for thirty kilometres. We bring blankets and a telescope.</p>
  </div>
</section>`, starter: `.s {
  display: grid;
  ___: 14px;
  padding: 12px;
}
.s h2 {
  margin: 0;
  font-size: ___;
}
@media (min-width: 600px) {
  .s {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    ___: 40px;
  }
  .s h2 {
    font-size: 44px;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 14px;\\n  padding: 12px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 26px;\\n}\\n@media (min-width: 600px) {\\n  .s {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n    padding: 40px;\\n  }\\n  .s h2 {\\n    font-size: 44px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 14px;
  padding: 12px;
}
.s h2 {
  margin: 0;
  font-size: 26px;
}
@media (min-width: 600px) {
  .s {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 40px;
  }
  .s h2 {
    font-size: 44px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s\`**: a grid, \`15px\` between them, \`13px\` air inside
- **\`.s h2\`**: no margin, letters \`27px\` big
- From \`700px\` width on: **\`.s\`**: columns \`2fr 1fr\`, middle from top to bottom, \`41px\` air inside
- From \`700px\` width on: **\`.s h2\`**: letters \`45px\` big`, hi: `Teen khaali jagah bharo. Plan:

- **\`.s\`**: ek grid, beech mein \`15px\`, andar \`13px\` hawa
- **\`.s h2\`**: bina margin, akshar \`27px\` bade
- \`700px\` chaudai se: **\`.s\`**: column \`2fr 1fr\`, upar-neeche se beech mein, andar \`41px\` hawa
- \`700px\` chaudai se: **\`.s h2\`**: akshar \`45px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #f0e0c8;
    color: #3b2a1a;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/coffee.jpg" alt="Eight cups of coffee">
  <div>
    <h2>Eight cups on a round table</h2>
    <p>Nobody spoke for the first ten minutes. It was the best meeting of the year.</p>
  </div>
</section>`, starter: `.s {
  display: ___;
  gap: 15px;
  padding: 13px;
}
.s h2 {
  margin: ___;
  font-size: 27px;
}
@media (min-width: 700px) {
  .s {
    grid-template-columns: 2fr 1fr;
    ___: center;
    padding: 41px;
  }
  .s h2 {
    font-size: 45px;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 15px;\\n  padding: 13px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 27px;\\n}\\n@media (min-width: 700px) {\\n  .s {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: center;\\n    padding: 41px;\\n  }\\n  .s h2 {\\n    font-size: 45px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 15px;
  padding: 13px;
}
.s h2 {
  margin: 0;
  font-size: 27px;
}
@media (min-width: 700px) {
  .s {
    grid-template-columns: 2fr 1fr;
    align-items: center;
    padding: 41px;
  }
  .s h2 {
    font-size: 45px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s\`**: a grid, \`16px\` between them, \`14px\` air inside
- **\`.s h2\`**: no margin, letters \`28px\` big
- From \`768px\` width on: **\`.s\`**: columns \`1fr 2fr\`, middle from top to bottom, \`42px\` air inside
- From \`768px\` width on: **\`.s h2\`**: letters \`46px\` big`, hi: `Teen khaali jagah bharo. Plan:

- **\`.s\`**: ek grid, beech mein \`16px\`, andar \`14px\` hawa
- **\`.s h2\`**: bina margin, akshar \`28px\` bade
- \`768px\` chaudai se: **\`.s\`**: column \`1fr 2fr\`, upar-neeche se beech mein, andar \`42px\` hawa
- \`768px\` chaudai se: **\`.s h2\`**: akshar \`46px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #cfe7f2;
    color: #0b3954;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/sea.jpg" alt="Calm sea">
  <div>
    <h2>Forty days without a harbour</h2>
    <p>Day one was fear, day two was soup, and from day three on we were at home.</p>
  </div>
</section>`, starter: `.s {
  display: grid;
  gap: 16px;
  ___: 14px;
}
.s h2 {
  margin: 0;
  font-size: 28px;
}
@media (min-width: 768px) {
  .s {
    ___: 1fr 2fr;
    align-items: center;
    padding: 42px;
  }
  .s h2 {
    font-size: ___;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 16px;\\n  padding: 14px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 28px;\\n}\\n@media (min-width: 768px) {\\n  .s {\\n    grid-template-columns: 1fr 2fr;\\n    align-items: center;\\n    padding: 42px;\\n  }\\n  .s h2 {\\n    font-size: 46px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 16px;
  padding: 14px;
}
.s h2 {
  margin: 0;
  font-size: 28px;
}
@media (min-width: 768px) {
  .s {
    grid-template-columns: 1fr 2fr;
    align-items: center;
    padding: 42px;
  }
  .s h2 {
    font-size: 46px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.s\`**: a grid, \`17px\` between them, \`15px\` air inside
- **\`.s h2\`**: no margin, letters \`29px\` big
- From \`640px\` width on: **\`.s\`**: columns \`255px 1fr\`, middle from top to bottom, \`43px\` air inside
- From \`640px\` width on: **\`.s h2\`**: letters \`47px\` big`, hi: `Teen khaali jagah bharo. Plan:

- **\`.s\`**: ek grid, beech mein \`17px\`, andar \`15px\` hawa
- **\`.s h2\`**: bina margin, akshar \`29px\` bade
- \`640px\` chaudai se: **\`.s\`**: column \`255px 1fr\`, upar-neeche se beech mein, andar \`43px\` hawa
- \`640px\` chaudai se: **\`.s h2\`**: akshar \`47px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #24262d;
    color: #f1efe9;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/headphones.jpg" alt="Headphones">
  <div>
    <h2>Music that knows your street</h2>
    <p>Bands from ten kilometres around you, every Friday as one list.</p>
  </div>
</section>`, starter: `.s {
  display: grid;
  ___: 17px;
  padding: 15px;
}
.s h2 {
  margin: 0;
  font-size: ___;
}
@media (min-width: 640px) {
  .s {
    grid-template-columns: 255px 1fr;
    align-items: center;
    padding: ___;
  }
  .s h2 {
    font-size: 47px;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 17px;\\n  padding: 15px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 29px;\\n}\\n@media (min-width: 640px) {\\n  .s {\\n    grid-template-columns: 255px 1fr;\\n    align-items: center;\\n    padding: 43px;\\n  }\\n  .s h2 {\\n    font-size: 47px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 17px;
  padding: 15px;
}
.s h2 {
  margin: 0;
  font-size: 29px;
}
@media (min-width: 640px) {
  .s {
    grid-template-columns: 255px 1fr;
    align-items: center;
    padding: 43px;
  }
  .s h2 {
    font-size: 47px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s\`**: \`18px\` between them
- **\`.s h2\`**: no margin
- From \`600px\` width on: **\`.s\`**: two equal columns, \`44px\` air inside`, hi: `Ye lines abhi baaki hain:

- **\`.s\`**: beech mein \`18px\`
- **\`.s h2\`**: bina margin
- \`600px\` chaudai se: **\`.s\`**: do barabar column, andar \`44px\` hawa` }, html: `<style data-cs>
@layer base {
  .s {
    background: #f2d8ca;
    color: #4a2415;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/tools.jpg" alt="Tools on a wall">
  <div>
    <h2>Repair it with a neighbour</h2>
    <p>Something is broken, somebody near you knows how. Coffee is the currency.</p>
  </div>
</section>`, starter: `.s {
  display: grid;
  padding: 16px;
}
.s h2 {
  font-size: 30px;
}
@media (min-width: 600px) {
  .s {
    align-items: center;
  }
  .s h2 {
    font-size: 48px;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 18px;\\n  padding: 16px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 30px;\\n}\\n@media (min-width: 600px) {\\n  .s {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n    padding: 44px;\\n  }\\n  .s h2 {\\n    font-size: 48px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 18px;
  padding: 16px;
}
.s h2 {
  margin: 0;
  font-size: 30px;
}
@media (min-width: 600px) {
  .s {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 44px;
  }
  .s h2 {
    font-size: 48px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s\`**: a grid, \`17px\` air inside
- **\`.s h2\`**: letters \`31px\` big
- From \`700px\` width on: **\`.s\`**: middle from top to bottom
- From \`700px\` width on: **\`.s h2\`**: letters \`49px\` big`, hi: `Ye lines abhi baaki hain:

- **\`.s\`**: ek grid, andar \`17px\` hawa
- **\`.s h2\`**: akshar \`31px\` bade
- \`700px\` chaudai se: **\`.s\`**: upar-neeche se beech mein
- \`700px\` chaudai se: **\`.s h2\`**: akshar \`49px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #fbefad;
    color: #3a3204;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/pencils.jpg" alt="Pencils">
  <div>
    <h2>Lend a pencil, get a poem</h2>
    <p>You leave a pencil, somebody writes with it, you get what they wrote.</p>
  </div>
</section>`, starter: `.s {
  gap: 19px;
}
.s h2 {
  margin: 0;
}
@media (min-width: 700px) {
  .s {
    grid-template-columns: 2fr 1fr;
    padding: 45px;
  }
  .s h2 {
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 19px;\\n  padding: 17px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 31px;\\n}\\n@media (min-width: 700px) {\\n  .s {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: center;\\n    padding: 45px;\\n  }\\n  .s h2 {\\n    font-size: 49px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 19px;
  padding: 17px;
}
.s h2 {
  margin: 0;
  font-size: 31px;
}
@media (min-width: 700px) {
  .s {
    grid-template-columns: 2fr 1fr;
    align-items: center;
    padding: 45px;
  }
  .s h2 {
    font-size: 49px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s\`**: \`20px\` between them
- **\`.s h2\`**: no margin
- From \`768px\` width on: **\`.s\`**: columns \`1fr 2fr\`, \`46px\` air inside`, hi: `Ye lines abhi baaki hain:

- **\`.s\`**: beech mein \`20px\`
- **\`.s h2\`**: bina margin
- \`768px\` chaudai se: **\`.s\`**: column \`1fr 2fr\`, andar \`46px\` hawa` }, html: `<style data-cs>
@layer base {
  .s {
    background: #163530;
    color: #e4f3ec;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/forest.jpg" alt="Forest in the fog">
  <div>
    <h2>Ten minutes of forest</h2>
    <p>Sounds from one real place, recorded before sunrise.</p>
  </div>
</section>`, starter: `.s {
  display: grid;
  padding: 18px;
}
.s h2 {
  font-size: 26px;
}
@media (min-width: 768px) {
  .s {
    align-items: center;
  }
  .s h2 {
    font-size: 50px;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 20px;\\n  padding: 18px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 26px;\\n}\\n@media (min-width: 768px) {\\n  .s {\\n    grid-template-columns: 1fr 2fr;\\n    align-items: center;\\n    padding: 46px;\\n  }\\n  .s h2 {\\n    font-size: 50px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 20px;
  padding: 18px;
}
.s h2 {
  margin: 0;
  font-size: 26px;
}
@media (min-width: 768px) {
  .s {
    grid-template-columns: 1fr 2fr;
    align-items: center;
    padding: 46px;
  }
  .s h2 {
    font-size: 50px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.s\`**: a grid, \`19px\` air inside
- **\`.s h2\`**: letters \`27px\` big
- From \`640px\` width on: **\`.s\`**: middle from top to bottom
- From \`640px\` width on: **\`.s h2\`**: letters \`51px\` big`, hi: `Ye lines abhi baaki hain:

- **\`.s\`**: ek grid, andar \`19px\` hawa
- **\`.s h2\`**: akshar \`27px\` bade
- \`640px\` chaudai se: **\`.s\`**: upar-neeche se beech mein
- \`640px\` chaudai se: **\`.s h2\`**: akshar \`51px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #24262d;
    color: #f1efe9;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/watch.jpg" alt="Watch">
  <div>
    <h2>Time, but calm</h2>
    <p>One hand, one circle, no numbers that shout.</p>
  </div>
</section>`, starter: `.s {
  gap: 21px;
}
.s h2 {
  margin: 0;
}
@media (min-width: 640px) {
  .s {
    grid-template-columns: 275px 1fr;
    padding: 47px;
  }
  .s h2 {
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 21px;\\n  padding: 19px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 27px;\\n}\\n@media (min-width: 640px) {\\n  .s {\\n    grid-template-columns: 275px 1fr;\\n    align-items: center;\\n    padding: 47px;\\n  }\\n  .s h2 {\\n    font-size: 51px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 21px;
  padding: 19px;
}
.s h2 {
  margin: 0;
  font-size: 27px;
}
@media (min-width: 640px) {
  .s {
    grid-template-columns: 275px 1fr;
    align-items: center;
    padding: 47px;
  }
  .s h2 {
    font-size: 51px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s\`**: a grid, \`22px\` between them, \`20px\` air inside
- **\`.s h2\`**: no margin, letters \`28px\` big
- From \`600px\` width on: **\`.s\`**: two equal columns, middle from top to bottom, \`48px\` air inside
- From \`600px\` width on: **\`.s h2\`**: letters \`52px\` big`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s\`**: ek grid, beech mein \`22px\`, andar \`20px\` hawa
- **\`.s h2\`**: bina margin, akshar \`28px\` bade
- \`600px\` chaudai se: **\`.s\`**: do barabar column, upar-neeche se beech mein, andar \`48px\` hawa
- \`600px\` chaudai se: **\`.s h2\`**: akshar \`52px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d9e6d2;
    color: #1f3324;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/tools.jpg" alt="Tools on a wall">
  <div>
    <h2>What it costs to repair</h2>
    <p>We tell you the price before we open it. Sometimes it only needs dust off.</p>
  </div>
</section>`, starter: `.s {
  display: grid;
  gap: 22px;
  padding: 20px;
}
.s h2 {
  margins: 0;
  font-size: 28px;
}
@media (min-width: 600px) {
  .s {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 48px;
  }
  .s h2 {
    font-size 52px;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 22px;\\n  padding: 20px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 28px;\\n}\\n@media (min-width: 600px) {\\n  .s {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n    padding: 48px;\\n  }\\n  .s h2 {\\n    font-size: 52px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 22px;
  padding: 20px;
}
.s h2 {
  margin: 0;
  font-size: 28px;
}
@media (min-width: 600px) {
  .s {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 48px;
  }
  .s h2 {
    font-size: 52px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s\`**: a grid, \`23px\` between them, \`21px\` air inside
- **\`.s h2\`**: no margin, letters \`29px\` big
- From \`700px\` width on: **\`.s\`**: columns \`2fr 1fr\`, middle from top to bottom, \`49px\` air inside
- From \`700px\` width on: **\`.s h2\`**: letters \`53px\` big`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s\`**: ek grid, beech mein \`23px\`, andar \`21px\` hawa
- **\`.s h2\`**: bina margin, akshar \`29px\` bade
- \`700px\` chaudai se: **\`.s\`**: column \`2fr 1fr\`, upar-neeche se beech mein, andar \`49px\` hawa
- \`700px\` chaudai se: **\`.s h2\`**: akshar \`53px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #fbefad;
    color: #3a3204;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/shapes.jpg" alt="Shapes">
  <div>
    <h2>Rain Has Rhythm</h2>
    <p>bring boots</p>
  </div>
</section>`, starter: `.s {
  display = grid;
  gap: 23px;
  padding: 21px;
}
.s h2 {
  margin: 0;
  font-size: "29px";
}
@media (min-width: 700px) {
  .s {
    grid-template-columns: 2fr 1fr;
    align-items: center;
    padding: 49px;
  }
  .s h2 {
    font-size: 53px;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 23px;\\n  padding: 21px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 29px;\\n}\\n@media (min-width: 700px) {\\n  .s {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: center;\\n    padding: 49px;\\n  }\\n  .s h2 {\\n    font-size: 53px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 23px;
  padding: 21px;
}
.s h2 {
  margin: 0;
  font-size: 29px;
}
@media (min-width: 700px) {
  .s {
    grid-template-columns: 2fr 1fr;
    align-items: center;
    padding: 49px;
  }
  .s h2 {
    font-size: 53px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s\`**: a grid, \`24px\` between them, \`22px\` air inside
- **\`.s h2\`**: no margin, letters \`30px\` big
- From \`768px\` width on: **\`.s\`**: columns \`1fr 2fr\`, middle from top to bottom, \`50px\` air inside
- From \`768px\` width on: **\`.s h2\`**: letters \`54px\` big`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s\`**: ek grid, beech mein \`24px\`, andar \`22px\` hawa
- **\`.s h2\`**: bina margin, akshar \`30px\` bade
- \`768px\` chaudai se: **\`.s\`**: column \`1fr 2fr\`, upar-neeche se beech mein, andar \`50px\` hawa
- \`768px\` chaudai se: **\`.s h2\`**: akshar \`54px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #e8d6f0;
    color: #371645;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/cat.jpg" alt="Cat">
  <div>
    <h2>Cats Do Nothing</h2>
    <p>and thousands watch</p>
  </div>
</section>`, starter: `.s {
  display: grid;
  gaps: 24px;
  padding: 22px;
}
.s h2 {
  margin: 0;
  font-size: 30px;
}
@media (min-width: 768px) {
  .s {
    grid-template-columns 1fr 2fr;
    align-items: center;
    padding: 50px;
  }
  .s h2 {
    font-size: 54px;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 24px;\\n  padding: 22px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 30px;\\n}\\n@media (min-width: 768px) {\\n  .s {\\n    grid-template-columns: 1fr 2fr;\\n    align-items: center;\\n    padding: 50px;\\n  }\\n  .s h2 {\\n    font-size: 54px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 24px;
  padding: 22px;
}
.s h2 {
  margin: 0;
  font-size: 30px;
}
@media (min-width: 768px) {
  .s {
    grid-template-columns: 1fr 2fr;
    align-items: center;
    padding: 50px;
  }
  .s h2 {
    font-size: 54px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.s\`**: a grid, \`25px\` between them, \`23px\` air inside
- **\`.s h2\`**: no margin, letters \`31px\` big
- From \`640px\` width on: **\`.s\`**: columns \`295px 1fr\`, middle from top to bottom, \`51px\` air inside
- From \`640px\` width on: **\`.s h2\`**: letters \`55px\` big`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.s\`**: ek grid, beech mein \`25px\`, andar \`23px\` hawa
- **\`.s h2\`**: bina margin, akshar \`31px\` bade
- \`640px\` chaudai se: **\`.s\`**: column \`295px 1fr\`, upar-neeche se beech mein, andar \`51px\` hawa
- \`640px\` chaudai se: **\`.s h2\`**: akshar \`55px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #ffd6df;
    color: #571430;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/serum.jpg" alt="Bottle of serum">
  <div>
    <h2>Soft things for loud days</h2>
    <p>Five ingredients at most. We counted.</p>
  </div>
</section>`, starter: `.s {
  display: grid;
  gap: 25px;
  padding: "23px";
}
.s h2 {
  margin: 0;
  font-size: 31px;
}
@media (min-width: 640px) {
  .s {
    grid-template-columns: 295px 1fr;
    align-items = center;
    padding: 51px;
  }
  .s h2 {
    font-size: 55px;
  }
}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 25px;\\n  padding: 23px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 31px;\\n}\\n@media (min-width: 640px) {\\n  .s {\\n    grid-template-columns: 295px 1fr;\\n    align-items: center;\\n    padding: 51px;\\n  }\\n  .s h2 {\\n    font-size: 55px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 25px;
  padding: 23px;
}
.s h2 {
  margin: 0;
  font-size: 31px;
}
@media (min-width: 640px) {
  .s {
    grid-template-columns: 295px 1fr;
    align-items: center;
    padding: 51px;
  }
  .s h2 {
    font-size: 55px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.s\`**: a grid, \`26px\` between them, \`24px\` air inside
- **\`.s h2\`**: no margin, letters \`26px\` big
- From \`600px\` width on: **\`.s\`**: two equal columns, middle from top to bottom, \`52px\` air inside
- From \`600px\` width on: **\`.s h2\`**: letters \`56px\` big`, hi: `Sab likho:

- **\`.s\`**: ek grid, beech mein \`26px\`, andar \`24px\` hawa
- **\`.s h2\`**: bina margin, akshar \`26px\` bade
- \`600px\` chaudai se: **\`.s\`**: do barabar column, upar-neeche se beech mein, andar \`52px\` hawa
- \`600px\` chaudai se: **\`.s h2\`**: akshar \`56px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #24262d;
    color: #f1efe9;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <div>
    <h2>Old sound, new cables</h2>
    <p>Played, repaired, played again.</p>
  </div>
</section>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 26px;\\n  padding: 24px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 26px;\\n}\\n@media (min-width: 600px) {\\n  .s {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n    padding: 52px;\\n  }\\n  .s h2 {\\n    font-size: 56px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 26px;
  padding: 24px;
}
.s h2 {
  margin: 0;
  font-size: 26px;
}
@media (min-width: 600px) {
  .s {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 52px;
  }
  .s h2 {
    font-size: 56px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.s\`**: a grid, \`27px\` between them, \`25px\` air inside
- **\`.s h2\`**: no margin, letters \`27px\` big
- From \`700px\` width on: **\`.s\`**: columns \`2fr 1fr\`, middle from top to bottom, \`53px\` air inside
- From \`700px\` width on: **\`.s h2\`**: letters \`57px\` big`, hi: `Sab likho:

- **\`.s\`**: ek grid, beech mein \`27px\`, andar \`25px\` hawa
- **\`.s h2\`**: bina margin, akshar \`27px\` bade
- \`700px\` chaudai se: **\`.s\`**: column \`2fr 1fr\`, upar-neeche se beech mein, andar \`53px\` hawa
- \`700px\` chaudai se: **\`.s h2\`**: akshar \`57px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d5e3ff;
    color: #10264f;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/laptop.jpg" alt="Laptop">
  <div>
    <h2>All your bills in one quiet place</h2>
    <p>We read them, sort them, and remind you before it costs extra.</p>
  </div>
</section>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 27px;\\n  padding: 25px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 27px;\\n}\\n@media (min-width: 700px) {\\n  .s {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: center;\\n    padding: 53px;\\n  }\\n  .s h2 {\\n    font-size: 57px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 27px;
  padding: 25px;
}
.s h2 {
  margin: 0;
  font-size: 27px;
}
@media (min-width: 700px) {
  .s {
    grid-template-columns: 2fr 1fr;
    align-items: center;
    padding: 53px;
  }
  .s h2 {
    font-size: 57px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.s\`**: a grid, \`28px\` between them, \`26px\` air inside
- **\`.s h2\`**: no margin, letters \`28px\` big
- From \`768px\` width on: **\`.s\`**: columns \`1fr 2fr\`, middle from top to bottom, \`54px\` air inside
- From \`768px\` width on: **\`.s h2\`**: letters \`58px\` big`, hi: `Sab likho:

- **\`.s\`**: ek grid, beech mein \`28px\`, andar \`26px\` hawa
- **\`.s h2\`**: bina margin, akshar \`28px\` bade
- \`768px\` chaudai se: **\`.s\`**: column \`1fr 2fr\`, upar-neeche se beech mein, andar \`54px\` hawa
- \`768px\` chaudai se: **\`.s h2\`**: akshar \`58px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d9e6d2;
    color: #1f3324;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/peaks.jpg" alt="Mountains">
  <div>
    <h2>Seven days, one pair of boots</h2>
    <p>A walk through the valleys that have no road yet.</p>
  </div>
</section>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 28px;\\n  padding: 26px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 28px;\\n}\\n@media (min-width: 768px) {\\n  .s {\\n    grid-template-columns: 1fr 2fr;\\n    align-items: center;\\n    padding: 54px;\\n  }\\n  .s h2 {\\n    font-size: 58px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 28px;
  padding: 26px;
}
.s h2 {
  margin: 0;
  font-size: 28px;
}
@media (min-width: 768px) {
  .s {
    grid-template-columns: 1fr 2fr;
    align-items: center;
    padding: 54px;
  }
  .s h2 {
    font-size: 58px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.s\`**: a grid, \`29px\` between them, \`27px\` air inside
- **\`.s h2\`**: no margin, letters \`29px\` big
- From \`640px\` width on: **\`.s\`**: columns \`315px 1fr\`, middle from top to bottom, \`55px\` air inside
- From \`640px\` width on: **\`.s h2\`**: letters \`59px\` big`, hi: `Sab likho:

- **\`.s\`**: ek grid, beech mein \`29px\`, andar \`27px\` hawa
- **\`.s h2\`**: bina margin, akshar \`29px\` bade
- \`640px\` chaudai se: **\`.s\`**: column \`315px 1fr\`, upar-neeche se beech mein, andar \`55px\` hawa
- \`640px\` chaudai se: **\`.s h2\`**: akshar \`59px\` bade` }, html: `<style data-cs>
@layer base {
  .s {
    background: #38151f;
    color: #f8e9ee;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <div>
    <h2>Three strings are enough</h2>
    <p>Live music in a cellar for eighty people.</p>
  </div>
</section>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 29px;\\n  padding: 27px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 29px;\\n}\\n@media (min-width: 640px) {\\n  .s {\\n    grid-template-columns: 315px 1fr;\\n    align-items: center;\\n    padding: 55px;\\n  }\\n  .s h2 {\\n    font-size: 59px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 29px;
  padding: 27px;
}
.s h2 {
  margin: 0;
  font-size: 29px;
}
@media (min-width: 640px) {
  .s {
    grid-template-columns: 315px 1fr;
    align-items: center;
    padding: 55px;
  }
  .s h2 {
    font-size: 59px;
  }
}`, hint: { en: 'Properties: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `margin`, `font-size`, `grid-template-columns`, `align-items`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s\`, \`.s h2\`, \`@media (min-width: 600px)\`

The numbers and colours, not in order: \`0\`, \`1fr 1fr\`, \`28px\`, \`30px\`, \`56px\`, \`60px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s\`, \`.s h2\`, \`@media (min-width: 600px)\`

Number aur rang, bina kram ke: \`0\`, \`1fr 1fr\`, \`28px\`, \`30px\`, \`56px\`, \`60px\`` }, html: `<style data-cs>
@layer base {
  .s {
    background: #ffd6df;
    color: #571430;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/strawberry.jpg" alt="Strawberries">
  <div>
    <h2>A summer that lasted eleven days</h2>
    <p>This year the berries came late and left early, and we ate standing.</p>
  </div>
</section>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 30px;\\n  padding: 28px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 30px;\\n}\\n@media (min-width: 600px) {\\n  .s {\\n    grid-template-columns: 1fr 1fr;\\n    align-items: center;\\n    padding: 56px;\\n  }\\n  .s h2 {\\n    font-size: 60px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 30px;
  padding: 28px;
}
.s h2 {
  margin: 0;
  font-size: 30px;
}
@media (min-width: 600px) {
  .s {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 56px;
  }
  .s h2 {
    font-size: 60px;
  }
}`, hint: { en: 'First step: **`.s`**: a grid, `30px` between them, `28px` air inside', hi: 'Pehla kadam: **`.s`**: ek grid, beech mein `30px`, andar `28px` hawa' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s\`, \`.s h2\`, \`@media (min-width: 700px)\`

The numbers and colours, not in order: \`0\`, \`29px\`, \`2fr 1fr\`, \`31px\`, \`57px\`, \`61px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s\`, \`.s h2\`, \`@media (min-width: 700px)\`

Number aur rang, bina kram ke: \`0\`, \`29px\`, \`2fr 1fr\`, \`31px\`, \`57px\`, \`61px\`` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d5e3ff;
    color: #10264f;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/code.jpg" alt="Code on a screen">
  <div>
    <h2>Your week, on one small page</h2>
    <p>Kite puts mails, dates and things to do into one list and hides the rest.</p>
  </div>
</section>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 31px;\\n  padding: 29px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 31px;\\n}\\n@media (min-width: 700px) {\\n  .s {\\n    grid-template-columns: 2fr 1fr;\\n    align-items: center;\\n    padding: 57px;\\n  }\\n  .s h2 {\\n    font-size: 61px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 31px;
  padding: 29px;
}
.s h2 {
  margin: 0;
  font-size: 31px;
}
@media (min-width: 700px) {
  .s {
    grid-template-columns: 2fr 1fr;
    align-items: center;
    padding: 57px;
  }
  .s h2 {
    font-size: 61px;
  }
}`, hint: { en: 'First step: **`.s`**: a grid, `31px` between them, `29px` air inside', hi: 'Pehla kadam: **`.s`**: ek grid, beech mein `31px`, andar `29px` hawa' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s\`, \`.s h2\`, \`@media (min-width: 768px)\`

The numbers and colours, not in order: \`0\`, \`1fr 2fr\`, \`26px\`, \`30px\`, \`32px\`, \`58px\`, \`62px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s\`, \`.s h2\`, \`@media (min-width: 768px)\`

Number aur rang, bina kram ke: \`0\`, \`1fr 2fr\`, \`26px\`, \`30px\`, \`32px\`, \`58px\`, \`62px\`` }, html: `<style data-cs>
@layer base {
  .s {
    background: #d9e6d2;
    color: #1f3324;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/paper.jpg" alt="Paper">
  <div>
    <h2>Notes that grow with you</h2>
    <p>Every note can have children. After a year you own a tree.</p>
  </div>
</section>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 32px;\\n  padding: 30px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 26px;\\n}\\n@media (min-width: 768px) {\\n  .s {\\n    grid-template-columns: 1fr 2fr;\\n    align-items: center;\\n    padding: 58px;\\n  }\\n  .s h2 {\\n    font-size: 62px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 32px;
  padding: 30px;
}
.s h2 {
  margin: 0;
  font-size: 26px;
}
@media (min-width: 768px) {
  .s {
    grid-template-columns: 1fr 2fr;
    align-items: center;
    padding: 58px;
  }
  .s h2 {
    font-size: 62px;
  }
}`, hint: { en: 'First step: **`.s`**: a grid, `32px` between them, `30px` air inside', hi: 'Pehla kadam: **`.s`**: ek grid, beech mein `32px`, andar `30px` hawa' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.s\`, \`.s h2\`, \`@media (min-width: 640px)\`

The numbers and colours, not in order: \`0\`, \`27px\`, \`31px\`, \`335px 1fr\`, \`33px\`, \`59px\`, \`63px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.s\`, \`.s h2\`, \`@media (min-width: 640px)\`

Number aur rang, bina kram ke: \`0\`, \`27px\`, \`31px\`, \`335px 1fr\`, \`33px\`, \`59px\`, \`63px\`` }, html: `<style data-cs>
@layer base {
  .s {
    background: #ffd6df;
    color: #571430;
    font: 17px/1.5 system-ui, sans-serif;
  }
  .s img {
    display: block;
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}
</style>
<section class="s">
  <img src="photos/telephone.jpg" alt="Old telephone">
  <div>
    <h2>She is waiting</h2>
    <p>A service that calls you until you call her.</p>
  </div>
</section>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 33px;\\n  padding: 31px;\\n}\\n.s h2 {\\n  margin: 0;\\n  font-size: 27px;\\n}\\n@media (min-width: 640px) {\\n  .s {\\n    grid-template-columns: 335px 1fr;\\n    align-items: center;\\n    padding: 59px;\\n  }\\n  .s h2 {\\n    font-size: 63px;\\n  }\\n}");', solution: `.s {
  display: grid;
  gap: 33px;
  padding: 31px;
}
.s h2 {
  margin: 0;
  font-size: 27px;
}
@media (min-width: 640px) {
  .s {
    grid-template-columns: 335px 1fr;
    align-items: center;
    padding: 59px;
  }
  .s h2 {
    font-size: 63px;
  }
}`, hint: { en: 'First step: **`.s`**: a grid, `33px` between them, `31px` air inside', hi: 'Pehla kadam: **`.s`**: ek grid, beech mein `33px`, andar `31px` hawa' } } },
  ],
};
