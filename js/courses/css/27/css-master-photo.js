export default {
  id: 'css-master-photo',
  title: { en: 'Master: Photos as ground', hi: 'Master: Photo zameen ki tarah' },
  blocks: [
    { en: '`background: linear-gradient(…), url(photo.jpg) center / cover`: first the veil, then the photo. The veil makes the letters readable.', hi: '`background: linear-gradient(…), url(photo.jpg) center / cover`: pehle parda, phir photo. Parde se akshar padhe jaate hain.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.h {
  display: grid;
  align-content: end;
  min-height: 490px;
  padding: 41px;
  border-radius: 0px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 81%)), url(photos/croissant.jpg) 50% 0 / cover;
}
.h h2 {
  margin: 0;
  font-size: 49px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Crust Is Culture</h2>
  <p>forty ovens in one street</p>
</section>` },
    { how: { en: `- **\`.h\`**: a grid, the content at the bottom, at least \`490px\` high, \`41px\` air inside, corners \`0px\`, letters \`white\`, ground \`linear-gradient(transparent, rgb(0 0 0 / 81%)), url(photos/croissant.jpg) 50% 0 / cover\`
- **\`.h h2\`**: no margin, letters \`49px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `- **\`.h\`**: ek grid, content neeche, kam se kam \`490px\` ooncha, andar \`41px\` hawa, kone \`0px\`, akshar \`white\`, zameen \`linear-gradient(transparent, rgb(0 0 0 / 81%)), url(photos/croissant.jpg) 50% 0 / cover\`
- **\`.h h2\`**: bina margin, akshar \`49px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.h\`**: a grid, the content at the bottom, at least \`280px\` high, \`20px\` air inside, corners \`24px\`, letters \`white\`, ground \`linear-gradient(transparent, rgb(0 0 0 / 60%)), url(photos/guitar.jpg) center / cover\`
- **\`.h h2\`**: no margin, letters \`28px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.h\`**: ek grid, content neeche, kam se kam \`280px\` ooncha, andar \`20px\` hawa, kone \`24px\`, akshar \`white\`, zameen \`linear-gradient(transparent, rgb(0 0 0 / 60%)), url(photos/guitar.jpg) center / cover\`
- **\`.h h2\`**: bina margin, akshar \`28px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Old sound, new cables</h2>
  <p>Played, repaired, played again.</p>
</section>`, starter: `.h {
  display: grid;
  ___: end;
  min-height: 280px;
  padding: 20px;
  border-radius: ___;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 60%)), url(photos/guitar.jpg) center / cover;
}
.h h2 {
  margin: 0;
  ___: 28px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: end;\\n  min-height: 280px;\\n  padding: 20px;\\n  border-radius: 24px;\\n  color: white;\\n  background: linear-gradient(transparent, rgb(0 0 0 / 60%)), url(photos/guitar.jpg) center / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 28px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: end;
  min-height: 280px;
  padding: 20px;
  border-radius: 24px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 60%)), url(photos/guitar.jpg) center / cover;
}
.h h2 {
  margin: 0;
  font-size: 28px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.h\`**: a grid, the content in the middle from top to bottom, at least \`290px\` high, \`21px\` air inside, corners \`0px\`, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 61%)), url(photos/laptop.jpg) 50% 0 / cover\`
- **\`.h h2\`**: no margin, letters \`29px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.h\`**: ek grid, content upar-neeche se beech mein, kam se kam \`290px\` ooncha, andar \`21px\` hawa, kone \`0px\`, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 61%)), url(photos/laptop.jpg) 50% 0 / cover\`
- **\`.h h2\`**: bina margin, akshar \`29px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>All your bills in one quiet place</h2>
  <p>We read them, sort them, and remind you before it costs extra.</p>
</section>`, starter: `.h {
  display: grid;
  align-content: center;
  min-height: 290px;
  padding: ___;
  border-radius: 0px;
  color: white;
  ___: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 61%)), url(photos/laptop.jpg) 50% 0 / cover;
}
.h h2 {
  margin: 0;
  font-size: 29px;
  line-height: 1.1;
}
.h p {
  margin: ___;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: center;\\n  min-height: 290px;\\n  padding: 21px;\\n  border-radius: 0px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 61%)), url(photos/laptop.jpg) 50% 0 / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 29px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: center;
  min-height: 290px;
  padding: 21px;
  border-radius: 0px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 61%)), url(photos/laptop.jpg) 50% 0 / cover;
}
.h h2 {
  margin: 0;
  font-size: 29px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.h\`**: a grid, \`align-content: start\`, at least \`300px\` high, \`22px\` air inside, corners \`36px\`, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 62%)), url(photos/peaks.jpg) 0 50% / cover\`
- **\`.h h2\`**: no margin, letters \`30px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.h\`**: ek grid, \`align-content: start\`, kam se kam \`300px\` ooncha, andar \`22px\` hawa, kone \`36px\`, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 62%)), url(photos/peaks.jpg) 0 50% / cover\`
- **\`.h h2\`**: bina margin, akshar \`30px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Seven days, one pair of boots</h2>
  <p>A walk through the valleys that have no road yet.</p>
</section>`, starter: `.h {
  display: grid;
  ___: start;
  min-height: 300px;
  padding: 22px;
  border-radius: 36px;
  ___: white;
  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 62%)), url(photos/peaks.jpg) 0 50% / cover;
}
.h h2 {
  margin: 0;
  font-size: ___;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: start;\\n  min-height: 300px;\\n  padding: 22px;\\n  border-radius: 36px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 62%)), url(photos/peaks.jpg) 0 50% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 30px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: start;
  min-height: 300px;
  padding: 22px;
  border-radius: 36px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 62%)), url(photos/peaks.jpg) 0 50% / cover;
}
.h h2 {
  margin: 0;
  font-size: 30px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.h\`**: a grid, the content at the bottom, at least \`310px\` high, \`23px\` air inside, corners \`12px\`, letters \`white\`, ground \`linear-gradient(transparent, rgb(0 0 0 / 63%)), url(photos/guitar.jpg) 100% 100% / cover\`
- **\`.h h2\`**: no margin, letters \`31px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.h\`**: ek grid, content neeche, kam se kam \`310px\` ooncha, andar \`23px\` hawa, kone \`12px\`, akshar \`white\`, zameen \`linear-gradient(transparent, rgb(0 0 0 / 63%)), url(photos/guitar.jpg) 100% 100% / cover\`
- **\`.h h2\`**: bina margin, akshar \`31px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Three strings are enough</h2>
  <p>Live music in a cellar for eighty people.</p>
</section>`, starter: `.h {
  display: grid;
  align-content: end;
  min-height: 310px;
  padding: ___;
  border-radius: 12px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 63%)), url(photos/guitar.jpg) 100% 100% / cover;
}
.h h2 {
  margin: ___;
  font-size: 31px;
  line-height: 1.1;
}
.h p {
  ___: 8px 0 0;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: end;\\n  min-height: 310px;\\n  padding: 23px;\\n  border-radius: 12px;\\n  color: white;\\n  background: linear-gradient(transparent, rgb(0 0 0 / 63%)), url(photos/guitar.jpg) 100% 100% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 31px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: end;
  min-height: 310px;
  padding: 23px;
  border-radius: 12px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 63%)), url(photos/guitar.jpg) 100% 100% / cover;
}
.h h2 {
  margin: 0;
  font-size: 31px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.h\`**: the content in the middle from top to bottom, \`24px\` air inside, letters \`white\`
- **\`.h h2\`**: no margin, line height \`1.1\``, hi: `Ye lines abhi baaki hain:

- **\`.h\`**: content upar-neeche se beech mein, andar \`24px\` hawa, akshar \`white\`
- **\`.h h2\`**: bina margin, line height \`1.1\`` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>A summer that lasted eleven days</h2>
  <p>This year the berries came late and left early, and we ate standing.</p>
</section>`, starter: `.h {
  display: grid;
  min-height: 320px;
  border-radius: 24px;
  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 64%)), url(photos/strawberry.jpg) center / cover;
}
.h h2 {
  font-size: 32px;
}
.h p {
  margin: 8px 0 0;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: center;\\n  min-height: 320px;\\n  padding: 24px;\\n  border-radius: 24px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 64%)), url(photos/strawberry.jpg) center / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: center;
  min-height: 320px;
  padding: 24px;
  border-radius: 24px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 64%)), url(photos/strawberry.jpg) center / cover;
}
.h h2 {
  margin: 0;
  font-size: 32px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.h\`**: a grid, at least \`330px\` high, corners \`0px\`, ground \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 65%)), url(photos/code.jpg) 50% 0 / cover\`
- **\`.h h2\`**: letters \`33px\` big
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Ye lines abhi baaki hain:

- **\`.h\`**: ek grid, kam se kam \`330px\` ooncha, kone \`0px\`, zameen \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 65%)), url(photos/code.jpg) 50% 0 / cover\`
- **\`.h h2\`**: akshar \`33px\` bade
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Your week, on one small page</h2>
  <p>Kite puts mails, dates and things to do into one list and hides the rest.</p>
</section>`, starter: `.h {
  align-content: start;
  padding: 25px;
  color: white;
}
.h h2 {
  margin: 0;
  line-height: 1.1;
}
.h p {
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: start;\\n  min-height: 330px;\\n  padding: 25px;\\n  border-radius: 0px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 65%)), url(photos/code.jpg) 50% 0 / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 33px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: start;
  min-height: 330px;
  padding: 25px;
  border-radius: 0px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 65%)), url(photos/code.jpg) 50% 0 / cover;
}
.h h2 {
  margin: 0;
  font-size: 33px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.h\`**: the content at the bottom, \`26px\` air inside, letters \`white\`
- **\`.h h2\`**: no margin, line height \`1.1\``, hi: `Ye lines abhi baaki hain:

- **\`.h\`**: content neeche, andar \`26px\` hawa, akshar \`white\`
- **\`.h h2\`**: bina margin, line height \`1.1\`` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Notes that grow with you</h2>
  <p>Every note can have children. After a year you own a tree.</p>
</section>`, starter: `.h {
  display: grid;
  min-height: 340px;
  border-radius: 36px;
  background: linear-gradient(transparent, rgb(0 0 0 / 66%)), url(photos/paper.jpg) 0 50% / cover;
}
.h h2 {
  font-size: 34px;
}
.h p {
  margin: 8px 0 0;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: end;\\n  min-height: 340px;\\n  padding: 26px;\\n  border-radius: 36px;\\n  color: white;\\n  background: linear-gradient(transparent, rgb(0 0 0 / 66%)), url(photos/paper.jpg) 0 50% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 34px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: end;
  min-height: 340px;
  padding: 26px;
  border-radius: 36px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 66%)), url(photos/paper.jpg) 0 50% / cover;
}
.h h2 {
  margin: 0;
  font-size: 34px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.h\`**: a grid, at least \`350px\` high, corners \`12px\`, ground \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 67%)), url(photos/telephone.jpg) 100% 100% / cover\`
- **\`.h h2\`**: letters \`35px\` big
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Ye lines abhi baaki hain:

- **\`.h\`**: ek grid, kam se kam \`350px\` ooncha, kone \`12px\`, zameen \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 67%)), url(photos/telephone.jpg) 100% 100% / cover\`
- **\`.h h2\`**: akshar \`35px\` bade
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>She is waiting</h2>
  <p>A service that calls you until you call her.</p>
</section>`, starter: `.h {
  align-content: center;
  padding: 27px;
  color: white;
}
.h h2 {
  margin: 0;
  line-height: 1.1;
}
.h p {
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: center;\\n  min-height: 350px;\\n  padding: 27px;\\n  border-radius: 12px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 67%)), url(photos/telephone.jpg) 100% 100% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 35px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: center;
  min-height: 350px;
  padding: 27px;
  border-radius: 12px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 67%)), url(photos/telephone.jpg) 100% 100% / cover;
}
.h h2 {
  margin: 0;
  font-size: 35px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.h\`**: a grid, \`align-content: start\`, at least \`360px\` high, \`28px\` air inside, corners \`24px\`, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 68%)), url(photos/cup.jpg) center / cover\`
- **\`.h h2\`**: no margin, letters \`36px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.h\`**: ek grid, \`align-content: start\`, kam se kam \`360px\` ooncha, andar \`28px\` hawa, kone \`24px\`, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 68%)), url(photos/cup.jpg) center / cover\`
- **\`.h h2\`**: bina margin, akshar \`36px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>There is no catch</h2>
  <p>Really. A table, a pot, a street. Sit down.</p>
</section>`, starter: `.h {
  display: grid;
  align-content: start;
  minheight: 360px;
  padding: 28px;
  border-radius: 24px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 68%)), url(photos/cup.jpg) center / cover;
}
.h h2 {
  margin: 0;
  font-size 36px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: start;\\n  min-height: 360px;\\n  padding: 28px;\\n  border-radius: 24px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 68%)), url(photos/cup.jpg) center / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 36px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: start;
  min-height: 360px;
  padding: 28px;
  border-radius: 24px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 68%)), url(photos/cup.jpg) center / cover;
}
.h h2 {
  margin: 0;
  font-size: 36px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.h\`**: a grid, the content at the bottom, at least \`370px\` high, \`29px\` air inside, corners \`0px\`, letters \`white\`, ground \`linear-gradient(transparent, rgb(0 0 0 / 69%)), url(photos/guitar.jpg) 50% 0 / cover\`
- **\`.h h2\`**: no margin, letters \`37px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.h\`**: ek grid, content neeche, kam se kam \`370px\` ooncha, andar \`29px\` hawa, kone \`0px\`, akshar \`white\`, zameen \`linear-gradient(transparent, rgb(0 0 0 / 69%)), url(photos/guitar.jpg) 50% 0 / cover\`
- **\`.h h2\`**: bina margin, akshar \`37px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Your band, sorted</h2>
  <p>Dates, songs, who drives, who owes whom a pizza.</p>
</section>`, starter: `.h {
  display: grid;
  align-content: end;
  min-height: 370px;
  padding: "29px";
  border-radius: 0px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 69%)), url(photos/guitar.jpg) 50% 0 / cover;
}
.h h2 {
  margin: 0;
  font-size: 37px;
  line-height = 1.1;
}
.h p {
  margin: 8px 0 0;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: end;\\n  min-height: 370px;\\n  padding: 29px;\\n  border-radius: 0px;\\n  color: white;\\n  background: linear-gradient(transparent, rgb(0 0 0 / 69%)), url(photos/guitar.jpg) 50% 0 / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 37px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: end;
  min-height: 370px;
  padding: 29px;
  border-radius: 0px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 69%)), url(photos/guitar.jpg) 50% 0 / cover;
}
.h h2 {
  margin: 0;
  font-size: 37px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.h\`**: a grid, the content in the middle from top to bottom, at least \`380px\` high, \`30px\` air inside, corners \`36px\`, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 70%)), url(photos/coffee.jpg) 0 50% / cover\`
- **\`.h h2\`**: no margin, letters \`38px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.h\`**: ek grid, content upar-neeche se beech mein, kam se kam \`380px\` ooncha, andar \`30px\` hawa, kone \`36px\`, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 70%)), url(photos/coffee.jpg) 0 50% / cover\`
- **\`.h h2\`**: bina margin, akshar \`38px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Coffee for people who are awake</h2>
  <p>Open from ten in the evening until the last nurse has gone home.</p>
</section>`, starter: `.h {
  display: grid;
  align-content: center;
  min-height: 380px;
  padding: 30px;
  border-radius 36px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 70%)), url(photos/coffee.jpg) 0 50% / cover;
}
.h h2 {
  margin: 0;
  font-size: 38px;
  line-height: 1.1;
}
.h p {
  margins: 8px 0 0;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: center;\\n  min-height: 380px;\\n  padding: 30px;\\n  border-radius: 36px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 70%)), url(photos/coffee.jpg) 0 50% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 38px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: center;
  min-height: 380px;
  padding: 30px;
  border-radius: 36px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 70%)), url(photos/coffee.jpg) 0 50% / cover;
}
.h h2 {
  margin: 0;
  font-size: 38px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.h\`**: a grid, \`align-content: start\`, at least \`390px\` high, \`31px\` air inside, corners \`12px\`, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 71%)), url(photos/cameras.jpg) 100% 100% / cover\`
- **\`.h h2\`**: no margin, letters \`39px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.h\`**: ek grid, \`align-content: start\`, kam se kam \`390px\` ooncha, andar \`31px\` hawa, kone \`12px\`, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 71%)), url(photos/cameras.jpg) 100% 100% / cover\`
- **\`.h h2\`**: bina margin, akshar \`39px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Films, developed by hand</h2>
  <p>Three days, or one if you ask nicely.</p>
</section>`, starter: `.h {
  display: "grid";
  align-content: start;
  min-height: 390px;
  padding: 31px;
  border-radius: 12px;
  color = white;
  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 71%)), url(photos/cameras.jpg) 100% 100% / cover;
}
.h h2 {
  margin: 0;
  font-size: 39px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, test: 'return sheet(".h {\\n  display: grid;\\n  align-content: start;\\n  min-height: 390px;\\n  padding: 31px;\\n  border-radius: 12px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 71%)), url(photos/cameras.jpg) 100% 100% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 39px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: start;
  min-height: 390px;
  padding: 31px;
  border-radius: 12px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 71%)), url(photos/cameras.jpg) 100% 100% / cover;
}
.h h2 {
  margin: 0;
  font-size: 39px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.h\`**: a grid, the content at the bottom, at least \`400px\` high, \`32px\` air inside, corners \`24px\`, letters \`white\`, ground \`linear-gradient(transparent, rgb(0 0 0 / 72%)), url(photos/croissant.jpg) center / cover\`
- **\`.h h2\`**: no margin, letters \`40px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Sab likho:

- **\`.h\`**: ek grid, content neeche, kam se kam \`400px\` ooncha, andar \`32px\` hawa, kone \`24px\`, akshar \`white\`, zameen \`linear-gradient(transparent, rgb(0 0 0 / 72%)), url(photos/croissant.jpg) center / cover\`
- **\`.h h2\`**: bina margin, akshar \`40px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Crust Is Culture</h2>
  <p>forty ovens in one street</p>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  align-content: end;\\n  min-height: 400px;\\n  padding: 32px;\\n  border-radius: 24px;\\n  color: white;\\n  background: linear-gradient(transparent, rgb(0 0 0 / 72%)), url(photos/croissant.jpg) center / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 40px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: end;
  min-height: 400px;
  padding: 32px;
  border-radius: 24px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 72%)), url(photos/croissant.jpg) center / cover;
}
.h h2 {
  margin: 0;
  font-size: 40px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.h\`**: a grid, the content in the middle from top to bottom, at least \`410px\` high, \`33px\` air inside, corners \`0px\`, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 73%)), url(photos/cup.jpg) 50% 0 / cover\`
- **\`.h h2\`**: no margin, letters \`41px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Sab likho:

- **\`.h\`**: ek grid, content upar-neeche se beech mein, kam se kam \`410px\` ooncha, andar \`33px\` hawa, kone \`0px\`, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 73%)), url(photos/cup.jpg) 50% 0 / cover\`
- **\`.h h2\`**: bina margin, akshar \`41px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Things for slow mornings</h2>
  <p>Everything in this shop was made by somebody whose name we know.</p>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  align-content: center;\\n  min-height: 410px;\\n  padding: 33px;\\n  border-radius: 0px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 73%)), url(photos/cup.jpg) 50% 0 / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 41px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: center;
  min-height: 410px;
  padding: 33px;
  border-radius: 0px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 73%)), url(photos/cup.jpg) 50% 0 / cover;
}
.h h2 {
  margin: 0;
  font-size: 41px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.h\`**: a grid, \`align-content: start\`, at least \`420px\` high, \`34px\` air inside, corners \`36px\`, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 74%)), url(photos/sacks.jpg) 0 50% / cover\`
- **\`.h h2\`**: no margin, letters \`42px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Sab likho:

- **\`.h\`**: ek grid, \`align-content: start\`, kam se kam \`420px\` ooncha, andar \`34px\` hawa, kone \`36px\`, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 74%)), url(photos/sacks.jpg) 0 50% / cover\`
- **\`.h h2\`**: bina margin, akshar \`42px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Food without a story on the bag</h2>
  <p>The story is on a card in the bag. You read it while it cooks.</p>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  align-content: start;\\n  min-height: 420px;\\n  padding: 34px;\\n  border-radius: 36px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 74%)), url(photos/sacks.jpg) 0 50% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 42px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: start;
  min-height: 420px;
  padding: 34px;
  border-radius: 36px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 74%)), url(photos/sacks.jpg) 0 50% / cover;
}
.h h2 {
  margin: 0;
  font-size: 42px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.h\`**: a grid, the content at the bottom, at least \`430px\` high, \`35px\` air inside, corners \`12px\`, letters \`white\`, ground \`linear-gradient(transparent, rgb(0 0 0 / 75%)), url(photos/larch.jpg) 100% 100% / cover\`
- **\`.h h2\`**: no margin, letters \`43px\` big, line height \`1.1\`
- **\`.h p\`**: outer distance \`8px 0 0\``, hi: `Sab likho:

- **\`.h\`**: ek grid, content neeche, kam se kam \`430px\` ooncha, andar \`35px\` hawa, kone \`12px\`, akshar \`white\`, zameen \`linear-gradient(transparent, rgb(0 0 0 / 75%)), url(photos/larch.jpg) 100% 100% / cover\`
- **\`.h h2\`**: bina margin, akshar \`43px\` bade, line height \`1.1\`
- **\`.h p\`**: bahar \`8px 0 0\` doori` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Walk until the phone is quiet</h2>
  <p>Guided walks for people who sit too much, in groups of eight.</p>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  align-content: end;\\n  min-height: 430px;\\n  padding: 35px;\\n  border-radius: 12px;\\n  color: white;\\n  background: linear-gradient(transparent, rgb(0 0 0 / 75%)), url(photos/larch.jpg) 100% 100% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 43px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: end;
  min-height: 430px;
  padding: 35px;
  border-radius: 12px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 75%)), url(photos/larch.jpg) 100% 100% / cover;
}
.h h2 {
  margin: 0;
  font-size: 43px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'Properties: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `display`, `align-content`, `min-height`, `padding`, `border-radius`, `color`, `background`, `margin`, `font-size`, `line-height`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.h\`, \`.h h2\`, \`.h p\`

The numbers and colours, not in order: \`0\`, \`1.1\`, \`24px\`, \`36px\`, \`440px\`, \`44px\`, \`8px 0 0\`, \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 76%)), url(photos/headphones.jpg) center / cover\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.h\`, \`.h h2\`, \`.h p\`

Number aur rang, bina kram ke: \`0\`, \`1.1\`, \`24px\`, \`36px\`, \`440px\`, \`44px\`, \`8px 0 0\`, \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 76%)), url(photos/headphones.jpg) center / cover\`` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Hear less, notice more</h2>
  <p>Headphones that switch the train off and leave the birds on.</p>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  align-content: center;\\n  min-height: 440px;\\n  padding: 36px;\\n  border-radius: 24px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 76%)), url(photos/headphones.jpg) center / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 44px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: center;
  min-height: 440px;
  padding: 36px;
  border-radius: 24px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 76%)), url(photos/headphones.jpg) center / cover;
}
.h h2 {
  margin: 0;
  font-size: 44px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'First step: **`.h`**: a grid, the content in the middle from top to bottom, at least `440px` high, `36px` air inside, corners `24px`, letters `white`, ground `linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 76%)), url(photos/headphones.jpg) center / cover`', hi: 'Pehla kadam: **`.h`**: ek grid, content upar-neeche se beech mein, kam se kam `440px` ooncha, andar `36px` hawa, kone `24px`, akshar `white`, zameen `linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 76%)), url(photos/headphones.jpg) center / cover`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.h\`, \`.h h2\`, \`.h p\`

The numbers and colours, not in order: \`0\`, \`0px\`, \`1.1\`, \`37px\`, \`450px\`, \`45px\`, \`8px 0 0\`, \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 77%)), url(photos/cafe.jpg) 50% 0 / cover\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.h\`, \`.h h2\`, \`.h p\`

Number aur rang, bina kram ke: \`0\`, \`0px\`, \`1.1\`, \`37px\`, \`450px\`, \`45px\`, \`8px 0 0\`, \`linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 77%)), url(photos/cafe.jpg) 50% 0 / cover\`` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Coffee, slowly</h2>
  <p>Eight tables, no music, and a cat with opinions.</p>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  align-content: start;\\n  min-height: 450px;\\n  padding: 37px;\\n  border-radius: 0px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 77%)), url(photos/cafe.jpg) 50% 0 / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 45px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: start;
  min-height: 450px;
  padding: 37px;
  border-radius: 0px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 77%)), url(photos/cafe.jpg) 50% 0 / cover;
}
.h h2 {
  margin: 0;
  font-size: 45px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'First step: **`.h`**: a grid, `align-content: start`, at least `450px` high, `37px` air inside, corners `0px`, letters `white`, ground `linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 77%)), url(photos/cafe.jpg) 50% 0 / cover`', hi: 'Pehla kadam: **`.h`**: ek grid, `align-content: start`, kam se kam `450px` ooncha, andar `37px` hawa, kone `0px`, akshar `white`, zameen `linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 77%)), url(photos/cafe.jpg) 50% 0 / cover`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.h\`, \`.h h2\`, \`.h p\`

The numbers and colours, not in order: \`0\`, \`1.1\`, \`36px\`, \`38px\`, \`460px\`, \`46px\`, \`8px 0 0\`, \`linear-gradient(transparent, rgb(0 0 0 / 78%)), url(photos/car.jpg) 0 50% / cover\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.h\`, \`.h h2\`, \`.h p\`

Number aur rang, bina kram ke: \`0\`, \`1.1\`, \`36px\`, \`38px\`, \`460px\`, \`46px\`, \`8px 0 0\`, \`linear-gradient(transparent, rgb(0 0 0 / 78%)), url(photos/car.jpg) 0 50% / cover\`` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>The car that nobody was allowed to drive</h2>
  <p>It stood in a garage for nineteen years, covered with a bed sheet.</p>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  align-content: end;\\n  min-height: 460px;\\n  padding: 38px;\\n  border-radius: 36px;\\n  color: white;\\n  background: linear-gradient(transparent, rgb(0 0 0 / 78%)), url(photos/car.jpg) 0 50% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 46px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: end;
  min-height: 460px;
  padding: 38px;
  border-radius: 36px;
  color: white;
  background: linear-gradient(transparent, rgb(0 0 0 / 78%)), url(photos/car.jpg) 0 50% / cover;
}
.h h2 {
  margin: 0;
  font-size: 46px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'First step: **`.h`**: a grid, the content at the bottom, at least `460px` high, `38px` air inside, corners `36px`, letters `white`, ground `linear-gradient(transparent, rgb(0 0 0 / 78%)), url(photos/car.jpg) 0 50% / cover`', hi: 'Pehla kadam: **`.h`**: ek grid, content neeche, kam se kam `460px` ooncha, andar `38px` hawa, kone `36px`, akshar `white`, zameen `linear-gradient(transparent, rgb(0 0 0 / 78%)), url(photos/car.jpg) 0 50% / cover`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.h\`, \`.h h2\`, \`.h p\`

The numbers and colours, not in order: \`0\`, \`1.1\`, \`12px\`, \`39px\`, \`470px\`, \`47px\`, \`8px 0 0\`, \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 79%)), url(photos/cameras.jpg) 100% 100% / cover\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.h\`, \`.h h2\`, \`.h p\`

Number aur rang, bina kram ke: \`0\`, \`1.1\`, \`12px\`, \`39px\`, \`470px\`, \`47px\`, \`8px 0 0\`, \`linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 79%)), url(photos/cameras.jpg) 100% 100% / cover\`` }, html: `<style data-cs>
@layer base {
  .h {
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="h">
  <h2>Cameras that saw more than we did</h2>
  <p>A collector shows his shelf, and every camera has a missing person in it.</p>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  align-content: center;\\n  min-height: 470px;\\n  padding: 39px;\\n  border-radius: 12px;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 79%)), url(photos/cameras.jpg) 100% 100% / cover;\\n}\\n.h h2 {\\n  margin: 0;\\n  font-size: 47px;\\n  line-height: 1.1;\\n}\\n.h p {\\n  margin: 8px 0 0;\\n}");', solution: `.h {
  display: grid;
  align-content: center;
  min-height: 470px;
  padding: 39px;
  border-radius: 12px;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 79%)), url(photos/cameras.jpg) 100% 100% / cover;
}
.h h2 {
  margin: 0;
  font-size: 47px;
  line-height: 1.1;
}
.h p {
  margin: 8px 0 0;
}`, hint: { en: 'First step: **`.h`**: a grid, the content in the middle from top to bottom, at least `470px` high, `39px` air inside, corners `12px`, letters `white`, ground `linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 79%)), url(photos/cameras.jpg) 100% 100% / cover`', hi: 'Pehla kadam: **`.h`**: ek grid, content upar-neeche se beech mein, kam se kam `470px` ooncha, andar `39px` hawa, kone `12px`, akshar `white`, zameen `linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 79%)), url(photos/cameras.jpg) 100% 100% / cover`' } } },
  ],
};
