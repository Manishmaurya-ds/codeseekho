export default {
  id: 'flex-across',
  title: { en: 'Across the line: align-items', hi: 'Line ke aar-paar: align-items' },
  blocks: [
    { en: 'Without anything the children are stretched to the same height (`stretch`).', hi: 'Kuch na likho to bachche barabar oonche khinch jaate hain (`stretch`).' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: flex-start;
}
.two {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: center;
}
.three {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: flex-end;
}
.four {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: stretch;
}
.five { display: flex; gap: 8px; align-items: baseline; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .team { padding: 10px; background: #ebe3fc; border-radius: 14px; }
  .team b { padding: 12px 16px; background: #6638d6; color: white; border-radius: 10px; }
}
</style>
<main class="show">
<section>
  <code>display: flex; gap: 8px; height: 130px; align-items: flex-start</code>
  <div class="team one"><b>Asha</b><b>Omar</b><b>Ira</b></div>
</section>
<section>
  <code>display: flex; gap: 8px; height: 130px; align-items: center</code>
  <div class="team two"><b>Asha</b><b>Omar</b><b>Ira</b></div>
</section>
<section>
  <code>display: flex; gap: 8px; height: 130px; align-items: flex-end</code>
  <div class="team three"><b>Asha</b><b>Omar</b><b>Ira</b></div>
</section>
<section>
  <code>display: flex; gap: 8px; height: 130px; align-items: stretch</code>
  <div class="team four"><b>Asha</b><b>Omar</b><b>Ira</b></div>
</section>
<section>
  <code>display: flex; gap: 8px; align-items: baseline</code>
  <div class="team five"><b>Asha</b><b>Omar</b><b>Ira</b></div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`display: flex; gap: 8px; height: 130px; align-items: flex-start\` | in a row 130 pixels high they stand at the top, 8 pixels apart |
| \`display: flex; gap: 8px; height: 130px; align-items: center\` | in a row 130 pixels high they stand in the middle, 8 pixels apart |
| \`display: flex; gap: 8px; height: 130px; align-items: flex-end\` | in a row 130 pixels high they stand at the bottom, 8 pixels apart |
| \`display: flex; gap: 8px; height: 130px; align-items: stretch\` | in a row 130 pixels high they are all as high as the row, 8 pixels apart |
| \`display: flex; gap: 8px; align-items: baseline\` | their texts stand on one line, 8 pixels apart |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`display: flex; gap: 8px; height: 130px; align-items: flex-start\` | 130 pixel oonchi line mein upar, 8 pixel doori |
| \`display: flex; gap: 8px; height: 130px; align-items: center\` | 130 pixel oonchi line mein beech, 8 pixel doori |
| \`display: flex; gap: 8px; height: 130px; align-items: flex-end\` | 130 pixel oonchi line mein neeche, 8 pixel doori |
| \`display: flex; gap: 8px; height: 130px; align-items: stretch\` | 130 pixel oonchi line mein sab line jitne oonche, 8 pixel doori |
| \`display: flex; gap: 8px; align-items: baseline\` | unke text ek line par, 8 pixel doori |` },
    { quiz: [{ q: { en: 'What does `display: flex; gap: 8px; height: 130px; align-items: center` do?', hi: '`display: flex; gap: 8px; height: 130px; align-items: center` kya karta hai?' }, options: [{ en: 'In a row 130 pixels high they are all as high as the row, 8 pixels apart', hi: '130 pixel oonchi line mein sab line jitne oonche, 8 pixel doori' }, { en: 'Their texts stand on one line, 8 pixels apart', hi: 'Unke text ek line par, 8 pixel doori' }, { en: 'In a row 130 pixels high they stand in the middle, 8 pixels apart', hi: '130 pixel oonchi line mein beech, 8 pixel doori' }, { en: 'In a row 130 pixels high they stand at the bottom, 8 pixels apart', hi: '130 pixel oonchi line mein neeche, 8 pixel doori' }], answer: 2, why: { en: '`display: flex; gap: 8px; height: 130px; align-items: center`: in a row 130 pixels high they stand in the middle, 8 pixels apart.', hi: '`display: flex; gap: 8px; height: 130px; align-items: center`: 130 pixel oonchi line mein beech, 8 pixel doori.' } }, { q: { en: 'Which line do you need for this: their texts stand on one line, 8 pixels apart?', hi: 'Iske liye kaunsi line: unke text ek line par, 8 pixel doori?' }, options: ['display: flex; gap: 8px; height: 130px; align-items: center', 'display: flex; gap: 8px; height: 130px; align-items: flex-end', 'display: flex; gap: 8px; align-items: baseline', 'display: flex; gap: 8px; height: 130px; align-items: flex-start'], answer: 2, why: { en: '`display: flex; gap: 8px; align-items: baseline` is the one. Their texts stand on one line, 8 pixels apart.', hi: '`display: flex; gap: 8px; align-items: baseline` sahi hai. Unke text ek line par, 8 pixel doori.' } }] },
    { exercise: { task: { en: '**The row of tools** (`.tools`): in a row 130 pixels high they stand at the top, 8 pixels apart. You need `display`, `gap`, `height`, `align-items`.', hi: '**Tools ki line** (`.tools`): 130 pixel oonchi line mein upar, 8 pixel doori. Isme `display`, `gap`, `height`, `align-items` lagega.' }, html: `<style data-cs>
@layer base {
  .tools { padding: 10px; background: #e6e9ee; border-radius: 14px; }
  .tools b { padding: 12px 16px; background: #37475c; color: white; border-radius: 10px; }
}
</style>
<div class="tools"><b>Saw</b><b>Hammer</b><b>Glue</b></div>`, starter: '', test: 'return sheet(".tools {\\n  display: flex;\\n  gap: 8px;\\n  height: 130px;\\n  align-items: flex-start;\\n}");', solution: `.tools {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: flex-start;
}` } },
    { exercise: { task: { en: '**The row of fruit** (`.fruits`): in a row 130 pixels high they stand in the middle, 8 pixels apart. You need `display`, `gap`, `height`, `align-items`.', hi: '**Phalon ki line** (`.fruits`): 130 pixel oonchi line mein beech, 8 pixel doori. Isme `display`, `gap`, `height`, `align-items` lagega.' }, html: `<style data-cs>
@layer base {
  .fruits { padding: 10px; background: #fde2ea; border-radius: 14px; }
  .fruits b { padding: 12px 16px; background: #c02358; color: white; border-radius: 10px; }
}
</style>
<div class="fruits"><b>Fig</b><b>Mango</b><b>Plum</b></div>`, starter: '', test: 'return sheet(".fruits {\\n  display: flex;\\n  gap: 8px;\\n  height: 130px;\\n  align-items: center;\\n}");', solution: `.fruits {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: center;
}` } },
    { exercise: { task: { en: '**The rooms** (`.rooms`): in a row 130 pixels high they stand at the bottom, 8 pixels apart. You need `display`, `gap`, `height`, `align-items`.', hi: '**Kamre** (`.rooms`): 130 pixel oonchi line mein neeche, 8 pixel doori. Isme `display`, `gap`, `height`, `align-items` lagega.' }, html: `<style data-cs>
@layer base {
  .rooms { padding: 10px; background: #fff0c4; border-radius: 14px; }
  .rooms b { padding: 12px 16px; background: #8a6200; color: white; border-radius: 10px; }
}
</style>
<div class="rooms"><b>Lotus</b><b>Rose</b><b>Jasmine</b></div>`, starter: '', test: 'return sheet(".rooms {\\n  display: flex;\\n  gap: 8px;\\n  height: 130px;\\n  align-items: flex-end;\\n}");', solution: `.rooms {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: flex-end;
}` } },
    { exercise: { task: { en: '**The songs** (`.songs`): in a row 130 pixels high they are all as high as the row, 8 pixels apart.', hi: '**Gaane** (`.songs`): 130 pixel oonchi line mein sab line jitne oonche, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .songs { padding: 10px; background: #d9eff3; border-radius: 14px; }
  .songs b { padding: 12px 16px; background: #0a6b7d; color: white; border-radius: 10px; }
}
</style>
<div class="songs"><b>Rain</b><b>Lift</b><b>Moon</b></div>`, starter: '', test: 'return sheet(".songs {\\n  display: flex;\\n  gap: 8px;\\n  height: 130px;\\n  align-items: stretch;\\n}");', solution: `.songs {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: stretch;
}`, hint: { en: 'You need `display`, `gap`, `height`, `align-items`.', hi: 'Isme `display`, `gap`, `height`, `align-items` lagega.' } } },
    { exercise: { task: { en: '**The row of days** (`.days`): their texts stand on one line, 8 pixels apart.', hi: '**Dino ki line** (`.days`): unke text ek line par, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .days { padding: 10px; background: #e3ecfa; border-radius: 14px; }
  .days b { padding: 12px 16px; background: #1d6fd1; color: white; border-radius: 10px; }
}
</style>
<div class="days"><b>Mon</b><b>Tue</b><b>Wed</b></div>`, starter: '', test: 'return sheet(".days {\\n  display: flex;\\n  gap: 8px;\\n  align-items: baseline;\\n}");', solution: `.days {
  display: flex;
  gap: 8px;
  align-items: baseline;
}`, hint: { en: 'You need `display`, `gap`, `align-items`.', hi: 'Isme `display`, `gap`, `align-items` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The drinks** (`.drinks`): in a row 130 pixels high they stand in the middle, 8 pixels apart.', hi: '**Khaali jagah bharo.** **Drinks** (`.drinks`): 130 pixel oonchi line mein beech, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .drinks { padding: 10px; background: #f8e7d2; border-radius: 14px; }
  .drinks b { padding: 12px 16px; background: #a8480f; color: white; border-radius: 10px; }
}
</style>
<div class="drinks"><b>Tea</b><b>Lassi</b><b>Coffee</b></div>`, starter: `.drinks {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: ___;
}`, test: 'return sheet(".drinks {\\n  display: flex;\\n  gap: 8px;\\n  height: 130px;\\n  align-items: center;\\n}");', solution: `.drinks {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: center;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The stops of the bus** (`.stops`): in a row 130 pixels high they stand in the middle, 8 pixels apart.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Bus ke stops** (`.stops`): 130 pixel oonchi line mein beech, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .stops { padding: 10px; background: #dcf1e6; border-radius: 14px; }
  .stops b { padding: 12px 16px; background: #14764c; color: white; border-radius: 10px; }
}
</style>
<div class="stops"><b>Market</b><b>School</b><b>River</b></div>`, starter: `.stops {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: "center";
}`, test: 'return sheet(".stops {\\n  display: flex;\\n  gap: 8px;\\n  height: 130px;\\n  align-items: center;\\n}");', solution: `.stops {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: center;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The team (\`.team\`): in a row 130 pixels high they stand at the top, 8 pixels apart
- The row of tools (\`.tools\`): in a row 130 pixels high they are all as high as the row, 8 pixels apart`, hi: `**Do ek saath.**

- Team (\`.team\`): 130 pixel oonchi line mein upar, 8 pixel doori
- Tools ki line (\`.tools\`): 130 pixel oonchi line mein sab line jitne oonche, 8 pixel doori` }, html: `<style data-cs>
@layer base {
  .team { padding: 10px; background: #ebe3fc; border-radius: 14px; }
  .team b { padding: 12px 16px; background: #6638d6; color: white; border-radius: 10px; }
  .tools { padding: 10px; background: #e6e9ee; border-radius: 14px; }
  .tools b { padding: 12px 16px; background: #37475c; color: white; border-radius: 10px; }
}
</style>
<div class="team"><b>Asha</b><b>Omar</b><b>Ira</b></div>
<div class="tools"><b>Saw</b><b>Hammer</b><b>Glue</b></div>`, starter: '', test: 'return sheet(".team {\\n  display: flex;\\n  gap: 8px;\\n  height: 130px;\\n  align-items: flex-start;\\n}\\n.tools {\\n  display: flex;\\n  gap: 8px;\\n  height: 130px;\\n  align-items: stretch;\\n}");', solution: `.team {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: flex-start;
}
.tools {
  display: flex;
  gap: 8px;
  height: 130px;
  align-items: stretch;
}` } },
    { exercise: { task: { en: 'All stand at the top, only `.c` stands at the bottom: `align-self: flex-end`.', hi: 'Sab upar, sirf `.c` neeche: `align-self: flex-end`.' }, html: `<style data-cs>
@layer base {
  .row { background: #eef4ff; } .row b { padding: 8px; background: #ffcf5c; } .row .b { font-size: 40px; }
}
</style>
<div class="row"><b class="a">Small</b><b class="b">BIG</b><b class="c">Middle</b></div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  align-items: flex-start;\\n}\\n.c {\\n  align-self: flex-end;\\n}");', solution: `.row {
  display: flex;
  align-items: flex-start;
}
.c {
  align-self: flex-end;
}` } },
    { exercise: { task: { en: 'The small and the big words share one writing line (`baseline`), and `10px` lie between them.', hi: 'Chhote-bade shabd ek hi likhne ki line par (`baseline`), beech mein `10px`.' }, html: `<style data-cs>
@layer base {
  .row { background: #eef4ff; } .row b { padding: 8px; background: #ffcf5c; } .row .b { font-size: 40px; }
}
</style>
<div class="row"><b class="a">Small</b><b class="b">BIG</b><b class="c">Middle</b></div>`, starter: '', test: 'return sheet(".row {\\n  display: flex;\\n  align-items: baseline;\\n  gap: 10px;\\n}");', solution: `.row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}` } },
  ],
};
