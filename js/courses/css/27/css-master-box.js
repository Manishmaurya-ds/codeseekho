export default {
  id: 'css-master-box',
  title: { en: 'Master: Air and edges', hi: 'Master: Hawa aur kinare' },
  blocks: [
    { en: '`padding` is the air inside, `margin` the air outside, `border` the edge between them. Four values go round like a clock: top, right, bottom, left.', hi: '`padding` andar ki hawa, `margin` bahar ki, `border` beech ka kinara. Chaar value ghadi ki tarah: upar, right, neeche, left.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.note {
  margin: 41px auto;
  padding: 35px 45px;
  border: 2px dashed #8ea2ff;
  border-top: 27px solid #8ea2ff;
}
.note h3 {
  margin: 0 0 8px;
}
.note p {
  margin: 0;
}`, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #1f2450;
    color: #e9ebff;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Sleep under the real sky</h3>
  <p>A glass dome in the desert, four beds, one telescope.</p>
</article>` },
    { how: { en: `- **\`.note\`**: outer distance \`41px auto\`, \`35px 45px\` air inside, border \`2px dashed #8ea2ff\`, line above \`27px solid #8ea2ff\`
- **\`.note h3\`**: outer distance \`0 0 8px\`
- **\`.note p\`**: no margin`, hi: `- **\`.note\`**: bahar \`41px auto\` doori, andar \`35px 45px\` hawa, border \`2px dashed #8ea2ff\`, upar line \`27px solid #8ea2ff\`
- **\`.note h3\`**: bahar \`0 0 8px\` doori
- **\`.note p\`**: bina margin` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.note\`**: outer distance \`10px\`, \`18px\` air inside, border \`1px solid #0f7ea8\`, line on the left \`6px solid #0f7ea8\`
- **\`.note h3\`**: outer distance \`0 0 6px\`
- **\`.note p\`**: no margin`, hi: `Teen khaali jagah bharo. Plan:

- **\`.note\`**: bahar \`10px\` doori, andar \`18px\` hawa, border \`1px solid #0f7ea8\`, left mein line \`6px solid #0f7ea8\`
- **\`.note h3\`**: bahar \`0 0 6px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #cfe7f2;
    color: #0b3954;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Boats and hours</h3>
  <p>Life jackets are included, courage is not.</p>
</article>`, starter: `.note {
  margin: 10px;
  ___: 18px;
  border: 1px solid #0f7ea8;
  border-left: ___;
}
.note h3 {
  margin: 0 0 6px;
}
.note p {
  ___: 0;
}`, test: 'return sheet(".note {\\n  margin: 10px;\\n  padding: 18px;\\n  border: 1px solid #0f7ea8;\\n  border-left: 6px solid #0f7ea8;\\n}\\n.note h3 {\\n  margin: 0 0 6px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 10px;
  padding: 18px;
  border: 1px solid #0f7ea8;
  border-left: 6px solid #0f7ea8;
}
.note h3 {
  margin: 0 0 6px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-left`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-left`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.note\`**: outer distance \`21px auto\`, \`15px 25px\` air inside, border \`2px dashed #c92a5f\`, line above \`7px solid #c92a5f\`
- **\`.note h3\`**: outer distance \`0 0 8px\`
- **\`.note p\`**: no margin`, hi: `Teen khaali jagah bharo. Plan:

- **\`.note\`**: bahar \`21px auto\` doori, andar \`15px 25px\` hawa, border \`2px dashed #c92a5f\`, upar line \`7px solid #c92a5f\`
- **\`.note h3\`**: bahar \`0 0 8px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #ffd6df;
    color: #571430;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Dance Until Sunday</h3>
  <p>no shoes on the wooden floor</p>
</article>`, starter: `.note {
  margin: 21px auto;
  padding: ___;
  border: 2px dashed #c92a5f;
  border-top: ___;
}
.note h3 {
  margin: 0 0 8px;
}
.note p {
  ___: 0;
}`, test: 'return sheet(".note {\\n  margin: 21px auto;\\n  padding: 15px 25px;\\n  border: 2px dashed #c92a5f;\\n  border-top: 7px solid #c92a5f;\\n}\\n.note h3 {\\n  margin: 0 0 8px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 21px auto;
  padding: 15px 25px;
  border: 2px dashed #c92a5f;
  border-top: 7px solid #c92a5f;
}
.note h3 {
  margin: 0 0 8px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-top`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.note\`**: outer distance \`0 14px\`, \`12px 22px 32px\` air inside, border \`3px dotted #d7261b\`, line below \`8px solid #d7261b\`
- **\`.note h3\`**: outer distance \`0 0 10px\`
- **\`.note p\`**: no margin`, hi: `Teen khaali jagah bharo. Plan:

- **\`.note\`**: bahar \`0 14px\` doori, andar \`12px 22px 32px\` hawa, border \`3px dotted #d7261b\`, neeche line \`8px solid #d7261b\`
- **\`.note h3\`**: bahar \`0 0 10px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #eeeeee;
    color: #111111;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Ten Dark Kilometres</h3>
  <p>lamps are given out at the start</p>
</article>`, starter: `.note {
  margin: 0 14px;
  padding: ___;
  border: 3px dotted #d7261b;
  ___: 8px solid #d7261b;
}
.note h3 {
  margin: 0 0 10px;
}
.note p {
  ___: 0;
}`, test: 'return sheet(".note {\\n  margin: 0 14px;\\n  padding: 12px 22px 32px;\\n  border: 3px dotted #d7261b;\\n  border-bottom: 8px solid #d7261b;\\n}\\n.note h3 {\\n  margin: 0 0 10px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 0 14px;
  padding: 12px 22px 32px;
  border: 3px dotted #d7261b;
  border-bottom: 8px solid #d7261b;
}
.note h3 {
  margin: 0 0 10px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-bottom`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-bottom`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.note\`**: outer distance \`11px 0 23px 33px\`, \`25px 16px 12px 37px\` air inside, border \`4px double #2459d6\`, line on the right \`9px solid #2459d6\`
- **\`.note h3\`**: outer distance \`0 0 12px\`
- **\`.note p\`**: no margin`, hi: `Teen khaali jagah bharo. Plan:

- **\`.note\`**: bahar \`11px 0 23px 33px\` doori, andar \`25px 16px 12px 37px\` hawa, border \`4px double #2459d6\`, right mein line \`9px solid #2459d6\`
- **\`.note h3\`**: bahar \`0 0 12px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #d5e3ff;
    color: #10264f;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Repaired, tested, loved again</h3>
  <p>Every machine has a small card with what was broken.</p>
</article>`, starter: `.note {
  margin: 11px 0 23px 33px;
  padding: ___;
  border: 4px double #2459d6;
  ___: 9px solid #2459d6;
}
.note h3 {
  margin: 0 0 12px;
}
.note p {
  margin: ___;
}`, test: 'return sheet(".note {\\n  margin: 11px 0 23px 33px;\\n  padding: 25px 16px 12px 37px;\\n  border: 4px double #2459d6;\\n  border-right: 9px solid #2459d6;\\n}\\n.note h3 {\\n  margin: 0 0 12px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 11px 0 23px 33px;
  padding: 25px 16px 12px 37px;
  border: 4px double #2459d6;
  border-right: 9px solid #2459d6;
}
.note h3 {
  margin: 0 0 12px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-right`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-right`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.note\`**: \`22px\` air inside, line on the left \`10px solid #0f7ea8\`
- **\`.note p\`**: no margin`, hi: `Ye lines abhi baaki hain:

- **\`.note\`**: andar \`22px\` hawa, left mein line \`10px solid #0f7ea8\`
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #cfe7f2;
    color: #0b3954;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Swim before work</h3>
  <p>Every morning at six, with towels and too much coffee.</p>
</article>`, starter: `.note {
  margin: 14px;
  border: 1px solid #0f7ea8;
}
.note h3 {
  margin: 0 0 14px;
}
.note p {
}`, test: 'return sheet(".note {\\n  margin: 14px;\\n  padding: 22px;\\n  border: 1px solid #0f7ea8;\\n  border-left: 10px solid #0f7ea8;\\n}\\n.note h3 {\\n  margin: 0 0 14px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 14px;
  padding: 22px;
  border: 1px solid #0f7ea8;
  border-left: 10px solid #0f7ea8;
}
.note h3 {
  margin: 0 0 14px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-left`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-left`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.note\`**: outer distance \`25px auto\`, border \`2px dashed #b34a25\`
- **\`.note h3\`**: outer distance \`0 0 6px\``, hi: `Ye lines abhi baaki hain:

- **\`.note\`**: bahar \`25px auto\` doori, border \`2px dashed #b34a25\`
- **\`.note h3\`**: bahar \`0 0 6px\` doori` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #f2d8ca;
    color: #4a2415;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Cook one thing well</h3>
  <p>A course with twelve evenings, one pan, and people who also burn onions.</p>
</article>`, starter: `.note {
  padding: 19px 29px;
  border-top: 11px solid #b34a25;
}
.note h3 {
}
.note p {
  margin: 0;
}`, test: 'return sheet(".note {\\n  margin: 25px auto;\\n  padding: 19px 29px;\\n  border: 2px dashed #b34a25;\\n  border-top: 11px solid #b34a25;\\n}\\n.note h3 {\\n  margin: 0 0 6px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 25px auto;
  padding: 19px 29px;
  border: 2px dashed #b34a25;
  border-top: 11px solid #b34a25;
}
.note h3 {
  margin: 0 0 6px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-top`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.note\`**: \`16px 26px 36px\` air inside, line below \`12px solid #d7261b\`
- **\`.note p\`**: no margin`, hi: `Ye lines abhi baaki hain:

- **\`.note\`**: andar \`16px 26px 36px\` hawa, neeche line \`12px solid #d7261b\`
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #eeeeee;
    color: #111111;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Look up more often</h3>
  <p>Walks for people who think they know this city.</p>
</article>`, starter: `.note {
  margin: 0 18px;
  border: 3px dotted #d7261b;
}
.note h3 {
  margin: 0 0 8px;
}
.note p {
}`, test: 'return sheet(".note {\\n  margin: 0 18px;\\n  padding: 16px 26px 36px;\\n  border: 3px dotted #d7261b;\\n  border-bottom: 12px solid #d7261b;\\n}\\n.note h3 {\\n  margin: 0 0 8px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 0 18px;
  padding: 16px 26px 36px;
  border: 3px dotted #d7261b;
  border-bottom: 12px solid #d7261b;
}
.note h3 {
  margin: 0 0 8px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-bottom`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-bottom`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.note\`**: outer distance \`15px 0 27px 37px\`, border \`4px double #4a5f7d\`
- **\`.note h3\`**: outer distance \`0 0 10px\``, hi: `Ye lines abhi baaki hain:

- **\`.note\`**: bahar \`15px 0 27px 37px\` doori, border \`4px double #4a5f7d\`
- **\`.note h3\`**: bahar \`0 0 10px\` doori` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #dde2e9;
    color: #1f2733;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>We measure the fog</h3>
  <p>A small station on a hill, and a room for guests who like clouds.</p>
</article>`, starter: `.note {
  padding: 21px 16px 12px 41px;
  border-right: 13px solid #4a5f7d;
}
.note h3 {
}
.note p {
  margin: 0;
}`, test: 'return sheet(".note {\\n  margin: 15px 0 27px 37px;\\n  padding: 21px 16px 12px 41px;\\n  border: 4px double #4a5f7d;\\n  border-right: 13px solid #4a5f7d;\\n}\\n.note h3 {\\n  margin: 0 0 10px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 15px 0 27px 37px;
  padding: 21px 16px 12px 41px;
  border: 4px double #4a5f7d;
  border-right: 13px solid #4a5f7d;
}
.note h3 {
  margin: 0 0 10px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-right`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-right`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.note\`**: outer distance \`18px\`, \`26px\` air inside, border \`1px solid #4a5f7d\`, line on the left \`14px solid #4a5f7d\`
- **\`.note h3\`**: outer distance \`0 0 12px\`
- **\`.note p\`**: no margin`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.note\`**: bahar \`18px\` doori, andar \`26px\` hawa, border \`1px solid #4a5f7d\`, left mein line \`14px solid #4a5f7d\`
- **\`.note h3\`**: bahar \`0 0 12px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #dde2e9;
    color: #1f2733;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>The last telephone that still rings</h3>
  <p>In a hotel by the river stands an old telephone. It rings on Thursdays.</p>
</article>`, starter: `.note {
  margin: 18px;
  padding: 26px;
  border 1px solid #4a5f7d;
  border-left: 14px solid #4a5f7d;
}
.note h3 {
  margin: 0 0 12px;
}
.note p {
  margins: 0;
}`, test: 'return sheet(".note {\\n  margin: 18px;\\n  padding: 26px;\\n  border: 1px solid #4a5f7d;\\n  border-left: 14px solid #4a5f7d;\\n}\\n.note h3 {\\n  margin: 0 0 12px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 18px;
  padding: 26px;
  border: 1px solid #4a5f7d;
  border-left: 14px solid #4a5f7d;
}
.note h3 {
  margin: 0 0 12px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-left`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-left`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.note\`**: outer distance \`29px auto\`, \`23px 33px\` air inside, border \`2px dashed #0f7f69\`, line above \`15px solid #0f7f69\`
- **\`.note h3\`**: outer distance \`0 0 14px\`
- **\`.note p\`**: no margin`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.note\`**: bahar \`29px auto\` doori, andar \`23px 33px\` hawa, border \`2px dashed #0f7f69\`, upar line \`15px solid #0f7f69\`
- **\`.note h3\`**: bahar \`0 0 14px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #cdeee2;
    color: #0f3d36;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Know what is in your kitchen</h3>
  <p>Take a photo of the shelf. Pantry tells you what to cook before it goes bad.</p>
</article>`, starter: `.note {
  margin: "29px auto";
  padding: 23px 33px;
  border: 2px dashed #0f7f69;
  border-top = 15px solid #0f7f69;
}
.note h3 {
  margin: 0 0 14px;
}
.note p {
  margin: 0;
}`, test: 'return sheet(".note {\\n  margin: 29px auto;\\n  padding: 23px 33px;\\n  border: 2px dashed #0f7f69;\\n  border-top: 15px solid #0f7f69;\\n}\\n.note h3 {\\n  margin: 0 0 14px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 29px auto;
  padding: 23px 33px;
  border: 2px dashed #0f7f69;
  border-top: 15px solid #0f7f69;
}
.note h3 {
  margin: 0 0 14px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-top`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.note\`**: outer distance \`0 22px\`, \`20px 30px 40px\` air inside, border \`3px dotted #8ea2ff\`, line below \`16px solid #8ea2ff\`
- **\`.note h3\`**: outer distance \`0 0 6px\`
- **\`.note p\`**: no margin`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.note\`**: bahar \`0 22px\` doori, andar \`20px 30px 40px\` hawa, border \`3px dotted #8ea2ff\`, neeche line \`16px solid #8ea2ff\`
- **\`.note h3\`**: bahar \`0 0 6px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #1f2450;
    color: #e9ebff;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>See every rocket this month</h3>
  <p>Countdown, weather and the best hill to stand on.</p>
</article>`, starter: `.note {
  margin: 0 22px;
  padding 20px 30px 40px;
  border: 3px dotted #8ea2ff;
  border-bottom: 16px solid #8ea2ff;
}
.note h3 {
  margins: 0 0 6px;
}
.note p {
  margin: 0;
}`, test: 'return sheet(".note {\\n  margin: 0 22px;\\n  padding: 20px 30px 40px;\\n  border: 3px dotted #8ea2ff;\\n  border-bottom: 16px solid #8ea2ff;\\n}\\n.note h3 {\\n  margin: 0 0 6px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 0 22px;
  padding: 20px 30px 40px;
  border: 3px dotted #8ea2ff;
  border-bottom: 16px solid #8ea2ff;
}
.note h3 {
  margin: 0 0 6px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-bottom`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-bottom`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.note\`**: outer distance \`19px 0 31px 41px\`, \`17px 16px 12px 45px\` air inside, border \`4px double #3c7a45\`, line on the right \`17px solid #3c7a45\`
- **\`.note h3\`**: outer distance \`0 0 8px\`
- **\`.note p\`**: no margin`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.note\`**: bahar \`19px 0 31px 41px\` doori, andar \`17px 16px 12px 45px\` hawa, border \`4px double #3c7a45\`, right mein line \`17px solid #3c7a45\`
- **\`.note h3\`**: bahar \`0 0 8px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #d9e6d2;
    color: #1f3324;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Honest rice, ugly bags</h3>
  <p>We spend nothing on the bag. Look at it.</p>
</article>`, starter: `.note {
  margin: 19px 0 31px 41px;
  padding: 17px 16px 12px 45px;
  border = 4px double #3c7a45;
  border-right: 17px solid #3c7a45;
}
.note h3 {
  margin: 0 0 8px;
}
.note p {
  margin: "0";
}`, test: 'return sheet(".note {\\n  margin: 19px 0 31px 41px;\\n  padding: 17px 16px 12px 45px;\\n  border: 4px double #3c7a45;\\n  border-right: 17px solid #3c7a45;\\n}\\n.note h3 {\\n  margin: 0 0 8px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 19px 0 31px 41px;
  padding: 17px 16px 12px 45px;
  border: 4px double #3c7a45;
  border-right: 17px solid #3c7a45;
}
.note h3 {
  margin: 0 0 8px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-right`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-right`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.note\`**: outer distance \`22px\`, \`30px\` air inside, border \`1px solid #8ea2ff\`, line on the left \`18px solid #8ea2ff\`
- **\`.note h3\`**: outer distance \`0 0 10px\`
- **\`.note p\`**: no margin`, hi: `Sab likho:

- **\`.note\`**: bahar \`22px\` doori, andar \`30px\` hawa, border \`1px solid #8ea2ff\`, left mein line \`18px solid #8ea2ff\`
- **\`.note h3\`**: bahar \`0 0 10px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #1f2450;
    color: #e9ebff;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Sleep under the real sky</h3>
  <p>A glass dome in the desert, four beds, one telescope.</p>
</article>`, starter: '', test: 'return sheet(".note {\\n  margin: 22px;\\n  padding: 30px;\\n  border: 1px solid #8ea2ff;\\n  border-left: 18px solid #8ea2ff;\\n}\\n.note h3 {\\n  margin: 0 0 10px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 22px;
  padding: 30px;
  border: 1px solid #8ea2ff;
  border-left: 18px solid #8ea2ff;
}
.note h3 {
  margin: 0 0 10px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-left`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-left`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.note\`**: outer distance \`33px auto\`, \`27px 37px\` air inside, border \`2px dashed #5fd3a2\`, line above \`19px solid #5fd3a2\`
- **\`.note h3\`**: outer distance \`0 0 12px\`
- **\`.note p\`**: no margin`, hi: `Sab likho:

- **\`.note\`**: bahar \`33px auto\` doori, andar \`27px 37px\` hawa, border \`2px dashed #5fd3a2\`, upar line \`19px solid #5fd3a2\`
- **\`.note h3\`**: bahar \`0 0 12px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #163530;
    color: #e4f3ec;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Know before you climb</h3>
  <p>Weather for each hour and each hundred metres.</p>
</article>`, starter: '', test: 'return sheet(".note {\\n  margin: 33px auto;\\n  padding: 27px 37px;\\n  border: 2px dashed #5fd3a2;\\n  border-top: 19px solid #5fd3a2;\\n}\\n.note h3 {\\n  margin: 0 0 12px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 33px auto;
  padding: 27px 37px;
  border: 2px dashed #5fd3a2;
  border-top: 19px solid #5fd3a2;
}
.note h3 {
  margin: 0 0 12px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-top`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-top`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.note\`**: outer distance \`0 26px\`, \`24px 34px 44px\` air inside, border \`3px dotted #c92a5f\`, line below \`20px solid #c92a5f\`
- **\`.note h3\`**: outer distance \`0 0 14px\`
- **\`.note p\`**: no margin`, hi: `Sab likho:

- **\`.note\`**: bahar \`0 26px\` doori, andar \`24px 34px 44px\` hawa, border \`3px dotted #c92a5f\`, neeche line \`20px solid #c92a5f\`
- **\`.note h3\`**: bahar \`0 0 14px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #ffd6df;
    color: #571430;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Hands, face, silence</h3>
  <p>One treatment at a time, one person at a time.</p>
</article>`, starter: '', test: 'return sheet(".note {\\n  margin: 0 26px;\\n  padding: 24px 34px 44px;\\n  border: 3px dotted #c92a5f;\\n  border-bottom: 20px solid #c92a5f;\\n}\\n.note h3 {\\n  margin: 0 0 14px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 0 26px;
  padding: 24px 34px 44px;
  border: 3px dotted #c92a5f;
  border-bottom: 20px solid #c92a5f;
}
.note h3 {
  margin: 0 0 14px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-bottom`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-bottom`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.note\`**: outer distance \`23px 0 35px 45px\`, \`13px 16px 12px 49px\` air inside, border \`4px double #d7261b\`, line on the right \`21px solid #d7261b\`
- **\`.note h3\`**: outer distance \`0 0 6px\`
- **\`.note p\`**: no margin`, hi: `Sab likho:

- **\`.note\`**: bahar \`23px 0 35px 45px\` doori, andar \`13px 16px 12px 49px\` hawa, border \`4px double #d7261b\`, right mein line \`21px solid #d7261b\`
- **\`.note h3\`**: bahar \`0 0 6px\` doori
- **\`.note p\`**: bina margin` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #eeeeee;
    color: #111111;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Rent a table and an hour of peace</h3>
  <p>No calls, no music. The rule is on the door and in our faces.</p>
</article>`, starter: '', test: 'return sheet(".note {\\n  margin: 23px 0 35px 45px;\\n  padding: 13px 16px 12px 49px;\\n  border: 4px double #d7261b;\\n  border-right: 21px solid #d7261b;\\n}\\n.note h3 {\\n  margin: 0 0 6px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 23px 0 35px 45px;
  padding: 13px 16px 12px 49px;
  border: 4px double #d7261b;
  border-right: 21px solid #d7261b;
}
.note h3 {
  margin: 0 0 6px;
}
.note p {
  margin: 0;
}`, hint: { en: 'Properties: `margin`, `padding`, `border`, `border-right`', hi: 'Ye properties lagengi: `margin`, `padding`, `border`, `border-right`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.note\`, \`.note h3\`, \`.note p\`

The numbers and colours, not in order: \`0\`, \`0 0 8px\`, \`1px solid #0f7f69\`, \`22px solid #0f7f69\`, \`26px\`, \`34px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.note\`, \`.note h3\`, \`.note p\`

Number aur rang, bina kram ke: \`0\`, \`0 0 8px\`, \`1px solid #0f7f69\`, \`22px solid #0f7f69\`, \`26px\`, \`34px\`` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #cdeee2;
    color: #0f3d36;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Fix One Thing</h3>
  <p>48 hours for the smallest problem of the city</p>
</article>`, starter: '', test: 'return sheet(".note {\\n  margin: 26px;\\n  padding: 34px;\\n  border: 1px solid #0f7f69;\\n  border-left: 22px solid #0f7f69;\\n}\\n.note h3 {\\n  margin: 0 0 8px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 26px;
  padding: 34px;
  border: 1px solid #0f7f69;
  border-left: 22px solid #0f7f69;
}
.note h3 {
  margin: 0 0 8px;
}
.note p {
  margin: 0;
}`, hint: { en: 'First step: **`.note`**: outer distance `26px`, `34px` air inside, border `1px solid #0f7f69`, line on the left `22px solid #0f7f69`', hi: 'Pehla kadam: **`.note`**: bahar `26px` doori, andar `34px` hawa, border `1px solid #0f7f69`, left mein line `22px solid #0f7f69`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.note\`, \`.note h3\`, \`.note p\`

The numbers and colours, not in order: \`0\`, \`0 0 10px\`, \`23px solid #4a5f7d\`, \`2px dashed #4a5f7d\`, \`31px 41px\`, \`37px auto\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.note\`, \`.note h3\`, \`.note p\`

Number aur rang, bina kram ke: \`0\`, \`0 0 10px\`, \`23px solid #4a5f7d\`, \`2px dashed #4a5f7d\`, \`31px 41px\`, \`37px auto\`` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #dde2e9;
    color: #1f2733;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Small things that stay</h3>
  <p>Bought once, repaired often, given to somebody later.</p>
</article>`, starter: '', test: 'return sheet(".note {\\n  margin: 37px auto;\\n  padding: 31px 41px;\\n  border: 2px dashed #4a5f7d;\\n  border-top: 23px solid #4a5f7d;\\n}\\n.note h3 {\\n  margin: 0 0 10px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 37px auto;
  padding: 31px 41px;
  border: 2px dashed #4a5f7d;
  border-top: 23px solid #4a5f7d;
}
.note h3 {
  margin: 0 0 10px;
}
.note p {
  margin: 0;
}`, hint: { en: 'First step: **`.note`**: outer distance `37px auto`, `31px 41px` air inside, border `2px dashed #4a5f7d`, line above `23px solid #4a5f7d`', hi: 'Pehla kadam: **`.note`**: bahar `37px auto` doori, andar `31px 41px` hawa, border `2px dashed #4a5f7d`, upar line `23px solid #4a5f7d`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.note\`, \`.note h3\`, \`.note p\`

The numbers and colours, not in order: \`0\`, \`0 0 12px\`, \`0 30px\`, \`24px solid #b34a25\`, \`28px 38px 48px\`, \`3px dotted #b34a25\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.note\`, \`.note h3\`, \`.note p\`

Number aur rang, bina kram ke: \`0\`, \`0 0 12px\`, \`0 30px\`, \`24px solid #b34a25\`, \`28px 38px 48px\`, \`3px dotted #b34a25\`` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #f2d8ca;
    color: #4a2415;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>Breakfast that rings the bell</h3>
  <p>We hang it on your door at half past six and run away.</p>
</article>`, starter: '', test: 'return sheet(".note {\\n  margin: 0 30px;\\n  padding: 28px 38px 48px;\\n  border: 3px dotted #b34a25;\\n  border-bottom: 24px solid #b34a25;\\n}\\n.note h3 {\\n  margin: 0 0 12px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 0 30px;
  padding: 28px 38px 48px;
  border: 3px dotted #b34a25;
  border-bottom: 24px solid #b34a25;
}
.note h3 {
  margin: 0 0 12px;
}
.note p {
  margin: 0;
}`, hint: { en: 'First step: **`.note`**: outer distance `0 30px`, `28px 38px 48px` air inside, border `3px dotted #b34a25`, line below `24px solid #b34a25`', hi: 'Pehla kadam: **`.note`**: bahar `0 30px` doori, andar `28px 38px 48px` hawa, border `3px dotted #b34a25`, neeche line `24px solid #b34a25`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.note\`, \`.note h3\`, \`.note p\`

The numbers and colours, not in order: \`0\`, \`0 0 14px\`, \`25px solid #8a35a8\`, \`27px 0 39px 49px\`, \`4px double #8a35a8\`, \`9px 16px 12px 53px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.note\`, \`.note h3\`, \`.note p\`

Number aur rang, bina kram ke: \`0\`, \`0 0 14px\`, \`25px solid #8a35a8\`, \`27px 0 39px 49px\`, \`4px double #8a35a8\`, \`9px 16px 12px 53px\`` }, html: `<style data-cs>
@layer base {
  .note {
    max-width: 340px;
    background: #e8d6f0;
    color: #371645;
    font: 17px/1.5 system-ui, sans-serif;
  }
}
</style>
<article class="note">
  <h3>A perfume that opens at night</h3>
  <p>Jasmine, cedar, and the air after a storm.</p>
</article>`, starter: '', test: 'return sheet(".note {\\n  margin: 27px 0 39px 49px;\\n  padding: 9px 16px 12px 53px;\\n  border: 4px double #8a35a8;\\n  border-right: 25px solid #8a35a8;\\n}\\n.note h3 {\\n  margin: 0 0 14px;\\n}\\n.note p {\\n  margin: 0;\\n}");', solution: `.note {
  margin: 27px 0 39px 49px;
  padding: 9px 16px 12px 53px;
  border: 4px double #8a35a8;
  border-right: 25px solid #8a35a8;
}
.note h3 {
  margin: 0 0 14px;
}
.note p {
  margin: 0;
}`, hint: { en: 'First step: **`.note`**: outer distance `27px 0 39px 49px`, `9px 16px 12px 53px` air inside, border `4px double #8a35a8`, line on the right `25px solid #8a35a8`', hi: 'Pehla kadam: **`.note`**: bahar `27px 0 39px 49px` doori, andar `9px 16px 12px 53px` hawa, border `4px double #8a35a8`, right mein line `25px solid #8a35a8`' } } },
  ],
};
