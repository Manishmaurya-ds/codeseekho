export default {
  id: 'pdf-headers-numbers',
  title: { en: 'Headers, footers and page numbers', hi: 'Header, footer aur page number' },
  blocks: [
    { en: `There are two ways to put something on **every** page.

**1. Boxes in the margin.** Inside \`@page\` you fill the margin areas: \`@top-left\`, \`@top-center\`, \`@top-right\`, \`@bottom-left\`, \`@bottom-center\`, \`@bottom-right\`. \`counter(page)\` is the number of this page, \`counter(pages)\` of all. Works in Chrome and Edge from version 131.

**2. A fixed element.** \`position: fixed\` in print repeats the element on every page. Works everywhere, but can't count pages.`, hi: `**Har** page par kuch rakhne ke do tareeke hain.

**1. Margin ke dabbe.** \`@page\` ke andar margin bharo: \`@top-left\`, \`@top-center\`, \`@top-right\`, \`@bottom-left\`, \`@bottom-center\`, \`@bottom-right\`. \`counter(page)\` is page ka number, \`counter(pages)\` total. Chrome aur Edge 131 se chalta hai.

**2. Fixed element.** Print mein \`position: fixed\` element ko har page par dohrata hai. Har jagah chalta hai, par page gin nahi sakta.` },
    { title: { en: 'Page 1 of 3', hi: 'Page 1 of 3' }, code: `<style>
  @page {
    size: A5; margin: 20mm 15mm;
    @top-left { content: "Science project"; font: 9pt Georgia; color: #777; }
    @top-right { content: "Class 9"; font: 9pt Georgia; color: #777; }
    @bottom-center { content: "Page " counter(page) " of " counter(pages); font: 9pt Georgia; }
  }
  @page :first {
    @top-left { content: ""; }
    @top-right { content: ""; }
    @bottom-center { content: ""; }
  }
  h1, h2 { break-before: page; }
  h1 { break-before: auto; padding-top: 50mm; text-align: center; }
</style>
<h1>Volcanoes</h1>
<h2>What is inside?</h2><p>Hot rock called magma.</p>
<h2>Famous ones</h2><p>Barren Island is the only active volcano of India.</p>` },
    { how: { en: `1. The texts stand in the margin of the paper, so the page needs a margin.
2. \`content\` joins texts and counters with spaces between them.
3. The cover (\`:first\`) gets empty texts.
4. You see the lines only in the PDF, not on the screen.`, hi: `1. Text kaagaz ke margin mein hai, isliye page ko margin chahiye.
2. \`content\` text aur counters ko space se jodta hai.
3. Cover (\`:first\`) ko khaali text.
4. Ye lines sirf PDF mein dikhti hain, screen par nahi.` } },
    { title: { en: 'A fixed line on every page', hi: 'Har page par fixed line' }, code: `<style>
  @page { size: A5; margin: 15mm; }
  .foot { display: none; }
  @media print {
    .foot { display: block; position: fixed; bottom: 0; left: 0; right: 0; text-align: center; font-size: 9pt; color: gray; }
    body { padding-bottom: 12mm; }
  }
</style>
<p class="foot">Sunrise School, Udaipur, 0294 111 222</p>
<h1>Circular</h1>
<p>The winter holidays begin on 24 December.</p>` },
    { how: { en: `1. \`fixed\` in print means: at the same place on every sheet.
2. The padding keeps free space, so that the text does not run into the line.`, hi: `1. Print mein \`fixed\` matlab: har sheet par ek hi jagah.
2. Padding jagah khaali rakhti hai taaki text line se na takraye.` } },
    { h: { en: 'Number the chapters by itself', hi: 'Chapters khud number ho' } },
    { en: '`counter-reset: chapter` on the parent starts a counter, `counter-increment: chapter` adds one, `content: counter(chapter)` shows it. This also works on the screen.', hi: 'Parent par `counter-reset: chapter` counter shuru karta hai, `counter-increment: chapter` ek jodta hai, `content: counter(chapter)` dikhata hai. Ye screen par bhi chalta hai.' },
    { title: { en: 'Chapter 1, Chapter 2 …', hi: 'Chapter 1, Chapter 2 …' }, code: `<style>
  body { counter-reset: chapter; }
  h2 { counter-increment: chapter; }
  h2::before { content: "Chapter " counter(chapter) ": "; color: #b08d57; }
</style>
<h2>The letter</h2>
<h2>The journey</h2>
<h2>The return</h2>` },
    { how: { en: 'Move the chapters around: the numbers always stay right.', hi: 'Chapters ki jagah badlo: numbers hamesha sahi rehte hain.' } },
    { quiz: [{ q: { en: '? What does `counter(pages)` show?', hi: '`counter(pages)` kya dikhata hai?' }, options: [{ en: 'This page', hi: 'Ye page' }, { en: 'The number of all pages', hi: 'Saare pages ki ginti' }, { en: 'The number of words', hi: 'Shabdon ki ginti' }, '1'], answer: 1, why: { en: '`counter(page)` without s is the current one.', hi: 'Bina s ka `counter(page)` abhi wala hai.' } }, { q: { en: '? `position: fixed` in a PDF of five pages: how often do you see the element?', hi: 'Paanch page ke PDF mein `position: fixed`: element kitni baar dikhega?' }, options: [{ en: 'Once', hi: 'Ek baar' }, { en: 'Five times', hi: 'Paanch baar' }, { en: 'Never', hi: 'Kabhi nahi' }, { en: 'Only on the last page', hi: 'Sirf aakhri page par' }], answer: 1, why: { en: 'It is repeated on every sheet.', hi: 'Har sheet par dohraya jaata hai.' } }] },
    { exercise: { task: { en: 'Put the page number at the bottom centre of every page. The margin stays 20mm.', hi: 'Har page ke neeche beech mein page number do. Margin 20mm rahe.' }, starter: `<style>
  @page { margin: 20mm; }
</style>
<h1>Notes</h1>`, test: 'return ck(["tidy",["src:/@page[^{]*\\\\{[\\\\s\\\\S]*@bottom-center\\\\s*\\\\{\\\\s*content\\\\s*:\\\\s*counter\\\\(\\\\s*page\\\\s*\\\\)/","Inside @page: @bottom-center { content: counter(page); }","@page ke andar: @bottom-center { content: counter(page); }"],["src:/margin\\\\s*:\\\\s*20mm/","Keep margin: 20mm.","margin: 20mm rakho."]]);', solution: `<style>
  @page {
    margin: 20mm;
    @bottom-center { content: counter(page); }
  }
</style>
<h1>Notes</h1>` } },
    { exercise: { task: { en: 'Bottom right: `Page 1 of 9` with real numbers (`"Page "`, `" of "` and both counters).', hi: 'Neeche right: asli numbers ke saath `Page 1 of 9` (`"Page "`, `" of "` aur dono counters).' }, starter: `<style>
  @page { margin: 18mm; }
</style>
<h1>Thesis</h1>`, test: `return ck(["tidy",["src:/@bottom-right\\\\s*\\\\{\\\\s*content\\\\s*:\\\\s*[\\"']Page [\\"']\\\\s*counter\\\\(\\\\s*page\\\\s*\\\\)\\\\s*[\\"'] of [\\"']\\\\s*counter\\\\(\\\\s*pages\\\\s*\\\\)/","@bottom-right { content: \\"Page \\" counter(page) \\" of \\" counter(pages); }","@bottom-right { content: \\"Page \\" counter(page) \\" of \\" counter(pages); }"]]);`, solution: `<style>
  @page {
    margin: 18mm;
    @bottom-right { content: "Page " counter(page) " of " counter(pages); }
  }
</style>
<h1>Thesis</h1>` } },
    { exercise: { task: { en: 'Put `Annual report 2026` at the top left of every page, but not on the first one.', hi: 'Har page ke upar left `Annual report 2026`, par pehle page par nahi.' }, starter: `<style>
  @page { margin: 20mm; }
</style>
<h1>Annual report</h1>`, test: `return ck(["tidy",["src:/@page\\\\s*\\\\{[\\\\s\\\\S]*?@top-left\\\\s*\\\\{\\\\s*content\\\\s*:\\\\s*[\\"']Annual report 2026[\\"']/","@page needs @top-left with the text Annual report 2026.","@page mein @top-left aur text Annual report 2026 chahiye."],["src:/@page\\\\s*:first\\\\s*\\\\{[\\\\s\\\\S]*?@top-left\\\\s*\\\\{\\\\s*content\\\\s*:\\\\s*(?:[\\"']\\\\s*[\\"']|none)/","On the first page (@page :first) the text is empty.","Pehle page (@page :first) par text khaali."]]);`, solution: `<style>
  @page {
    margin: 20mm;
    @top-left { content: "Annual report 2026"; }
  }
  @page :first {
    @top-left { content: ""; }
  }
</style>
<h1>Annual report</h1>` } },
    { exercise: { task: { en: 'Repeat the footer on every printed page: in print `.foot` is `position: fixed`, `bottom: 0`, `left: 0`, `right: 0` and centred.', hi: 'Footer har printed page par dohrao: print mein `.foot` `position: fixed`, `bottom: 0`, `left: 0`, `right: 0`, text beech mein.' }, starter: `<style>

</style>
<p>Dear parents,</p>
<footer class="foot">Office hours 9 to 1</footer>`, test: 'return same("\\u003cstyle>\\n  @media print {\\n    .foot { position: fixed; bottom: 0; left: 0; right: 0; text-align: center; }\\n  }\\n\\u003c/style>\\n\\u003cp>Dear parents,\\u003c/p>\\n\\u003cfooter class=\\"foot\\">Office hours 9 to 1\\u003c/footer>");', solution: `<style>
  @media print {
    .foot { position: fixed; bottom: 0; left: 0; right: 0; text-align: center; }
  }
</style>
<p>Dear parents,</p>
<footer class="foot">Office hours 9 to 1</footer>` } },
    { exercise: { task: { en: 'Number the questions by itself: `body` resets the counter `q`, every `.q` adds one, and `.q::before` shows `Q1. `, `Q2. ` … (`"Q" counter(q) ". "`).', hi: 'Questions khud number ho: `body` counter `q` reset kare, har `.q` ek jode, aur `.q::before` `Q1. `, `Q2. ` … dikhaye (`"Q" counter(q) ". "`).' }, starter: `<style>

</style>
<p class="q">Name three rivers.</p>
<p class="q">Name two deserts.</p>`, test: 'return same("\\u003cstyle>\\n  body { counter-reset: q; }\\n  .q { counter-increment: q; }\\n  .q::before { content: \\"Q\\" counter(q) \\". \\"; }\\n\\u003c/style>\\n\\u003cp class=\\"q\\">Name three rivers.\\u003c/p>\\n\\u003cp class=\\"q\\">Name two deserts.\\u003c/p>");', solution: `<style>
  body { counter-reset: q; }
  .q { counter-increment: q; }
  .q::before { content: "Q" counter(q) ". "; }
</style>
<p class="q">Name three rivers.</p>
<p class="q">Name two deserts.</p>` } },
  ],
};
