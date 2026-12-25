export default {
  id: 'pdf-report',
  title: { en: 'Project: a yearly report with a cover, contents and charts', hi: 'Project: cover, contents aur charts wali saalana report' },
  blocks: [
    { en: 'Companies, schools and clubs pay designers for this every year: a cover over the whole page, a table of contents with dots, a page with big numbers and a chart. The chart is SVG, so it stays razor sharp in the PDF.', hi: 'Companies, schools aur clubs har saal iske liye designer ko paise dete hain: poore page ka cover, dots wali contents list, bade numbers wala page aur chart. Chart SVG hai, isliye PDF mein bilkul saaf rehta hai.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** The sheet: `.page` is 210mm wide, 296.8mm high, has 22mm of padding, hides what sticks out and starts a new page after itself (`break-after: page`).', hi: '**Step 1.** Sheet: `.page` 210mm chauda, 296.8mm lamba, padding 22mm, bahar ka hissa chhupaye, apne baad naya page (`break-after: page`).' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  /* Step 1: write here */
</style>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }\\n  @media screen { body { zoom: 0.43; } }\\n  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }\\n\\u003c/style>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
</style>` } },
    { exercise: { task: { en: '**Step 2.** The cover: a `section` with the classes `page` and `cover`, the `h1` `A year of growing` and the paragraph `Annual report 2026, Hill Forest Trust`.', hi: '**Step 2.** Cover: `page` aur `cover` classes wala `section`, `h1` `A year of growing`, paragraph `Annual report 2026, Hill Forest Trust`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
</style>
<!-- Step 2: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }\\n  @media screen { body { zoom: 0.43; } }\\n  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }\\n\\u003c/style>\\n\\u003csection class=\\"page cover\\">\\n  \\u003ch1>A year of growing\\u003c/h1>\\n  \\u003cp>Annual report 2026, Hill Forest Trust\\u003c/p>\\n\\u003c/section>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>` } },
    { exercise: { task: { en: '**Step 3.** `.cover` is a grid with `align-content: end`, text `white`, background: the shade `linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%))` over `photos/forest.jpg`, centred, `cover`. `h1`: 64pt, line height 1, weight 800, no margin.', hi: '**Step 3.** `.cover` grid, `align-content: end`, text `white`, background: chhaya `linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%))`, neeche `photos/forest.jpg`, beech, `cover`. `h1`: 64pt, line height 1, weight 800, margin 0.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  /* Step 3: write here */
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }\\n  @media screen { body { zoom: 0.43; } }\\n  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }\\n  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }\\n  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }\\n\\u003c/style>\\n\\u003csection class=\\"page cover\\">\\n  \\u003ch1>A year of growing\\u003c/h1>\\n  \\u003cp>Annual report 2026, Hill Forest Trust\\u003c/p>\\n\\u003c/section>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>` } },
    { exercise: { task: { en: '**Step 4.** The contents: a `section` with the class `page`, the `h2` `Contents` and an `ol` with the class `toc` and three links in items: `Numbers of the year` to `#numbers`, `Trees by month` to `#trees`, `Thank you` to `#thanks`. After the text of each link, inside the link, a `span` with the page: `3`, `3`, `4`.', hi: '**Step 4.** Contents: class `page` wala `section`, `h2` `Contents`, class `toc` ki `ol`, teen items mein links: `Numbers of the year` (`#numbers`), `Trees by month` (`#trees`), `Thank you` (`#thanks`). Har link ke andar text ke baad `span` mein page: `3`, `3`, `4`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<!-- Step 4: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }\\n  @media screen { body { zoom: 0.43; } }\\n  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }\\n  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }\\n  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }\\n\\u003c/style>\\n\\u003csection class=\\"page cover\\">\\n  \\u003ch1>A year of growing\\u003c/h1>\\n  \\u003cp>Annual report 2026, Hill Forest Trust\\u003c/p>\\n\\u003c/section>\\n\\u003csection class=\\"page\\">\\n  \\u003ch2>Contents\\u003c/h2>\\n  \\u003col class=\\"toc\\">\\n    \\u003cli>\\u003ca href=\\"#numbers\\">Numbers of the year\\u003cspan>3\\u003c/span>\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#trees\\">Trees by month\\u003cspan>3\\u003c/span>\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#thanks\\">Thank you\\u003cspan>4\\u003c/span>\\u003c/a>\\u003c/li>\\n  \\u003c/ol>\\n\\u003c/section>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<section class="page">
  <h2>Contents</h2>
  <ol class="toc">
    <li><a href="#numbers">Numbers of the year<span>3</span></a></li>
    <li><a href="#trees">Trees by month<span>3</span></a></li>
    <li><a href="#thanks">Thank you<span>4</span></a></li>
  </ol>
