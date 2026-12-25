export default {
  id: 'cut-text',
  title: { en: 'Cut long text with three dots', hi: 'Lamba text teen dots se kaato' },
  blocks: [
    { en: 'In a list with one line for each thing, a long name must not break the design. The recipe for one line has **three** parts, and all three are needed: `overflow: hidden`, `white-space: nowrap`, `text-overflow: ellipsis`.', hi: 'Jis list mein har cheez ki ek line ho, wahan lamba naam design na bigaade. Ek line ki recipe ke **teen** hisse hain, teeno chahiye: `overflow: hidden`, `white-space: nowrap`, `text-overflow: ellipsis`.' },
    { title: { en: 'One line, and three lines', hi: 'Ek line, aur teen lines' }, code: `.mails li {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.news {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}`, html: `<style data-cs>
@layer base {
  .mails { list-style: none; padding: 0; width: 250px; }
  .mails li { padding: 10px; border-bottom: 1px solid #d5dbe8; }
  .news { width: 250px; }
}
</style>
<ul class="mails">
  <li><b>Leela</b> The mangoes are ripe, bring a bag and two hands</li>
  <li><b>Bank</b> Your statement for March is ready to be looked at</li>
</ul>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more. The city thinks about a second bus, for people who want to get home.</p>` },
    { how: { en: `1. One line: nothing may stick out, nothing may wrap, and the cut end shows \`…\`.
2. Three lines: this old recipe works in all browsers. \`-webkit-line-clamp: 3\` counts the lines.`, hi: `1. Ek line: kuch bahar na nikle, kuch na toote, aur kata hua ant \`…\` dikhaye.
2. Teen lines: ye purani recipe sab browser mein chalti hai. \`-webkit-line-clamp: 3\` lines ginta hai.` } },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.two {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: clip;
}
.three {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.four { line-clamp: 2; overflow: hidden; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<main class="show">
<section>
  <code>overflow: hidden; white-space: nowrap; text-overflow: ellipsis</code>
  <p class="news one">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>
</section>
<section>
  <code>overflow: hidden; white-space: nowrap; text-overflow: clip</code>
  <p class="news two">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>
</section>
<section>
  <code>display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden</code>
  <p class="news three">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>
</section>
<section>
  <code>line-clamp: 2; overflow: hidden</code>
  <p class="news four">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`overflow: hidden; white-space: nowrap; text-overflow: ellipsis\` | there is only one line, and three dots at its end |
| \`overflow: hidden; white-space: nowrap; text-overflow: clip\` | there is only one line, simply cut off without dots |
| \`display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden\` | after two lines comes \`…\` |
| \`line-clamp: 2; overflow: hidden\` | after two lines comes \`…\`, written in the new short way |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`overflow: hidden; white-space: nowrap; text-overflow: ellipsis\` | sirf ek line, ant mein teen dots |
| \`overflow: hidden; white-space: nowrap; text-overflow: clip\` | sirf ek line, bina dots seedhi kati hui |
| \`display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden\` | do lines ke baad \`…\` |
| \`line-clamp: 2; overflow: hidden\` | do lines ke baad \`…\`, naye chhote tareeke se |` },
    { tip: { en: `**New.** These browsers know it:

- \`line-clamp\`: Chrome not yet, Firefox not yet, Safari not yet

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`line-clamp\`: Chrome abhi nahi, Firefox abhi nahi, Safari abhi nahi

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden` do?', hi: '`display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden` kya karta hai?' }, options: [{ en: 'After two lines comes `…`', hi: 'Do lines ke baad `…`' }, { en: 'After two lines comes `…`, written in the new short way', hi: 'Do lines ke baad `…`, naye chhote tareeke se' }, { en: 'There is only one line, and three dots at its end', hi: 'Sirf ek line, ant mein teen dots' }, { en: 'There is only one line, simply cut off without dots', hi: 'Sirf ek line, bina dots seedhi kati hui' }], answer: 0, why: { en: '`display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden`: after two lines comes `…`.', hi: '`display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden`: do lines ke baad `…`.' } }, { q: { en: 'Which line do you need for this: there is only one line, simply cut off without dots?', hi: 'Iske liye kaunsi line: sirf ek line, bina dots seedhi kati hui?' }, options: ['overflow: hidden; white-space: nowrap; text-overflow: clip', 'display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden', 'line-clamp: 2; overflow: hidden', 'overflow: hidden; white-space: nowrap; text-overflow: ellipsis'], answer: 0, why: { en: '`overflow: hidden; white-space: nowrap; text-overflow: clip` is the one. There is only one line, simply cut off without dots.', hi: '`overflow: hidden; white-space: nowrap; text-overflow: clip` sahi hai. Sirf ek line, bina dots seedhi kati hui.' } }] },
    { exercise: { task: { en: '**The story** (`.story`): there is only one line, and three dots at its end. You need `overflow`, `white-space`, `text-overflow`.', hi: '**Kahani** (`.story`): sirf ek line, ant mein teen dots. Isme `overflow`, `white-space`, `text-overflow` lagega.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  overflow: hidden;\\n  white-space: nowrap;\\n  text-overflow: ellipsis;\\n}");', solution: `.story {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}` } },
    { exercise: { task: { en: '**The sign at the pool** (`.sign`): there is only one line, simply cut off without dots. You need `overflow`, `white-space`, `text-overflow`.', hi: '**Pool ka board** (`.sign`): sirf ek line, bina dots seedhi kati hui. Isme `overflow`, `white-space`, `text-overflow` lagega.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: '', test: 'return sheet(".sign {\\n  overflow: hidden;\\n  white-space: nowrap;\\n  text-overflow: clip;\\n}");', solution: `.sign {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: clip;
}` } },
    { exercise: { task: { en: '**The label on the jar** (`.label`): after two lines comes `…`.', hi: '**Jar ka label** (`.label`): do lines ke baad `…`.' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: '', test: 'return sheet(".label {\\n  display: -webkit-box;\\n  -webkit-box-orient: vertical;\\n  -webkit-line-clamp: 2;\\n  overflow: hidden;\\n}");', solution: `.label {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}`, hint: { en: 'You need `display`, `-webkit-box-orient`, `-webkit-line-clamp`, `overflow`.', hi: 'Isme `display`, `-webkit-box-orient`, `-webkit-line-clamp`, `overflow` lagega.' } } },
    { exercise: { task: { en: '**The plate on the bench** (`.plaque`): after two lines comes `…`, written in the new short way.', hi: '**Bench ki plate** (`.plaque`): do lines ke baad `…`, naye chhote tareeke se.' }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".plaque {\\n  line-clamp: 2;\\n  overflow: hidden;\\n}");', solution: `.plaque {
  line-clamp: 2;
  overflow: hidden;
}`, hint: { en: 'You need `line-clamp`, `overflow`.', hi: 'Isme `line-clamp`, `overflow` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The line on the menu** (`.menu-note`): there is only one line, and three dots at its end.', hi: '**Khaali jagah bharo.** **Menu ki line** (`.menu-note`): sirf ek line, ant mein teen dots.' }, html: `<style data-cs>
@layer base {
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: `.menu-note {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ___;
}`, test: 'return sheet(".menu-note {\\n  overflow: hidden;\\n  white-space: nowrap;\\n  text-overflow: ellipsis;\\n}");', solution: `.menu-note {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poem** (`.poem`): after two lines comes `…`.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Kavita** (`.poem`): do lines ke baad `…`.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: `.poem {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  oveflow: hidden;
}`, test: 'return sheet(".poem {\\n  display: -webkit-box;\\n  -webkit-box-orient: vertical;\\n  -webkit-line-clamp: 2;\\n  overflow: hidden;\\n}");', solution: `.poem {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The notice at the lift (\`.notice\`): there is only one line, and three dots at its end
- The review (\`.review\`): there is only one line, simply cut off without dots`, hi: `**Do ek saath.**

- Lift ka notice (\`.notice\`): sirf ek line, ant mein teen dots
- Review (\`.review\`): sirf ek line, bina dots seedhi kati hui` }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: '', test: 'return sheet(".notice {\\n  overflow: hidden;\\n  white-space: nowrap;\\n  text-overflow: ellipsis;\\n}\\n.review {\\n  overflow: hidden;\\n  white-space: nowrap;\\n  text-overflow: clip;\\n}");', solution: `.notice {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.review {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: clip;
}` } },
    { tip: { en: 'Give people a way to read the rest: a link, a `title`, or a button "more".', hi: 'Baaki padhne ka raasta do: link, `title`, ya "more" button.' } },
  ],
};
