export default {
  id: 'pdf-breaks',
  title: { en: 'Several pages: breaks', hi: 'Kai pages: breaks' },
  blocks: [
    { en: `The browser cuts a long page into sheets by itself. You decide where:

| Property | Meaning |
|---|---|
| \`break-before: page\` | start this on a new page |
| \`break-after: page\` | a new page after this |
| \`break-inside: avoid\` | never cut this in two |
| \`break-after: avoid\` | keep together with the next (for headings) |
| \`orphans: 3\`, \`widows: 3\` | at least 3 lines of a paragraph at the bottom and the top of a page |

In old code you find \`page-break-before: always\` and so on. Same meaning.

\`<thead>\` is repeated on every page by itself. So long tables stay readable.`, hi: `Browser lambe page ko khud sheets mein kaatta hai. Kahan, ye tum tay karo:

| Property | Matlab |
|---|---|
| \`break-before: page\` | naye page par shuru |
| \`break-after: page\` | iske baad naya page |
| \`break-inside: avoid\` | ise kabhi do mein mat kaato |
| \`break-after: avoid\` | agle ke saath rakho (headings ke liye) |
| \`orphans: 3\`, \`widows: 3\` | page ke neeche aur upar paragraph ki kam se kam 3 lines |

Purane code mein \`page-break-before: always\` waghera milta hai. Matlab wahi.

\`<thead>\` har page par khud dohraya jaata hai. Isliye lambi table padhne layak rehti hai.` },
    { title: { en: 'A booklet of three pages', hi: 'Teen page ki booklet' }, code: `<style>
  @page { size: A5; margin: 15mm; }
  body { font: 11pt/1.6 Georgia, serif; }
  .cover { height: 175mm; display: grid; place-items: center; text-align: center; break-after: page; background: #143d33; color: white; print-color-adjust: exact; border-radius: 6mm; }
  h2 { break-after: avoid; }
  .chapter { break-before: page; }
  .box { break-inside: avoid; border: 1px solid #143d33; border-radius: 4mm; padding: 5mm; }
</style>
<div class="cover"><div><h1>Balcony garden</h1><p>Ten plants for beginners</p></div></div>
<h2>Why plants?</h2>
<p>They clean the air, cool the wall and ask for nothing but water.</p>
<section class="chapter">
  <h2>Tulsi</h2>
  <p>Put it in the sun and water it in the morning.</p>
  <div class="box"><h3>Remember</h3><p>Pick the flowers, then more leaves grow.</p></div>
</section>` },
    { how: { en: `1. \`.cover\` fills the first sheet and ends it with \`break-after: page\`.
2. \`.chapter\` always begins on a new sheet.
3. \`h2 { break-after: avoid; }\`: a heading never stands alone at the bottom.
4. \`.box\` stays in one piece.
5. On the screen you see one long page. Press **Print / PDF** to see three sheets.`, hi: `1. \`.cover\` pehli sheet bharta hai aur \`break-after: page\` se khatam karta hai.
2. \`.chapter\` hamesha nayi sheet par shuru.
3. \`h2 { break-after: avoid; }\`: heading neeche akeli nahi rehti.
4. \`.box\` ek tukde mein rehta hai.
5. Screen par ek lamba page dikhta hai. Teen sheets ke liye **Print / PDF** dabao.` } },
    { quiz: [{ q: { en: '? A table row is cut in half between two pages. What helps?', hi: 'Table row do pages ke beech kat gayi. Kya madad karega?' }, options: [{ en: '`break-before: page` on `tr`', hi: '`tr` par `break-before: page`' }, { en: '`break-inside: avoid` on `tr`', hi: '`tr` par `break-inside: avoid`' }, { en: 'A smaller font', hi: 'Chhota font' }, '`<br>`'], answer: 1, why: { en: 'The row moves to the next page as a whole.', hi: 'Row poori agle page par chali jaati hai.' } }, { q: { en: '? Which element is repeated on every printed page?', hi: 'Har printed page par kaunsa element dohraya jaata hai?' }, options: ['`<caption>`', '`<thead>`', '`<header>`', '`<h1>`'], answer: 1, why: { en: 'That is one reason to use `thead`.', hi: '`thead` use karne ka ek kaaran yahi hai.' } }] },
    { exercise: { task: { en: 'Start every `h2` on a new page.', hi: 'Har `h2` naye page par shuru karo.' }, starter: `<style>

</style>
<h2>Day 1</h2><p>Arrival</p>
<h2>Day 2</h2><p>Beach</p>`, test: 'return same("\\u003cstyle>\\n  h2 { break-before: page; }\\n\\u003c/style>\\n\\u003ch2>Day 1\\u003c/h2>\\u003cp>Arrival\\u003c/p>\\n\\u003ch2>Day 2\\u003c/h2>\\u003cp>Beach\\u003c/p>");', solution: `<style>
  h2 { break-before: page; }
</style>
<h2>Day 1</h2><p>Arrival</p>
<h2>Day 2</h2><p>Beach</p>` } },
    { exercise: { task: { en: 'Never cut a `.recipe` in two pieces.', hi: '`.recipe` ko kabhi do tukdon mein mat kaato.' }, starter: `<style>

</style>
<div class="recipe"><h2>Raita</h2><p>Curd, cucumber, cumin</p></div>`, test: 'return same("\\u003cstyle>\\n  .recipe { break-inside: avoid; }\\n\\u003c/style>\\n\\u003cdiv class=\\"recipe\\">\\u003ch2>Raita\\u003c/h2>\\u003cp>Curd, cucumber, cumin\\u003c/p>\\u003c/div>");', solution: `<style>
  .recipe { break-inside: avoid; }
</style>
<div class="recipe"><h2>Raita</h2><p>Curd, cucumber, cumin</p></div>` } },
    { exercise: { task: { en: 'The cover page ends after `.cover`. All headings `h2` and `h3` stay together with the text that follows.', hi: 'Cover page `.cover` ke baad khatam ho. Saari headings `h2` aur `h3` apne agle text ke saath rahein.' }, starter: `<style>

</style>
<div class="cover"><h1>Project file</h1></div>
<h2>Aim</h2><p>To grow crystals</p>`, test: 'return same("\\u003cstyle>\\n  .cover { break-after: page; }\\n  h2, h3 { break-after: avoid; }\\n\\u003c/style>\\n\\u003cdiv class=\\"cover\\">\\u003ch1>Project file\\u003c/h1>\\u003c/div>\\n\\u003ch2>Aim\\u003c/h2>\\u003cp>To grow crystals\\u003c/p>");', solution: `<style>
  .cover { break-after: page; }
  h2, h3 { break-after: avoid; }
</style>
<div class="cover"><h1>Project file</h1></div>
<h2>Aim</h2><p>To grow crystals</p>` } },
    { exercise: { task: { en: 'Long table: keep each row (`tr`) in one piece, and turn the first row into a `thead` so that it is repeated.', hi: 'Lambi table: har row (`tr`) ek tukde mein, aur pehli row ko `thead` banao taaki dohraye.' }, starter: `<style>

</style>
<table>
  <tr><th>Roll</th><th>Name</th></tr>
  <tbody>
    <tr><td>1</td><td>Aarav</td></tr>
    <tr><td>2</td><td>Bhavna</td></tr>
  </tbody>
</table>`, test: 'return same("\\u003cstyle>\\n  tr { break-inside: avoid; }\\n\\u003c/style>\\n\\u003ctable>\\n  \\u003cthead>\\n    \\u003ctr>\\u003cth>Roll\\u003c/th>\\u003cth>Name\\u003c/th>\\u003c/tr>\\n  \\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003ctd>1\\u003c/td>\\u003ctd>Aarav\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>2\\u003c/td>\\u003ctd>Bhavna\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n\\u003c/table>");', solution: `<style>
  tr { break-inside: avoid; }
</style>
<table>
  <thead>
    <tr><th>Roll</th><th>Name</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Aarav</td></tr>
    <tr><td>2</td><td>Bhavna</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: 'Set `p` so that at least 3 lines stay at the bottom and at the top of a page.', hi: '`p` ko aise set karo ki page ke neeche aur upar kam se kam 3 lines rahein.' }, starter: `<style>

</style>
<p>A long text about the history of the railway …</p>`, test: 'return same("\\u003cstyle>\\n  p { orphans: 3; widows: 3; }\\n\\u003c/style>\\n\\u003cp>A long text about the history of the railway …\\u003c/p>");', solution: `<style>
  p { orphans: 3; widows: 3; }
</style>
<p>A long text about the history of the railway …</p>` } },
    { exercise: { task: { en: 'Several `.sheet` boxes make several pages. Every sheet ends its page, only the last one must not (`:last-child` gets `break-after: auto`), otherwise an empty page follows.', hi: 'Kai `.sheet` dabbe kai pages bante hain. Har sheet apna page khatam kare, sirf aakhri nahi (`:last-child` ko `break-after: auto`), warna khaali page aata hai.' }, starter: `<style>

</style>
<div class="sheet">Page one</div>
<div class="sheet">Page two</div>`, test: 'return same("\\u003cstyle>\\n  .sheet { break-after: page; }\\n  .sheet:last-child { break-after: auto; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">Page one\\u003c/div>\\n\\u003cdiv class=\\"sheet\\">Page two\\u003c/div>");', solution: `<style>
  .sheet { break-after: page; }
  .sheet:last-child { break-after: auto; }
</style>
<div class="sheet">Page one</div>
<div class="sheet">Page two</div>` } },
  ],
};
