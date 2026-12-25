export default {
  id: 'table-borders',
  title: { en: 'Tables: lines and widths', hi: 'Tables: lines aur chaudai' },
  blocks: [
    { en: 'Every cell has its own border, so there are double lines with gaps. `border-collapse: collapse` joins them. With `separate` you decide the gap: `border-spacing`. `table-layout: fixed` gives all columns the same width at once, without looking at the content.', hi: 'Har cell ka apna border, isliye double lines aur jagah. `border-collapse: collapse` unhe jodta hai. `separate` mein jagah tum tay karo: `border-spacing`. `table-layout: fixed` saare column ek jaise chaude, content dekhe bina.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { border-collapse: collapse; }
.two { border-collapse: separate; border-spacing: 10px; }
.three {
  border-collapse: separate;
  border-spacing: 0 14px;
}
.four { width: 100%; table-layout: fixed; }
.five { border-collapse: collapse; width: 100%; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .prices :is(th, td) { padding: 10px 16px; border: 1px solid #7b93b8; }
  .prices th { background: #dbe8fb; }
}
</style>
<main class="show">
<section>
  <code>border-collapse: collapse</code>
  <table class="prices one"><tr><th>Thing</th><th>Price</th></tr><tr><td>Cup</td><td>350</td></tr><tr><td>Lamp</td><td>1200</td></tr></table>
</section>
<section>
  <code>border-collapse: separate; border-spacing: 10px</code>
  <table class="prices two"><tr><th>Thing</th><th>Price</th></tr><tr><td>Cup</td><td>350</td></tr><tr><td>Lamp</td><td>1200</td></tr></table>
</section>
<section>
  <code>border-collapse: separate; border-spacing: 0 14px</code>
  <table class="prices three"><tr><th>Thing</th><th>Price</th></tr><tr><td>Cup</td><td>350</td></tr><tr><td>Lamp</td><td>1200</td></tr></table>
</section>
<section>
  <code>width: 100%; table-layout: fixed</code>
  <table class="prices four"><tr><th>Thing</th><th>Price</th></tr><tr><td>Cup</td><td>350</td></tr><tr><td>Lamp</td><td>1200</td></tr></table>
</section>
<section>
  <code>border-collapse: collapse; width: 100%</code>
  <table class="prices five"><tr><th>Thing</th><th>Price</th></tr><tr><td>Cup</td><td>350</td></tr><tr><td>Lamp</td><td>1200</td></tr></table>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`border-collapse: collapse\` | neighbours share one line |
| \`border-collapse: separate; border-spacing: 10px\` | every cell has its own lines, with gaps of 10 pixels |
| \`border-collapse: separate; border-spacing: 0 14px\` | gaps of 14 pixels only between the rows |
| \`width: 100%; table-layout: fixed\` | the table fills the width, all columns are equally wide |
| \`border-collapse: collapse; width: 100%\` | one line between neighbours, and the table fills the width |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`border-collapse: collapse\` | padosi ek line baant-te hain |
| \`border-collapse: separate; border-spacing: 10px\` | har cell ki apni lines, 10 pixel jagah |
| \`border-collapse: separate; border-spacing: 0 14px\` | sirf row ke beech 14 pixel jagah |
| \`width: 100%; table-layout: fixed\` | table poori chaudai, saare column barabar |
| \`border-collapse: collapse; width: 100%\` | padosiyon mein ek line, table poori chaudai |` },
    { quiz: [{ q: { en: 'What does `width: 100%; table-layout: fixed` do?', hi: '`width: 100%; table-layout: fixed` kya karta hai?' }, options: [{ en: 'The table fills the width, all columns are equally wide', hi: 'Table poori chaudai, saare column barabar' }, { en: 'Neighbours share one line', hi: 'Padosi ek line baant-te hain' }, { en: 'Gaps of 14 pixels only between the rows', hi: 'Sirf row ke beech 14 pixel jagah' }, { en: 'One line between neighbours, and the table fills the width', hi: 'Padosiyon mein ek line, table poori chaudai' }], answer: 0, why: { en: '`width: 100%; table-layout: fixed`: the table fills the width, all columns are equally wide.', hi: '`width: 100%; table-layout: fixed`: table poori chaudai, saare column barabar.' } }, { q: { en: 'Which line do you need for this: every cell has its own lines, with gaps of 10 pixels?', hi: 'Iske liye kaunsi line: har cell ki apni lines, 10 pixel jagah?' }, options: ['border-collapse: separate; border-spacing: 10px', 'width: 100%; table-layout: fixed', 'border-collapse: collapse', 'border-collapse: separate; border-spacing: 0 14px'], answer: 0, why: { en: '`border-collapse: separate; border-spacing: 10px` is the one. Every cell has its own lines, with gaps of 10 pixels.', hi: '`border-collapse: separate; border-spacing: 10px` sahi hai. Har cell ki apni lines, 10 pixel jagah.' } }] },
    { exercise: { task: { en: '**The table of times** (`.times`): neighbours share one line. You need `border-collapse`.', hi: '**Time table** (`.times`): padosi ek line baant-te hain. Isme `border-collapse` lagega.' }, html: `<style data-cs>
@layer base {
  .times :is(th, td) { padding: 10px 16px; border: 1px solid #6fae8b; }
  .times th { background: #dcf1e6; }
}
</style>
<table class="times"><tr><th>Stop</th><th>Time</th></tr><tr><td>Market</td><td>7:10</td></tr><tr><td>River</td><td>7:25</td></tr></table>`, starter: '', test: 'return sheet(".times {\\n  border-collapse: collapse;\\n}");', solution: `.times {
  border-collapse: collapse;
}` } },
    { exercise: { task: { en: '**The table of marks** (`.marks`): every cell has its own lines, with gaps of 10 pixels. You need `border-collapse`, `border-spacing`.', hi: '**Marks ki table** (`.marks`): har cell ki apni lines, 10 pixel jagah. Isme `border-collapse`, `border-spacing` lagega.' }, html: `<style data-cs>
@layer base {
  .marks :is(th, td) { padding: 10px 16px; border: 1px solid #b08fd8; }
  .marks th { background: #ebe3fc; }
}
</style>
<table class="marks"><tr><th>Name</th><th>Marks</th></tr><tr><td>Asha</td><td>92</td></tr><tr><td>Omar</td><td>78</td></tr></table>`, starter: '', test: 'return sheet(".marks {\\n  border-collapse: separate;\\n  border-spacing: 10px;\\n}");', solution: `.marks {
  border-collapse: separate;
  border-spacing: 10px;
}` } },
    { exercise: { task: { en: '**The table of tides** (`.tides`): gaps of 14 pixels only between the rows. You need `border-collapse`, `border-spacing`.', hi: '**Tides ki table** (`.tides`): sirf row ke beech 14 pixel jagah. Isme `border-collapse`, `border-spacing` lagega.' }, html: `<style data-cs>
@layer base {
  .tides :is(th, td) { padding: 10px 16px; border: 1px solid #5aa3b5; }
  .tides th { background: #d9eff3; }
}
</style>
<table class="tides"><tr><th>High</th><th>Low</th></tr><tr><td>5:40</td><td>11:50</td></tr><tr><td>18:02</td><td>23:59</td></tr></table>`, starter: '', test: 'return sheet(".tides {\\n  border-collapse: separate;\\n  border-spacing: 0 14px;\\n}");', solution: `.tides {
  border-collapse: separate;
  border-spacing: 0 14px;
}` } },
    { exercise: { task: { en: '**The price table** (`.prices`): the table fills the width, all columns are equally wide.', hi: '**Daam ki table** (`.prices`): table poori chaudai, saare column barabar.' }, html: `<style data-cs>
@layer base {
  .prices :is(th, td) { padding: 10px 16px; border: 1px solid #7b93b8; }
  .prices th { background: #dbe8fb; }
}
</style>
<table class="prices"><tr><th>Thing</th><th>Price</th></tr><tr><td>Cup</td><td>350</td></tr><tr><td>Lamp</td><td>1200</td></tr></table>`, starter: '', test: 'return sheet(".prices {\\n  width: 100%;\\n  table-layout: fixed;\\n}");', solution: `.prices {
  width: 100%;
  table-layout: fixed;
}`, hint: { en: 'You need `width`, `table-layout`.', hi: 'Isme `width`, `table-layout` lagega.' } } },
    { exercise: { task: { en: '**The table of times** (`.times`): one line between neighbours, and the table fills the width.', hi: '**Time table** (`.times`): padosiyon mein ek line, table poori chaudai.' }, html: `<style data-cs>
@layer base {
  .times :is(th, td) { padding: 10px 16px; border: 1px solid #6fae8b; }
  .times th { background: #dcf1e6; }
}
</style>
<table class="times"><tr><th>Stop</th><th>Time</th></tr><tr><td>Market</td><td>7:10</td></tr><tr><td>River</td><td>7:25</td></tr></table>`, starter: '', test: 'return sheet(".times {\\n  border-collapse: collapse;\\n  width: 100%;\\n}");', solution: `.times {
  border-collapse: collapse;
  width: 100%;
}`, hint: { en: 'You need `border-collapse`, `width`.', hi: 'Isme `border-collapse`, `width` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The table of marks** (`.marks`): the table fills the width, all columns are equally wide.', hi: '**Khaali jagah bharo.** **Marks ki table** (`.marks`): table poori chaudai, saare column barabar.' }, html: `<style data-cs>
@layer base {
  .marks :is(th, td) { padding: 10px 16px; border: 1px solid #b08fd8; }
  .marks th { background: #ebe3fc; }
}
</style>
<table class="marks"><tr><th>Name</th><th>Marks</th></tr><tr><td>Asha</td><td>92</td></tr><tr><td>Omar</td><td>78</td></tr></table>`, starter: `.marks {
  width: 100%;
  ___: fixed;
}`, test: 'return sheet(".marks {\\n  width: 100%;\\n  table-layout: fixed;\\n}");', solution: `.marks {
  width: 100%;
  table-layout: fixed;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The price table** (`.prices`): gaps of 14 pixels only between the rows.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Daam ki table** (`.prices`): sirf row ke beech 14 pixel jagah.' }, html: `<style data-cs>
@layer base {
  .prices :is(th, td) { padding: 10px 16px; border: 1px solid #7b93b8; }
  .prices th { background: #dbe8fb; }
}
</style>
<table class="prices"><tr><th>Thing</th><th>Price</th></tr><tr><td>Cup</td><td>350</td></tr><tr><td>Lamp</td><td>1200</td></tr></table>`, starter: `.prices {
  border-collapse: separate;
  borer-spacing: 0 14px;
}`, test: 'return sheet(".prices {\\n  border-collapse: separate;\\n  border-spacing: 0 14px;\\n}");', solution: `.prices {
  border-collapse: separate;
  border-spacing: 0 14px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The table of times (\`.times\`): the table fills the width, all columns are equally wide
- The table of marks (\`.marks\`): neighbours share one line`, hi: `**Do ek saath.**

- Time table (\`.times\`): table poori chaudai, saare column barabar
- Marks ki table (\`.marks\`): padosi ek line baant-te hain` }, html: `<style data-cs>
@layer base {
  .times :is(th, td) { padding: 10px 16px; border: 1px solid #6fae8b; }
  .times th { background: #dcf1e6; }
  .marks :is(th, td) { padding: 10px 16px; border: 1px solid #b08fd8; }
  .marks th { background: #ebe3fc; }
}
</style>
<table class="times"><tr><th>Stop</th><th>Time</th></tr><tr><td>Market</td><td>7:10</td></tr><tr><td>River</td><td>7:25</td></tr></table>
<table class="marks"><tr><th>Name</th><th>Marks</th></tr><tr><td>Asha</td><td>92</td></tr><tr><td>Omar</td><td>78</td></tr></table>`, starter: '', test: 'return sheet(".times {\\n  width: 100%;\\n  table-layout: fixed;\\n}\\n.marks {\\n  border-collapse: collapse;\\n}");', solution: `.times {
  width: 100%;
  table-layout: fixed;
}
.marks {
  border-collapse: collapse;
}` } },
    { exercise: { task: { en: 'The title of the table stands below it: `caption-side: bottom`; empty cells show no lines: `empty-cells: hide`.', hi: 'Table ka title neeche: `caption-side: bottom`; khaali cell ki lines nahi: `empty-cells: hide`.' }, html: `<style data-cs>
@layer base {
  .t td, .t th { border: 1px solid gray; padding: 8px 14px; }
}
</style>
<table class="t"><caption>Bus 42</caption><tr><th>Stop</th><th>Time</th></tr><tr><td>Market</td><td></td></tr><tr><td>River</td><td>7:40</td></tr></table>`, starter: '', test: 'return sheet(".t {\\n  caption-side: bottom;\\n  empty-cells: hide;\\n}");', solution: `.t {
  caption-side: bottom;
  empty-cells: hide;
}` } },
  ],
};
