export default {
  id: 'font-families',
  title: { en: 'Choose a font, and a spare one', hi: 'Font chuno, aur ek extra bhi' },
  blocks: [
    { en: `\`font-family\` is a **list**: the browser takes the first font that it finds. At the end always stands a general family, which every device has:

- \`serif\` with little feet, like in books
- \`sans-serif\` without feet, clear on screens
- \`monospace\` all letters equally wide, for code
- \`cursive\` like handwriting, \`fantasy\` for show
- \`system-ui\` the font of the phone or computer itself; also \`ui-serif\`, \`ui-monospace\`, \`ui-rounded\`
- \`emoji\`, \`math\`, \`fangsong\` for special signs

Names with spaces stand in quotes.`, hi: `\`font-family\` ek **list** hai: browser pehla font leta hai jo mile. Ant mein hamesha ek general family, jo har device mein hai:

- \`serif\` chhote pair wale, kitaab jaise
- \`sans-serif\` bina pair, screen par saaf
- \`monospace\` saare akshar barabar chaude, code ke liye
- \`cursive\` haath ki likhai jaisa, \`fantasy\` dikhawe ke liye
- \`system-ui\` phone ya computer ka apna font; \`ui-serif\`, \`ui-monospace\`, \`ui-rounded\` bhi
- \`emoji\`, \`math\`, \`fangsong\` khaas nishaan ke liye

Space wale naam quotes mein.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { font-family: Georgia, serif; }
.two { font-family: Arial, Helvetica, sans-serif; }
.three { font-family: "Courier New", monospace; }
.four { font-family: cursive; }
.five { font-family: system-ui, sans-serif; }
.six { font-family: fantasy; }
.seven { font-family: "Times New Roman", Times, serif; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<main class="show">
<section>
  <code>font-family: Georgia, serif</code>
  <p class="poem one">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>font-family: Arial, Helvetica, sans-serif</code>
  <p class="poem two">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>font-family: "Courier New", monospace</code>
  <p class="poem three">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>font-family: cursive</code>
  <p class="poem four">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>font-family: system-ui, sans-serif</code>
  <p class="poem five">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>font-family: fantasy</code>
  <p class="poem six">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>font-family: "Times New Roman", Times, serif</code>
  <p class="poem seven">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`font-family: Georgia, serif\` | the letters have little feet, like in a book: Georgia, or any \`serif\` font |
| \`font-family: Arial, Helvetica, sans-serif\` | the letters are plain: Arial, then Helvetica, then any \`sans-serif\` |
| \`font-family: "Courier New", monospace\` | all letters are equally wide: Courier New, or any \`monospace\` font |
| \`font-family: cursive\` | the letters look like handwriting |
| \`font-family: system-ui, sans-serif\` | the font of the device itself, or any \`sans-serif\` |
| \`font-family: fantasy\` | the letters are made for show |
| \`font-family: "Times New Roman", Times, serif\` | first Times New Roman, then Times, then any \`serif\` font |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`font-family: Georgia, serif\` | akshar ke chhote pair, kitaab jaise: Georgia, ya koi bhi \`serif\` |
| \`font-family: Arial, Helvetica, sans-serif\` | saada akshar: Arial, phir Helvetica, phir koi \`sans-serif\` |
| \`font-family: "Courier New", monospace\` | saare akshar barabar chaude: Courier New, ya koi \`monospace\` |
| \`font-family: cursive\` | akshar haath ki likhai jaise |
| \`font-family: system-ui, sans-serif\` | device ka apna font, ya koi \`sans-serif\` |
| \`font-family: fantasy\` | akshar dikhawe wale |
| \`font-family: "Times New Roman", Times, serif\` | pehle Times New Roman, phir Times, phir koi \`serif\` |` },
    { quiz: [{ q: { en: 'What does `font-family: cursive` do?', hi: '`font-family: cursive` kya karta hai?' }, options: [{ en: 'The letters are made for show', hi: 'Akshar dikhawe wale' }, { en: 'First Times New Roman, then Times, then any `serif` font', hi: 'Pehle Times New Roman, phir Times, phir koi `serif`' }, { en: 'The letters look like handwriting', hi: 'Akshar haath ki likhai jaise' }, { en: 'The font of the device itself, or any `sans-serif`', hi: 'Device ka apna font, ya koi `sans-serif`' }], answer: 2, why: { en: '`font-family: cursive`: the letters look like handwriting.', hi: '`font-family: cursive`: akshar haath ki likhai jaise.' } }, { q: { en: 'Which line do you need for this: the letters have little feet, like in a book: Georgia, or any `serif` font?', hi: 'Iske liye kaunsi line: akshar ke chhote pair, kitaab jaise: Georgia, ya koi bhi `serif`?' }, options: ['font-family: "Courier New", monospace', 'font-family: cursive', 'font-family: Georgia, serif', 'font-family: Arial, Helvetica, sans-serif'], answer: 2, why: { en: '`font-family: Georgia, serif` is the one. The letters have little feet, like in a book: Georgia, or any `serif` font.', hi: '`font-family: Georgia, serif` sahi hai. Akshar ke chhote pair, kitaab jaise: Georgia, ya koi bhi `serif`.' } }] },
    { exercise: { task: { en: '**The notice at the lift** (`.notice`): the letters have little feet, like in a book: Georgia, or any `serif` font. You need `font-family`.', hi: '**Lift ka notice** (`.notice`): akshar ke chhote pair, kitaab jaise: Georgia, ya koi bhi `serif`. Isme `font-family` lagega.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: '', test: 'return sheet(".notice {\\n  font-family: Georgia, serif;\\n}");', solution: `.notice {
  font-family: Georgia, serif;
}` } },
    { exercise: { task: { en: '**The review** (`.review`): the letters are plain: Arial, then Helvetica, then any `sans-serif`. You need `font-family`.', hi: '**Review** (`.review`): saada akshar: Arial, phir Helvetica, phir koi `sans-serif`. Isme `font-family` lagega.' }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: '', test: 'return sheet(".review {\\n  font-family: Arial, Helvetica, sans-serif;\\n}");', solution: `.review {
  font-family: Arial, Helvetica, sans-serif;
}` } },
    { exercise: { task: { en: '**The letter** (`.letter`): all letters are equally wide: Courier New, or any `monospace` font. You need `font-family`.', hi: '**Chitthi** (`.letter`): saare akshar barabar chaude: Courier New, ya koi `monospace`. Isme `font-family` lagega.' }, html: `<style data-cs>
@layer base {
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".letter {\\n  font-family: \\"Courier New\\", monospace;\\n}");', solution: `.letter {
  font-family: "Courier New", monospace;
}` } },
    { exercise: { task: { en: '**The recipe** (`.recipe`): the letters look like handwriting. You need `font-family`.', hi: '**Recipe** (`.recipe`): akshar haath ki likhai jaise. Isme `font-family` lagega.' }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>`, starter: '', test: 'return sheet(".recipe {\\n  font-family: cursive;\\n}");', solution: `.recipe {
  font-family: cursive;
}` } },
    { exercise: { task: { en: '**The diary page** (`.diary`): the font of the device itself, or any `sans-serif`.', hi: '**Diary ka page** (`.diary`): device ka apna font, ya koi `sans-serif`.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  font-family: system-ui, sans-serif;\\n}");', solution: `.diary {
  font-family: system-ui, sans-serif;
}`, hint: { en: 'You need `font-family`.', hi: 'Isme `font-family` lagega.' } } },
    { exercise: { task: { en: '**The news** (`.news`): the letters are made for show.', hi: '**Khabar** (`.news`): akshar dikhawe wale.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  font-family: fantasy;\\n}");', solution: `.news {
  font-family: fantasy;
}`, hint: { en: 'You need `font-family`.', hi: 'Isme `font-family` lagega.' } } },
    { exercise: { task: { en: '**The story** (`.story`): first Times New Roman, then Times, then any `serif` font.', hi: '**Kahani** (`.story`): pehle Times New Roman, phir Times, phir koi `serif`.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  font-family: \\"Times New Roman\\", Times, serif;\\n}");', solution: `.story {
  font-family: "Times New Roman", Times, serif;
}`, hint: { en: 'You need `font-family`.', hi: 'Isme `font-family` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The sign at the pool** (`.sign`): all letters are equally wide: Courier New, or any `monospace` font.', hi: '**Khaali jagah bharo.** **Pool ka board** (`.sign`): saare akshar barabar chaude: Courier New, ya koi `monospace`.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: `.sign {
  font-family: ___;
}`, test: 'return sheet(".sign {\\n  font-family: \\"Courier New\\", monospace;\\n}");', solution: `.sign {
  font-family: "Courier New", monospace;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The label on the jar** (`.label`): the letters are made for show.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Jar ka label** (`.label`): akshar dikhawe wale.' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: `.label {
  font-family: fantasy;`, test: 'return sheet(".label {\\n  font-family: fantasy;\\n}");', solution: `.label {
  font-family: fantasy;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The plate on the bench (\`.plaque\`): all letters are equally wide: Courier New, or any \`monospace\` font
- The line on the menu (\`.menu-note\`): the letters have little feet, like in a book: Georgia, or any \`serif\` font`, hi: `**Do ek saath.**

- Bench ki plate (\`.plaque\`): saare akshar barabar chaude: Courier New, ya koi \`monospace\`
- Menu ki line (\`.menu-note\`): akshar ke chhote pair, kitaab jaise: Georgia, ya koi bhi \`serif\`` }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: '', test: 'return sheet(".plaque {\\n  font-family: \\"Courier New\\", monospace;\\n}\\n.menu-note {\\n  font-family: Georgia, serif;\\n}");', solution: `.plaque {
  font-family: "Courier New", monospace;
}
.menu-note {
  font-family: Georgia, serif;
}` } },
    { tip: { en: 'Two fonts are enough for a page: one for titles, one for text. One with feet and one without make a good couple.', hi: 'Page ke liye do font kaafi: ek title, ek text. Ek pair wala aur ek bina pair achhi jodi hai.' } },
    { quiz: [{ q: { en: 'Why does `sans-serif` stand at the end of the list?', hi: 'List ke ant mein `sans-serif` kyun?' }, options: [{ en: 'It is the most beautiful', hi: 'Sabse sundar hai' }, { en: 'It always exists, if the others are missing', hi: 'Hamesha hota hai, agar baaki na mile' }, { en: 'It is loaded from the internet', hi: 'Internet se aata hai' }], answer: 1, why: { en: 'The list is tried from left to right. The general family is the safety net.', hi: 'List left se right try hoti hai. General family suraksha jaal hai.' } }] },
  ],
};
