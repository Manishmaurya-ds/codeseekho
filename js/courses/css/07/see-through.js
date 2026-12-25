export default {
  id: 'see-through',
  title: { en: 'Transparent things: opacity', hi: 'Paardarshi cheezein: opacity' },
  blocks: [
    { en: '`opacity` makes the **whole** element see-through, with everything inside: letters, pictures, children. If only the ground should be see-through, take a colour with transparency instead: `rgb(0 0 0 / 50%)`.', hi: '`opacity` **poore** element ko paardarshi karta hai, andar ki har cheez ke saath: akshar, picture, bachche. Sirf zameen paardarshi chahiye to paardarshi rang lo: `rgb(0 0 0 / 50%)`.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { opacity: 0.5; }
.two { opacity: 0.15; }
.three { opacity: 0; }
.four { opacity: 80%; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<main class="show">
<section>
  <code>opacity: 0.5</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>opacity: 0.15</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>opacity: 0</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>opacity: 80%</code>
  <div class="gift four">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`opacity: 0.5\` | everything is half see-through |
| \`opacity: 0.15\` | only a hint of it is left |
| \`opacity: 0\` | it is invisible, but it keeps its place and can still be clicked |
| \`opacity: 80%\` | it is almost solid: 80 percent |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`opacity: 0.5\` | sab aadha paardarshi |
| \`opacity: 0.15\` | sirf jhalak bachi |
| \`opacity: 0\` | dikhta nahi, par jagah rehti hai aur click bhi hota hai |
| \`opacity: 80%\` | lagbhag thos: 80 percent |` },
    { quiz: [{ q: { en: 'What does `opacity: 0.15` do?', hi: '`opacity: 0.15` kya karta hai?' }, options: [{ en: 'It is invisible, but it keeps its place and can still be clicked', hi: 'Dikhta nahi, par jagah rehti hai aur click bhi hota hai' }, { en: 'It is almost solid: 80 percent', hi: 'Lagbhag thos: 80 percent' }, { en: 'Everything is half see-through', hi: 'Sab aadha paardarshi' }, { en: 'Only a hint of it is left', hi: 'Sirf jhalak bachi' }], answer: 3, why: { en: '`opacity: 0.15`: only a hint of it is left.', hi: '`opacity: 0.15`: sirf jhalak bachi.' } }, { q: { en: 'Which line do you need for this: it is invisible, but it keeps its place and can still be clicked?', hi: 'Iske liye kaunsi line: dikhta nahi, par jagah rehti hai aur click bhi hota hai?' }, options: ['opacity: 80%', 'opacity: 0.5', 'opacity: 0.15', 'opacity: 0'], answer: 3, why: { en: '`opacity: 0` is the one. It is invisible, but it keeps its place and can still be clicked.', hi: '`opacity: 0` sahi hai. Dikhta nahi, par jagah rehti hai aur click bhi hota hai.' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): everything is half see-through. You need `opacity`.', hi: '**Ticket** (`.ticket`): sab aadha paardarshi. Isme `opacity` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  opacity: 0.5;\\n}");', solution: `.ticket {
  opacity: 0.5;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): only a hint of it is left. You need `opacity`.', hi: '**Neeli tile** (`.tile`): sirf jhalak bachi. Isme `opacity` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  opacity: 0.15;\\n}");', solution: `.tile {
  opacity: 0.15;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): it is invisible, but it keeps its place and can still be clicked.', hi: '**Dak ticket** (`.stamp`): dikhta nahi, par jagah rehti hai aur click bhi hota hai.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  opacity: 0;\\n}");', solution: `.stamp {
  opacity: 0;
}`, hint: { en: 'You need `opacity`.', hi: 'Isme `opacity` lagega.' } } },
    { exercise: { task: { en: '**The badge** (`.badge`): it is almost solid: 80 percent.', hi: '**Badge** (`.badge`): lagbhag thos: 80 percent.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  opacity: 80%;\\n}");', solution: `.badge {
  opacity: 80%;
}`, hint: { en: 'You need `opacity`.', hi: 'Isme `opacity` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The drawer** (`.drawer`): it is invisible, but it keeps its place and can still be clicked.', hi: '**Khaali jagah bharo.** **Daraaz** (`.drawer`): dikhta nahi, par jagah rehti hai aur click bhi hota hai.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: `.drawer {
  ___: 0;
}`, test: 'return sheet(".drawer {\\n  opacity: 0;\\n}");', solution: `.drawer {
  opacity: 0;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The postcard** (`.postcard`): it is invisible, but it keeps its place and can still be clicked.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Postcard** (`.postcard`): dikhta nahi, par jagah rehti hai aur click bhi hota hai.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: `.postcard {
  opacity = 0;
}`, test: 'return sheet(".postcard {\\n  opacity: 0;\\n}");', solution: `.postcard {
  opacity: 0;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The tray (\`.tray\`): everything is half see-through
- The window (\`.window\`): only a hint of it is left`, hi: `**Do ek saath.**

- Tray (\`.tray\`): sab aadha paardarshi
- Khidki (\`.window\`): sirf jhalak bachi` }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="tray">Tea for two</div>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".tray {\\n  opacity: 0.5;\\n}\\n.window {\\n  opacity: 0.15;\\n}");', solution: `.tray {
  opacity: 0.5;
}
.window {
  opacity: 0.15;
}` } },
    { exercise: { task: { en: 'The paragraph gets a dark, half see-through ground (`rgb(0 0 0 / 55%)`), `white` letters and `16px` padding. The letters stay solid.', hi: 'Paragraph ko gehri, aadhi paardarshi zameen (`rgb(0 0 0 / 55%)`), akshar `white`, padding `16px`. Akshar thos rahen.' }, html: `<style data-cs>
@layer base {
  .shade { padding: 30px; background: url(photos/hills.jpg) center / cover; }
}
</style>
<div class="shade"><p>Can you read me?</p></div>`, starter: '', test: 'return sheet(".shade p {\\n  background: rgb(0 0 0 / 55%);\\n  color: white;\\n  padding: 16px;\\n}");', solution: `.shade p {
  background: rgb(0 0 0 / 55%);
  color: white;
  padding: 16px;
}` } },
    { quiz: [{ q: { en: 'The text on a card should stay solid, only its ground is half see-through. What do you write?', hi: 'Card ka text thos rahe, sirf zameen aadhi paardarshi. Kya likhoge?' }, options: ['`opacity: 0.5`', '`background: rgb(255 255 255 / 50%)`', '`visibility: hidden`'], answer: 1, why: { en: '`opacity` would fade the letters, too.', hi: '`opacity` aksharon ko bhi feeka kar deta.' } }] },
  ],
};
