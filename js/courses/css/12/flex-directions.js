export default {
  id: 'flex-directions',
  title: { en: 'Row, column and backwards', hi: 'Row, column aur ulta' },
  blocks: [
    { en: '`flex-direction: column` turns the main axis: now the children stand below each other, and `justify-content` works **from top to bottom**.', hi: '`flex-direction: column` main axis ghuma deta hai: ab bachche ek ke neeche ek, aur `justify-content` **upar se neeche** kaam karta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.two {
  display: flex;
  flex-direction: row-reverse;
  gap: 10px;
}
.three {
  display: flex;
  flex-direction: column-reverse;
  gap: 6px;
}
.four {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.five {
  display: flex;
  flex-direction: column;
  height: 260px;
  justify-content: space-between;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .fruits { padding: 10px; background: #fde2ea; border-radius: 14px; }
  .fruits b { padding: 12px 16px; background: #c02358; color: white; border-radius: 10px; }
}
</style>
<main class="show">
<section>
  <code>display: flex; flex-direction: column; gap: 10px</code>
  <div class="fruits one"><b>Fig</b><b>Mango</b><b>Plum</b></div>
</section>
<section>
  <code>display: flex; flex-direction: row-reverse; gap: 10px</code>
  <div class="fruits two"><b>Fig</b><b>Mango</b><b>Plum</b></div>
</section>
<section>
  <code>display: flex; flex-direction: column-reverse; gap: 6px</code>
  <div class="fruits three"><b>Fig</b><b>Mango</b><b>Plum</b></div>
</section>
<section>
  <code>display: flex; flex-direction: column; align-items: center; gap: 8px</code>
  <div class="fruits four"><b>Fig</b><b>Mango</b><b>Plum</b></div>
</section>
<section>
  <code>display: flex; flex-direction: column; height: 260px; justify-content: space-between</code>
  <div class="fruits five"><b>Fig</b><b>Mango</b><b>Plum</b></div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`display: flex; flex-direction: column; gap: 10px\` | they stand below each other, 10 pixels apart |
| \`display: flex; flex-direction: row-reverse; gap: 10px\` | they stand in a row, in the opposite order, 10 pixels apart |
| \`display: flex; flex-direction: column-reverse; gap: 6px\` | they stand below each other, the last one at the top, 6 pixels apart |
| \`display: flex; flex-direction: column; align-items: center; gap: 8px\` | they stand below each other in the middle, 8 pixels apart |
| \`display: flex; flex-direction: column; height: 260px; justify-content: space-between\` | in a column 260 pixels high: first at the top, last at the bottom, the rest between |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`display: flex; flex-direction: column; gap: 10px\` | ek ke neeche ek, 10 pixel doori |
| \`display: flex; flex-direction: row-reverse; gap: 10px\` | line mein, ulte order mein, 10 pixel doori |
| \`display: flex; flex-direction: column-reverse; gap: 6px\` | ek ke neeche ek, aakhri sabse upar, 6 pixel doori |
| \`display: flex; flex-direction: column; align-items: center; gap: 8px\` | beech mein ek ke neeche ek, 8 pixel doori |
| \`display: flex; flex-direction: column; height: 260px; justify-content: space-between\` | 260 pixel oonchi column: pehla upar, aakhri neeche, baaki beech |` },
    { quiz: [{ q: { en: 'What does `display: flex; flex-direction: column; align-items: center; gap: 8px` do?', hi: '`display: flex; flex-direction: column; align-items: center; gap: 8px` kya karta hai?' }, options: [{ en: 'They stand in a row, in the opposite order, 10 pixels apart', hi: 'Line mein, ulte order mein, 10 pixel doori' }, { en: 'They stand below each other in the middle, 8 pixels apart', hi: 'Beech mein ek ke neeche ek, 8 pixel doori' }, { en: 'In a column 260 pixels high: first at the top, last at the bottom, the rest between', hi: '260 pixel oonchi column: pehla upar, aakhri neeche, baaki beech' }, { en: 'They stand below each other, 10 pixels apart', hi: 'Ek ke neeche ek, 10 pixel doori' }], answer: 1, why: { en: '`display: flex; flex-direction: column; align-items: center; gap: 8px`: they stand below each other in the middle, 8 pixels apart.', hi: '`display: flex; flex-direction: column; align-items: center; gap: 8px`: beech mein ek ke neeche ek, 8 pixel doori.' } }, { q: { en: 'Which line do you need for this: they stand below each other, 10 pixels apart?', hi: 'Iske liye kaunsi line: ek ke neeche ek, 10 pixel doori?' }, options: ['display: flex; flex-direction: column; align-items: center; gap: 8px', 'display: flex; flex-direction: column; gap: 10px', 'display: flex; flex-direction: row-reverse; gap: 10px', 'display: flex; flex-direction: column-reverse; gap: 6px'], answer: 1, why: { en: '`display: flex; flex-direction: column; gap: 10px` is the one. They stand below each other, 10 pixels apart.', hi: '`display: flex; flex-direction: column; gap: 10px` sahi hai. Ek ke neeche ek, 10 pixel doori.' } }] },
    { exercise: { task: { en: '**The rooms** (`.rooms`): they stand below each other, 10 pixels apart. You need `display`, `flex-direction`, `gap`.', hi: '**Kamre** (`.rooms`): ek ke neeche ek, 10 pixel doori. Isme `display`, `flex-direction`, `gap` lagega.' }, html: `<style data-cs>
@layer base {
  .rooms { padding: 10px; background: #fff0c4; border-radius: 14px; }
  .rooms b { padding: 12px 16px; background: #8a6200; color: white; border-radius: 10px; }
}
</style>
<div class="rooms"><b>Lotus</b><b>Rose</b><b>Jasmine</b></div>`, starter: '', test: 'return sheet(".rooms {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 10px;\\n}");', solution: `.rooms {
  display: flex;
  flex-direction: column;
  gap: 10px;
}` } },
    { exercise: { task: { en: '**The songs** (`.songs`): they stand in a row, in the opposite order, 10 pixels apart. You need `display`, `flex-direction`, `gap`.', hi: '**Gaane** (`.songs`): line mein, ulte order mein, 10 pixel doori. Isme `display`, `flex-direction`, `gap` lagega.' }, html: `<style data-cs>
@layer base {
  .songs { padding: 10px; background: #d9eff3; border-radius: 14px; }
  .songs b { padding: 12px 16px; background: #0a6b7d; color: white; border-radius: 10px; }
}
</style>
<div class="songs"><b>Rain</b><b>Lift</b><b>Moon</b></div>`, starter: '', test: 'return sheet(".songs {\\n  display: flex;\\n  flex-direction: row-reverse;\\n  gap: 10px;\\n}");', solution: `.songs {
  display: flex;
  flex-direction: row-reverse;
  gap: 10px;
}` } },
    { exercise: { task: { en: '**The row of days** (`.days`): they stand below each other, the last one at the top, 6 pixels apart. You need `display`, `flex-direction`, `gap`.', hi: '**Dino ki line** (`.days`): ek ke neeche ek, aakhri sabse upar, 6 pixel doori. Isme `display`, `flex-direction`, `gap` lagega.' }, html: `<style data-cs>
@layer base {
  .days { padding: 10px; background: #e3ecfa; border-radius: 14px; }
  .days b { padding: 12px 16px; background: #1d6fd1; color: white; border-radius: 10px; }
}
</style>
<div class="days"><b>Mon</b><b>Tue</b><b>Wed</b></div>`, starter: '', test: 'return sheet(".days {\\n  display: flex;\\n  flex-direction: column-reverse;\\n  gap: 6px;\\n}");', solution: `.days {
  display: flex;
  flex-direction: column-reverse;
  gap: 6px;
}` } },
    { exercise: { task: { en: '**The drinks** (`.drinks`): they stand below each other in the middle, 8 pixels apart.', hi: '**Drinks** (`.drinks`): beech mein ek ke neeche ek, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .drinks { padding: 10px; background: #f8e7d2; border-radius: 14px; }
  .drinks b { padding: 12px 16px; background: #a8480f; color: white; border-radius: 10px; }
}
</style>
<div class="drinks"><b>Tea</b><b>Lassi</b><b>Coffee</b></div>`, starter: '', test: 'return sheet(".drinks {\\n  display: flex;\\n  flex-direction: column;\\n  align-items: center;\\n  gap: 8px;\\n}");', solution: `.drinks {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}`, hint: { en: 'You need `display`, `flex-direction`, `align-items`, `gap`.', hi: 'Isme `display`, `flex-direction`, `align-items`, `gap` lagega.' } } },
    { exercise: { task: { en: '**The stops of the bus** (`.stops`): in a column 260 pixels high: first at the top, last at the bottom, the rest between.', hi: '**Bus ke stops** (`.stops`): 260 pixel oonchi column: pehla upar, aakhri neeche, baaki beech.' }, html: `<style data-cs>
@layer base {
  .stops { padding: 10px; background: #dcf1e6; border-radius: 14px; }
  .stops b { padding: 12px 16px; background: #14764c; color: white; border-radius: 10px; }
}
</style>
<div class="stops"><b>Market</b><b>School</b><b>River</b></div>`, starter: '', test: 'return sheet(".stops {\\n  display: flex;\\n  flex-direction: column;\\n  height: 260px;\\n  justify-content: space-between;\\n}");', solution: `.stops {
  display: flex;
  flex-direction: column;
  height: 260px;
  justify-content: space-between;
}`, hint: { en: 'You need `display`, `flex-direction`, `height`, `justify-content`.', hi: 'Isme `display`, `flex-direction`, `height`, `justify-content` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The team** (`.team`): in a column 260 pixels high: first at the top, last at the bottom, the rest between.', hi: '**Khaali jagah bharo.** **Team** (`.team`): 260 pixel oonchi column: pehla upar, aakhri neeche, baaki beech.' }, html: `<style data-cs>
@layer base {
  .team { padding: 10px; background: #ebe3fc; border-radius: 14px; }
  .team b { padding: 12px 16px; background: #6638d6; color: white; border-radius: 10px; }
}
</style>
<div class="team"><b>Asha</b><b>Omar</b><b>Ira</b></div>`, starter: `.team {
  display: flex;
  flex-direction: column;
  height: 260px;
  justify-content: ___;
}`, test: 'return sheet(".team {\\n  display: flex;\\n  flex-direction: column;\\n  height: 260px;\\n  justify-content: space-between;\\n}");', solution: `.team {
  display: flex;
  flex-direction: column;
  height: 260px;
  justify-content: space-between;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The row of tools** (`.tools`): they stand below each other, 10 pixels apart.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tools ki line** (`.tools`): ek ke neeche ek, 10 pixel doori.' }, html: `<style data-cs>
@layer base {
  .tools { padding: 10px; background: #e6e9ee; border-radius: 14px; }
  .tools b { padding: 12px 16px; background: #37475c; color: white; border-radius: 10px; }
}
</style>
<div class="tools"><b>Saw</b><b>Hammer</b><b>Glue</b></div>`, starter: `.tools {
  display: flex;
  flex-direction: column;
  gaps: 10px;
}`, test: 'return sheet(".tools {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 10px;\\n}");', solution: `.tools {
  display: flex;
  flex-direction: column;
  gap: 10px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The row of fruit (\`.fruits\`): they stand below each other in the middle, 8 pixels apart
- The rooms (\`.rooms\`): they stand in a row, in the opposite order, 10 pixels apart`, hi: `**Do ek saath.**

- Phalon ki line (\`.fruits\`): beech mein ek ke neeche ek, 8 pixel doori
- Kamre (\`.rooms\`): line mein, ulte order mein, 10 pixel doori` }, html: `<style data-cs>
@layer base {
  .fruits { padding: 10px; background: #fde2ea; border-radius: 14px; }
  .fruits b { padding: 12px 16px; background: #c02358; color: white; border-radius: 10px; }
  .rooms { padding: 10px; background: #fff0c4; border-radius: 14px; }
  .rooms b { padding: 12px 16px; background: #8a6200; color: white; border-radius: 10px; }
}
</style>
<div class="fruits"><b>Fig</b><b>Mango</b><b>Plum</b></div>
<div class="rooms"><b>Lotus</b><b>Rose</b><b>Jasmine</b></div>`, starter: '', test: 'return sheet(".fruits {\\n  display: flex;\\n  flex-direction: column;\\n  align-items: center;\\n  gap: 8px;\\n}\\n.rooms {\\n  display: flex;\\n  flex-direction: row-reverse;\\n  gap: 10px;\\n}");', solution: `.fruits {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.rooms {
  display: flex;
  flex-direction: row-reverse;
  gap: 10px;
}` } },
    { warn: { en: '`row-reverse` and `order` change only the picture. The keyboard and screen readers still follow the HTML. If the order matters, change the HTML.', hi: '`row-reverse` aur `order` sirf dikhawat badalte hain. Keyboard aur screen reader HTML ka order maante hain. Order zaroori ho to HTML badlo.' } },
  ],
};
