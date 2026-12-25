export default {
  id: 'pdf-page-size',
  title: { en: 'Paper size and margins: @page', hi: 'Kaagaz ka size aur margin: @page' },
  blocks: [
    { en: `The rule \`@page\` describes the sheet of paper itself:

\`@page { size: A4; margin: 20mm; }\`

| \`size\` | Paper |
|---|---|
| \`A4\` | 210 × 297 mm, the normal sheet |
| \`A5\` | 148 × 210 mm, half of it: booklets |
| \`A3\` | 297 × 420 mm: small posters |
| \`letter\`, \`legal\` | American sizes |
| \`A4 landscape\` | A4 turned: certificates |
| \`85mm 54mm\` | any size: a bank or ID card |
| \`80mm 200mm\` | a till receipt |
| \`1080px 1920px\` | a phone story as PDF |

Lengths for paper: \`mm\`, \`cm\`, \`in\` (inch) and \`pt\`. 1in = 25.4mm = 72pt = 96px. A4 is about 794 × 1123 px.`, hi: `Rule \`@page\` kaagaz ki sheet ko batata hai:

\`@page { size: A4; margin: 20mm; }\`

| \`size\` | Kaagaz |
|---|---|
| \`A4\` | 210 × 297 mm, normal sheet |
| \`A5\` | 148 × 210 mm, uska aadha: booklet |
| \`A3\` | 297 × 420 mm: chhote poster |
| \`letter\`, \`legal\` | American size |
| \`A4 landscape\` | leta hua A4: certificate |
| \`85mm 54mm\` | koi bhi size: bank ya ID card |
| \`80mm 200mm\` | shop ki receipt |
| \`1080px 1920px\` | phone story PDF mein |

Kaagaz ke naap: \`mm\`, \`cm\`, \`in\` (inch) aur \`pt\`. 1in = 25.4mm = 72pt = 96px. A4 lagbhag 794 × 1123 px.` },
    { title: { en: 'See the sheet on the screen too', hi: 'Sheet screen par bhi dekho' }, code: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #7d8590; }
  .sheet { width: 210mm; height: 297mm; padding: 20mm; margin: 0 auto; background: white; font-family: Georgia, serif; }
  @media screen {
    .sheet { margin: 10px auto; box-shadow: 0 10px 40px rgb(0 0 0 / 40%); zoom: 0.42; }
  }
  @media print { body { background: white; } }
</style>
<div class="sheet">
  <h1>A real A4 sheet</h1>
  <p>On the screen you see the paper with a shadow. In the PDF only the sheet itself is left.</p>
</div>` },
    { how: { en: `1. \`@page\` with \`margin: 0\`: the paper has no margin, the box \`.sheet\` brings its own as \`padding\`. So you control everything to the edge.
2. \`.sheet\` has exactly the size of A4.
3. \`zoom: 0.42\` makes the sheet small enough for a phone screen, but only on the screen.
4. This little frame is the start for every PDF in this chapter.`, hi: `1. \`margin: 0\` wala \`@page\`: kaagaz ka margin nahi, dabba \`.sheet\` apni \`padding\` laata hai. Isse kinaare tak sab tumhare haath mein.
2. \`.sheet\` bilkul A4 size ka hai.
3. \`zoom: 0.42\` sheet ko phone screen ke layak chhota karta hai, par sirf screen par.
4. Is chapter ke har PDF ki shuruaat yahi chhota dhaancha hai.` } },
    { en: 'Pages can differ: `@page :first { margin-top: 60mm; }` only the first page, `@page :left` and `@page :right` for books. And you can name pages: `@page wide { size: A4 landscape; }` and then `.table { page: wide; }` puts this part on a sheet of its own, turned.', hi: 'Pages alag ho sakte hain: `@page :first { margin-top: 60mm; }` sirf pehla page, kitaab ke liye `@page :left` aur `@page :right`. Aur pages ko naam de sakte ho: `@page wide { size: A4 landscape; }` aur phir `.table { page: wide; }` us hisse ko apni leti sheet par rakhta hai.' },
    { quiz: [{ q: { en: '? Which rule sets a turned A4 sheet?', hi: 'Leta A4 kaunsa rule deta hai?' }, options: ['`@page { size: landscape 90deg; }`', '`@page { size: A4 landscape; }`', '`body { rotate: 90deg; }`', '`@media landscape`'], answer: 1, why: { en: 'Without a word it is `portrait`.', hi: 'Bina shabd ke `portrait` hota hai.' } }, { q: { en: '? How big is A4?', hi: 'A4 kitna bada hai?' }, options: ['200 × 300 mm', '210 × 297 mm', '148 × 210 mm', '21 × 29 in'], answer: 1, why: { en: 'A5 is 148 × 210 mm.', hi: 'A5 148 × 210 mm hai.' } }, { q: { en: '? Why `margin: 0` on the page and `padding` on the sheet?', hi: 'Page par `margin: 0` aur sheet par `padding` kyun?' }, options: [{ en: 'It saves paper', hi: 'Kaagaz bachta hai' }, { en: 'Colours and pictures can reach the edge', hi: 'Rang aur pictures kinaare tak ja sakte hain' }, { en: 'PDF needs it', hi: 'PDF ko chahiye' }, { en: 'For page numbers', hi: 'Page number ke liye' }], answer: 1, why: { en: 'And the browser has no room for its date and address lines.', hi: 'Aur browser ko date aur address likhne ki jagah nahi milti.' } }] },
    { exercise: { task: { en: 'Set the paper to A4 with a margin of 15mm.', hi: 'Kaagaz A4 karo, margin 15mm.' }, starter: `<style>

</style>
<h1>Report</h1>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 15mm; }\\n\\u003c/style>\\n\\u003ch1>Report\\u003c/h1>");', solution: `<style>
  @page { size: A4; margin: 15mm; }
</style>
<h1>Report</h1>` } },
    { exercise: { task: { en: 'A certificate lies on its side: A4 `landscape`, no margin (`0`).', hi: 'Certificate leta hota hai: A4 `landscape`, margin `0`.' }, starter: `<style>

</style>
<h1>Certificate</h1>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; margin: 0; }\\n\\u003c/style>\\n\\u003ch1>Certificate\\u003c/h1>");', solution: `<style>
  @page { size: A4 landscape; margin: 0; }
</style>
<h1>Certificate</h1>` } },
    { exercise: { task: { en: 'A receipt for the till: 80mm wide, 150mm high, margin 5mm.', hi: 'Shop ki receipt: 80mm chaudi, 150mm lambi, margin 5mm.' }, starter: `<style>

</style>
<p>Thank you!</p>`, test: 'return same("\\u003cstyle>\\n  @page { size: 80mm 150mm; margin: 5mm; }\\n\\u003c/style>\\n\\u003cp>Thank you!\\u003c/p>");', solution: `<style>
  @page { size: 80mm 150mm; margin: 5mm; }
</style>
<p>Thank you!</p>` } },
    { exercise: { task: { en: 'Write `.sheet` as an A5 sheet: 148mm wide, 210mm high, 12mm padding, `box-sizing: border-box`, background `white`.', hi: '`.sheet` ko A5 sheet banao: 148mm chaudi, 210mm lambi, 12mm padding, `box-sizing: border-box`, background `white`.' }, starter: `<style>
  body { background: gray; }
</style>
<div class="sheet">Prayer book</div>`, test: 'return same("\\u003cstyle>\\n  body { background: gray; }\\n  .sheet { width: 148mm; height: 210mm; padding: 12mm; box-sizing: border-box; background: white; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">Prayer book\\u003c/div>");', solution: `<style>
  body { background: gray; }
  .sheet { width: 148mm; height: 210mm; padding: 12mm; box-sizing: border-box; background: white; }
</style>
<div class="sheet">Prayer book</div>` } },
    { exercise: { task: { en: 'Give only the first page a big margin at the top: 80mm. All pages have the margin 20mm.', hi: 'Sirf pehle page ko upar bada margin do: 80mm. Saare pages ka margin 20mm.' }, starter: `<style>

</style>
<h1>My first novel</h1>`, test: 'return same("\\u003cstyle>\\n  @page { margin: 20mm; }\\n  @page :first { margin-top: 80mm; }\\n\\u003c/style>\\n\\u003ch1>My first novel\\u003c/h1>");', solution: `<style>
  @page { margin: 20mm; }
  @page :first { margin-top: 80mm; }
</style>
<h1>My first novel</h1>` } },
    { exercise: { task: { en: 'The shadow and the small zoom belong only on the screen. Put `.sheet` with `zoom: 0.5` and the shadow `0 0 20px gray` into the right media query.', hi: 'Shadow aur chhota zoom sirf screen ke liye hain. `zoom: 0.5` aur shadow `0 0 20px gray` wala `.sheet` sahi media query mein daalo.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  .sheet { width: 210mm; height: 297mm; background: white; }
</style>
<div class="sheet"><h1>Plan</h1></div>`, test: 'return ck(["tidy",["src:/@media\\\\s+screen\\\\s*\\\\{[\\\\s\\\\S]*\\\\.sheet\\\\s*\\\\{[^}]*zoom\\\\s*:\\\\s*0?\\\\.5/",".sheet with zoom: 0.5 must stand inside @media screen { … }","zoom: 0.5 wala .sheet @media screen { … } ke andar ho"],["src:/@media\\\\s+screen\\\\s*\\\\{[\\\\s\\\\S]*\\\\.sheet\\\\s*\\\\{[^}]*box-shadow\\\\s*:/","The shadow must stand inside @media screen { … } too.","Shadow bhi @media screen { … } ke andar ho."],"rule:.sheet{width:210mm; height:297mm}"]);', solution: `<style>
  @page { size: A4; margin: 0; }
  .sheet { width: 210mm; height: 297mm; background: white; }
  @media screen {
    .sheet { zoom: 0.5; box-shadow: 0 0 20px gray; }
  }
</style>
<div class="sheet"><h1>Plan</h1></div>` } },
    { exercise: { task: { en: 'Put the wide table on a turned sheet: the page called `wide` is A4 landscape, and `table` uses it with `page`.', hi: 'Chaudi table ko leti sheet par rakho: `wide` naam ka page A4 landscape, aur `table` `page` se use kare.' }, starter: `<style>

</style>
<p>Text on a normal page</p>
<table><tr><td>Jan</td><td>Feb</td><td>Mar</td></tr></table>`, test: 'return same("\\u003cstyle>\\n  @page wide { size: A4 landscape; }\\n  table { page: wide; }\\n\\u003c/style>\\n\\u003cp>Text on a normal page\\u003c/p>\\n\\u003ctable>\\u003ctr>\\u003ctd>Jan\\u003c/td>\\u003ctd>Feb\\u003c/td>\\u003ctd>Mar\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: `<style>
  @page wide { size: A4 landscape; }
  table { page: wide; }
</style>
<p>Text on a normal page</p>
<table><tr><td>Jan</td><td>Feb</td><td>Mar</td></tr></table>` } },
  ],
};
