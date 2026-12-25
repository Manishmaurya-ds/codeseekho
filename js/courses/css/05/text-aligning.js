export default {
  id: 'text-aligning',
  title: { en: 'Left, right, middle', hi: 'Left, right, beech' },
  blocks: [
    { en: 'Where does a line start, and where does it end? `text-align` decides it for everything inside of a box. It is inherited: set it once on the outside, and all texts inside follow.', hi: 'Line kahan se shuru, kahan khatam? `text-align` box ke andar ki har cheez ke liye tay karta hai. Ye virasat mein milta hai: bahar ek baar lagao, andar ke saare text maante hain.' },
    { en: '`start` and `end` are smarter than `left` and `right`: in Arabic or Hebrew, where people read from the right, they turn around by themselves.', hi: '`start` aur `end` `left` aur `right` se samajhdar hain: Arabic ya Hebrew mein, jahan right se padhte hain, wo khud palat jaate hain.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { text-align: center; }
.two { text-align: right; }
.three { text-align: justify; }
.four { text-align: end; }
.five { text-align: justify; text-align-last: center; }
.six { text-align: justify; text-align-last: justify; }
.seven {
  text-align: justify;
  text-justify: inter-character;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<main class="show">
<section>
  <code>text-align: center</code>
  <p class="menu-note one">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-align: right</code>
  <p class="menu-note two">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-align: justify</code>
  <p class="menu-note three">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-align: end</code>
  <p class="menu-note four">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-align: justify; text-align-last: center</code>
  <p class="menu-note five">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-align: justify; text-align-last: justify</code>
  <p class="menu-note six">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-align: justify; text-justify: inter-character</code>
  <p class="menu-note seven">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`text-align: center\` | every line stands in the middle |
| \`text-align: right\` | every line ends at the right edge |
| \`text-align: justify\` | the lines fill the whole width, both edges are straight |
| \`text-align: end\` | the lines sit at the end of the reading direction |
| \`text-align: justify; text-align-last: center\` | both edges are straight, but the last line stands in the middle |
| \`text-align: justify; text-align-last: justify\` | even the last line is stretched to the full width |
| \`text-align: justify; text-justify: inter-character\` | the extra space goes between the letters, not only between the words |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`text-align: center\` | har line beech mein |
| \`text-align: right\` | har line right kinare par khatam |
| \`text-align: justify\` | lines poori chaudai bharti hain, dono kinare seedhe |
| \`text-align: end\` | lines padhne ki disha ke ant mein |
| \`text-align: justify; text-align-last: center\` | dono kinare seedhe, par aakhri line beech mein |
| \`text-align: justify; text-align-last: justify\` | aakhri line bhi poori chaudai tak khinchi hui |
| \`text-align: justify; text-justify: inter-character\` | extra jagah aksharon ke beech bhi, sirf shabdon ke beech nahi |` },
    { tip: { en: `**New.** These browsers know it:

- \`text-justify\`: Chrome 145+, Firefox 55+, Safari not yet

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`text-justify\`: Chrome 145+, Firefox 55+, Safari abhi nahi

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `text-align: justify; text-justify: inter-character` do?', hi: '`text-align: justify; text-justify: inter-character` kya karta hai?' }, options: [{ en: 'Every line stands in the middle', hi: 'Har line beech mein' }, { en: 'Every line ends at the right edge', hi: 'Har line right kinare par khatam' }, { en: 'The lines fill the whole width, both edges are straight', hi: 'Lines poori chaudai bharti hain, dono kinare seedhe' }, { en: 'The extra space goes between the letters, not only between the words', hi: 'Extra jagah aksharon ke beech bhi, sirf shabdon ke beech nahi' }], answer: 3, why: { en: '`text-align: justify; text-justify: inter-character`: the extra space goes between the letters, not only between the words.', hi: '`text-align: justify; text-justify: inter-character`: extra jagah aksharon ke beech bhi, sirf shabdon ke beech nahi.' } }, { q: { en: 'Which line do you need for this: both edges are straight, but the last line stands in the middle?', hi: 'Iske liye kaunsi line: dono kinare seedhe, par aakhri line beech mein?' }, options: ['text-align: justify; text-align-last: justify', 'text-align: justify; text-justify: inter-character', 'text-align: center', 'text-align: justify; text-align-last: center'], answer: 3, why: { en: '`text-align: justify; text-align-last: center` is the one. Both edges are straight, but the last line stands in the middle.', hi: '`text-align: justify; text-align-last: center` sahi hai. Dono kinare seedhe, par aakhri line beech mein.' } }] },
    { exercise: { task: { en: '**The poem** (`.poem`): every line stands in the middle. You need `text-align`.', hi: '**Kavita** (`.poem`): har line beech mein. Isme `text-align` lagega.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: '', test: 'return sheet(".poem {\\n  text-align: center;\\n}");', solution: `.poem {
  text-align: center;
}` } },
    { exercise: { task: { en: '**The notice at the lift** (`.notice`): every line ends at the right edge. You need `text-align`.', hi: '**Lift ka notice** (`.notice`): har line right kinare par khatam. Isme `text-align` lagega.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: '', test: 'return sheet(".notice {\\n  text-align: right;\\n}");', solution: `.notice {
  text-align: right;
}` } },
    { exercise: { task: { en: '**The review** (`.review`): the lines fill the whole width, both edges are straight. You need `text-align`.', hi: '**Review** (`.review`): lines poori chaudai bharti hain, dono kinare seedhe. Isme `text-align` lagega.' }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: '', test: 'return sheet(".review {\\n  text-align: justify;\\n}");', solution: `.review {
  text-align: justify;
}` } },
    { exercise: { task: { en: '**The letter** (`.letter`): the lines sit at the end of the reading direction. You need `text-align`.', hi: '**Chitthi** (`.letter`): lines padhne ki disha ke ant mein. Isme `text-align` lagega.' }, html: `<style data-cs>
@layer base {
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".letter {\\n  text-align: end;\\n}");', solution: `.letter {
  text-align: end;
}` } },
    { exercise: { task: { en: '**The recipe** (`.recipe`): both edges are straight, but the last line stands in the middle.', hi: '**Recipe** (`.recipe`): dono kinare seedhe, par aakhri line beech mein.' }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>`, starter: '', test: 'return sheet(".recipe {\\n  text-align: justify;\\n  text-align-last: center;\\n}");', solution: `.recipe {
  text-align: justify;
  text-align-last: center;
}`, hint: { en: 'You need `text-align`, `text-align-last`.', hi: 'Isme `text-align`, `text-align-last` lagega.' } } },
    { exercise: { task: { en: '**The diary page** (`.diary`): even the last line is stretched to the full width.', hi: '**Diary ka page** (`.diary`): aakhri line bhi poori chaudai tak khinchi hui.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  text-align: justify;\\n  text-align-last: justify;\\n}");', solution: `.diary {
  text-align: justify;
  text-align-last: justify;
}`, hint: { en: 'You need `text-align`, `text-align-last`.', hi: 'Isme `text-align`, `text-align-last` lagega.' } } },
    { exercise: { task: { en: '**The news** (`.news`): the extra space goes between the letters, not only between the words.', hi: '**Khabar** (`.news`): extra jagah aksharon ke beech bhi, sirf shabdon ke beech nahi.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  text-align: justify;\\n  text-justify: inter-character;\\n}");', solution: `.news {
  text-align: justify;
  text-justify: inter-character;
}`, hint: { en: 'You need `text-align`, `text-justify`.', hi: 'Isme `text-align`, `text-justify` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The story** (`.story`): even the last line is stretched to the full width.', hi: '**Khaali jagah bharo.** **Kahani** (`.story`): aakhri line bhi poori chaudai tak khinchi hui.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: `.story {
  text-align: justify;
  text-align-last: ___;
}`, test: 'return sheet(".story {\\n  text-align: justify;\\n  text-align-last: justify;\\n}");', solution: `.story {
  text-align: justify;
  text-align-last: justify;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The sign at the pool** (`.sign`): every line ends at the right edge.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Pool ka board** (`.sign`): har line right kinare par khatam.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: `.sign {
  text-align: "right";
}`, test: 'return sheet(".sign {\\n  text-align: right;\\n}");', solution: `.sign {
  text-align: right;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The label on the jar (\`.label\`): both edges are straight, but the last line stands in the middle
- The plate on the bench (\`.plaque\`): every line stands in the middle`, hi: `**Do ek saath.**

- Jar ka label (\`.label\`): dono kinare seedhe, par aakhri line beech mein
- Bench ki plate (\`.plaque\`): har line beech mein` }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".label {\\n  text-align: justify;\\n  text-align-last: center;\\n}\\n.plaque {\\n  text-align: center;\\n}");', solution: `.label {
  text-align: justify;
  text-align-last: center;
}
.plaque {
  text-align: center;
}` } },
    { warn: { en: 'Long texts in the middle are hard to read: the eye has to look for the start of every line. Use `center` for two or three lines, never for a page.', hi: 'Beech mein lambe text padhna mushkil hai: aankh har line ki shuruaat dhoondhti hai. `center` do-teen lines ke liye, poore page ke liye kabhi nahi.' } },
    { quiz: [{ q: { en: 'You write `text-align: center` for a picture, and it does not move. Why?', hi: 'Picture par `text-align: center` likha, wo hili nahi. Kyun?' }, options: [{ en: 'The line belongs to the box around it, not to the picture itself', hi: 'Ye line bahar wale box ki hai, picture ki nahi' }, { en: 'Pictures can never be centred', hi: 'Pictures kabhi beech mein nahi aa sakti' }, { en: 'It only works with `!important`', hi: 'Sirf `!important` se chalta hai' }], answer: 0, why: { en: '`text-align` moves what is inside of the box. So write it for the parent of the picture.', hi: '`text-align` box ke andar ki cheezein hilata hai. Isliye picture ke parent par likho.' } }] },
  ],
};
