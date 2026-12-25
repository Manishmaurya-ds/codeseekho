export default {
  id: 'content-sizes',
  title: { en: 'As wide as the text: min-content, max-content, fit-content', hi: 'Text jitna chauda: min-content, max-content, fit-content' },
  blocks: [
    { en: `A box can ask its content:

- \`max-content\`: as wide as the text in one single line
- \`min-content\`: as narrow as possible, only the longest word counts
- \`fit-content\`: as wide as the text, but never wider than the parent. Perfect for labels.
- \`stretch\`: fill the parent, margins counted in`, hi: `Box apne content se poochh sakta hai:

- \`max-content\`: ek line mein text jitna chauda
- \`min-content\`: jitna patla ho sake, sirf sabse lamba shabd ginta hai
- \`fit-content\`: text jitna, par parent se zyada nahi. Label ke liye perfect.
- \`stretch\`: parent bharo, margin ginkar` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { width: fit-content; }
.two { width: max-content; }
.three { width: min-content; }
.four { width: fit-content; margin-inline: auto; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>width: fit-content</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>width: max-content</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>width: min-content</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>width: fit-content; margin-inline: auto</code>
  <div class="gift four">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`width: fit-content\` | the box is as wide as its text, but never wider than the parent |
| \`width: max-content\` | the box is as wide as its text in one line, whatever happens |
| \`width: min-content\` | the box is as narrow as its longest word |
| \`width: fit-content; margin-inline: auto\` | the box is as wide as its text and stands in the middle |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: fit-content\` | box apne text jitna chauda, par parent se zyada nahi |
| \`width: max-content\` | box ek line ke text jitna chauda, kuch bhi ho |
| \`width: min-content\` | box apne sabse lambe shabd jitna patla |
| \`width: fit-content; margin-inline: auto\` | box text jitna chauda aur beech mein |` },
    { quiz: [{ q: { en: 'What does `width: max-content` do?', hi: '`width: max-content` kya karta hai?' }, options: [{ en: 'The box is as wide as its text in one line, whatever happens', hi: 'Box ek line ke text jitna chauda, kuch bhi ho' }, { en: 'The box is as narrow as its longest word', hi: 'Box apne sabse lambe shabd jitna patla' }, { en: 'The box is as wide as its text and stands in the middle', hi: 'Box text jitna chauda aur beech mein' }, { en: 'The box is as wide as its text, but never wider than the parent', hi: 'Box apne text jitna chauda, par parent se zyada nahi' }], answer: 0, why: { en: '`width: max-content`: the box is as wide as its text in one line, whatever happens.', hi: '`width: max-content`: box ek line ke text jitna chauda, kuch bhi ho.' } }, { q: { en: 'Which line do you need for this: the box is as narrow as its longest word?', hi: 'Iske liye kaunsi line: box apne sabse lambe shabd jitna patla?' }, options: ['width: min-content', 'width: fit-content; margin-inline: auto', 'width: fit-content', 'width: max-content'], answer: 0, why: { en: '`width: min-content` is the one. The box is as narrow as its longest word.', hi: '`width: min-content` sahi hai. Box apne sabse lambe shabd jitna patla.' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the box is as wide as its text, but never wider than the parent. You need `width`.', hi: '**Ticket** (`.ticket`): box apne text jitna chauda, par parent se zyada nahi. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  width: fit-content;\\n}");', solution: `.ticket {
  width: fit-content;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the box is as wide as its text in one line, whatever happens. You need `width`.', hi: '**Neeli tile** (`.tile`): box ek line ke text jitna chauda, kuch bhi ho. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  width: max-content;\\n}");', solution: `.tile {
  width: max-content;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box is as narrow as its longest word.', hi: '**Dak ticket** (`.stamp`): box apne sabse lambe shabd jitna patla.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  width: min-content;\\n}");', solution: `.stamp {
  width: min-content;
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box is as wide as its text and stands in the middle.', hi: '**Badge** (`.badge`): box text jitna chauda aur beech mein.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  width: fit-content;\\n  margin-inline: auto;\\n}");', solution: `.badge {
  width: fit-content;
  margin-inline: auto;
}`, hint: { en: 'You need `width`, `margin-inline`.', hi: 'Isme `width`, `margin-inline` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The drawer** (`.drawer`): the box is as wide as its text in one line, whatever happens.', hi: '**Khaali jagah bharo.** **Daraaz** (`.drawer`): box ek line ke text jitna chauda, kuch bhi ho.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: `.drawer {
  ___: max-content;
}`, test: 'return sheet(".drawer {\\n  width: max-content;\\n}");', solution: `.drawer {
  width: max-content;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The postcard** (`.postcard`): the box is as wide as its text, but never wider than the parent.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Postcard** (`.postcard`): box apne text jitna chauda, par parent se zyada nahi.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: `.postcard {
  width: fit-content;`, test: 'return sheet(".postcard {\\n  width: fit-content;\\n}");', solution: `.postcard {
  width: fit-content;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The tray (\`.tray\`): the box is as narrow as its longest word
- The window (\`.window\`): the box is as wide as its text in one line, whatever happens`, hi: `**Do ek saath.**

- Tray (\`.tray\`): box apne sabse lambe shabd jitna patla
- Khidki (\`.window\`): box ek line ke text jitna chauda, kuch bhi ho` }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".tray {\\n  width: min-content;\\n}\\n.window {\\n  width: max-content;\\n}");', solution: `.tray {
  width: min-content;
}
.window {
  width: max-content;
}` } },
    { exercise: { task: { en: 'New: a change **to** `auto` can be animated, if the page allows it: `interpolate-size: allow-keywords` for `:root`.', hi: 'Naya: `auto` **tak** ka badlaav animate ho sakta hai, agar page ijaazat de: `:root` par `interpolate-size: allow-keywords`.' }, html: '<details class="more"><summary>Opening hours</summary><p>From nine until the food is gone.</p></details>', starter: '', test: 'return sheet(":root {\\n  interpolate-size: allow-keywords;\\n}");', solution: `:root {
  interpolate-size: allow-keywords;
}` } },
    { exercise: { task: { en: 'Counting with such a size: `.more` is as wide as its content plus 40 pixels: `calc-size(max-content, size + 40px)`.', hi: 'Aise size se hisaab: `.more` content se 40 pixel zyada chauda: `calc-size(max-content, size + 40px)`.' }, html: '<details class="more"><summary>Opening hours</summary><p>From nine until the food is gone.</p></details>', starter: '', test: 'return sheet(".more {\\n  width: calc-size(max-content, size + 40px);\\n}");', solution: `.more {
  width: calc-size(max-content, size + 40px);
}` } },
  ],
};
