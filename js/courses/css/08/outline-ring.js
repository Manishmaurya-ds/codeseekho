export default {
  id: 'outline-ring',
  title: { en: 'A ring outside the box: outline', hi: 'Box ke bahar ring: outline' },
  blocks: [
    { en: '`outline` looks like a border, but it takes **no room** and moves nothing. It is made for the focus ring, and it can stand away from the box with `outline-offset`.', hi: '`outline` border jaisa dikhta hai, par **jagah nahi** leta aur kuch nahi hilata. Focus ring ke liye bana, aur `outline-offset` se box se door khada ho sakta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { outline: 3px solid orange; }
.two { outline: 2px dashed teal; outline-offset: 6px; }
.three {
  outline: 4px double crimson;
  outline-offset: -10px;
}
.four {
  outline-style: solid;
  outline-width: 5px;
  outline-color: gold;
}
.five { outline: 10px solid rgb(0 0 0 / 15%); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .buy { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<main class="show">
<section>
  <code>outline: 3px solid orange</code>
  <button class="buy one">Buy now</button>
</section>
<section>
  <code>outline: 2px dashed teal; outline-offset: 6px</code>
  <button class="buy two">Buy now</button>
</section>
<section>
  <code>outline: 4px double crimson; outline-offset: -10px</code>
  <button class="buy three">Buy now</button>
</section>
<section>
  <code>outline-style: solid; outline-width: 5px; outline-color: gold</code>
  <button class="buy four">Buy now</button>
</section>
<section>
  <code>outline: 10px solid rgb(0 0 0 / 15%)</code>
  <button class="buy five">Buy now</button>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`outline: 3px solid orange\` | there is an \`orange\` ring of 3 pixels around it, nothing moves |
| \`outline: 2px dashed teal; outline-offset: 6px\` | a dashed \`teal\` ring of 2 pixels stands 6 pixels away |
| \`outline: 4px double crimson; outline-offset: -10px\` | a double \`crimson\` ring of 4 pixels lies 10 pixels **inside** |
| \`outline-style: solid; outline-width: 5px; outline-color: gold\` | a solid \`gold\` ring of 5 pixels, written as three properties |
| \`outline: 10px solid rgb(0 0 0 / 15%)\` | a wide, soft ring of 10 pixels in black with 15% lies around it |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`outline: 3px solid orange\` | charon taraf 3 pixel ki \`orange\` ring, kuch nahi hilta |
| \`outline: 2px dashed teal; outline-offset: 6px\` | 2 pixel ki dashed \`teal\` ring 6 pixel door |
| \`outline: 4px double crimson; outline-offset: -10px\` | 4 pixel ki double \`crimson\` ring 10 pixel **andar** |
| \`outline-style: solid; outline-width: 5px; outline-color: gold\` | 5 pixel ki thos \`gold\` ring, teen property mein |
| \`outline: 10px solid rgb(0 0 0 / 15%)\` | charon taraf 10 pixel ki chaudi, naram ring, kaala 15% |` },
    { tip: { en: `**New.** These browsers know it:

- \`outline\`: Chrome 94+, Firefox 88+, Safari 16.4+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`outline\`: Chrome 94+, Firefox 88+, Safari 16.4+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `outline: 3px solid orange` do?', hi: '`outline: 3px solid orange` kya karta hai?' }, options: [{ en: 'A dashed `teal` ring of 2 pixels stands 6 pixels away', hi: '2 pixel ki dashed `teal` ring 6 pixel door' }, { en: 'A double `crimson` ring of 4 pixels lies 10 pixels inside', hi: '4 pixel ki double `crimson` ring 10 pixel andar' }, { en: 'A solid `gold` ring of 5 pixels, written as three properties', hi: '5 pixel ki thos `gold` ring, teen property mein' }, { en: 'There is an `orange` ring of 3 pixels around it, nothing moves', hi: 'Charon taraf 3 pixel ki `orange` ring, kuch nahi hilta' }], answer: 3, why: { en: '`outline: 3px solid orange`: there is an `orange` ring of 3 pixels around it, nothing moves.', hi: '`outline: 3px solid orange`: charon taraf 3 pixel ki `orange` ring, kuch nahi hilta.' } }, { q: { en: 'Which line do you need for this: a dashed `teal` ring of 2 pixels stands 6 pixels away?', hi: 'Iske liye kaunsi line: 2 pixel ki dashed `teal` ring 6 pixel door?' }, options: ['outline: 4px double crimson; outline-offset: -10px', 'outline-style: solid; outline-width: 5px; outline-color: gold', 'outline: 10px solid rgb(0 0 0 / 15%)', 'outline: 2px dashed teal; outline-offset: 6px'], answer: 3, why: { en: '`outline: 2px dashed teal; outline-offset: 6px` is the one. A dashed `teal` ring of 2 pixels stands 6 pixels away.', hi: '`outline: 2px dashed teal; outline-offset: 6px` sahi hai. 2 pixel ki dashed `teal` ring 6 pixel door.' } }] },
    { exercise: { task: { en: '**The join button** (`.join`): there is an `orange` ring of 3 pixels around it, nothing moves. You need `outline`.', hi: '**Join button** (`.join`): charon taraf 3 pixel ki `orange` ring, kuch nahi hilta. Isme `outline` lagega.' }, html: `<style data-cs>
@layer base {
  .join { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 99px; background: #c02358; color: white; }
}
</style>
<button class="join">Join us</button>`, starter: '', test: 'return sheet(".join {\\n  outline: 3px solid orange;\\n}");', solution: `.join {
  outline: 3px solid orange;
}` } },
    { exercise: { task: { en: '**The send button** (`.send`): a dashed `teal` ring of 2 pixels stands 6 pixels away. You need `outline`, `outline-offset`.', hi: '**Send button** (`.send`): 2 pixel ki dashed `teal` ring 6 pixel door. Isme `outline`, `outline-offset` lagega.' }, html: `<style data-cs>
@layer base {
  .send { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 6px; background: #14764c; color: white; }
}
</style>
<button class="send">Send it</button>`, starter: '', test: 'return sheet(".send {\\n  outline: 2px dashed teal;\\n  outline-offset: 6px;\\n}");', solution: `.send {
  outline: 2px dashed teal;
  outline-offset: 6px;
}` } },
    { exercise: { task: { en: '**The booking button** (`.book`): a double `crimson` ring of 4 pixels lies 10 pixels **inside**. You need `outline`, `outline-offset`.', hi: '**Booking button** (`.book`): 4 pixel ki double `crimson` ring 10 pixel **andar**. Isme `outline`, `outline-offset` lagega.' }, html: `<style data-cs>
@layer base {
  .book { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 16px; background: #6638d6; color: white; }
}
</style>
<button class="book">Book a seat</button>`, starter: '', test: 'return sheet(".book {\\n  outline: 4px double crimson;\\n  outline-offset: -10px;\\n}");', solution: `.book {
  outline: 4px double crimson;
  outline-offset: -10px;
}` } },
    { exercise: { task: { en: '**The play button** (`.play`): a solid `gold` ring of 5 pixels, written as three properties.', hi: '**Play button** (`.play`): 5 pixel ki thos `gold` ring, teen property mein.' }, html: `<style data-cs>
@layer base {
  .play { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 99px; background: #101828; color: #ffd76a; }
}
</style>
<button class="play">Play</button>`, starter: '', test: 'return sheet(".play {\\n  outline-style: solid;\\n  outline-width: 5px;\\n  outline-color: gold;\\n}");', solution: `.play {
  outline-style: solid;
  outline-width: 5px;
  outline-color: gold;
}`, hint: { en: 'You need `outline-style`, `outline-width`, `outline-color`.', hi: 'Isme `outline-style`, `outline-width`, `outline-color` lagega.' } } },
    { exercise: { task: { en: '**The help button** (`.help`): a wide, soft ring of 10 pixels in black with 15% lies around it.', hi: '**Help button** (`.help`): charon taraf 10 pixel ki chaudi, naram ring, kaala 15%.' }, html: `<style data-cs>
@layer base {
  .help { font: 700 17px system-ui; padding: 14px 26px; border: 2px solid #a8480f; border-radius: 12px; background: white; color: #a8480f; }
}
</style>
<button class="help">Get help</button>`, starter: '', test: 'return sheet(".help {\\n  outline: 10px solid rgb(0 0 0 / 15%);\\n}");', solution: `.help {
  outline: 10px solid rgb(0 0 0 / 15%);
}`, hint: { en: 'You need `outline`.', hi: 'Isme `outline` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The gift box** (`.gift`): a double `crimson` ring of 4 pixels lies 10 pixels **inside**.', hi: '**Khaali jagah bharo.** **Gift box** (`.gift`): 4 pixel ki double `crimson` ring 10 pixel **andar**.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: `.gift {
  outline: 4px double crimson;
  outline-offset: ___;
}`, test: 'return sheet(".gift {\\n  outline: 4px double crimson;\\n  outline-offset: -10px;\\n}");', solution: `.gift {
  outline: 4px double crimson;
  outline-offset: -10px;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The ticket** (`.ticket`): there is an `orange` ring of 3 pixels around it, nothing moves.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Ticket** (`.ticket`): charon taraf 3 pixel ki `orange` ring, kuch nahi hilta.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: `.ticket {
  outline: 3px solid orange;`, test: 'return sheet(".ticket {\\n  outline: 3px solid orange;\\n}");', solution: `.ticket {
  outline: 3px solid orange;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The blue tile (\`.tile\`): there is an \`orange\` ring of 3 pixels around it, nothing moves
- The stamp (\`.stamp\`): a solid \`gold\` ring of 5 pixels, written as three properties`, hi: `**Do ek saath.**

- Neeli tile (\`.tile\`): charon taraf 3 pixel ki \`orange\` ring, kuch nahi hilta
- Dak ticket (\`.stamp\`): 5 pixel ki thos \`gold\` ring, teen property mein` }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".tile {\\n  outline: 3px solid orange;\\n}\\n.stamp {\\n  outline-style: solid;\\n  outline-width: 5px;\\n  outline-color: gold;\\n}");', solution: `.tile {
  outline: 3px solid orange;
}
.stamp {
  outline-style: solid;
  outline-width: 5px;
  outline-color: gold;
}` } },
    { quiz: [{ q: { en: 'What is the difference between `border` and `outline`?', hi: '`border` aur `outline` mein fark?' }, options: [{ en: '`outline` can only be black', hi: '`outline` sirf kaala ho sakta hai' }, { en: '`outline` takes no room, so nothing jumps', hi: '`outline` jagah nahi leta, isliye kuch nahi uchhalta' }, { en: 'There is none', hi: 'Koi nahi' }], answer: 1, why: { en: 'That is why it is used for focus and hover.', hi: 'Isliye focus aur hover ke liye.' } }] },
  ],
};
