export default {
  id: 'too-much-content',
  title: { en: 'When it does not fit: overflow', hi: 'Jab fit na ho: overflow' },
  blocks: [
    { en: `\`overflow\` says what happens to content that is larger than the box:

- \`visible\`: it sticks out (normal)
- \`hidden\`: it is cut off, also for the mouse wheel, only JavaScript can scroll it
- \`clip\`: cut off, and nothing at all can scroll it
- \`scroll\`: always with scrollbars
- \`auto\`: scrollbars only when needed`, hi: `\`overflow\` batata hai box se bada content kya kare:

- \`visible\`: bahar nikle (normal)
- \`hidden\`: kat jaaye, mouse wheel se bhi nahi, sirf JavaScript scroll kar sakta hai
- \`clip\`: kat jaaye, koi bhi scroll nahi kar sakta
- \`scroll\`: hamesha scrollbar
- \`auto\`: zaroorat ho to scrollbar` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { height: 80px; overflow: auto; }
.two { height: 70px; overflow: hidden; }
.three { height: 60px; overflow: visible; }
.four {
  width: 160px;
  white-space: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
}
.five {
  height: 70px;
  overflow: clip;
  overflow-clip-margin: 20px;
}
.six {
  height: 80px;
  overflow: auto;
  scrollbar-gutter: stable;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<main class="show">
<section>
  <code>height: 80px; overflow: auto</code>
  <p class="recipe one">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>height: 70px; overflow: hidden</code>
  <p class="recipe two">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>height: 60px; overflow: visible</code>
  <p class="recipe three">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>width: 160px; white-space: nowrap; overflow-x: auto; overflow-y: hidden</code>
  <p class="recipe four">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>height: 70px; overflow: clip; overflow-clip-margin: 20px</code>
  <p class="recipe five">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
<section>
  <code>height: 80px; overflow: auto; scrollbar-gutter: stable</code>
  <p class="recipe six">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`height: 80px; overflow: auto\` | the box is 80 pixels high, with a scrollbar if it is needed |
| \`height: 70px; overflow: hidden\` | the box is 70 pixels high, the rest is cut off |
| \`height: 60px; overflow: visible\` | the box is 60 pixels high, the text runs out below |
| \`width: 160px; white-space: nowrap; overflow-x: auto; overflow-y: hidden\` | one long line that can be scrolled sideways, 160 pixels wide, nothing upwards |
| \`height: 70px; overflow: clip; overflow-clip-margin: 20px\` | 70 pixels high and cut off, but 20 pixels later |
| \`height: 80px; overflow: auto; scrollbar-gutter: stable\` | 80 pixels high, and the place for the scrollbar is kept free from the start |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`height: 80px; overflow: auto\` | box 80 pixel ooncha, zaroorat par scrollbar |
| \`height: 70px; overflow: hidden\` | box 70 pixel ooncha, baaki kata |
| \`height: 60px; overflow: visible\` | box 60 pixel ooncha, text neeche bahar |
| \`width: 160px; white-space: nowrap; overflow-x: auto; overflow-y: hidden\` | ek lambi line jo side mein scroll ho, 160 pixel chaudi, upar-neeche nahi |
| \`height: 70px; overflow: clip; overflow-clip-margin: 20px\` | 70 pixel ooncha aur kata, par 20 pixel baad |
| \`height: 80px; overflow: auto; scrollbar-gutter: stable\` | 80 pixel ooncha, scrollbar ki jagah shuru se khaali |` },
    { tip: { en: `**New.** These browsers know it:

- \`overflow-clip-margin\`: Chrome not yet, Firefox 102+, Safari not yet
- \`scrollbar-gutter\`: Chrome 94+, Firefox 97+, Safari 18.2+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`overflow-clip-margin\`: Chrome abhi nahi, Firefox 102+, Safari abhi nahi
- \`scrollbar-gutter\`: Chrome 94+, Firefox 97+, Safari 18.2+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `height: 80px; overflow: auto; scrollbar-gutter: stable` do?', hi: '`height: 80px; overflow: auto; scrollbar-gutter: stable` kya karta hai?' }, options: [{ en: '80 pixels high, and the place for the scrollbar is kept free from the start', hi: '80 pixel ooncha, scrollbar ki jagah shuru se khaali' }, { en: 'The box is 70 pixels high, the rest is cut off', hi: 'Box 70 pixel ooncha, baaki kata' }, { en: 'One long line that can be scrolled sideways, 160 pixels wide, nothing upwards', hi: 'Ek lambi line jo side mein scroll ho, 160 pixel chaudi, upar-neeche nahi' }, { en: 'The box is 80 pixels high, with a scrollbar if it is needed', hi: 'Box 80 pixel ooncha, zaroorat par scrollbar' }], answer: 0, why: { en: '`height: 80px; overflow: auto; scrollbar-gutter: stable`: 80 pixels high, and the place for the scrollbar is kept free from the start.', hi: '`height: 80px; overflow: auto; scrollbar-gutter: stable`: 80 pixel ooncha, scrollbar ki jagah shuru se khaali.' } }, { q: { en: 'Which line do you need for this: the box is 60 pixels high, the text runs out below?', hi: 'Iske liye kaunsi line: box 60 pixel ooncha, text neeche bahar?' }, options: ['height: 60px; overflow: visible', 'height: 70px; overflow: clip; overflow-clip-margin: 20px', 'height: 80px; overflow: auto', 'height: 70px; overflow: hidden'], answer: 0, why: { en: '`height: 60px; overflow: visible` is the one. The box is 60 pixels high, the text runs out below.', hi: '`height: 60px; overflow: visible` sahi hai. Box 60 pixel ooncha, text neeche bahar.' } }] },
    { exercise: { task: { en: '**The diary page** (`.diary`): the box is 80 pixels high, with a scrollbar if it is needed. You need `height`, `overflow`.', hi: '**Diary ka page** (`.diary`): box 80 pixel ooncha, zaroorat par scrollbar. Isme `height`, `overflow` lagega.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  height: 80px;\\n  overflow: auto;\\n}");', solution: `.diary {
  height: 80px;
  overflow: auto;
}` } },
    { exercise: { task: { en: '**The news** (`.news`): the box is 70 pixels high, the rest is cut off. You need `height`, `overflow`.', hi: '**Khabar** (`.news`): box 70 pixel ooncha, baaki kata. Isme `height`, `overflow` lagega.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  height: 70px;\\n  overflow: hidden;\\n}");', solution: `.news {
  height: 70px;
  overflow: hidden;
}` } },
    { exercise: { task: { en: '**The story** (`.story`): the box is 60 pixels high, the text runs out below. You need `height`, `overflow`.', hi: '**Kahani** (`.story`): box 60 pixel ooncha, text neeche bahar. Isme `height`, `overflow` lagega.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  height: 60px;\\n  overflow: visible;\\n}");', solution: `.story {
  height: 60px;
  overflow: visible;
}` } },
    { exercise: { task: { en: '**The sign at the pool** (`.sign`): one long line that can be scrolled sideways, 160 pixels wide, nothing upwards.', hi: '**Pool ka board** (`.sign`): ek lambi line jo side mein scroll ho, 160 pixel chaudi, upar-neeche nahi.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: '', test: 'return sheet(".sign {\\n  width: 160px;\\n  white-space: nowrap;\\n  overflow-x: auto;\\n  overflow-y: hidden;\\n}");', solution: `.sign {
  width: 160px;
  white-space: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
}`, hint: { en: 'You need `width`, `white-space`, `overflow-x`, `overflow-y`.', hi: 'Isme `width`, `white-space`, `overflow-x`, `overflow-y` lagega.' } } },
    { exercise: { task: { en: '**The label on the jar** (`.label`): 70 pixels high and cut off, but 20 pixels later.', hi: '**Jar ka label** (`.label`): 70 pixel ooncha aur kata, par 20 pixel baad.' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: '', test: 'return sheet(".label {\\n  height: 70px;\\n  overflow: clip;\\n  overflow-clip-margin: 20px;\\n}");', solution: `.label {
  height: 70px;
  overflow: clip;
  overflow-clip-margin: 20px;
}`, hint: { en: 'You need `height`, `overflow`, `overflow-clip-margin`.', hi: 'Isme `height`, `overflow`, `overflow-clip-margin` lagega.' } } },
    { exercise: { task: { en: '**The plate on the bench** (`.plaque`): 80 pixels high, and the place for the scrollbar is kept free from the start.', hi: '**Bench ki plate** (`.plaque`): 80 pixel ooncha, scrollbar ki jagah shuru se khaali.' }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".plaque {\\n  height: 80px;\\n  overflow: auto;\\n  scrollbar-gutter: stable;\\n}");', solution: `.plaque {
  height: 80px;
  overflow: auto;
  scrollbar-gutter: stable;
}`, hint: { en: 'You need `height`, `overflow`, `scrollbar-gutter`.', hi: 'Isme `height`, `overflow`, `scrollbar-gutter` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The line on the menu** (`.menu-note`): 80 pixels high, and the place for the scrollbar is kept free from the start.', hi: '**Khaali jagah bharo.** **Menu ki line** (`.menu-note`): 80 pixel ooncha, scrollbar ki jagah shuru se khaali.' }, html: `<style data-cs>
@layer base {
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: `.menu-note {
  height: 80px;
  overflow: auto;
  ___: stable;
}`, test: 'return sheet(".menu-note {\\n  height: 80px;\\n  overflow: auto;\\n  scrollbar-gutter: stable;\\n}");', solution: `.menu-note {
  height: 80px;
  overflow: auto;
  scrollbar-gutter: stable;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poem** (`.poem`): 70 pixels high and cut off, but 20 pixels later.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Kavita** (`.poem`): 70 pixel ooncha aur kata, par 20 pixel baad.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: `.poem {
  height: 70px;
  overflow: clip;
  oveflow-clip-margin: 20px;
}`, test: 'return sheet(".poem {\\n  height: 70px;\\n  overflow: clip;\\n  overflow-clip-margin: 20px;\\n}");', solution: `.poem {
  height: 70px;
  overflow: clip;
  overflow-clip-margin: 20px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The notice at the lift (\`.notice\`): 70 pixels high and cut off, but 20 pixels later
- The review (\`.review\`): the box is 80 pixels high, with a scrollbar if it is needed`, hi: `**Do ek saath.**

- Lift ka notice (\`.notice\`): 70 pixel ooncha aur kata, par 20 pixel baad
- Review (\`.review\`): box 80 pixel ooncha, zaroorat par scrollbar` }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: '', test: 'return sheet(".notice {\\n  height: 70px;\\n  overflow: clip;\\n  overflow-clip-margin: 20px;\\n}\\n.review {\\n  height: 80px;\\n  overflow: auto;\\n}");', solution: `.notice {
  height: 70px;
  overflow: clip;
  overflow-clip-margin: 20px;
}
.review {
  height: 80px;
  overflow: auto;
}` } },
    { warn: { en: '`overflow: hidden` hides a mistake, it does not repair it. If the page can be scrolled sideways, first look for the element that is too wide.', hi: '`overflow: hidden` galti chhupata hai, theek nahi karta. Page side mein scroll ho to pehle dhoondho kaunsa element zyada chauda hai.' } },
    { exercise: { task: { en: 'The versions for the reading direction: `height: 70px`, `overflow-block: auto`, `overflow-inline: hidden`.', hi: 'Padhne ki disha wale: `height: 70px`, `overflow-block: auto`, `overflow-inline: hidden`.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: '', test: 'return sheet(".poem {\\n  height: 70px;\\n  overflow-block: auto;\\n  overflow-inline: hidden;\\n}");', solution: `.poem {
  height: 70px;
  overflow-block: auto;
  overflow-inline: hidden;
}` } },
  ],
};
