export default {
  id: 'site-dashboard',
  title: { en: 'A dashboard that reads itself', hi: 'Dashboard jo khud padha jaaye' },
  blocks: [
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** **Two rooms.** `body`: no margin, font `16px/1.45 system-ui`, letters `#17202c`, ground `#f2f4f7`. `.app`: grid, at least `100dvh` high; on phones one column with rows `auto 1fr`, from `760px` the columns `200px 1fr` and one row `1fr` (`grid-template-rows: 1fr`).', hi: '**Step 1.** **Do kamre.** `body`: bina margin, font `16px/1.45 system-ui`, akshar `#17202c`, zameen `#f2f4f7`. `.app`: grid, kam se kam `100dvh`; phone par ek column, row `auto 1fr`, `760px` se column `200px 1fr` aur ek row `1fr` (`grid-template-rows: 1fr`).' }, html: '<div class="app"><aside><b>Kiln</b><a class="on" href="#a">Today</a><a href="#b">Orders</a><a href="#c">People</a></aside><main><h1>Thursday, slow and good</h1><div class="nums"><section><span>Orders</span><b>38</b><i class="up">+6</i></section><section><span>Visitors</span><b>412</b><i class="down">-30</i></section><section><span>In the oven</span><b>114</b></section></div><table><thead><tr><th>Order</th><th>Who</th><th>State</th></tr></thead><tbody><tr><td>1184</td><td>Asha Verma</td><td><mark class="paid">paid</mark></td></tr><tr><td>1185</td><td>Omar Khan</td><td><mark class="wait">waiting</mark></td></tr><tr><td>1186</td><td>Hotel Tidewater</td><td><mark class="paid">paid</mark></td></tr></tbody></table></main></div>', starter: '/* Step 1: write here */', test: 'return sheet("body {\\n  margin: 0;\\n  font: 16px/1.45 system-ui;\\n  color: #17202c;\\n  background: #f2f4f7;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 200px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n}");', solution: `body {
  margin: 0;
  font: 16px/1.45 system-ui;
  color: #17202c;
  background: #f2f4f7;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 1fr;
  }
}` } },
    { exercise: { task: { en: '**Step 2.** **The side.** `aside`: ground `#17202c`, letters `#aeb9c7`, padding `16px`, flex, `6px` apart, `overflow-x: auto`; from `760px` a column. `aside b`: `white`, `20px`, padding `8px 10px`. Links: padding `10px 14px`, corners `10px`, `inherit`, no line. `.on`: ground `#2a3646`, `white`.', hi: '**Step 2.** **Side.** `aside`: zameen `#17202c`, akshar `#aeb9c7`, padding `16px`, flex, `6px` doori, `overflow-x: auto`; `760px` se column. `aside b`: `white`, `20px`, padding `8px 10px`. Links: padding `10px 14px`, kone `10px`, `inherit`, bina line. `.on`: zameen `#2a3646`, `white`.' }, html: '<div class="app"><aside><b>Kiln</b><a class="on" href="#a">Today</a><a href="#b">Orders</a><a href="#c">People</a></aside><main><h1>Thursday, slow and good</h1><div class="nums"><section><span>Orders</span><b>38</b><i class="up">+6</i></section><section><span>Visitors</span><b>412</b><i class="down">-30</i></section><section><span>In the oven</span><b>114</b></section></div><table><thead><tr><th>Order</th><th>Who</th><th>State</th></tr></thead><tbody><tr><td>1184</td><td>Asha Verma</td><td><mark class="paid">paid</mark></td></tr><tr><td>1185</td><td>Omar Khan</td><td><mark class="wait">waiting</mark></td></tr><tr><td>1186</td><td>Hotel Tidewater</td><td><mark class="paid">paid</mark></td></tr></tbody></table></main></div>', starter: `body {
  margin: 0;
  font: 16px/1.45 system-ui;
  color: #17202c;
  background: #f2f4f7;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 1fr;
  }
}
/* Step 2: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  font: 16px/1.45 system-ui;\\n  color: #17202c;\\n  background: #f2f4f7;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 200px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n}\\naside {\\n  background: #17202c;\\n  color: #aeb9c7;\\n  padding: 16px;\\n  display: flex;\\n  gap: 6px;\\n  overflow-x: auto;\\n}\\n@media (min-width: 760px) {\\n  aside {\\n    flex-direction: column;\\n  }\\n}\\naside b {\\n  color: white;\\n  font-size: 20px;\\n  padding: 8px 10px;\\n}\\naside a {\\n  padding: 10px 14px;\\n  border-radius: 10px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\naside .on {\\n  background: #2a3646;\\n  color: white;\\n}");', solution: `body {
  margin: 0;
  font: 16px/1.45 system-ui;
  color: #17202c;
  background: #f2f4f7;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 1fr;
  }
}
aside {
  background: #17202c;
  color: #aeb9c7;
  padding: 16px;
  display: flex;
  gap: 6px;
  overflow-x: auto;
}
@media (min-width: 760px) {
  aside {
    flex-direction: column;
  }
}
aside b {
  color: white;
  font-size: 20px;
  padding: 8px 10px;
}
aside a {
  padding: 10px 14px;
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
}
aside .on {
  background: #2a3646;
  color: white;
}` } },
    { exercise: { task: { en: '**Step 3.** **Numbers.** `main`: padding `24px`, `min-width: 0`. `h1`: `margin: 0 0 18px`, `26px`. `.nums`: grid `repeat(auto-fit, minmax(150px, 1fr))`, `14px` apart. Each `section`: `white`, corners `16px`, padding `18px`. `span`: block, `#5d6b7c`, `14px`. `b`: `34px`, `tabular-nums`.', hi: '**Step 3.** **Number.** `main`: padding `24px`, `min-width: 0`. `h1`: `margin: 0 0 18px`, `26px`. `.nums`: grid `repeat(auto-fit, minmax(150px, 1fr))`, `14px` doori. Har `section`: `white`, kone `16px`, padding `18px`. `span`: block, `#5d6b7c`, `14px`. `b`: `34px`, `tabular-nums`.' }, html: '<div class="app"><aside><b>Kiln</b><a class="on" href="#a">Today</a><a href="#b">Orders</a><a href="#c">People</a></aside><main><h1>Thursday, slow and good</h1><div class="nums"><section><span>Orders</span><b>38</b><i class="up">+6</i></section><section><span>Visitors</span><b>412</b><i class="down">-30</i></section><section><span>In the oven</span><b>114</b></section></div><table><thead><tr><th>Order</th><th>Who</th><th>State</th></tr></thead><tbody><tr><td>1184</td><td>Asha Verma</td><td><mark class="paid">paid</mark></td></tr><tr><td>1185</td><td>Omar Khan</td><td><mark class="wait">waiting</mark></td></tr><tr><td>1186</td><td>Hotel Tidewater</td><td><mark class="paid">paid</mark></td></tr></tbody></table></main></div>', starter: `body {
  margin: 0;
  font: 16px/1.45 system-ui;
  color: #17202c;
  background: #f2f4f7;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 1fr;
  }
}
aside {
  background: #17202c;
  color: #aeb9c7;
  padding: 16px;
  display: flex;
  gap: 6px;
  overflow-x: auto;
}
@media (min-width: 760px) {
  aside {
    flex-direction: column;
  }
}
aside b {
  color: white;
  font-size: 20px;
  padding: 8px 10px;
}
aside a {
  padding: 10px 14px;
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
}
aside .on {
  background: #2a3646;
  color: white;
}
/* Step 3: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  font: 16px/1.45 system-ui;\\n  color: #17202c;\\n  background: #f2f4f7;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 200px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n}\\naside {\\n  background: #17202c;\\n  color: #aeb9c7;\\n  padding: 16px;\\n  display: flex;\\n  gap: 6px;\\n  overflow-x: auto;\\n}\\n@media (min-width: 760px) {\\n  aside {\\n    flex-direction: column;\\n  }\\n}\\naside b {\\n  color: white;\\n  font-size: 20px;\\n  padding: 8px 10px;\\n}\\naside a {\\n  padding: 10px 14px;\\n  border-radius: 10px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\naside .on {\\n  background: #2a3646;\\n  color: white;\\n}\\nmain {\\n  padding: 24px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 26px;\\n}\\n.nums {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\\n  gap: 14px;\\n}\\n.nums section {\\n  background: white;\\n  border-radius: 16px;\\n  padding: 18px;\\n}\\n.nums span {\\n  display: block;\\n  color: #5d6b7c;\\n  font-size: 14px;\\n}\\n.nums b {\\n  font-size: 34px;\\n  font-variant-numeric: tabular-nums;\\n}");', solution: `body {
  margin: 0;
  font: 16px/1.45 system-ui;
  color: #17202c;
  background: #f2f4f7;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 1fr;
  }
}
aside {
  background: #17202c;
  color: #aeb9c7;
  padding: 16px;
  display: flex;
  gap: 6px;
  overflow-x: auto;
}
@media (min-width: 760px) {
  aside {
    flex-direction: column;
  }
}
aside b {
  color: white;
  font-size: 20px;
  padding: 8px 10px;
}
aside a {
  padding: 10px 14px;
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
}
aside .on {
  background: #2a3646;
  color: white;
}
main {
  padding: 24px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 26px;
}
.nums {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
}
.nums section {
  background: white;
  border-radius: 16px;
  padding: 18px;
}
.nums span {
  display: block;
  color: #5d6b7c;
  font-size: 14px;
}
.nums b {
  font-size: 34px;
  font-variant-numeric: tabular-nums;
}` } },
    { exercise: { task: { en: '**Step 4.** **Up and down.** `.nums i`: not italic, weight 600, `margin-left: 8px`. `.up` `#0f7b4f` with `"▲ "` before it, `.down` `#b3261e` with `"▼ "`: never by colour alone.', hi: '**Step 4.** **Upar aur neeche.** `.nums i`: italic nahi, motai 600, `margin-left: 8px`. `.up` `#0f7b4f`, pehle `"▲ "`; `.down` `#b3261e`, pehle `"▼ "`: sirf rang se nahi.' }, html: '<div class="app"><aside><b>Kiln</b><a class="on" href="#a">Today</a><a href="#b">Orders</a><a href="#c">People</a></aside><main><h1>Thursday, slow and good</h1><div class="nums"><section><span>Orders</span><b>38</b><i class="up">+6</i></section><section><span>Visitors</span><b>412</b><i class="down">-30</i></section><section><span>In the oven</span><b>114</b></section></div><table><thead><tr><th>Order</th><th>Who</th><th>State</th></tr></thead><tbody><tr><td>1184</td><td>Asha Verma</td><td><mark class="paid">paid</mark></td></tr><tr><td>1185</td><td>Omar Khan</td><td><mark class="wait">waiting</mark></td></tr><tr><td>1186</td><td>Hotel Tidewater</td><td><mark class="paid">paid</mark></td></tr></tbody></table></main></div>', starter: `body {
  margin: 0;
  font: 16px/1.45 system-ui;
  color: #17202c;
  background: #f2f4f7;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 1fr;
  }
}
aside {
  background: #17202c;
  color: #aeb9c7;
  padding: 16px;
  display: flex;
  gap: 6px;
  overflow-x: auto;
}
@media (min-width: 760px) {
  aside {
    flex-direction: column;
  }
}
aside b {
  color: white;
  font-size: 20px;
  padding: 8px 10px;
}
aside a {
  padding: 10px 14px;
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
}
aside .on {
  background: #2a3646;
  color: white;
}
main {
  padding: 24px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 26px;
}
.nums {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
}
.nums section {
  background: white;
  border-radius: 16px;
  padding: 18px;
}
.nums span {
  display: block;
  color: #5d6b7c;
  font-size: 14px;
}
.nums b {
  font-size: 34px;
  font-variant-numeric: tabular-nums;
}
/* Step 4: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  font: 16px/1.45 system-ui;\\n  color: #17202c;\\n  background: #f2f4f7;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 200px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n}\\naside {\\n  background: #17202c;\\n  color: #aeb9c7;\\n  padding: 16px;\\n  display: flex;\\n  gap: 6px;\\n  overflow-x: auto;\\n}\\n@media (min-width: 760px) {\\n  aside {\\n    flex-direction: column;\\n  }\\n}\\naside b {\\n  color: white;\\n  font-size: 20px;\\n  padding: 8px 10px;\\n}\\naside a {\\n  padding: 10px 14px;\\n  border-radius: 10px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\naside .on {\\n  background: #2a3646;\\n  color: white;\\n}\\nmain {\\n  padding: 24px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 26px;\\n}\\n.nums {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\\n  gap: 14px;\\n}\\n.nums section {\\n  background: white;\\n  border-radius: 16px;\\n  padding: 18px;\\n}\\n.nums span {\\n  display: block;\\n  color: #5d6b7c;\\n  font-size: 14px;\\n}\\n.nums b {\\n  font-size: 34px;\\n  font-variant-numeric: tabular-nums;\\n}\\n.nums i {\\n  font-style: normal;\\n  font-weight: 600;\\n  margin-left: 8px;\\n}\\n.up {\\n  color: #0f7b4f;\\n}\\n.up::before {\\n  content: \\"▲ \\";\\n}\\n.down {\\n  color: #b3261e;\\n}\\n.down::before {\\n  content: \\"▼ \\";\\n}");', solution: `body {
  margin: 0;
  font: 16px/1.45 system-ui;
  color: #17202c;
  background: #f2f4f7;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 1fr;
  }
}
aside {
  background: #17202c;
  color: #aeb9c7;
  padding: 16px;
  display: flex;
  gap: 6px;
  overflow-x: auto;
}
@media (min-width: 760px) {
  aside {
    flex-direction: column;
  }
}
aside b {
  color: white;
  font-size: 20px;
  padding: 8px 10px;
}
aside a {
  padding: 10px 14px;
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
}
aside .on {
  background: #2a3646;
  color: white;
}
main {
  padding: 24px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 26px;
}
.nums {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
}
.nums section {
  background: white;
  border-radius: 16px;
  padding: 18px;
}
.nums span {
  display: block;
  color: #5d6b7c;
  font-size: 14px;
}
.nums b {
  font-size: 34px;
  font-variant-numeric: tabular-nums;
}
.nums i {
  font-style: normal;
  font-weight: 600;
  margin-left: 8px;
}
.up {
  color: #0f7b4f;
}
.up::before {
  content: "▲ ";
}
.down {
  color: #b3261e;
}
.down::before {
  content: "▼ ";
}` } },
    { exercise: { task: { en: '**Step 5.** **The table.** `table`: `100%`, `margin-top: 18px`, `white`, joined lines, corners `16px` and `overflow: hidden`. Cells: left, padding `14px 18px`, line below `1px solid #e6eaf0`. `mark`: padding `4px 12px`, corners `99px`, `14px`; `.paid` `#d9f3e6` with `#0b5a39`, `.wait` `#fff0d0` with `#6d4a00`.', hi: '**Step 5.** **Table.** `table`: `100%`, `margin-top: 18px`, `white`, judi lines, kone `16px`, `overflow: hidden`. Cells: left, padding `14px 18px`, neeche line `1px solid #e6eaf0`. `mark`: padding `4px 12px`, kone `99px`, `14px`; `.paid` `#d9f3e6`, `#0b5a39`; `.wait` `#fff0d0`, `#6d4a00`.' }, html: '<div class="app"><aside><b>Kiln</b><a class="on" href="#a">Today</a><a href="#b">Orders</a><a href="#c">People</a></aside><main><h1>Thursday, slow and good</h1><div class="nums"><section><span>Orders</span><b>38</b><i class="up">+6</i></section><section><span>Visitors</span><b>412</b><i class="down">-30</i></section><section><span>In the oven</span><b>114</b></section></div><table><thead><tr><th>Order</th><th>Who</th><th>State</th></tr></thead><tbody><tr><td>1184</td><td>Asha Verma</td><td><mark class="paid">paid</mark></td></tr><tr><td>1185</td><td>Omar Khan</td><td><mark class="wait">waiting</mark></td></tr><tr><td>1186</td><td>Hotel Tidewater</td><td><mark class="paid">paid</mark></td></tr></tbody></table></main></div>', starter: `body {
  margin: 0;
  font: 16px/1.45 system-ui;
  color: #17202c;
  background: #f2f4f7;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 1fr;
  }
}
aside {
  background: #17202c;
  color: #aeb9c7;
  padding: 16px;
  display: flex;
  gap: 6px;
  overflow-x: auto;
}
@media (min-width: 760px) {
  aside {
    flex-direction: column;
  }
}
aside b {
  color: white;
  font-size: 20px;
  padding: 8px 10px;
}
aside a {
  padding: 10px 14px;
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
}
aside .on {
  background: #2a3646;
  color: white;
}
main {
  padding: 24px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 26px;
}
.nums {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
}
.nums section {
  background: white;
  border-radius: 16px;
  padding: 18px;
}
.nums span {
  display: block;
  color: #5d6b7c;
  font-size: 14px;
}
.nums b {
  font-size: 34px;
  font-variant-numeric: tabular-nums;
}
.nums i {
  font-style: normal;
  font-weight: 600;
  margin-left: 8px;
}
.up {
  color: #0f7b4f;
}
.up::before {
  content: "▲ ";
}
.down {
  color: #b3261e;
}
.down::before {
  content: "▼ ";
}
/* Step 5: write here */`, test: 'return sheet("body {\\n  margin: 0;\\n  font: 16px/1.45 system-ui;\\n  color: #17202c;\\n  background: #f2f4f7;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 200px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n}\\naside {\\n  background: #17202c;\\n  color: #aeb9c7;\\n  padding: 16px;\\n  display: flex;\\n  gap: 6px;\\n  overflow-x: auto;\\n}\\n@media (min-width: 760px) {\\n  aside {\\n    flex-direction: column;\\n  }\\n}\\naside b {\\n  color: white;\\n  font-size: 20px;\\n  padding: 8px 10px;\\n}\\naside a {\\n  padding: 10px 14px;\\n  border-radius: 10px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\naside .on {\\n  background: #2a3646;\\n  color: white;\\n}\\nmain {\\n  padding: 24px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 26px;\\n}\\n.nums {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\\n  gap: 14px;\\n}\\n.nums section {\\n  background: white;\\n  border-radius: 16px;\\n  padding: 18px;\\n}\\n.nums span {\\n  display: block;\\n  color: #5d6b7c;\\n  font-size: 14px;\\n}\\n.nums b {\\n  font-size: 34px;\\n  font-variant-numeric: tabular-nums;\\n}\\n.nums i {\\n  font-style: normal;\\n  font-weight: 600;\\n  margin-left: 8px;\\n}\\n.up {\\n  color: #0f7b4f;\\n}\\n.up::before {\\n  content: \\"▲ \\";\\n}\\n.down {\\n  color: #b3261e;\\n}\\n.down::before {\\n  content: \\"▼ \\";\\n}\\ntable {\\n  width: 100%;\\n  margin-top: 18px;\\n  background: white;\\n  border-collapse: collapse;\\n  border-radius: 16px;\\n  overflow: hidden;\\n}\\nth, td {\\n  text-align: left;\\n  padding: 14px 18px;\\n  border-bottom: 1px solid #e6eaf0;\\n}\\nmark {\\n  padding: 4px 12px;\\n  border-radius: 99px;\\n  font-size: 14px;\\n}\\n.paid {\\n  background: #d9f3e6;\\n  color: #0b5a39;\\n}\\n.wait {\\n  background: #fff0d0;\\n  color: #6d4a00;\\n}");', solution: `body {
  margin: 0;
  font: 16px/1.45 system-ui;
  color: #17202c;
  background: #f2f4f7;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 1fr;
  }
}
aside {
  background: #17202c;
  color: #aeb9c7;
  padding: 16px;
  display: flex;
  gap: 6px;
  overflow-x: auto;
}
@media (min-width: 760px) {
  aside {
    flex-direction: column;
  }
}
aside b {
  color: white;
  font-size: 20px;
  padding: 8px 10px;
}
aside a {
  padding: 10px 14px;
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
}
aside .on {
  background: #2a3646;
  color: white;
}
main {
  padding: 24px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 26px;
}
.nums {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
}
.nums section {
  background: white;
  border-radius: 16px;
  padding: 18px;
}
.nums span {
  display: block;
  color: #5d6b7c;
  font-size: 14px;
}
.nums b {
  font-size: 34px;
  font-variant-numeric: tabular-nums;
}
.nums i {
  font-style: normal;
  font-weight: 600;
  margin-left: 8px;
}
.up {
  color: #0f7b4f;
}
.up::before {
  content: "▲ ";
}
.down {
  color: #b3261e;
}
.down::before {
  content: "▼ ";
}
table {
  width: 100%;
  margin-top: 18px;
  background: white;
  border-collapse: collapse;
  border-radius: 16px;
  overflow: hidden;
}
th, td {
  text-align: left;
  padding: 14px 18px;
  border-bottom: 1px solid #e6eaf0;
}
mark {
  padding: 4px 12px;
  border-radius: 99px;
  font-size: 14px;
}
.paid {
  background: #d9f3e6;
  color: #0b5a39;
}
.wait {
  background: #fff0d0;
  color: #6d4a00;
}` } },
  ],
};
