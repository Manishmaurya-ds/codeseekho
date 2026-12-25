export default {
  id: 'air-in-text',
  title: { en: 'Air between letters, words and lines', hi: 'Aksharon, shabdon aur lines ke beech hawa' },
  blocks: [
    { en: 'Good text needs air in three directions: between letters (`letter-spacing`), between words (`word-spacing`) and between lines (`line-height`). The most important one is `line-height`.', hi: 'Achhe text ko teen taraf hawa chahiye: aksharon ke beech (`letter-spacing`), shabdon ke beech (`word-spacing`), lines ke beech (`line-height`). Sabse zaroori `line-height` hai.' },
    { en: 'Write `line-height` **without a unit**: `1.6` means "1.6 times the size of these letters", and it stays right for big and small texts inside.', hi: '`line-height` **bina unit** likho: `1.6` yaani "in aksharon ke size ka 1.6 guna", aur andar ke bade-chhote text ke liye bhi sahi rehta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { line-height: 1; }
.two { line-height: 1.8; }
.three { letter-spacing: 3px; }
.four { letter-spacing: -1px; }
.five { word-spacing: 12px; }
.six { text-indent: 40px; }
.seven { text-indent: -20px; padding-left: 40px; }
.eight { letter-spacing: 0.1em; line-height: 1.4; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<main class="show">
<section>
  <code>line-height: 1</code>
  <p class="letter one">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>line-height: 1.8</code>
  <p class="letter two">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>letter-spacing: 3px</code>
  <p class="letter three">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>letter-spacing: -1px</code>
  <p class="letter four">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>word-spacing: 12px</code>
  <p class="letter five">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>text-indent: 40px</code>
  <p class="letter six">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>text-indent: -20px; padding-left: 40px</code>
  <p class="letter seven">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>letter-spacing: 0.1em; line-height: 1.4</code>
  <p class="letter eight">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`line-height: 1\` | the lines almost touch each other |
| \`line-height: 1.8\` | there is a lot of air between the lines: 1.8 times the letter size |
| \`letter-spacing: 3px\` | there are 3 pixels more between the letters |
| \`letter-spacing: -1px\` | the letters stand 1 pixel closer |
| \`word-spacing: 12px\` | there are 12 pixels more between the words |
| \`text-indent: 40px\` | the first line starts 40 pixels further in |
| \`text-indent: -20px; padding-left: 40px\` | the first line sticks out by 20 pixels, the others stand further in |
| \`letter-spacing: 0.1em; line-height: 1.4\` | letters get a tenth of their size as air, lines 1.4 times |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`line-height: 1\` | lines ek doosre ko lagbhag chhooti hain |
| \`line-height: 1.8\` | lines ke beech bahut hawa: akshar ke size ka 1.8 guna |
| \`letter-spacing: 3px\` | aksharon ke beech 3 pixel zyada |
| \`letter-spacing: -1px\` | akshar 1 pixel paas |
| \`word-spacing: 12px\` | shabdon ke beech 12 pixel zyada |
| \`text-indent: 40px\` | pehli line 40 pixel andar se shuru |
| \`text-indent: -20px; padding-left: 40px\` | pehli line 20 pixel bahar, baaki andar |
| \`letter-spacing: 0.1em; line-height: 1.4\` | aksharon ko size ka daswan hissa hawa, lines 1.4 guna |` },
    { quiz: [{ q: { en: 'What does `line-height: 1` do?', hi: '`line-height: 1` kya karta hai?' }, options: [{ en: 'There is a lot of air between the lines: 1.8 times the letter size', hi: 'Lines ke beech bahut hawa: akshar ke size ka 1.8 guna' }, { en: 'There are 3 pixels more between the letters', hi: 'Aksharon ke beech 3 pixel zyada' }, { en: 'The letters stand 1 pixel closer', hi: 'Akshar 1 pixel paas' }, { en: 'The lines almost touch each other', hi: 'Lines ek doosre ko lagbhag chhooti hain' }], answer: 3, why: { en: '`line-height: 1`: the lines almost touch each other.', hi: '`line-height: 1`: lines ek doosre ko lagbhag chhooti hain.' } }, { q: { en: 'Which line do you need for this: there are 3 pixels more between the letters?', hi: 'Iske liye kaunsi line: aksharon ke beech 3 pixel zyada?' }, options: ['letter-spacing: -1px', 'word-spacing: 12px', 'text-indent: 40px', 'letter-spacing: 3px'], answer: 3, why: { en: '`letter-spacing: 3px` is the one. There are 3 pixels more between the letters.', hi: '`letter-spacing: 3px` sahi hai. Aksharon ke beech 3 pixel zyada.' } }] },
    { exercise: { task: { en: '**The recipe** (`.recipe`): the lines almost touch each other. You need `line-height`.', hi: '**Recipe** (`.recipe`): lines ek doosre ko lagbhag chhooti hain. Isme `line-height` lagega.' }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>`, starter: '', test: 'return sheet(".recipe {\\n  line-height: 1;\\n}");', solution: `.recipe {
  line-height: 1;
}` } },
    { exercise: { task: { en: '**The diary page** (`.diary`): there is a lot of air between the lines: 1.8 times the letter size. You need `line-height`.', hi: '**Diary ka page** (`.diary`): lines ke beech bahut hawa: akshar ke size ka 1.8 guna. Isme `line-height` lagega.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  line-height: 1.8;\\n}");', solution: `.diary {
  line-height: 1.8;
}` } },
    { exercise: { task: { en: '**The news** (`.news`): there are 3 pixels more between the letters. You need `letter-spacing`.', hi: '**Khabar** (`.news`): aksharon ke beech 3 pixel zyada. Isme `letter-spacing` lagega.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  letter-spacing: 3px;\\n}");', solution: `.news {
  letter-spacing: 3px;
}` } },
    { exercise: { task: { en: '**The story** (`.story`): the letters stand 1 pixel closer. You need `letter-spacing`.', hi: '**Kahani** (`.story`): akshar 1 pixel paas. Isme `letter-spacing` lagega.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  letter-spacing: -1px;\\n}");', solution: `.story {
  letter-spacing: -1px;
}` } },
    { exercise: { task: { en: '**The sign at the pool** (`.sign`): there are 12 pixels more between the words.', hi: '**Pool ka board** (`.sign`): shabdon ke beech 12 pixel zyada.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: '', test: 'return sheet(".sign {\\n  word-spacing: 12px;\\n}");', solution: `.sign {
  word-spacing: 12px;
}`, hint: { en: 'You need `word-spacing`.', hi: 'Isme `word-spacing` lagega.' } } },
    { exercise: { task: { en: '**The label on the jar** (`.label`): the first line starts 40 pixels further in.', hi: '**Jar ka label** (`.label`): pehli line 40 pixel andar se shuru.' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: '', test: 'return sheet(".label {\\n  text-indent: 40px;\\n}");', solution: `.label {
  text-indent: 40px;
}`, hint: { en: 'You need `text-indent`.', hi: 'Isme `text-indent` lagega.' } } },
    { exercise: { task: { en: '**The plate on the bench** (`.plaque`): the first line sticks out by 20 pixels, the others stand further in.', hi: '**Bench ki plate** (`.plaque`): pehli line 20 pixel bahar, baaki andar.' }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".plaque {\\n  text-indent: -20px;\\n  padding-left: 40px;\\n}");', solution: `.plaque {
  text-indent: -20px;
  padding-left: 40px;
}`, hint: { en: 'You need `text-indent`, `padding-left`.', hi: 'Isme `text-indent`, `padding-left` lagega.' } } },
    { exercise: { task: { en: '**The line on the menu** (`.menu-note`): letters get a tenth of their size as air, lines 1.4 times.', hi: '**Menu ki line** (`.menu-note`): aksharon ko size ka daswan hissa hawa, lines 1.4 guna.' }, html: `<style data-cs>
@layer base {
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: '', test: 'return sheet(".menu-note {\\n  letter-spacing: 0.1em;\\n  line-height: 1.4;\\n}");', solution: `.menu-note {
  letter-spacing: 0.1em;
  line-height: 1.4;
}`, hint: { en: 'You need `letter-spacing`, `line-height`.', hi: 'Isme `letter-spacing`, `line-height` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poem** (`.poem`): there are 3 pixels more between the letters.', hi: '**Khaali jagah bharo.** **Kavita** (`.poem`): aksharon ke beech 3 pixel zyada.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: `.poem {
  letter-spacing: ___;
}`, test: 'return sheet(".poem {\\n  letter-spacing: 3px;\\n}");', solution: `.poem {
  letter-spacing: 3px;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The notice at the lift** (`.notice`): the lines almost touch each other.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Lift ka notice** (`.notice`): lines ek doosre ko lagbhag chhooti hain.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: `.notice {
  line-height: 1;`, test: 'return sheet(".notice {\\n  line-height: 1;\\n}");', solution: `.notice {
  line-height: 1;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The review (\`.review\`): the lines almost touch each other
- The letter (\`.letter\`): the first line sticks out by 20 pixels, the others stand further in`, hi: `**Do ek saath.**

- Review (\`.review\`): lines ek doosre ko lagbhag chhooti hain
- Chitthi (\`.letter\`): pehli line 20 pixel bahar, baaki andar` }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".review {\\n  line-height: 1;\\n}\\n.letter {\\n  text-indent: -20px;\\n  padding-left: 40px;\\n}");', solution: `.review {
  line-height: 1;
}
.letter {
  text-indent: -20px;
  padding-left: 40px;
}` } },
    { exercise: { task: { en: 'A tab in the code should be only 2 letters wide: `tab-size` for `.code`.', hi: 'Code mein tab sirf 2 akshar chauda: `.code` par `tab-size`.' }, html: `<pre class="code">def tea():
	boil()
	wait()</pre>`, starter: '', test: 'return sheet(".code {\\n  tab-size: 2;\\n}");', solution: `.code {
  tab-size: 2;
}` } },
    { exercise: { task: { en: 'Now a tab as wide as 32 pixels.', hi: 'Ab tab 32 pixel chauda.' }, html: `<pre class="code">def tea():
	boil()
	wait()</pre>`, starter: '', test: 'return sheet(".code {\\n  tab-size: 32px;\\n}");', solution: `.code {
  tab-size: 32px;
}` } },
  ],
};
