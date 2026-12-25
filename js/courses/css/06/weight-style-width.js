export default {
  id: 'weight-style-width',
  title: { en: 'Fat, slanted, narrow', hi: 'Mota, tirchha, patla' },
  blocks: [
    { en: '`font-weight` goes from 100 (hair-thin) to 900 (black), 400 is normal, 700 is bold. `font-style` makes it slanted. `font-stretch` (in the newest browsers `font-width`) makes it narrow or wide, if the font can do that.', hi: '`font-weight` 100 (baal jaisa patla) se 900 (bahut mota), 400 normal, 700 bold. `font-style` tirchha karta hai. `font-stretch` (naye browser mein `font-width`) patla ya chauda, agar font kar sakta ho.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { font-weight: 700; }
.two { font-weight: 300; }
.three { font-weight: 900; }
.four { font-weight: lighter; }
.five { font-weight: bolder; }
.six { font-style: italic; }
.seven { font-style: oblique 12deg; }
.eight { font-stretch: condensed; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<main class="show">
<section>
  <code>font-weight: 700</code>
  <p class="letter one">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-weight: 300</code>
  <p class="letter two">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-weight: 900</code>
  <p class="letter three">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-weight: lighter</code>
  <p class="letter four">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-weight: bolder</code>
  <p class="letter five">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-style: italic</code>
  <p class="letter six">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-style: oblique 12deg</code>
  <p class="letter seven">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-stretch: condensed</code>
  <p class="letter eight">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`font-weight: 700\` | the letters are bold |
| \`font-weight: 300\` | the letters are thin |
| \`font-weight: 900\` | the letters are as fat as possible |
| \`font-weight: lighter\` | the letters are thinner than those of the parent |
| \`font-weight: bolder\` | the letters are fatter than those of the parent |
| \`font-style: italic\` | the letters are slanted, with the italic shapes of the font |
| \`font-style: oblique 12deg\` | the letters are simply tilted by 12 degrees |
| \`font-stretch: condensed\` | the letters are narrow, if the font has narrow ones |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`font-weight: 700\` | akshar bold |
| \`font-weight: 300\` | akshar patle |
| \`font-weight: 900\` | akshar jitne mote ho saken |
| \`font-weight: lighter\` | akshar parent se patle |
| \`font-weight: bolder\` | akshar parent se mote |
| \`font-style: italic\` | akshar tirchhe, font ke italic roop mein |
| \`font-style: oblique 12deg\` | akshar seedhe 12 degree jhuke |
| \`font-stretch: condensed\` | akshar patle, agar font mein hon |` },
    { quiz: [{ q: { en: 'What does `font-stretch: condensed` do?', hi: '`font-stretch: condensed` kya karta hai?' }, options: [{ en: 'The letters are thinner than those of the parent', hi: 'Akshar parent se patle' }, { en: 'The letters are slanted, with the italic shapes of the font', hi: 'Akshar tirchhe, font ke italic roop mein' }, { en: 'The letters are narrow, if the font has narrow ones', hi: 'Akshar patle, agar font mein hon' }, { en: 'The letters are thin', hi: 'Akshar patle' }], answer: 2, why: { en: '`font-stretch: condensed`: the letters are narrow, if the font has narrow ones.', hi: '`font-stretch: condensed`: akshar patle, agar font mein hon.' } }, { q: { en: 'Which line do you need for this: the letters are thinner than those of the parent?', hi: 'Iske liye kaunsi line: akshar parent se patle?' }, options: ['font-stretch: condensed', 'font-weight: 300', 'font-weight: lighter', 'font-style: italic'], answer: 2, why: { en: '`font-weight: lighter` is the one. The letters are thinner than those of the parent.', hi: '`font-weight: lighter` sahi hai. Akshar parent se patle.' } }] },
    { exercise: { task: { en: '**The recipe** (`.recipe`): the letters are bold. You need `font-weight`.', hi: '**Recipe** (`.recipe`): akshar bold. Isme `font-weight` lagega.' }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>`, starter: '', test: 'return sheet(".recipe {\\n  font-weight: 700;\\n}");', solution: `.recipe {
  font-weight: 700;
}` } },
    { exercise: { task: { en: '**The diary page** (`.diary`): the letters are thin. You need `font-weight`.', hi: '**Diary ka page** (`.diary`): akshar patle. Isme `font-weight` lagega.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  font-weight: 300;\\n}");', solution: `.diary {
  font-weight: 300;
}` } },
    { exercise: { task: { en: '**The news** (`.news`): the letters are as fat as possible. You need `font-weight`.', hi: '**Khabar** (`.news`): akshar jitne mote ho saken. Isme `font-weight` lagega.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  font-weight: 900;\\n}");', solution: `.news {
  font-weight: 900;
}` } },
    { exercise: { task: { en: '**The story** (`.story`): the letters are thinner than those of the parent. You need `font-weight`.', hi: '**Kahani** (`.story`): akshar parent se patle. Isme `font-weight` lagega.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  font-weight: lighter;\\n}");', solution: `.story {
  font-weight: lighter;
}` } },
    { exercise: { task: { en: '**The sign at the pool** (`.sign`): the letters are fatter than those of the parent.', hi: '**Pool ka board** (`.sign`): akshar parent se mote.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: '', test: 'return sheet(".sign {\\n  font-weight: bolder;\\n}");', solution: `.sign {
  font-weight: bolder;
}`, hint: { en: 'You need `font-weight`.', hi: 'Isme `font-weight` lagega.' } } },
    { exercise: { task: { en: '**The label on the jar** (`.label`): the letters are slanted, with the italic shapes of the font.', hi: '**Jar ka label** (`.label`): akshar tirchhe, font ke italic roop mein.' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: '', test: 'return sheet(".label {\\n  font-style: italic;\\n}");', solution: `.label {
  font-style: italic;
}`, hint: { en: 'You need `font-style`.', hi: 'Isme `font-style` lagega.' } } },
    { exercise: { task: { en: '**The plate on the bench** (`.plaque`): the letters are simply tilted by 12 degrees.', hi: '**Bench ki plate** (`.plaque`): akshar seedhe 12 degree jhuke.' }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".plaque {\\n  font-style: oblique 12deg;\\n}");', solution: `.plaque {
  font-style: oblique 12deg;
}`, hint: { en: 'You need `font-style`.', hi: 'Isme `font-style` lagega.' } } },
    { exercise: { task: { en: '**The line on the menu** (`.menu-note`): the letters are narrow, if the font has narrow ones.', hi: '**Menu ki line** (`.menu-note`): akshar patle, agar font mein hon.' }, html: `<style data-cs>
@layer base {
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: '', test: 'return sheet(".menu-note {\\n  font-stretch: condensed;\\n}");', solution: `.menu-note {
  font-stretch: condensed;
}`, hint: { en: 'You need `font-stretch`.', hi: 'Isme `font-stretch` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poem** (`.poem`): the letters are slanted, with the italic shapes of the font.', hi: '**Khaali jagah bharo.** **Kavita** (`.poem`): akshar tirchhe, font ke italic roop mein.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: `.poem {
  ___: italic;
}`, test: 'return sheet(".poem {\\n  font-style: italic;\\n}");', solution: `.poem {
  font-style: italic;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The notice at the lift** (`.notice`): the letters are fatter than those of the parent.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Lift ka notice** (`.notice`): akshar parent se mote.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: `notice {
  font-weight: bolder;
}`, test: 'return sheet(".notice {\\n  font-weight: bolder;\\n}");', solution: `.notice {
  font-weight: bolder;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The review (\`.review\`): the letters are thinner than those of the parent
- The letter (\`.letter\`): the letters are fatter than those of the parent`, hi: `**Do ek saath.**

- Review (\`.review\`): akshar parent se patle
- Chitthi (\`.letter\`): akshar parent se mote` }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".review {\\n  font-weight: lighter;\\n}\\n.letter {\\n  font-weight: bolder;\\n}");', solution: `.review {
  font-weight: lighter;
}
.letter {
  font-weight: bolder;
}` } },
    { exercise: { task: { en: 'If a font has no bold file, the browser paints fat letters by itself, mostly ugly. Forbid it: `font-synthesis: none` for `.thin`.', hi: 'Font ki bold file na ho to browser khud mote akshar banata hai, aksar bhadde. Mana karo: `.thin` par `font-synthesis: none`.' }, html: `<p class="thin">Only a thin file was loaded.</p>
<h2 class="wide">Wide open</h2>`, starter: '', test: 'return sheet(".thin {\\n  font-synthesis: none;\\n}");', solution: `.thin {
  font-synthesis: none;
}` } },
    { exercise: { task: { en: 'Allow painted bold letters, but no painted slanted ones and no painted small capitals: `font-synthesis-weight: auto`, `font-synthesis-style: none`, `font-synthesis-small-caps: none`.', hi: 'Banaye hue mote akshar chalenge, par banaye tirchhe aur chhote-bade nahi: `font-synthesis-weight: auto`, `font-synthesis-style: none`, `font-synthesis-small-caps: none`.' }, html: `<p class="thin">Only a thin file was loaded.</p>
<h2 class="wide">Wide open</h2>`, starter: '', test: 'return sheet(".thin {\\n  font-synthesis-weight: auto;\\n  font-synthesis-style: none;\\n  font-synthesis-small-caps: none;\\n}");', solution: `.thin {
  font-synthesis-weight: auto;
  font-synthesis-style: none;
  font-synthesis-small-caps: none;
}` } },
    { exercise: { task: { en: 'The new name for the width: `.wide` with `font-width: 125%`, and for older browsers the line `font-stretch: 125%` before it.', hi: 'Chaudai ka naya naam: `.wide` par `font-width: 125%`, aur purane browser ke liye pehle `font-stretch: 125%`.' }, html: `<p class="thin">Only a thin file was loaded.</p>
<h2 class="wide">Wide open</h2>`, starter: '', test: 'return sheet(".wide {\\n  font-stretch: 125%;\\n  font-width: 125%;\\n}");', solution: `.wide {
  font-stretch: 125%;
  font-width: 125%;
}` } },
    { exercise: { task: { en: 'No painted raised or lowered numbers: `font-synthesis-position: none` for `.thin`.', hi: 'Upar-neeche ke number bana kar nahi: `.thin` par `font-synthesis-position: none`.' }, html: `<p class="thin">Only a thin file was loaded.</p>
<h2 class="wide">Wide open</h2>`, starter: '', test: 'return sheet(".thin {\\n  font-synthesis-position: none;\\n}");', solution: `.thin {
  font-synthesis-position: none;
}` } },
  ],
};
