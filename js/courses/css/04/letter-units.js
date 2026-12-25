export default {
  id: 'letter-units',
  title: { en: 'Units that measure letters: ch, ex, cap, ic, lh', hi: 'Akshar naapne wale unit: ch, ex, cap, ic, lh' },
  blocks: [
    { en: 'Some units are as big as a certain sign of the font. `60ch` is about 60 letters: the best width for a text people should read.', hi: 'Kuch unit font ke kisi nishaan jitne bade hain. `60ch` lagbhag 60 akshar: padhne wale text ki sabse achhi chaudai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { max-width: 24ch; }
.two { max-width: 60ch; }
.three { text-indent: 3ex; }
.four { padding: 1cap; }
.five { padding-top: 2lh; }
.six { max-width: 12ic; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<main class="show">
<section>
  <code>max-width: 24ch</code>
  <p class="poem one">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>max-width: 60ch</code>
  <p class="poem two">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>text-indent: 3ex</code>
  <p class="poem three">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>padding: 1cap</code>
  <p class="poem four">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>padding-top: 2lh</code>
  <p class="poem five">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
<section>
  <code>max-width: 12ic</code>
  <p class="poem six">The rain came late, the tea came early, and nobody minded either of them.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`max-width: 24ch\` | a line has room for about 24 digits (\`0\`) |
| \`max-width: 60ch\` | the text is at most about 60 letters wide, good for reading |
| \`text-indent: 3ex\` | the first line is moved in by the height of three small x |
| \`padding: 1cap\` | the air around is as high as a capital letter |
| \`padding-top: 2lh\` | above there are two empty lines of this text |
| \`max-width: 12ic\` | twelve Chinese signs fit into a line |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`max-width: 24ch\` | line mein lagbhag 24 digit (\`0\`) ki jagah |
| \`max-width: 60ch\` | text zyada se zyada lagbhag 60 akshar chauda, padhne ke liye achha |
| \`text-indent: 3ex\` | pehli line teen chhote x ki height jitni andar |
| \`padding: 1cap\` | charon taraf hawa ek bade akshar jitni |
| \`padding-top: 2lh\` | upar is text ki do khaali lines |
| \`max-width: 12ic\` | line mein baarah Chinese nishaan |` },
    { quiz: [{ q: { en: 'What does `max-width: 24ch` do?', hi: '`max-width: 24ch` kya karta hai?' }, options: [{ en: 'The text is at most about 60 letters wide, good for reading', hi: 'Text zyada se zyada lagbhag 60 akshar chauda, padhne ke liye achha' }, { en: 'The first line is moved in by the height of three small x', hi: 'Pehli line teen chhote x ki height jitni andar' }, { en: 'The air around is as high as a capital letter', hi: 'Charon taraf hawa ek bade akshar jitni' }, { en: 'A line has room for about 24 digits (`0`)', hi: 'Line mein lagbhag 24 digit (`0`) ki jagah' }], answer: 3, why: { en: '`max-width: 24ch`: a line has room for about 24 digits (`0`).', hi: '`max-width: 24ch`: line mein lagbhag 24 digit (`0`) ki jagah.' } }, { q: { en: 'Which line do you need for this: the text is at most about 60 letters wide, good for reading?', hi: 'Iske liye kaunsi line: text zyada se zyada lagbhag 60 akshar chauda, padhne ke liye achha?' }, options: ['text-indent: 3ex', 'padding: 1cap', 'padding-top: 2lh', 'max-width: 60ch'], answer: 3, why: { en: '`max-width: 60ch` is the one. The text is at most about 60 letters wide, good for reading.', hi: '`max-width: 60ch` sahi hai. Text zyada se zyada lagbhag 60 akshar chauda, padhne ke liye achha.' } }] },
    { exercise: { task: { en: '**The notice at the lift** (`.notice`): a line has room for about 24 digits (`0`). You need `max-width`.', hi: '**Lift ka notice** (`.notice`): line mein lagbhag 24 digit (`0`) ki jagah. Isme `max-width` lagega.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: '', test: 'return sheet(".notice {\\n  max-width: 24ch;\\n}");', solution: `.notice {
  max-width: 24ch;
}` } },
    { exercise: { task: { en: '**The review** (`.review`): the text is at most about 60 letters wide, good for reading. You need `max-width`.', hi: '**Review** (`.review`): text zyada se zyada lagbhag 60 akshar chauda, padhne ke liye achha. Isme `max-width` lagega.' }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: '', test: 'return sheet(".review {\\n  max-width: 60ch;\\n}");', solution: `.review {
  max-width: 60ch;
}` } },
    { exercise: { task: { en: '**The letter** (`.letter`): the first line is moved in by the height of three small x. You need `text-indent`.', hi: '**Chitthi** (`.letter`): pehli line teen chhote x ki height jitni andar. Isme `text-indent` lagega.' }, html: `<style data-cs>
@layer base {
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".letter {\\n  text-indent: 3ex;\\n}");', solution: `.letter {
  text-indent: 3ex;
}` } },
    { exercise: { task: { en: '**The recipe** (`.recipe`): the air around is as high as a capital letter.', hi: '**Recipe** (`.recipe`): charon taraf hawa ek bade akshar jitni.' }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>`, starter: '', test: 'return sheet(".recipe {\\n  padding: 1cap;\\n}");', solution: `.recipe {
  padding: 1cap;
}`, hint: { en: 'You need `padding`.', hi: 'Isme `padding` lagega.' } } },
    { exercise: { task: { en: '**The diary page** (`.diary`): above there are two empty lines of this text.', hi: '**Diary ka page** (`.diary`): upar is text ki do khaali lines.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  padding-top: 2lh;\\n}");', solution: `.diary {
  padding-top: 2lh;
}`, hint: { en: 'You need `padding-top`.', hi: 'Isme `padding-top` lagega.' } } },
    { exercise: { task: { en: '**The news** (`.news`): twelve Chinese signs fit into a line.', hi: '**Khabar** (`.news`): line mein baarah Chinese nishaan.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  max-width: 12ic;\\n}");', solution: `.news {
  max-width: 12ic;
}`, hint: { en: 'You need `max-width`.', hi: 'Isme `max-width` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The story** (`.story`): the air around is as high as a capital letter.', hi: '**Khaali jagah bharo.** **Kahani** (`.story`): charon taraf hawa ek bade akshar jitni.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: `.story {
  padding: ___;
}`, test: 'return sheet(".story {\\n  padding: 1cap;\\n}");', solution: `.story {
  padding: 1cap;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The sign at the pool** (`.sign`): the text is at most about 60 letters wide, good for reading.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Pool ka board** (`.sign`): text zyada se zyada lagbhag 60 akshar chauda, padhne ke liye achha.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: `sign {
  max-width: 60ch;
}`, test: 'return sheet(".sign {\\n  max-width: 60ch;\\n}");', solution: `.sign {
  max-width: 60ch;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The label on the jar (\`.label\`): a line has room for about 24 digits (\`0\`)
- The plate on the bench (\`.plaque\`): the air around is as high as a capital letter`, hi: `**Do ek saath.**

- Jar ka label (\`.label\`): line mein lagbhag 24 digit (\`0\`) ki jagah
- Bench ki plate (\`.plaque\`): charon taraf hawa ek bade akshar jitni` }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".label {\\n  max-width: 24ch;\\n}\\n.plaque {\\n  padding: 1cap;\\n}");', solution: `.label {
  max-width: 24ch;
}
.plaque {
  padding: 1cap;
}` } },
    { en: 'Each of them exists with an `r` in front, measured at the page instead of the element: `rch`, `rex`, `rcap`, `ric`, `rlh`. Useful for one common rhythm: all distances are whole lines of the page.', hi: 'Har ek aage `r` ke saath bhi, element ki jagah page se naapa: `rch`, `rex`, `rcap`, `ric`, `rlh`. Ek hi taal ke liye kaam ka: saari doori page ki poori lines mein.' },
    { en: `| You write | What happens |
|---|---|
| \`margin-block: 1rlh\` | above and below there is exactly one line of the page |
| \`width: 20rch\` | the box is 20 digits of the page wide |
| \`padding: 1rcap\` | the air inside is one capital letter of the page |
| \`width: 10ric\` | the box is ten Chinese signs of the page wide |
| \`padding: 2rex\` | the air inside is two small x of the page |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`margin-block: 1rlh\` | upar-neeche bilkul page ki ek line |
| \`width: 20rch\` | box page ke 20 digit chauda |
| \`padding: 1rcap\` | andar ki hawa page ke ek bade akshar jitni |
| \`width: 10ric\` | box page ke das Chinese nishaan chauda |
| \`padding: 2rex\` | andar ki hawa page ke do chhote x |` },
    { exercise: { task: { en: '**The lunch box** (`.lunchbox`): above and below there is exactly one line of the page. You need `margin-block`.', hi: '**Tiffin** (`.lunchbox`): upar-neeche bilkul page ki ek line. Isme `margin-block` lagega.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  margin-block: 1rlh;\\n}");', solution: `.lunchbox {
  margin-block: 1rlh;
}` } },
    { exercise: { task: { en: '**The gift box** (`.gift`): the box is 20 digits of the page wide. You need `width`.', hi: '**Gift box** (`.gift`): box page ke 20 digit chauda. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  width: 20rch;\\n}");', solution: `.gift {
  width: 20rch;
}` } },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the air inside is one capital letter of the page. You need `padding`.', hi: '**Ticket** (`.ticket`): andar ki hawa page ke ek bade akshar jitni. Isme `padding` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  padding: 1rcap;\\n}");', solution: `.ticket {
  padding: 1rcap;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the box is ten Chinese signs of the page wide.', hi: '**Neeli tile** (`.tile`): box page ke das Chinese nishaan chauda.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  width: 10ric;\\n}");', solution: `.tile {
  width: 10ric;
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the air inside is two small x of the page.', hi: '**Dak ticket** (`.stamp`): andar ki hawa page ke do chhote x.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  padding: 2rex;\\n}");', solution: `.stamp {
  padding: 2rex;
}`, hint: { en: 'You need `padding`.', hi: 'Isme `padding` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The badge** (`.badge`): above and below there is exactly one line of the page.', hi: '**Khaali jagah bharo.** **Badge** (`.badge`): upar-neeche bilkul page ki ek line.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: `.badge {
  margin-block: ___;
}`, test: 'return sheet(".badge {\\n  margin-block: 1rlh;\\n}");', solution: `.badge {
  margin-block: 1rlh;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The drawer** (`.drawer`): the box is ten Chinese signs of the page wide.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Daraaz** (`.drawer`): box page ke das Chinese nishaan chauda.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: `drawer {
  width: 10ric;
}`, test: 'return sheet(".drawer {\\n  width: 10ric;\\n}");', solution: `.drawer {
  width: 10ric;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The postcard (\`.postcard\`): the air inside is one capital letter of the page
- The tray (\`.tray\`): above and below there is exactly one line of the page`, hi: `**Do ek saath.**

- Postcard (\`.postcard\`): andar ki hawa page ke ek bade akshar jitni
- Tray (\`.tray\`): upar-neeche bilkul page ki ek line` }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".postcard {\\n  padding: 1rcap;\\n}\\n.tray {\\n  margin-block: 1rlh;\\n}");', solution: `.postcard {
  padding: 1rcap;
}
.tray {
  margin-block: 1rlh;
}` } },
  ],
};