</section>` } },
    { exercise: { task: { en: '**Step 5.** The dots: `.toc` has no padding. `.toc a` is a flex box, `align-items: baseline`, inherits the colour, has no underline. The dots come from `.toc span::before`: `content: ""`, but first the `span` must grow: `.toc span` has `flex: 1`, is itself a flex box with `align-items: baseline`, and its `::before` has `flex: 1`, `border-bottom: 1px dotted #7b8f97` and the margin `0 8px`. `h2` is 34pt big with weight 800.', hi: '**Step 5.** Dots: `.toc` padding 0. `.toc a` flex box, `align-items: baseline`, rang inherit, underline nahi. `.toc span` `flex: 1`, khud flex box, `align-items: baseline`; uska `::before`: `content: ""`, `flex: 1`, `border-bottom: 1px dotted #7b8f97`, margin `0 8px`. `h2` 34pt, weight 800.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
  /* Step 5: write here */
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<section class="page">
  <h2>Contents</h2>
  <ol class="toc">
    <li><a href="#numbers">Numbers of the year<span>3</span></a></li>
    <li><a href="#trees">Trees by month<span>3</span></a></li>
    <li><a href="#thanks">Thank you<span>4</span></a></li>
  </ol>
</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }\\n  @media screen { body { zoom: 0.43; } }\\n  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }\\n  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }\\n  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }\\n  .toc { padding: 0; }\\n  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }\\n  .toc span { flex: 1; display: flex; align-items: baseline; }\\n  .toc span::before { content: \\"\\"; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }\\n  h2 { font-size: 34pt; font-weight: 800; }\\n\\u003c/style>\\n\\u003csection class=\\"page cover\\">\\n  \\u003ch1>A year of growing\\u003c/h1>\\n  \\u003cp>Annual report 2026, Hill Forest Trust\\u003c/p>\\n\\u003c/section>\\n\\u003csection class=\\"page\\">\\n  \\u003ch2>Contents\\u003c/h2>\\n  \\u003col class=\\"toc\\">\\n    \\u003cli>\\u003ca href=\\"#numbers\\">Numbers of the year\\u003cspan>3\\u003c/span>\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#trees\\">Trees by month\\u003cspan>3\\u003c/span>\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#thanks\\">Thank you\\u003cspan>4\\u003c/span>\\u003c/a>\\u003c/li>\\n  \\u003c/ol>\\n\\u003c/section>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
  .toc { padding: 0; }
  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }
  .toc span { flex: 1; display: flex; align-items: baseline; }
  .toc span::before { content: ""; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }
  h2 { font-size: 34pt; font-weight: 800; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<section class="page">
  <h2>Contents</h2>
  <ol class="toc">
    <li><a href="#numbers">Numbers of the year<span>3</span></a></li>
    <li><a href="#trees">Trees by month<span>3</span></a></li>
    <li><a href="#thanks">Thank you<span>4</span></a></li>
  </ol>
</section>` } },
    { exercise: { task: { en: '**Step 6.** The numbers: a `section` with the class `page` and the id `numbers`, the `h2` `Numbers of the year`, a `div` with the class `big` holding three `p`: `<b>48,200</b> trees planted`, `<b>1,140</b> helpers`, `<b>91%</b> still alive`. Below it an `h3` with the id `trees` and the text `Trees by month`, and the empty `svg` with the id `chart`, `viewBox="0 0 600 260"`, `role="img"`, `aria-label` `Bar chart, most trees in July`.', hi: '**Step 6.** Numbers: class `page`, id `numbers` wala `section`, `h2` `Numbers of the year`, class `big` ke `div` mein teen `p`: `<b>48,200</b> trees planted`, `<b>1,140</b> helpers`, `<b>91%</b> still alive`. Neeche id `trees` wala `h3` `Trees by month`, aur khaali `svg`: id `chart`, `viewBox="0 0 600 260"`, `role="img"`, `aria-label` `Bar chart, most trees in July`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
  .toc { padding: 0; }
  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }
  .toc span { flex: 1; display: flex; align-items: baseline; }
  .toc span::before { content: ""; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }
  h2 { font-size: 34pt; font-weight: 800; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<section class="page">
  <h2>Contents</h2>
  <ol class="toc">
    <li><a href="#numbers">Numbers of the year<span>3</span></a></li>
    <li><a href="#trees">Trees by month<span>3</span></a></li>
    <li><a href="#thanks">Thank you<span>4</span></a></li>
  </ol>
</section>
<!-- Step 6: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }\\n  @media screen { body { zoom: 0.43; } }\\n  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }\\n  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }\\n  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }\\n  .toc { padding: 0; }\\n  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }\\n  .toc span { flex: 1; display: flex; align-items: baseline; }\\n  .toc span::before { content: \\"\\"; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }\\n  h2 { font-size: 34pt; font-weight: 800; }\\n\\u003c/style>\\n\\u003csection class=\\"page cover\\">\\n  \\u003ch1>A year of growing\\u003c/h1>\\n  \\u003cp>Annual report 2026, Hill Forest Trust\\u003c/p>\\n\\u003c/section>\\n\\u003csection class=\\"page\\">\\n  \\u003ch2>Contents\\u003c/h2>\\n  \\u003col class=\\"toc\\">\\n    \\u003cli>\\u003ca href=\\"#numbers\\">Numbers of the year\\u003cspan>3\\u003c/span>\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#trees\\">Trees by month\\u003cspan>3\\u003c/span>\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#thanks\\">Thank you\\u003cspan>4\\u003c/span>\\u003c/a>\\u003c/li>\\n  \\u003c/ol>\\n\\u003c/section>\\n\\u003csection class=\\"page\\" id=\\"numbers\\">\\n  \\u003ch2>Numbers of the year\\u003c/h2>\\n  \\u003cdiv class=\\"big\\">\\n    \\u003cp>\\u003cb>48,200\\u003c/b> trees planted\\u003c/p>\\n    \\u003cp>\\u003cb>1,140\\u003c/b> helpers\\u003c/p>\\n    \\u003cp>\\u003cb>91%\\u003c/b> still alive\\u003c/p>\\n  \\u003c/div>\\n  \\u003ch3 id=\\"trees\\">Trees by month\\u003c/h3>\\n  \\u003csvg id=\\"chart\\" viewBox=\\"0 0 600 260\\" role=\\"img\\" aria-label=\\"Bar chart, most trees in July\\">\\u003c/svg>\\n\\u003c/section>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
  .toc { padding: 0; }
  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }
  .toc span { flex: 1; display: flex; align-items: baseline; }
  .toc span::before { content: ""; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }
  h2 { font-size: 34pt; font-weight: 800; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<section class="page">
  <h2>Contents</h2>
  <ol class="toc">
    <li><a href="#numbers">Numbers of the year<span>3</span></a></li>
    <li><a href="#trees">Trees by month<span>3</span></a></li>
    <li><a href="#thanks">Thank you<span>4</span></a></li>
  </ol>
</section>
<section class="page" id="numbers">
  <h2>Numbers of the year</h2>
  <div class="big">
    <p><b>48,200</b> trees planted</p>
    <p><b>1,140</b> helpers</p>
    <p><b>91%</b> still alive</p>
  </div>
  <h3 id="trees">Trees by month</h3>
  <svg id="chart" viewBox="0 0 600 260" role="img" aria-label="Bar chart, most trees in July"></svg>
</section>` } },
    { exercise: { task: { en: '**Step 7.** `.big` is a grid with three equal columns and a gap of 8mm. `.big p`: padding 8mm, background `#e6f0ea`, corners 5mm, no margin. `.big b` is a block of 30pt in `#14613f`.', hi: '**Step 7.** `.big` teen barabar columns ka grid, gap 8mm. `.big p`: padding 8mm, background `#e6f0ea`, kone 5mm, margin 0. `.big b` block, 30pt, rang `#14613f`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
  .toc { padding: 0; }
  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }
  .toc span { flex: 1; display: flex; align-items: baseline; }
  .toc span::before { content: ""; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }
  h2 { font-size: 34pt; font-weight: 800; }
  /* Step 7: write here */
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<section class="page">
  <h2>Contents</h2>
  <ol class="toc">
    <li><a href="#numbers">Numbers of the year<span>3</span></a></li>
    <li><a href="#trees">Trees by month<span>3</span></a></li>
    <li><a href="#thanks">Thank you<span>4</span></a></li>
  </ol>
</section>
<section class="page" id="numbers">
  <h2>Numbers of the year</h2>
  <div class="big">
    <p><b>48,200</b> trees planted</p>
    <p><b>1,140</b> helpers</p>
    <p><b>91%</b> still alive</p>
  </div>
  <h3 id="trees">Trees by month</h3>
  <svg id="chart" viewBox="0 0 600 260" role="img" aria-label="Bar chart, most trees in July"></svg>
</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }\\n  @media screen { body { zoom: 0.43; } }\\n  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }\\n  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }\\n  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }\\n  .toc { padding: 0; }\\n  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }\\n  .toc span { flex: 1; display: flex; align-items: baseline; }\\n  .toc span::before { content: \\"\\"; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }\\n  h2 { font-size: 34pt; font-weight: 800; }\\n  .big { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8mm; }\\n  .big p { padding: 8mm; background: #e6f0ea; border-radius: 5mm; margin: 0; }\\n  .big b { display: block; font-size: 30pt; color: #14613f; }\\n\\u003c/style>\\n\\u003csection class=\\"page cover\\">\\n  \\u003ch1>A year of growing\\u003c/h1>\\n  \\u003cp>Annual report 2026, Hill Forest Trust\\u003c/p>\\n\\u003c/section>\\n\\u003csection class=\\"page\\">\\n  \\u003ch2>Contents\\u003c/h2>\\n  \\u003col class=\\"toc\\">\\n    \\u003cli>\\u003ca href=\\"#numbers\\">Numbers of the year\\u003cspan>3\\u003c/span>\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#trees\\">Trees by month\\u003cspan>3\\u003c/span>\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#thanks\\">Thank you\\u003cspan>4\\u003c/span>\\u003c/a>\\u003c/li>\\n  \\u003c/ol>\\n\\u003c/section>\\n\\u003csection class=\\"page\\" id=\\"numbers\\">\\n  \\u003ch2>Numbers of the year\\u003c/h2>\\n  \\u003cdiv class=\\"big\\">\\n    \\u003cp>\\u003cb>48,200\\u003c/b> trees planted\\u003c/p>\\n    \\u003cp>\\u003cb>1,140\\u003c/b> helpers\\u003c/p>\\n    \\u003cp>\\u003cb>91%\\u003c/b> still alive\\u003c/p>\\n  \\u003c/div>\\n  \\u003ch3 id=\\"trees\\">Trees by month\\u003c/h3>\\n  \\u003csvg id=\\"chart\\" viewBox=\\"0 0 600 260\\" role=\\"img\\" aria-label=\\"Bar chart, most trees in July\\">\\u003c/svg>\\n\\u003c/section>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
  .toc { padding: 0; }
  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }
  .toc span { flex: 1; display: flex; align-items: baseline; }
  .toc span::before { content: ""; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }
  h2 { font-size: 34pt; font-weight: 800; }
  .big { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8mm; }
  .big p { padding: 8mm; background: #e6f0ea; border-radius: 5mm; margin: 0; }
  .big b { display: block; font-size: 30pt; color: #14613f; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<section class="page">
  <h2>Contents</h2>
  <ol class="toc">
    <li><a href="#numbers">Numbers of the year<span>3</span></a></li>
    <li><a href="#trees">Trees by month<span>3</span></a></li>
    <li><a href="#thanks">Thank you<span>4</span></a></li>
  </ol>
</section>
<section class="page" id="numbers">
  <h2>Numbers of the year</h2>
  <div class="big">
    <p><b>48,200</b> trees planted</p>
    <p><b>1,140</b> helpers</p>
    <p><b>91%</b> still alive</p>
  </div>
  <h3 id="trees">Trees by month</h3>
  <svg id="chart" viewBox="0 0 600 260" role="img" aria-label="Bar chart, most trees in July"></svg>
</section>` } },
    { exercise: { task: { en: '**Step 8.** The chart draws itself. A `script` with `const trees = [2, 3, 4, 5, 7, 11, 14, 12, 8, 5, 3, 2];` puts one `rect` per month into `#chart`: `x` = month × 50 + 8, `width` 34, height = trees × 16, `y` = 240 − height, `fill` `#14613f`.', hi: '**Step 8.** Chart khud banta hai. `script` mein `const trees = [2, 3, 4, 5, 7, 11, 14, 12, 8, 5, 3, 2];`, har mahine ka ek `rect` `#chart` mein: `x` = mahina × 50 + 8, `width` 34, height = trees × 16, `y` = 240 − height, `fill` `#14613f`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
  .toc { padding: 0; }
  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }
  .toc span { flex: 1; display: flex; align-items: baseline; }
  .toc span::before { content: ""; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }
  h2 { font-size: 34pt; font-weight: 800; }
  .big { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8mm; }
  .big p { padding: 8mm; background: #e6f0ea; border-radius: 5mm; margin: 0; }
  .big b { display: block; font-size: 30pt; color: #14613f; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<section class="page">
  <h2>Contents</h2>
  <ol class="toc">
    <li><a href="#numbers">Numbers of the year<span>3</span></a></li>
    <li><a href="#trees">Trees by month<span>3</span></a></li>
    <li><a href="#thanks">Thank you<span>4</span></a></li>
  </ol>
</section>
<section class="page" id="numbers">
  <h2>Numbers of the year</h2>
  <div class="big">
    <p><b>48,200</b> trees planted</p>
    <p><b>1,140</b> helpers</p>
    <p><b>91%</b> still alive</p>
  </div>
  <h3 id="trees">Trees by month</h3>
  <svg id="chart" viewBox="0 0 600 260" role="img" aria-label="Bar chart, most trees in July"></svg>
</section>
<!-- Step 8: write here -->`, test: `return ck([["js:$$('#chart rect').length === 12","There should be 12 bars.","12 bars hone chahiye."],["js:(() => { const r = $$('#chart rect')[6]; return r && +r.getAttribute('x') === 308 && +r.getAttribute('height') === 224 && +r.getAttribute('y') === 16 && +r.getAttribute('width') === 34; })()","The bar of July (number 6) should have x 308, y 16, height 224, width 34.","July ka bar (number 6): x 308, y 16, height 224, width 34."]]);`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 system-ui, sans-serif; color: #1c2b33; }
  @media screen { body { zoom: 0.43; } }
  .page { width: 210mm; height: 296.8mm; padding: 22mm; overflow: hidden; break-after: page; }
  .cover { display: grid; align-content: end; color: white; background: linear-gradient(rgb(10 40 30 / 10%), rgb(10 40 30 / 85%)), url(photos/forest.jpg) center / cover; }
  h1 { font-size: 64pt; line-height: 1; font-weight: 800; margin: 0; }
  .toc { padding: 0; }
  .toc a { display: flex; align-items: baseline; color: inherit; text-decoration: none; }
  .toc span { flex: 1; display: flex; align-items: baseline; }
  .toc span::before { content: ""; flex: 1; border-bottom: 1px dotted #7b8f97; margin: 0 8px; }
  h2 { font-size: 34pt; font-weight: 800; }
  .big { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8mm; }
  .big p { padding: 8mm; background: #e6f0ea; border-radius: 5mm; margin: 0; }
  .big b { display: block; font-size: 30pt; color: #14613f; }
</style>
<section class="page cover">
  <h1>A year of growing</h1>
  <p>Annual report 2026, Hill Forest Trust</p>
</section>
<section class="page">
  <h2>Contents</h2>
  <ol class="toc">
    <li><a href="#numbers">Numbers of the year<span>3</span></a></li>
    <li><a href="#trees">Trees by month<span>3</span></a></li>
    <li><a href="#thanks">Thank you<span>4</span></a></li>
  </ol>
</section>
<section class="page" id="numbers">
  <h2>Numbers of the year</h2>
  <div class="big">
    <p><b>48,200</b> trees planted</p>
    <p><b>1,140</b> helpers</p>
    <p><b>91%</b> still alive</p>
  </div>
  <h3 id="trees">Trees by month</h3>
  <svg id="chart" viewBox="0 0 600 260" role="img" aria-label="Bar chart, most trees in July"></svg>
</section>
<script>
  const trees = [2, 3, 4, 5, 7, 11, 14, 12, 8, 5, 3, 2];
  chart.innerHTML = trees.map((n, i) => \`<rect x="\${i * 50 + 8}" y="\${240 - n * 16}" width="34" height="\${n * 16}" fill="#14613f"/>\`).join('');
</script>`, hint: { en: 'Inside an `svg`, `innerHTML` works as well. `trees.map((n, i) => …)` gives the number and the month.', hi: '`svg` ke andar bhi `innerHTML` chalta hai. `trees.map((n, i) => …)` number aur mahina deta hai.' } } },
    { tip: { en: 'In the PDF the lines of the contents are links: a tap jumps to the page. The browser makes that from `href="#numbers"` by itself.', hi: 'PDF mein contents ki lines link hoti hain: tap se page par pahunch jaate hain. Browser ye `href="#numbers"` se khud banata hai.' } },
    { exercise: { task: { en: 'The last page: a `section` with the classes `page` and `end` and the id `thanks`, the `h2` `Thank you`. `.end` puts its content into the middle (`display: grid; place-content: center`), background `#14613f`, text `white`. The last page may not start another one: `break-after: auto`.', hi: 'Aakhri page: `page` aur `end` classes, id `thanks` wala `section`, `h2` `Thank you`. `.end` content beech mein (`display: grid; place-content: center`), background `#14613f`, text `white`. Aakhri ke baad naya page nahi: `break-after: auto`.' }, starter: `<style>
  .page { height: 296.8mm; break-after: page; }
</style>`, test: 'return same("\\u003cstyle>\\n  .page { height: 296.8mm; break-after: page; }\\n  .end { display: grid; place-content: center; background: #14613f; color: white; break-after: auto; }\\n\\u003c/style>\\n\\u003csection class=\\"page end\\" id=\\"thanks\\">\\n  \\u003ch2>Thank you\\u003c/h2>\\n\\u003c/section>");', solution: `<style>
  .page { height: 296.8mm; break-after: page; }
  .end { display: grid; place-content: center; background: #14613f; color: white; break-after: auto; }
</style>
<section class="page end" id="thanks">
  <h2>Thank you</h2>
</section>` } },
  ],
};
