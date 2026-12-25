export default {
  id: 'site-words',
  title: { en: 'A learning page: one word a day, with PDF', hi: 'Padhai ka page: roz ek shabd, PDF ke saath' },
  blocks: [
    { en: 'A page as learners need it: large word, meaning, example, a little test, and on paper it becomes a sheet for the wall.', hi: 'Jaisa page learners ko chahiye: bada shabd, matlab, example, chhota test, aur kaagaz par deewar ki sheet ban jaata hai.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** **The page.** `body`: no margin, ground `#eef1fb`, letters `#1b1f3b`, font `18px/1.55 system-ui`. `.day`: at most `560px`, `margin: 0 auto`, padding `20px`, grid, `16px` apart.', hi: '**Step 1.** **Page.** `body`: bina margin, zameen `#eef1fb`, akshar `#1b1f3b`, font `18px/1.55 system-ui`. `.day`: zyada se zyada `560px`, `margin: 0 auto`, padding `20px`, grid, `16px` doori.' }, html: '<main class="day"><header><span class="chip">Day 12</span><h1>Serene</h1><p class="say">si-REEN</p></header><section class="mean"><h2>Meaning</h2><p>Calm, without any hurry.</p><p lang="hi">शांत</p></section><section class="use"><h2>Use it</h2><p>The lake was <em>serene</em> before the school bus came.</p></section><details class="test"><summary>Which is the opposite?</summary><p>Hectic</p></details><nav class="more"><a href="#d11">Day 11</a><a href="#d13">Day 13</a></nav></main>', starter: '/* Step 1: write here */', test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef1fb;\\n  color: #1b1f3b;\\n  font: 18px/1.55 system-ui;\\n}\\n.day {\\n  max-width: 560px;\\n  margin: 0 auto;\\n  padding: 20px;\\n  display: grid;\\n  gap: 16px;\\n}");', solution: `body {
  margin: 0;
  background: #eef1fb;
  color: #1b1f3b;
  font: 18px/1.55 system-ui;
}
.day {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  gap: 16px;
}` } },
    { exercise: { task: { en: '**Step 2.** **The word.** `header`: padding `36px 26px`, corners `28px`, ground `linear-gradient(135deg, #3f3cbb, #6a5cff)`, `white`. `h1`: margin `12px 0 0`, `clamp(48px, 15vw, 84px)`, line height 1. `.say`: no margin, `opacity: 0.8`. `.chip`: padding `4px 12px`, corners `99px`, ground `rgb(255 255 255 / 20%)`, `14px`.', hi: '**Step 2.** **Shabd.** `header`: padding `36px 26px`, kone `28px`, zameen `linear-gradient(135deg, #3f3cbb, #6a5cff)`, `white`. `h1`: margin `12px 0 0`, `clamp(48px, 15vw, 84px)`, line height 1. `.say`: bina margin, `opacity: 0.8`. `.chip`: padding `4px 12px`, kone `99px`, zameen `rgb(255 255 255 / 20%)`, `14px`.' }, html: '<main class="day"><header><span class="chip">Day 12</span><h1>Serene</h1><p class="say">si-REEN</p></header><section class="mean"><h2>Meaning</h2><p>Calm, without any hurry.</p><p lang="hi">शांत</p></section><section class="use"><h2>Use it</h2><p>The lake was <em>serene</em> before the school bus came.</p></section><details class="test"><summary>Which is the opposite?</summary><p>Hectic</p></details><nav class="more"><a href="#d11">Day 11</a><a href="#d13">Day 13</a></nav></main>', starter: `body {
  margin: 0;
  background: #eef1fb;
  color: #1b1f3b;
  font: 18px/1.55 system-ui;
}
.day {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  gap: 16px;
}
/* Step 2: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef1fb;\\n  color: #1b1f3b;\\n  font: 18px/1.55 system-ui;\\n}\\n.day {\\n  max-width: 560px;\\n  margin: 0 auto;\\n  padding: 20px;\\n  display: grid;\\n  gap: 16px;\\n}\\n.day header {\\n  padding: 36px 26px;\\n  border-radius: 28px;\\n  background: linear-gradient(135deg, #3f3cbb, #6a5cff);\\n  color: white;\\n}\\n.day h1 {\\n  margin: 12px 0 0;\\n  font-size: clamp(48px, 15vw, 84px);\\n  line-height: 1;\\n}\\n.say {\\n  margin: 0;\\n  opacity: 0.8;\\n}\\n.chip {\\n  padding: 4px 12px;\\n  border-radius: 99px;\\n  background: rgb(255 255 255 / 20%);\\n  font-size: 14px;\\n}");', solution: `body {
  margin: 0;
  background: #eef1fb;
  color: #1b1f3b;
  font: 18px/1.55 system-ui;
}
.day {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  gap: 16px;
}
.day header {
  padding: 36px 26px;
  border-radius: 28px;
  background: linear-gradient(135deg, #3f3cbb, #6a5cff);
  color: white;
}
.day h1 {
  margin: 12px 0 0;
  font-size: clamp(48px, 15vw, 84px);
  line-height: 1;
}
.say {
  margin: 0;
  opacity: 0.8;
}
.chip {
  padding: 4px 12px;
  border-radius: 99px;
  background: rgb(255 255 255 / 20%);
  font-size: 14px;
}` } },
    { exercise: { task: { en: '**Step 3.** **The boxes.** `.mean`, `.use` and `.test`: `white`, corners `22px`, padding `20px 24px`. `h2`: no margin, `15px`, `#5a4fe0`. The Hindi word (`[lang="hi"]`): `30px`, no margin. `em`: not italic, weight 700, a marker behind it: `linear-gradient(transparent 55%, #ffe27a 0)`.', hi: '**Step 3.** **Boxes.** `.mean`, `.use`, `.test`: `white`, kone `22px`, padding `20px 24px`. `h2`: bina margin, `15px`, `#5a4fe0`. Hindi shabd (`[lang="hi"]`): `30px`, bina margin. `em`: italic nahi, motai 700, peeche marker: `linear-gradient(transparent 55%, #ffe27a 0)`.' }, html: '<main class="day"><header><span class="chip">Day 12</span><h1>Serene</h1><p class="say">si-REEN</p></header><section class="mean"><h2>Meaning</h2><p>Calm, without any hurry.</p><p lang="hi">शांत</p></section><section class="use"><h2>Use it</h2><p>The lake was <em>serene</em> before the school bus came.</p></section><details class="test"><summary>Which is the opposite?</summary><p>Hectic</p></details><nav class="more"><a href="#d11">Day 11</a><a href="#d13">Day 13</a></nav></main>', starter: `body {
  margin: 0;
  background: #eef1fb;
  color: #1b1f3b;
  font: 18px/1.55 system-ui;
}
.day {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  gap: 16px;
}
.day header {
  padding: 36px 26px;
  border-radius: 28px;
  background: linear-gradient(135deg, #3f3cbb, #6a5cff);
  color: white;
}
.day h1 {
  margin: 12px 0 0;
  font-size: clamp(48px, 15vw, 84px);
  line-height: 1;
}
.say {
  margin: 0;
  opacity: 0.8;
}
.chip {
  padding: 4px 12px;
  border-radius: 99px;
  background: rgb(255 255 255 / 20%);
  font-size: 14px;
}
/* Step 3: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef1fb;\\n  color: #1b1f3b;\\n  font: 18px/1.55 system-ui;\\n}\\n.day {\\n  max-width: 560px;\\n  margin: 0 auto;\\n  padding: 20px;\\n  display: grid;\\n  gap: 16px;\\n}\\n.day header {\\n  padding: 36px 26px;\\n  border-radius: 28px;\\n  background: linear-gradient(135deg, #3f3cbb, #6a5cff);\\n  color: white;\\n}\\n.day h1 {\\n  margin: 12px 0 0;\\n  font-size: clamp(48px, 15vw, 84px);\\n  line-height: 1;\\n}\\n.say {\\n  margin: 0;\\n  opacity: 0.8;\\n}\\n.chip {\\n  padding: 4px 12px;\\n  border-radius: 99px;\\n  background: rgb(255 255 255 / 20%);\\n  font-size: 14px;\\n}\\n.mean, .use, .test {\\n  background: white;\\n  border-radius: 22px;\\n  padding: 20px 24px;\\n}\\n.day h2 {\\n  margin: 0;\\n  font-size: 15px;\\n  color: #5a4fe0;\\n}\\n.day [lang=\\"hi\\"] {\\n  font-size: 30px;\\n  margin: 0;\\n}\\n.day em {\\n  font-style: normal;\\n  font-weight: 700;\\n  background: linear-gradient(transparent 55%, #ffe27a 0);\\n}");', solution: `body {
  margin: 0;
  background: #eef1fb;
  color: #1b1f3b;
  font: 18px/1.55 system-ui;
}
.day {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  gap: 16px;
}
.day header {
  padding: 36px 26px;
  border-radius: 28px;
  background: linear-gradient(135deg, #3f3cbb, #6a5cff);
  color: white;
}
.day h1 {
  margin: 12px 0 0;
  font-size: clamp(48px, 15vw, 84px);
  line-height: 1;
}
.say {
  margin: 0;
  opacity: 0.8;
}
.chip {
  padding: 4px 12px;
  border-radius: 99px;
  background: rgb(255 255 255 / 20%);
  font-size: 14px;
}
.mean, .use, .test {
  background: white;
  border-radius: 22px;
  padding: 20px 24px;
}
.day h2 {
  margin: 0;
  font-size: 15px;
  color: #5a4fe0;
}
.day [lang="hi"] {
  font-size: 30px;
  margin: 0;
}
.day em {
  font-style: normal;
  font-weight: 700;
  background: linear-gradient(transparent 55%, #ffe27a 0);
}` } },
    { exercise: { task: { en: '**Step 4.** **Test and ways.** `summary`: weight 700, pointer. Open: `.test[open]` `#e2f8ec`. `.more`: flex, `space-between`. Its links: padding `12px 20px`, corners `14px`, border `2px solid #c9ccf0`, no line, `#3f3cbb`, weight 600.', hi: '**Step 4.** **Test aur raaste.** `summary`: motai 700, pointer. Khula: `.test[open]` `#e2f8ec`. `.more`: flex, `space-between`. Links: padding `12px 20px`, kone `14px`, border `2px solid #c9ccf0`, bina line, `#3f3cbb`, motai 600.' }, html: '<main class="day"><header><span class="chip">Day 12</span><h1>Serene</h1><p class="say">si-REEN</p></header><section class="mean"><h2>Meaning</h2><p>Calm, without any hurry.</p><p lang="hi">शांत</p></section><section class="use"><h2>Use it</h2><p>The lake was <em>serene</em> before the school bus came.</p></section><details class="test"><summary>Which is the opposite?</summary><p>Hectic</p></details><nav class="more"><a href="#d11">Day 11</a><a href="#d13">Day 13</a></nav></main>', starter: `body {
  margin: 0;
  background: #eef1fb;
  color: #1b1f3b;
  font: 18px/1.55 system-ui;
}
.day {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  gap: 16px;
}
.day header {
  padding: 36px 26px;
  border-radius: 28px;
  background: linear-gradient(135deg, #3f3cbb, #6a5cff);
  color: white;
}
.day h1 {
  margin: 12px 0 0;
  font-size: clamp(48px, 15vw, 84px);
  line-height: 1;
}
.say {
  margin: 0;
  opacity: 0.8;
}
.chip {
  padding: 4px 12px;
  border-radius: 99px;
  background: rgb(255 255 255 / 20%);
  font-size: 14px;
}
.mean, .use, .test {
  background: white;
  border-radius: 22px;
  padding: 20px 24px;
}
.day h2 {
  margin: 0;
  font-size: 15px;
  color: #5a4fe0;
}
.day [lang="hi"] {
  font-size: 30px;
  margin: 0;
}
.day em {
  font-style: normal;
  font-weight: 700;
  background: linear-gradient(transparent 55%, #ffe27a 0);
}
/* Step 4: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef1fb;\\n  color: #1b1f3b;\\n  font: 18px/1.55 system-ui;\\n}\\n.day {\\n  max-width: 560px;\\n  margin: 0 auto;\\n  padding: 20px;\\n  display: grid;\\n  gap: 16px;\\n}\\n.day header {\\n  padding: 36px 26px;\\n  border-radius: 28px;\\n  background: linear-gradient(135deg, #3f3cbb, #6a5cff);\\n  color: white;\\n}\\n.day h1 {\\n  margin: 12px 0 0;\\n  font-size: clamp(48px, 15vw, 84px);\\n  line-height: 1;\\n}\\n.say {\\n  margin: 0;\\n  opacity: 0.8;\\n}\\n.chip {\\n  padding: 4px 12px;\\n  border-radius: 99px;\\n  background: rgb(255 255 255 / 20%);\\n  font-size: 14px;\\n}\\n.mean, .use, .test {\\n  background: white;\\n  border-radius: 22px;\\n  padding: 20px 24px;\\n}\\n.day h2 {\\n  margin: 0;\\n  font-size: 15px;\\n  color: #5a4fe0;\\n}\\n.day [lang=\\"hi\\"] {\\n  font-size: 30px;\\n  margin: 0;\\n}\\n.day em {\\n  font-style: normal;\\n  font-weight: 700;\\n  background: linear-gradient(transparent 55%, #ffe27a 0);\\n}\\nsummary {\\n  font-weight: 700;\\n  cursor: pointer;\\n}\\n.test[open] {\\n  background: #e2f8ec;\\n}\\n.more {\\n  display: flex;\\n  justify-content: space-between;\\n}\\n.more a {\\n  padding: 12px 20px;\\n  border-radius: 14px;\\n  border: 2px solid #c9ccf0;\\n  text-decoration: none;\\n  color: #3f3cbb;\\n  font-weight: 600;\\n}");', solution: `body {
  margin: 0;
  background: #eef1fb;
  color: #1b1f3b;
  font: 18px/1.55 system-ui;
}
.day {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  gap: 16px;
}
.day header {
  padding: 36px 26px;
  border-radius: 28px;
  background: linear-gradient(135deg, #3f3cbb, #6a5cff);
  color: white;
}
.day h1 {
  margin: 12px 0 0;
  font-size: clamp(48px, 15vw, 84px);
  line-height: 1;
}
.say {
  margin: 0;
  opacity: 0.8;
}
.chip {
  padding: 4px 12px;
  border-radius: 99px;
  background: rgb(255 255 255 / 20%);
  font-size: 14px;
}
.mean, .use, .test {
  background: white;
  border-radius: 22px;
  padding: 20px 24px;
}
.day h2 {
  margin: 0;
  font-size: 15px;
  color: #5a4fe0;
}
.day [lang="hi"] {
  font-size: 30px;
  margin: 0;
}
.day em {
  font-style: normal;
  font-weight: 700;
  background: linear-gradient(transparent 55%, #ffe27a 0);
}
summary {
  font-weight: 700;
  cursor: pointer;
}
.test[open] {
  background: #e2f8ec;
}
.more {
  display: flex;
  justify-content: space-between;
}
.more a {
  padding: 12px 20px;
  border-radius: 14px;
  border: 2px solid #c9ccf0;
  text-decoration: none;
  color: #3f3cbb;
  font-weight: 600;
}` } },
    { exercise: { task: { en: '**Step 5.** **On paper.** `@page`: A5, margin `12mm`. In `@media print`: `body` `white`; `.more` and `.test` gone; the `header` keeps its colours (`print-color-adjust: exact`); `.mean` and `.use` get a border `0.3mm solid #c9ccf0` and are never cut (`break-inside: avoid`). Then press **Print / PDF**.', hi: '**Step 5.** **Kaagaz par.** `@page`: A5, margin `12mm`. `@media print` mein: `body` `white`; `.more` aur `.test` gayab; `header` ke rang rahen (`print-color-adjust: exact`); `.mean` aur `.use` par border `0.3mm solid #c9ccf0`, kabhi na katen (`break-inside: avoid`). Phir **Print / PDF** dabao.' }, html: '<main class="day"><header><span class="chip">Day 12</span><h1>Serene</h1><p class="say">si-REEN</p></header><section class="mean"><h2>Meaning</h2><p>Calm, without any hurry.</p><p lang="hi">शांत</p></section><section class="use"><h2>Use it</h2><p>The lake was <em>serene</em> before the school bus came.</p></section><details class="test"><summary>Which is the opposite?</summary><p>Hectic</p></details><nav class="more"><a href="#d11">Day 11</a><a href="#d13">Day 13</a></nav></main>', starter: `body {
  margin: 0;
  background: #eef1fb;
  color: #1b1f3b;
  font: 18px/1.55 system-ui;
}
.day {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  gap: 16px;
}
.day header {
  padding: 36px 26px;
  border-radius: 28px;
  background: linear-gradient(135deg, #3f3cbb, #6a5cff);
  color: white;
}
.day h1 {
  margin: 12px 0 0;
  font-size: clamp(48px, 15vw, 84px);
  line-height: 1;
}
.say {
  margin: 0;
  opacity: 0.8;
}
.chip {
  padding: 4px 12px;
  border-radius: 99px;
  background: rgb(255 255 255 / 20%);
  font-size: 14px;
}
.mean, .use, .test {
  background: white;
  border-radius: 22px;
  padding: 20px 24px;
}
.day h2 {
  margin: 0;
  font-size: 15px;
  color: #5a4fe0;
}
.day [lang="hi"] {
  font-size: 30px;
  margin: 0;
}
.day em {
  font-style: normal;
  font-weight: 700;
  background: linear-gradient(transparent 55%, #ffe27a 0);
}
summary {
  font-weight: 700;
  cursor: pointer;
}
.test[open] {
  background: #e2f8ec;
}
.more {
  display: flex;
  justify-content: space-between;
}
.more a {
  padding: 12px 20px;
  border-radius: 14px;
  border: 2px solid #c9ccf0;
  text-decoration: none;
  color: #3f3cbb;
  font-weight: 600;
}
/* Step 5: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef1fb;\\n  color: #1b1f3b;\\n  font: 18px/1.55 system-ui;\\n}\\n.day {\\n  max-width: 560px;\\n  margin: 0 auto;\\n  padding: 20px;\\n  display: grid;\\n  gap: 16px;\\n}\\n.day header {\\n  padding: 36px 26px;\\n  border-radius: 28px;\\n  background: linear-gradient(135deg, #3f3cbb, #6a5cff);\\n  color: white;\\n}\\n.day h1 {\\n  margin: 12px 0 0;\\n  font-size: clamp(48px, 15vw, 84px);\\n  line-height: 1;\\n}\\n.say {\\n  margin: 0;\\n  opacity: 0.8;\\n}\\n.chip {\\n  padding: 4px 12px;\\n  border-radius: 99px;\\n  background: rgb(255 255 255 / 20%);\\n  font-size: 14px;\\n}\\n.mean, .use, .test {\\n  background: white;\\n  border-radius: 22px;\\n  padding: 20px 24px;\\n}\\n.day h2 {\\n  margin: 0;\\n  font-size: 15px;\\n  color: #5a4fe0;\\n}\\n.day [lang=\\"hi\\"] {\\n  font-size: 30px;\\n  margin: 0;\\n}\\n.day em {\\n  font-style: normal;\\n  font-weight: 700;\\n  background: linear-gradient(transparent 55%, #ffe27a 0);\\n}\\nsummary {\\n  font-weight: 700;\\n  cursor: pointer;\\n}\\n.test[open] {\\n  background: #e2f8ec;\\n}\\n.more {\\n  display: flex;\\n  justify-content: space-between;\\n}\\n.more a {\\n  padding: 12px 20px;\\n  border-radius: 14px;\\n  border: 2px solid #c9ccf0;\\n  text-decoration: none;\\n  color: #3f3cbb;\\n  font-weight: 600;\\n}\\n@page {\\n  size: A5;\\n  margin: 12mm;\\n}\\n@media print {\\n  body {\\n    background: white;\\n  }\\n  .more, .test {\\n    display: none;\\n  }\\n  .day header {\\n    print-color-adjust: exact;\\n  }\\n  .mean, .use {\\n    border: 0.3mm solid #c9ccf0;\\n    break-inside: avoid;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #eef1fb;
  color: #1b1f3b;
  font: 18px/1.55 system-ui;
}
.day {
  max-width: 560px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  gap: 16px;
}
.day header {
  padding: 36px 26px;
  border-radius: 28px;
  background: linear-gradient(135deg, #3f3cbb, #6a5cff);
  color: white;
}
.day h1 {
  margin: 12px 0 0;
  font-size: clamp(48px, 15vw, 84px);
  line-height: 1;
}
.say {
  margin: 0;
  opacity: 0.8;
}
.chip {
  padding: 4px 12px;
  border-radius: 99px;
  background: rgb(255 255 255 / 20%);
  font-size: 14px;
}
.mean, .use, .test {
  background: white;
  border-radius: 22px;
  padding: 20px 24px;
}
.day h2 {
  margin: 0;
  font-size: 15px;
  color: #5a4fe0;
}
.day [lang="hi"] {
  font-size: 30px;
  margin: 0;
}
.day em {
  font-style: normal;
  font-weight: 700;
  background: linear-gradient(transparent 55%, #ffe27a 0);
}
summary {
  font-weight: 700;
  cursor: pointer;
}
.test[open] {
  background: #e2f8ec;
}
.more {
  display: flex;
  justify-content: space-between;
}
.more a {
  padding: 12px 20px;
  border-radius: 14px;
  border: 2px solid #c9ccf0;
  text-decoration: none;
  color: #3f3cbb;
  font-weight: 600;
}
@page {
  size: A5;
  margin: 12mm;
}
@media print {
  body {
    background: white;
  }
  .more, .test {
    display: none;
  }
  .day header {
    print-color-adjust: exact;
  }
  .mean, .use {
    border: 0.3mm solid #c9ccf0;
    break-inside: avoid;
  }
}` } },
  ],
};
