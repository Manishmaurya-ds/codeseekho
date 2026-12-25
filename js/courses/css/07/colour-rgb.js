export default {
  id: 'colour-rgb',
  title: { en: 'Red, green, blue as numbers', hi: 'Red, green, blue number mein' },
  blocks: [
    { en: '`rgb(255 120 0)` says the same with normal numbers from 0 to 255. Behind a slash stands how solid the colour is: `rgb(0 0 0 / 40%)`. The old way with commas, `rgba(0, 0, 0, 0.4)`, still works; you will see it often.', hi: '`rgb(255 120 0)` wahi baat normal number mein, 0 se 255. Slash ke baad kitna thos: `rgb(0 0 0 / 40%)`. Comma wala purana tareeka `rgba(0, 0, 0, 0.4)` bhi chalta hai; aksar dikhega.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { background: rgb(255 140 0); }
.two { background: rgb(20 60 90); }
.three { background: rgb(0 0 0 / 40%); }
.four { background: rgba(255, 0, 80, 0.5); }
.five { color: rgb(120 0 60); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<main class="show">
<section>
  <code>background: rgb(255 140 0)</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>background: rgb(20 60 90)</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>background: rgb(0 0 0 / 40%)</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>background: rgba(255, 0, 80, 0.5)</code>
  <div class="gift four">Open me</div>
</section>
<section>
  <code>color: rgb(120 0 60)</code>
  <div class="gift five">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`background: rgb(255 140 0)\` | the ground is full red with some green and no blue: 255, 140, 0 |
| \`background: rgb(20 60 90)\` | the ground is a dark blue: 20, 60, 90 |
| \`background: rgb(0 0 0 / 40%)\` | the ground is black, but only 40 percent solid |
| \`background: rgba(255, 0, 80, 0.5)\` | the ground is a pink, half solid, written in the old way with commas: 255, 0, 80 |
| \`color: rgb(120 0 60)\` | the letters are a dark wine red: 120, 0, 60 |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`background: rgb(255 140 0)\` | zameen poora laal, thoda hara, neela nahi: 255, 140, 0 |
| \`background: rgb(20 60 90)\` | zameen gehri neeli: 20, 60, 90 |
| \`background: rgb(0 0 0 / 40%)\` | zameen kaali, par sirf 40 percent thos |
| \`background: rgba(255, 0, 80, 0.5)\` | zameen pink, aadhi thos, purane comma tareeke se: 255, 0, 80 |
| \`color: rgb(120 0 60)\` | akshar gehre wine laal: 120, 0, 60 |` },
    { quiz: [{ q: { en: 'What does `background: rgb(20 60 90)` do?', hi: '`background: rgb(20 60 90)` kya karta hai?' }, options: [{ en: 'The ground is full red with some green and no blue: 255, 140, 0', hi: 'Zameen poora laal, thoda hara, neela nahi: 255, 140, 0' }, { en: 'The ground is black, but only 40 percent solid', hi: 'Zameen kaali, par sirf 40 percent thos' }, { en: 'The ground is a dark blue: 20, 60, 90', hi: 'Zameen gehri neeli: 20, 60, 90' }, { en: 'The ground is a pink, half solid, written in the old way with commas: 255, 0, 80', hi: 'Zameen pink, aadhi thos, purane comma tareeke se: 255, 0, 80' }], answer: 2, why: { en: '`background: rgb(20 60 90)`: the ground is a dark blue: 20, 60, 90.', hi: '`background: rgb(20 60 90)`: zameen gehri neeli: 20, 60, 90.' } }, { q: { en: 'Which line do you need for this: the letters are a dark wine red: 120, 0, 60?', hi: 'Iske liye kaunsi line: akshar gehre wine laal: 120, 0, 60?' }, options: ['background: rgba(255, 0, 80, 0.5)', 'background: rgb(255 140 0)', 'color: rgb(120 0 60)', 'background: rgb(20 60 90)'], answer: 2, why: { en: '`color: rgb(120 0 60)` is the one. The letters are a dark wine red: 120, 0, 60.', hi: '`color: rgb(120 0 60)` sahi hai. Akshar gehre wine laal: 120, 0, 60.' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the ground is full red with some green and no blue: 255, 140, 0. You need `background`.', hi: '**Ticket** (`.ticket`): zameen poora laal, thoda hara, neela nahi: 255, 140, 0. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  background: rgb(255 140 0);\\n}");', solution: `.ticket {
  background: rgb(255 140 0);
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the ground is a dark blue: 20, 60, 90. You need `background`.', hi: '**Neeli tile** (`.tile`): zameen gehri neeli: 20, 60, 90. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  background: rgb(20 60 90);\\n}");', solution: `.tile {
  background: rgb(20 60 90);
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the ground is black, but only 40 percent solid. You need `background`.', hi: '**Dak ticket** (`.stamp`): zameen kaali, par sirf 40 percent thos. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  background: rgb(0 0 0 / 40%);\\n}");', solution: `.stamp {
  background: rgb(0 0 0 / 40%);
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the ground is a pink, half solid, written in the old way with commas: 255, 0, 80.', hi: '**Badge** (`.badge`): zameen pink, aadhi thos, purane comma tareeke se: 255, 0, 80.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  background: rgba(255, 0, 80, 0.5);\\n}");', solution: `.badge {
  background: rgba(255, 0, 80, 0.5);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the letters are a dark wine red: 120, 0, 60.', hi: '**Daraaz** (`.drawer`): akshar gehre wine laal: 120, 0, 60.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  color: rgb(120 0 60);\\n}");', solution: `.drawer {
  color: rgb(120 0 60);
}`, hint: { en: 'You need `color`.', hi: 'Isme `color` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The postcard** (`.postcard`): the ground is black, but only 40 percent solid.', hi: '**Khaali jagah bharo.** **Postcard** (`.postcard`): zameen kaali, par sirf 40 percent thos.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: `.postcard {
  ___: rgb(0 0 0 / 40%);
}`, test: 'return sheet(".postcard {\\n  background: rgb(0 0 0 / 40%);\\n}");', solution: `.postcard {
  background: rgb(0 0 0 / 40%);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The tray** (`.tray`): the ground is a pink, half solid, written in the old way with commas: 255, 0, 80.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tray** (`.tray`): zameen pink, aadhi thos, purane comma tareeke se: 255, 0, 80.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: `.tray {
  bacground: rgba(255, 0, 80, 0.5);
}`, test: 'return sheet(".tray {\\n  background: rgba(255, 0, 80, 0.5);\\n}");', solution: `.tray {
  background: rgba(255, 0, 80, 0.5);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The window (\`.window\`): the ground is a pink, half solid, written in the old way with commas: 255, 0, 80
- The crate (\`.crate\`): the ground is black, but only 40 percent solid`, hi: `**Do ek saath.**

- Khidki (\`.window\`): zameen pink, aadhi thos, purane comma tareeke se: 255, 0, 80
- Peti (\`.crate\`): zameen kaali, par sirf 40 percent thos` }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="window">Moon, almost full</div>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".window {\\n  background: rgba(255, 0, 80, 0.5);\\n}\\n.crate {\\n  background: rgb(0 0 0 / 40%);\\n}");', solution: `.window {
  background: rgba(255, 0, 80, 0.5);
}
.crate {
  background: rgb(0 0 0 / 40%);
}` } },
    { quiz: [{ q: { en: 'Red, green and blue are all 128. What colour is it?', hi: 'Red, green, blue teeno 128. Kaunsa rang?' }, options: [{ en: 'grey', hi: 'grey' }, { en: 'brown', hi: 'bhoora' }, { en: 'white', hi: 'safed' }], answer: 0, why: { en: 'Three equal numbers are always a grey, from black (0) to white (255).', hi: 'Teen barabar number hamesha grey, kaale (0) se safed (255) tak.' } }] },
  ],
};
