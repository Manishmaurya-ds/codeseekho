export default {
  id: 'white-spaces',
  title: { en: 'Spaces and line breaks', hi: 'Space aur line break' },
  blocks: [
    { en: 'HTML swallows spaces: ten spaces or an Enter in the code become **one** space on the page. `white-space` changes that. It answers three questions: do spaces stay? Do line breaks stay? May a long line break by itself?', hi: 'HTML space nigal jaata hai: code mein das space ya Enter page par **ek** space bante hain. `white-space` ise badalta hai. Teen sawaal: space rahen? Line break rahen? Lambi line khud toot sakti hai?' },
    { title: { en: 'The same signs, once with and once without `pre`', hi: 'Wahi nishaan, ek baar `pre` ke saath, ek baar bina' }, code: `.tree {
  white-space: pre;
  font-family: monospace;
}`, html: `<pre class="plain">   *
  ***
 *****</pre>
<p class="tree">   *
  ***
 *****</p>` },
    { how: { en: 'Without the rule the little tree of the paragraph would fall into one line. With `white-space: pre` every space and every line break stays.', hi: 'Rule ke bina paragraph ka ped ek line mein gir jaata. `white-space: pre` se har space aur line break rehta hai.' } },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { white-space: nowrap; }
.two { white-space: pre; }
.three { white-space: pre-wrap; }
.four { white-space: pre-line; }
.five { white-space: break-spaces; }
.six { white-space-collapse: preserve; }
.seven { text-wrap-mode: nowrap; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<main class="show">
<section>
  <code>white-space: nowrap</code>
  <p class="recipe one">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>white-space: pre</code>
  <p class="recipe two">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>white-space: pre-wrap</code>
  <p class="recipe three">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>white-space: pre-line</code>
  <p class="recipe four">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>white-space: break-spaces</code>
  <p class="recipe five">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>white-space-collapse: preserve</code>
  <p class="recipe six">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>text-wrap-mode: nowrap</code>
  <p class="recipe seven">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`white-space: nowrap\` | the text stays in one single line, however long it is |
| \`white-space: pre\` | spaces and line breaks stay as they were typed, long lines do not break |
| \`white-space: pre-wrap\` | spaces and line breaks stay as typed, and long lines still break at the edge |
| \`white-space: pre-line\` | line breaks stay, but many spaces become one |
| \`white-space: break-spaces\` | all spaces stay, and even spaces at the end take room and may break |
| \`white-space-collapse: preserve\` | only the spaces and breaks stay, wrapping is not touched |
| \`text-wrap-mode: nowrap\` | only the wrapping is switched off, spaces still become one |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`white-space: nowrap\` | text ek hi line mein rahe, kitna bhi lamba ho |
| \`white-space: pre\` | space aur line break jaise type kiye waise, lambi line nahi tootti |
| \`white-space: pre-wrap\` | space aur line break waise hi, lambi line kinare par toot-ti hai |
| \`white-space: pre-line\` | line break rahen, par kai space ek ban jaayen |
| \`white-space: break-spaces\` | saare space rahen, ant ke space bhi jagah lein aur toot saken |
| \`white-space-collapse: preserve\` | sirf space aur break rahen, line todne ka niyam wahi |
| \`text-wrap-mode: nowrap\` | sirf line todna band, space phir bhi ek ban jaaye |` },
    { tip: { en: `**New.** These browsers know it:

- \`white-space-collapse\`: Chrome 114+, Firefox 124+, Safari 17.4+
- \`text-wrap-mode\`: Chrome 130+, Firefox 124+, Safari 17.4+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`white-space-collapse\`: Chrome 114+, Firefox 124+, Safari 17.4+
- \`text-wrap-mode\`: Chrome 130+, Firefox 124+, Safari 17.4+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `white-space-collapse: preserve` do?', hi: '`white-space-collapse: preserve` kya karta hai?' }, options: [{ en: 'Only the spaces and breaks stay, wrapping is not touched', hi: 'Sirf space aur break rahen, line todne ka niyam wahi' }, { en: 'Only the wrapping is switched off, spaces still become one', hi: 'Sirf line todna band, space phir bhi ek ban jaaye' }, { en: 'The text stays in one single line, however long it is', hi: 'Text ek hi line mein rahe, kitna bhi lamba ho' }, { en: 'Spaces and line breaks stay as they were typed, long lines do not break', hi: 'Space aur line break jaise type kiye waise, lambi line nahi tootti' }], answer: 0, why: { en: '`white-space-collapse: preserve`: only the spaces and breaks stay, wrapping is not touched.', hi: '`white-space-collapse: preserve`: sirf space aur break rahen, line todne ka niyam wahi.' } }, { q: { en: 'Which line do you need for this: only the wrapping is switched off, spaces still become one?', hi: 'Iske liye kaunsi line: sirf line todna band, space phir bhi ek ban jaaye?' }, options: ['text-wrap-mode: nowrap', 'white-space: nowrap', 'white-space: pre', 'white-space: pre-wrap'], answer: 0, why: { en: '`text-wrap-mode: nowrap` is the one. Only the wrapping is switched off, spaces still become one.', hi: '`text-wrap-mode: nowrap` sahi hai. Sirf line todna band, space phir bhi ek ban jaaye.' } }] },
    { exercise: { task: { en: '**The diary page** (`.diary`): the text stays in one single line, however long it is. You need `white-space`.', hi: '**Diary ka page** (`.diary`): text ek hi line mein rahe, kitna bhi lamba ho. Isme `white-space` lagega.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  white-space: nowrap;\\n}");', solution: `.diary {
  white-space: nowrap;
}` } },
    { exercise: { task: { en: '**The news** (`.news`): spaces and line breaks stay as they were typed, long lines do not break. You need `white-space`.', hi: '**Khabar** (`.news`): space aur line break jaise type kiye waise, lambi line nahi tootti. Isme `white-space` lagega.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  white-space: pre;\\n}");', solution: `.news {
  white-space: pre;
}` } },
    { exercise: { task: { en: '**The story** (`.story`): spaces and line breaks stay as typed, and long lines still break at the edge. You need `white-space`.', hi: '**Kahani** (`.story`): space aur line break waise hi, lambi line kinare par toot-ti hai. Isme `white-space` lagega.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  white-space: pre-wrap;\\n}");', solution: `.story {
  white-space: pre-wrap;
}` } },
    { exercise: { task: { en: '**The sign at the pool** (`.sign`): line breaks stay, but many spaces become one. You need `white-space`.', hi: '**Pool ka board** (`.sign`): line break rahen, par kai space ek ban jaayen. Isme `white-space` lagega.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: '', test: 'return sheet(".sign {\\n  white-space: pre-line;\\n}");', solution: `.sign {
  white-space: pre-line;
}` } },
    { exercise: { task: { en: '**The label on the jar** (`.label`): all spaces stay, and even spaces at the end take room and may break.', hi: '**Jar ka label** (`.label`): saare space rahen, ant ke space bhi jagah lein aur toot saken.' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: '', test: 'return sheet(".label {\\n  white-space: break-spaces;\\n}");', solution: `.label {
  white-space: break-spaces;
}`, hint: { en: 'You need `white-space`.', hi: 'Isme `white-space` lagega.' } } },
    { exercise: { task: { en: '**The plate on the bench** (`.plaque`): only the spaces and breaks stay, wrapping is not touched.', hi: '**Bench ki plate** (`.plaque`): sirf space aur break rahen, line todne ka niyam wahi.' }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".plaque {\\n  white-space-collapse: preserve;\\n}");', solution: `.plaque {
  white-space-collapse: preserve;
}`, hint: { en: 'You need `white-space-collapse`.', hi: 'Isme `white-space-collapse` lagega.' } } },
    { exercise: { task: { en: '**The line on the menu** (`.menu-note`): only the wrapping is switched off, spaces still become one.', hi: '**Menu ki line** (`.menu-note`): sirf line todna band, space phir bhi ek ban jaaye.' }, html: `<style data-cs>
@layer base {
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: '', test: 'return sheet(".menu-note {\\n  text-wrap-mode: nowrap;\\n}");', solution: `.menu-note {
  text-wrap-mode: nowrap;
}`, hint: { en: 'You need `text-wrap-mode`.', hi: 'Isme `text-wrap-mode` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poem** (`.poem`): only the wrapping is switched off, spaces still become one.', hi: '**Khaali jagah bharo.** **Kavita** (`.poem`): sirf line todna band, space phir bhi ek ban jaaye.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: `.poem {
  text-wrap-mode: ___;
}`, test: 'return sheet(".poem {\\n  text-wrap-mode: nowrap;\\n}");', solution: `.poem {
  text-wrap-mode: nowrap;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The notice at the lift** (`.notice`): only the wrapping is switched off, spaces still become one.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Lift ka notice** (`.notice`): sirf line todna band, space phir bhi ek ban jaaye.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: `.notice {
  text-wrap-mode: nowrap;`, test: 'return sheet(".notice {\\n  text-wrap-mode: nowrap;\\n}");', solution: `.notice {
  text-wrap-mode: nowrap;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The review (\`.review\`): line breaks stay, but many spaces become one
- The letter (\`.letter\`): all spaces stay, and even spaces at the end take room and may break`, hi: `**Do ek saath.**

- Review (\`.review\`): line break rahen, par kai space ek ban jaayen
- Chitthi (\`.letter\`): saare space rahen, ant ke space bhi jagah lein aur toot saken` }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".review {\\n  white-space: pre-line;\\n}\\n.letter {\\n  white-space: break-spaces;\\n}");', solution: `.review {
  white-space: pre-line;
}
.letter {
  white-space: break-spaces;
}` } },
    { tip: { en: '`white-space: pre-wrap` is what you want for messages in a chat or a comment: people press Enter, and the Enter should stay.', hi: 'Chat ya comment ke message ke liye `white-space: pre-wrap`: log Enter dabate hain, Enter dikhna chahiye.' } },
    { exercise: { task: { en: 'The message (`.chat`) keeps its line breaks, but still breaks at the edge. The price never breaks into two lines.', hi: 'Message (`.chat`) apne line break rakhe, par kinare par toote bhi. Daam kabhi do line mein na toote.' }, html: `<p class="chat">Are you there?
I am at the door.

With mangoes.</p>
<p class="price">₹ 1 200 a night</p>`, starter: '', test: 'return sheet(".chat {\\n  white-space: pre-wrap;\\n}\\n.price {\\n  white-space: nowrap;\\n}");', solution: `.chat {
  white-space: pre-wrap;
}
.price {
  white-space: nowrap;
}` } },
  ],
};
