export default {
  id: 'flex-along',
  title: { en: 'Along the line: justify-content', hi: 'Line ke saath: justify-content' },
  blocks: [
    { en: 'What happens with free room in the direction of the line?', hi: 'Line ki disha mein khaali jagah ka kya ho?' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  display: flex;
  gap: 8px;
  justify-content: flex-start;
}
.two {
  display: flex;
  gap: 8px;
  justify-content: center;
}
.three {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}
.four { display: flex; justify-content: space-between; }
.five { display: flex; justify-content: space-around; }
.six { display: flex; justify-content: space-evenly; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .days { padding: 10px; background: #e3ecfa; border-radius: 14px; }
  .days b { padding: 12px 16px; background: #1d6fd1; color: white; border-radius: 10px; }
}
</style>
<main class="show">
<section>
  <code>display: flex; gap: 8px; justify-content: flex-start</code>
  <div class="days one"><b>Mon</b><b>Tue</b><b>Wed</b></div>
</section>
<section>
  <code>display: flex; gap: 8px; justify-content: center</code>
  <div class="days two"><b>Mon</b><b>Tue</b><b>Wed</b></div>
</section>
<section>
  <code>display: flex; gap: 8px; justify-content: flex-end</code>
  <div class="days three"><b>Mon</b><b>Tue</b><b>Wed</b></div>
</section>
<section>
  <code>display: flex; justify-content: space-between</code>
  <div class="days four"><b>Mon</b><b>Tue</b><b>Wed</b></div>
</section>
<section>
  <code>display: flex; justify-content: space-around</code>
  <div class="days five"><b>Mon</b><b>Tue</b><b>Wed</b></div>
</section>
<section>
  <code>display: flex; justify-content: space-evenly</code>
  <div class="days six"><b>Mon</b><b>Tue</b><b>Wed</b></div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`display: flex; gap: 8px; justify-content: flex-start\` | they stand at the start, with 8 pixels between them |
| \`display: flex; gap: 8px; justify-content: center\` | they stand in the middle, with 8 pixels between them |
| \`display: flex; gap: 8px; justify-content: flex-end\` | they stand at the end, with 8 pixels between them |
| \`display: flex; justify-content: space-between\` | the outer ones touch the edges, equal gaps between |
| \`display: flex; justify-content: space-around\` | each has the same air on both sides, so at the edges it is half as much |
| \`display: flex; justify-content: space-evenly\` | all gaps are equal, also those at the edges |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`display: flex; gap: 8px; justify-content: flex-start\` | shuruaat mein, beech mein 8 pixel |
| \`display: flex; gap: 8px; justify-content: center\` | beech mein, 8 pixel doori |
| \`display: flex; gap: 8px; justify-content: flex-end\` | ant mein, 8 pixel doori |
| \`display: flex; justify-content: space-between\` | bahar wale kinare par, beech mein barabar jagah |
| \`display: flex; justify-content: space-around\` | har ek ke dono taraf barabar hawa, kinare par aadhi |
| \`display: flex; justify-content: space-evenly\` | saari jagah barabar, kinare wali bhi |` },
    { quiz: [{ q: { en: 'What does `display: flex; justify-content: space-around` do?', hi: '`display: flex; justify-content: space-around` kya karta hai?' }, options: [{ en: 'They stand at the start, with 8 pixels between them', hi: 'Shuruaat mein, beech mein 8 pixel' }, { en: 'They stand in the middle, with 8 pixels between them', hi: 'Beech mein, 8 pixel doori' }, { en: 'Each has the same air on both sides, so at the edges it is half as much', hi: 'Har ek ke dono taraf barabar hawa, kinare par aadhi' }, { en: 'All gaps are equal, also those at the edges', hi: 'Saari jagah barabar, kinare wali bhi' }], answer: 2, why: { en: '`display: flex; justify-content: space-around`: each has the same air on both sides, so at the edges it is half as much.', hi: '`display: flex; justify-content: space-around`: har ek ke dono taraf barabar hawa, kinare par aadhi.' } }, { q: { en: 'Which line do you need for this: they stand at the start, with 8 pixels between them?', hi: 'Iske liye kaunsi line: shuruaat mein, beech mein 8 pixel?' }, options: ['display: flex; gap: 8px; justify-content: flex-end', 'display: flex; justify-content: space-between', 'display: flex; gap: 8px; justify-content: flex-start', 'display: flex; gap: 8px; justify-content: center'], answer: 2, why: { en: '`display: flex; gap: 8px; justify-content: flex-start` is the one. They stand at the start, with 8 pixels between them.', hi: '`display: flex; gap: 8px; justify-content: flex-start` sahi hai. Shuruaat mein, beech mein 8 pixel.' } }] },
    { exercise: { task: { en: '**The drinks** (`.drinks`): they stand at the start, with 8 pixels between them. You need `display`, `gap`, `justify-content`.', hi: '**Drinks** (`.drinks`): shuruaat mein, beech mein 8 pixel. Isme `display`, `gap`, `justify-content` lagega.' }, html: `<style data-cs>
@layer base {
  .drinks { padding: 10px; background: #f8e7d2; border-radius: 14px; }
  .drinks b { padding: 12px 16px; background: #a8480f; color: white; border-radius: 10px; }
}
</style>
<div class="drinks"><b>Tea</b><b>Lassi</b><b>Coffee</b></div>`, starter: '', test: 'return sheet(".drinks {\\n  display: flex;\\n  gap: 8px;\\n  justify-content: flex-start;\\n}");', solution: `.drinks {
  display: flex;
  gap: 8px;
  justify-content: flex-start;
}` } },
    { exercise: { task: { en: '**The stops of the bus** (`.stops`): they stand in the middle, with 8 pixels between them. You need `display`, `gap`, `justify-content`.', hi: '**Bus ke stops** (`.stops`): beech mein, 8 pixel doori. Isme `display`, `gap`, `justify-content` lagega.' }, html: `<style data-cs>
@layer base {
  .stops { padding: 10px; background: #dcf1e6; border-radius: 14px; }
  .stops b { padding: 12px 16px; background: #14764c; color: white; border-radius: 10px; }
}
</style>
<div class="stops"><b>Market</b><b>School</b><b>River</b></div>`, starter: '', test: 'return sheet(".stops {\\n  display: flex;\\n  gap: 8px;\\n  justify-content: center;\\n}");', solution: `.stops {
  display: flex;
  gap: 8px;
  justify-content: center;
}` } },
    { exercise: { task: { en: '**The team** (`.team`): they stand at the end, with 8 pixels between them. You need `display`, `gap`, `justify-content`.', hi: '**Team** (`.team`): ant mein, 8 pixel doori. Isme `display`, `gap`, `justify-content` lagega.' }, html: `<style data-cs>
@layer base {
  .team { padding: 10px; background: #ebe3fc; border-radius: 14px; }
  .team b { padding: 12px 16px; background: #6638d6; color: white; border-radius: 10px; }
}
</style>
<div class="team"><b>Asha</b><b>Omar</b><b>Ira</b></div>`, starter: '', test: 'return sheet(".team {\\n  display: flex;\\n  gap: 8px;\\n  justify-content: flex-end;\\n}");', solution: `.team {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}` } },
    { exercise: { task: { en: '**The row of tools** (`.tools`): the outer ones touch the edges, equal gaps between.', hi: '**Tools ki line** (`.tools`): bahar wale kinare par, beech mein barabar jagah.' }, html: `<style data-cs>
@layer base {
  .tools { padding: 10px; background: #e6e9ee; border-radius: 14px; }
  .tools b { padding: 12px 16px; background: #37475c; color: white; border-radius: 10px; }
}
</style>
<div class="tools"><b>Saw</b><b>Hammer</b><b>Glue</b></div>`, starter: '', test: 'return sheet(".tools {\\n  display: flex;\\n  justify-content: space-between;\\n}");', solution: `.tools {
  display: flex;
  justify-content: space-between;
}`, hint: { en: 'You need `display`, `justify-content`.', hi: 'Isme `display`, `justify-content` lagega.' } } },
    { exercise: { task: { en: '**The row of fruit** (`.fruits`): each has the same air on both sides, so at the edges it is half as much.', hi: '**Phalon ki line** (`.fruits`): har ek ke dono taraf barabar hawa, kinare par aadhi.' }, html: `<style data-cs>
@layer base {
  .fruits { padding: 10px; background: #fde2ea; border-radius: 14px; }
  .fruits b { padding: 12px 16px; background: #c02358; color: white; border-radius: 10px; }
}
</style>
<div class="fruits"><b>Fig</b><b>Mango</b><b>Plum</b></div>`, starter: '', test: 'return sheet(".fruits {\\n  display: flex;\\n  justify-content: space-around;\\n}");', solution: `.fruits {
  display: flex;
  justify-content: space-around;
}`, hint: { en: 'You need `display`, `justify-content`.', hi: 'Isme `display`, `justify-content` lagega.' } } },
    { exercise: { task: { en: '**The rooms** (`.rooms`): all gaps are equal, also those at the edges.', hi: '**Kamre** (`.rooms`): saari jagah barabar, kinare wali bhi.' }, html: `<style data-cs>
@layer base {
  .rooms { padding: 10px; background: #fff0c4; border-radius: 14px; }
  .rooms b { padding: 12px 16px; background: #8a6200; color: white; border-radius: 10px; }
}
</style>
<div class="rooms"><b>Lotus</b><b>Rose</b><b>Jasmine</b></div>`, starter: '', test: 'return sheet(".rooms {\\n  display: flex;\\n  justify-content: space-evenly;\\n}");', solution: `.rooms {
  display: flex;
  justify-content: space-evenly;
}`, hint: { en: 'You need `display`, `justify-content`.', hi: 'Isme `display`, `justify-content` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The songs** (`.songs`): all gaps are equal, also those at the edges.', hi: '**Khaali jagah bharo.** **Gaane** (`.songs`): saari jagah barabar, kinare wali bhi.' }, html: `<style data-cs>
@layer base {
  .songs { padding: 10px; background: #d9eff3; border-radius: 14px; }
  .songs b { padding: 12px 16px; background: #0a6b7d; color: white; border-radius: 10px; }
}
</style>
<div class="songs"><b>Rain</b><b>Lift</b><b>Moon</b></div>`, starter: `.songs {
  display: flex;
  justify-content: ___;
}`, test: 'return sheet(".songs {\\n  display: flex;\\n  justify-content: space-evenly;\\n}");', solution: `.songs {
  display: flex;
  justify-content: space-evenly;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The row of days** (`.days`): each has the same air on both sides, so at the edges it is half as much.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Dino ki line** (`.days`): har ek ke dono taraf barabar hawa, kinare par aadhi.' }, html: `<style data-cs>
@layer base {
  .days { padding: 10px; background: #e3ecfa; border-radius: 14px; }
  .days b { padding: 12px 16px; background: #1d6fd1; color: white; border-radius: 10px; }
}
</style>
<div class="days"><b>Mon</b><b>Tue</b><b>Wed</b></div>`, starter: `.days {
  display: flex;
  justify-content: "space-around";
}`, test: 'return sheet(".days {\\n  display: flex;\\n  justify-content: space-around;\\n}");', solution: `.days {
  display: flex;
  justify-content: space-around;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The drinks (\`.drinks\`): they stand in the middle, with 8 pixels between them
- The stops of the bus (\`.stops\`): they stand at the start, with 8 pixels between them`, hi: `**Do ek saath.**

- Drinks (\`.drinks\`): beech mein, 8 pixel doori
- Bus ke stops (\`.stops\`): shuruaat mein, beech mein 8 pixel` }, html: `<style data-cs>
@layer base {
  .drinks { padding: 10px; background: #f8e7d2; border-radius: 14px; }
  .drinks b { padding: 12px 16px; background: #a8480f; color: white; border-radius: 10px; }
  .stops { padding: 10px; background: #dcf1e6; border-radius: 14px; }
  .stops b { padding: 12px 16px; background: #14764c; color: white; border-radius: 10px; }
}
</style>
<div class="drinks"><b>Tea</b><b>Lassi</b><b>Coffee</b></div>
<div class="stops"><b>Market</b><b>School</b><b>River</b></div>`, starter: '', test: 'return sheet(".drinks {\\n  display: flex;\\n  gap: 8px;\\n  justify-content: center;\\n}\\n.stops {\\n  display: flex;\\n  gap: 8px;\\n  justify-content: flex-start;\\n}");', solution: `.drinks {
  display: flex;
  gap: 8px;
  justify-content: center;
}
.stops {
  display: flex;
  gap: 8px;
  justify-content: flex-start;
}` } },
  ],
};
