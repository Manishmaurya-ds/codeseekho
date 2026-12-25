export default {
  id: 'marks-over-words',
  title: { en: 'Dots and signs above words', hi: 'Shabdon ke upar dot aur nishaan' },
  blocks: [
    { en: `In Japan and China words are stressed with small signs above them. \`text-emphasis\` can do it for every language, and it looks lovely in games, posters and children's books.`, hi: 'Japan aur China mein shabdon par zor chhote nishaan se dete hain. `text-emphasis` har bhasha mein kar sakta hai, aur games, posters, bachchon ki kitaab mein pyaara lagta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { text-emphasis: filled dot; }
.two { text-emphasis: open circle; }
.three { text-emphasis: "★" orange; }
.four {
  text-emphasis: filled triangle;
  text-emphasis-position: under;
}
.five {
  text-emphasis-style: sesame;
  text-emphasis-color: crimson;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<main class="show">
<section>
  <code>text-emphasis: filled dot</code>
  <p class="review one">Best dosa of my life. The queue was long, the talk in the queue was better.</p>
</section>
<section>
  <code>text-emphasis: open circle</code>
  <p class="review two">Best dosa of my life. The queue was long, the talk in the queue was better.</p>
</section>
<section>
  <code>text-emphasis: "★" orange</code>
  <p class="review three">Best dosa of my life. The queue was long, the talk in the queue was better.</p>
</section>
<section>
  <code>text-emphasis: filled triangle; text-emphasis-position: under</code>
  <p class="review four">Best dosa of my life. The queue was long, the talk in the queue was better.</p>
</section>
<section>
  <code>text-emphasis-style: sesame; text-emphasis-color: crimson</code>
  <p class="review five">Best dosa of my life. The queue was long, the talk in the queue was better.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`text-emphasis: filled dot\` | there is a filled dot above every letter |
| \`text-emphasis: open circle\` | there is an empty circle above every letter |
| \`text-emphasis: "★" orange\` | there is an orange star (\`"★"\`) above every letter |
| \`text-emphasis: filled triangle; text-emphasis-position: under\` | there are filled triangles below the letters |
| \`text-emphasis-style: sesame; text-emphasis-color: crimson\` | there are red sesame seeds (\`crimson\`) above the letters |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`text-emphasis: filled dot\` | har akshar ke upar bhara hua dot |
| \`text-emphasis: open circle\` | har akshar ke upar khaali gola |
| \`text-emphasis: "★" orange\` | har akshar ke upar orange taara (\`"★"\`) |
| \`text-emphasis: filled triangle; text-emphasis-position: under\` | aksharon ke neeche bhare trikon |
| \`text-emphasis-style: sesame; text-emphasis-color: crimson\` | aksharon ke upar laal til ke daane (\`crimson\`) |` },
    { quiz: [{ q: { en: 'What does `text-emphasis: filled triangle; text-emphasis-position: under` do?', hi: '`text-emphasis: filled triangle; text-emphasis-position: under` kya karta hai?' }, options: [{ en: 'There is an orange star (`"★"`) above every letter', hi: 'Har akshar ke upar orange taara (`"★"`)' }, { en: 'There are red sesame seeds (`crimson`) above the letters', hi: 'Aksharon ke upar laal til ke daane (`crimson`)' }, { en: 'There are filled triangles below the letters', hi: 'Aksharon ke neeche bhare trikon' }, { en: 'There is a filled dot above every letter', hi: 'Har akshar ke upar bhara hua dot' }], answer: 2, why: { en: '`text-emphasis: filled triangle; text-emphasis-position: under`: there are filled triangles below the letters.', hi: '`text-emphasis: filled triangle; text-emphasis-position: under`: aksharon ke neeche bhare trikon.' } }, { q: { en: 'Which line do you need for this: there are red sesame seeds (`crimson`) above the letters?', hi: 'Iske liye kaunsi line: aksharon ke upar laal til ke daane (`crimson`)?' }, options: ['text-emphasis: filled triangle; text-emphasis-position: under', 'text-emphasis: filled dot', 'text-emphasis-style: sesame; text-emphasis-color: crimson', 'text-emphasis: open circle'], answer: 2, why: { en: '`text-emphasis-style: sesame; text-emphasis-color: crimson` is the one. There are red sesame seeds (`crimson`) above the letters.', hi: '`text-emphasis-style: sesame; text-emphasis-color: crimson` sahi hai. Aksharon ke upar laal til ke daane (`crimson`).' } }] },
    { exercise: { task: { en: '**The letter** (`.letter`): there is a filled dot above every letter. You need `text-emphasis`.', hi: '**Chitthi** (`.letter`): har akshar ke upar bhara hua dot. Isme `text-emphasis` lagega.' }, html: `<style data-cs>
@layer base {
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".letter {\\n  text-emphasis: filled dot;\\n}");', solution: `.letter {
  text-emphasis: filled dot;
}` } },
    { exercise: { task: { en: '**The recipe** (`.recipe`): there is an empty circle above every letter. You need `text-emphasis`.', hi: '**Recipe** (`.recipe`): har akshar ke upar khaali gola. Isme `text-emphasis` lagega.' }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>`, starter: '', test: 'return sheet(".recipe {\\n  text-emphasis: open circle;\\n}");', solution: `.recipe {
  text-emphasis: open circle;
}` } },
    { exercise: { task: { en: '**The diary page** (`.diary`): there is an orange star (`"★"`) above every letter. You need `text-emphasis`.', hi: '**Diary ka page** (`.diary`): har akshar ke upar orange taara (`"★"`). Isme `text-emphasis` lagega.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  text-emphasis: \\"★\\" orange;\\n}");', solution: `.diary {
  text-emphasis: "★" orange;
}` } },
    { exercise: { task: { en: '**The news** (`.news`): there are filled triangles below the letters.', hi: '**Khabar** (`.news`): aksharon ke neeche bhare trikon.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  text-emphasis: filled triangle;\\n  text-emphasis-position: under;\\n}");', solution: `.news {
  text-emphasis: filled triangle;
  text-emphasis-position: under;
}`, hint: { en: 'You need `text-emphasis`, `text-emphasis-position`.', hi: 'Isme `text-emphasis`, `text-emphasis-position` lagega.' } } },
    { exercise: { task: { en: '**The story** (`.story`): there are red sesame seeds (`crimson`) above the letters.', hi: '**Kahani** (`.story`): aksharon ke upar laal til ke daane (`crimson`).' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  text-emphasis-style: sesame;\\n  text-emphasis-color: crimson;\\n}");', solution: `.story {
  text-emphasis-style: sesame;
  text-emphasis-color: crimson;
}`, hint: { en: 'You need `text-emphasis-style`, `text-emphasis-color`.', hi: 'Isme `text-emphasis-style`, `text-emphasis-color` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The sign at the pool** (`.sign`): there are filled triangles below the letters.', hi: '**Khaali jagah bharo.** **Pool ka board** (`.sign`): aksharon ke neeche bhare trikon.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: `.sign {
  text-emphasis: filled triangle;
  ___: under;
}`, test: 'return sheet(".sign {\\n  text-emphasis: filled triangle;\\n  text-emphasis-position: under;\\n}");', solution: `.sign {
  text-emphasis: filled triangle;
  text-emphasis-position: under;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The label on the jar** (`.label`): there are red sesame seeds (`crimson`) above the letters.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Jar ka label** (`.label`): aksharon ke upar laal til ke daane (`crimson`).' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: `.label {
  text-emphasis-style: sesame;
  text-emphasis-color: "crimson";
}`, test: 'return sheet(".label {\\n  text-emphasis-style: sesame;\\n  text-emphasis-color: crimson;\\n}");', solution: `.label {
  text-emphasis-style: sesame;
  text-emphasis-color: crimson;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The plate on the bench (\`.plaque\`): there is an orange star (\`"★"\`) above every letter
- The line on the menu (\`.menu-note\`): there are red sesame seeds (\`crimson\`) above the letters`, hi: `**Do ek saath.**

- Bench ki plate (\`.plaque\`): har akshar ke upar orange taara (\`"★"\`)
- Menu ki line (\`.menu-note\`): aksharon ke upar laal til ke daane (\`crimson\`)` }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: '', test: 'return sheet(".plaque {\\n  text-emphasis: \\"★\\" orange;\\n}\\n.menu-note {\\n  text-emphasis-style: sesame;\\n  text-emphasis-color: crimson;\\n}");', solution: `.plaque {
  text-emphasis: "★" orange;
}
.menu-note {
  text-emphasis-style: sesame;
  text-emphasis-color: crimson;
}` } },
  ],
};
