export default {
  id: 'project-dashboard',
  title: { en: 'Project: a dashboard', hi: 'Project: dashboard' },
  blocks: [
    { en: 'Areas, spans and tiles in one page. On a phone everything stands in one column, from 700 pixels it becomes a real dashboard.', hi: 'Areas, span aur tiles ek page mein. Phone par ek column, 700 pixel se asli dashboard.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `.dash`: a grid with `14px` gap, padding `18px`, ground `#eef1f7`, letters `#1b2440`, font `16px/1.4 system-ui`.', hi: '**Step 1.** `.dash`: grid, `14px` gap, padding `18px`, zameen `#eef1f7`, akshar `#1b2440`, font `16px/1.4 system-ui`.' }, html: `<div class="dash">
  <header><h1>Good morning, Asha</h1></header>
  <section class="num"><b>48</b><span>orders today</span></section>
  <section class="num"><b>₹21,300</b><span>taken in</span></section>
  <section class="num"><b>4.8</b><span>from 212 guests</span></section>
  <section class="chart"><h2>This week</h2><div class="bars"><i style="--v: 40"></i><i style="--v: 65"></i><i style="--v: 50"></i><i style="--v: 80"></i><i style="--v: 95"></i><i style="--v: 70"></i></div></section>
  <section class="list"><h2>Next</h2><ul><li>8:30 Bread arrives</li><li>10:00 Omar, new cups</li><li>16:00 Close early</li></ul></section>
</div>`, starter: '/* Step 1: write here */', test: 'return sheet(".dash {\\n  display: grid;\\n  gap: 14px;\\n  padding: 18px;\\n  background: #eef1f7;\\n  color: #1b2440;\\n  font: 16px/1.4 system-ui;\\n}");', solution: `.dash {
  display: grid;
  gap: 14px;
  padding: 18px;
  background: #eef1f7;
  color: #1b2440;
  font: 16px/1.4 system-ui;
}` } },
    { exercise: { task: { en: '**Step 2.** Every `section`: `white`, padding `18px`, corners `18px`. The titles (`h1`, `h2`) have no margin; `h2` is `17px`.', hi: '**Step 2.** Har `section`: `white`, padding `18px`, kone `18px`. Titles (`h1`, `h2`) bina margin; `h2` `17px`.' }, html: `<div class="dash">
  <header><h1>Good morning, Asha</h1></header>
  <section class="num"><b>48</b><span>orders today</span></section>
  <section class="num"><b>₹21,300</b><span>taken in</span></section>
  <section class="num"><b>4.8</b><span>from 212 guests</span></section>
  <section class="chart"><h2>This week</h2><div class="bars"><i style="--v: 40"></i><i style="--v: 65"></i><i style="--v: 50"></i><i style="--v: 80"></i><i style="--v: 95"></i><i style="--v: 70"></i></div></section>
  <section class="list"><h2>Next</h2><ul><li>8:30 Bread arrives</li><li>10:00 Omar, new cups</li><li>16:00 Close early</li></ul></section>
</div>`, starter: `.dash {
  display: grid;
  gap: 14px;
  padding: 18px;
  background: #eef1f7;
  color: #1b2440;
  font: 16px/1.4 system-ui;
}
/* Step 2: write here */`, test: 'return sheet(".dash {\\n  display: grid;\\n  gap: 14px;\\n  padding: 18px;\\n  background: #eef1f7;\\n  color: #1b2440;\\n  font: 16px/1.4 system-ui;\\n}\\nsection {\\n  background: white;\\n  padding: 18px;\\n  border-radius: 18px;\\n}\\nh1, h2 {\\n  margin: 0;\\n}\\nh2 {\\n  font-size: 17px;\\n}");', solution: `.dash {
  display: grid;
  gap: 14px;
  padding: 18px;
  background: #eef1f7;
  color: #1b2440;
  font: 16px/1.4 system-ui;
}
section {
  background: white;
  padding: 18px;
  border-radius: 18px;
}
h1, h2 {
  margin: 0;
}
h2 {
  font-size: 17px;
}` } },
    { exercise: { task: { en: '**Step 3.** The numbers: `.num b` as a block, `34px`, weight 800, colour `#3a5bd9`.', hi: '**Step 3.** Number: `.num b` block, `34px`, motai 800, rang `#3a5bd9`.' }, html: `<div class="dash">
  <header><h1>Good morning, Asha</h1></header>
  <section class="num"><b>48</b><span>orders today</span></section>
  <section class="num"><b>₹21,300</b><span>taken in</span></section>
  <section class="num"><b>4.8</b><span>from 212 guests</span></section>
  <section class="chart"><h2>This week</h2><div class="bars"><i style="--v: 40"></i><i style="--v: 65"></i><i style="--v: 50"></i><i style="--v: 80"></i><i style="--v: 95"></i><i style="--v: 70"></i></div></section>
  <section class="list"><h2>Next</h2><ul><li>8:30 Bread arrives</li><li>10:00 Omar, new cups</li><li>16:00 Close early</li></ul></section>
</div>`, starter: `.dash {
  display: grid;
  gap: 14px;
  padding: 18px;
  background: #eef1f7;
  color: #1b2440;
  font: 16px/1.4 system-ui;
}
section {
  background: white;
  padding: 18px;
  border-radius: 18px;
}
h1, h2 {
  margin: 0;
}
h2 {
  font-size: 17px;
}
/* Step 3: write here */`, test: 'return sheet(".dash {\\n  display: grid;\\n  gap: 14px;\\n  padding: 18px;\\n  background: #eef1f7;\\n  color: #1b2440;\\n  font: 16px/1.4 system-ui;\\n}\\nsection {\\n  background: white;\\n  padding: 18px;\\n  border-radius: 18px;\\n}\\nh1, h2 {\\n  margin: 0;\\n}\\nh2 {\\n  font-size: 17px;\\n}\\n.num b {\\n  display: block;\\n  font-size: 34px;\\n  font-weight: 800;\\n  color: #3a5bd9;\\n}");', solution: `.dash {
  display: grid;
  gap: 14px;
  padding: 18px;
  background: #eef1f7;
  color: #1b2440;
  font: 16px/1.4 system-ui;
}
section {
  background: white;
  padding: 18px;
  border-radius: 18px;
}
h1, h2 {
  margin: 0;
}
h2 {
  font-size: 17px;
}
.num b {
  display: block;
  font-size: 34px;
  font-weight: 800;
  color: #3a5bd9;
}` } },
    { exercise: { task: { en: '**Step 4.** The bars: a flex row, `160px` high, bottom aligned, `10px` apart; each `i` grows equally, is `calc(var(--v) * 1%)` high, `#3a5bd9`, corners `8px`.', hi: '**Step 4.** Bars: flex line, `160px` oonchi, neeche mili, `10px` doori; har `i` barabar badhe, height `calc(var(--v) * 1%)`, `#3a5bd9`, kone `8px`.' }, html: `<div class="dash">
  <header><h1>Good morning, Asha</h1></header>
  <section class="num"><b>48</b><span>orders today</span></section>
  <section class="num"><b>₹21,300</b><span>taken in</span></section>
  <section class="num"><b>4.8</b><span>from 212 guests</span></section>
  <section class="chart"><h2>This week</h2><div class="bars"><i style="--v: 40"></i><i style="--v: 65"></i><i style="--v: 50"></i><i style="--v: 80"></i><i style="--v: 95"></i><i style="--v: 70"></i></div></section>
  <section class="list"><h2>Next</h2><ul><li>8:30 Bread arrives</li><li>10:00 Omar, new cups</li><li>16:00 Close early</li></ul></section>
</div>`, starter: `.dash {
  display: grid;
  gap: 14px;
  padding: 18px;
  background: #eef1f7;
  color: #1b2440;
  font: 16px/1.4 system-ui;
}
section {
  background: white;
  padding: 18px;
  border-radius: 18px;
}
h1, h2 {
  margin: 0;
}
h2 {
  font-size: 17px;
}
.num b {
  display: block;
  font-size: 34px;
  font-weight: 800;
  color: #3a5bd9;
}
/* Step 4: write here */`, test: 'return sheet(".dash {\\n  display: grid;\\n  gap: 14px;\\n  padding: 18px;\\n  background: #eef1f7;\\n  color: #1b2440;\\n  font: 16px/1.4 system-ui;\\n}\\nsection {\\n  background: white;\\n  padding: 18px;\\n  border-radius: 18px;\\n}\\nh1, h2 {\\n  margin: 0;\\n}\\nh2 {\\n  font-size: 17px;\\n}\\n.num b {\\n  display: block;\\n  font-size: 34px;\\n  font-weight: 800;\\n  color: #3a5bd9;\\n}\\n.bars {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 10px;\\n  height: 160px;\\n}\\n.bars i {\\n  flex: 1;\\n  height: calc(var(--v) * 1%);\\n  background: #3a5bd9;\\n  border-radius: 8px;\\n}");', solution: `.dash {
  display: grid;
  gap: 14px;
  padding: 18px;
  background: #eef1f7;
  color: #1b2440;
  font: 16px/1.4 system-ui;
}
section {
  background: white;
  padding: 18px;
  border-radius: 18px;
}
h1, h2 {
  margin: 0;
}
h2 {
  font-size: 17px;
}
.num b {
  display: block;
  font-size: 34px;
  font-weight: 800;
  color: #3a5bd9;
}
.bars {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 160px;
}
.bars i {
  flex: 1;
  height: calc(var(--v) * 1%);
  background: #3a5bd9;
  border-radius: 8px;
}` } },
    { exercise: { task: { en: '**Step 5.** From `700px`: three equal columns; the `header` over all, `.chart` over two.', hi: '**Step 5.** `700px` se: teen barabar column; `header` sab par, `.chart` do par.' }, html: `<div class="dash">
  <header><h1>Good morning, Asha</h1></header>
  <section class="num"><b>48</b><span>orders today</span></section>
  <section class="num"><b>₹21,300</b><span>taken in</span></section>
  <section class="num"><b>4.8</b><span>from 212 guests</span></section>
  <section class="chart"><h2>This week</h2><div class="bars"><i style="--v: 40"></i><i style="--v: 65"></i><i style="--v: 50"></i><i style="--v: 80"></i><i style="--v: 95"></i><i style="--v: 70"></i></div></section>
  <section class="list"><h2>Next</h2><ul><li>8:30 Bread arrives</li><li>10:00 Omar, new cups</li><li>16:00 Close early</li></ul></section>
</div>`, starter: `.dash {
  display: grid;
  gap: 14px;
  padding: 18px;
  background: #eef1f7;
  color: #1b2440;
  font: 16px/1.4 system-ui;
}
section {
  background: white;
  padding: 18px;
  border-radius: 18px;
}
h1, h2 {
  margin: 0;
}
h2 {
  font-size: 17px;
}
.num b {
  display: block;
  font-size: 34px;
  font-weight: 800;
  color: #3a5bd9;
}
.bars {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 160px;
}
.bars i {
  flex: 1;
  height: calc(var(--v) * 1%);
  background: #3a5bd9;
  border-radius: 8px;
}
/* Step 5: write here */`, test: 'return sheet(".dash {\\n  display: grid;\\n  gap: 14px;\\n  padding: 18px;\\n  background: #eef1f7;\\n  color: #1b2440;\\n  font: 16px/1.4 system-ui;\\n}\\nsection {\\n  background: white;\\n  padding: 18px;\\n  border-radius: 18px;\\n}\\nh1, h2 {\\n  margin: 0;\\n}\\nh2 {\\n  font-size: 17px;\\n}\\n.num b {\\n  display: block;\\n  font-size: 34px;\\n  font-weight: 800;\\n  color: #3a5bd9;\\n}\\n.bars {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 10px;\\n  height: 160px;\\n}\\n.bars i {\\n  flex: 1;\\n  height: calc(var(--v) * 1%);\\n  background: #3a5bd9;\\n  border-radius: 8px;\\n}\\n@media (min-width: 700px) {\\n  .dash {\\n    grid-template-columns: repeat(3, 1fr);\\n  }\\n  header {\\n    grid-column: 1 / -1;\\n  }\\n  .chart {\\n    grid-column: span 2;\\n  }\\n}");', solution: `.dash {
  display: grid;
  gap: 14px;
  padding: 18px;
  background: #eef1f7;
  color: #1b2440;
  font: 16px/1.4 system-ui;
}
section {
  background: white;
  padding: 18px;
  border-radius: 18px;
}
h1, h2 {
  margin: 0;
}
h2 {
  font-size: 17px;
}
.num b {
  display: block;
  font-size: 34px;
  font-weight: 800;
  color: #3a5bd9;
}
.bars {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 160px;
}
.bars i {
  flex: 1;
  height: calc(var(--v) * 1%);
  background: #3a5bd9;
  border-radius: 8px;
}
@media (min-width: 700px) {
  .dash {
    grid-template-columns: repeat(3, 1fr);
  }
  header {
    grid-column: 1 / -1;
  }
  .chart {
    grid-column: span 2;
  }
}` } },
  ],
};
