export default {
  id: 'pdf-colours',
  title: { en: 'Colours in PDFs', hi: 'PDF mein rang' },
  blocks: [
    { en: `Browsers save ink and leave out background colours. One line brings them back:

\`* { print-color-adjust: exact; -webkit-print-color-adjust: exact; }\`

The person who saves the PDF can still decide, but with this line colours are on.

**Different ways to use colour in a PDF**

1. **Full colour cover**: one strong colour or gradient to the edge (needs \`@page { margin: 0 }\`).
2. **Accent colour**: white pages, one colour for headings and lines. Looks expensive and saves ink.
3. **Coloured band**: a stripe at the side or on top.
4. **Zebra tables** in a very light shade.
5. **Watermark**: a big pale word behind the text.
6. **Dark PDF**: light text on a dark sheet, good for the screen, bad for a printer.
7. **Photo with a colour film**: one mood for all pictures.
8. **Colour code**: each chapter has its own colour.

Screens mix light (RGB), printers mix ink (CMYK). Very bright greens and blues look duller on paper. For text keep strong contrast.`, hi: `Browser ink bachate hain aur background rang chhod dete hain. Ek line unhe wapas laati hai:

\`* { print-color-adjust: exact; -webkit-print-color-adjust: exact; }\`

PDF save karne wala phir bhi khud tay kar sakta hai, par is line se rang chalu rehte hain.

**PDF mein rang use karne ke alag tareeke**

1. **Poora rangeen cover**: ek tez rang ya gradient kinaare tak (\`@page { margin: 0 }\` chahiye).
2. **Accent rang**: safed pages, headings aur lines ek rang mein. Mehenga lagta hai aur ink bachata hai.
3. **Rangeen patti**: side ya upar.
4. **Zebra tables** bahut halke shade mein.
5. **Watermark**: text ke peeche bada halka shabd.
6. **Dark PDF**: kaali sheet par halka text, screen ke liye achha, printer ke liye bura.
7. **Rang ki film wali photo**: saari pictures ka ek mood.
8. **Colour code**: har chapter ka apna rang.

Screen roshni milati hai (RGB), printer ink (CMYK). Bahut chamakte hare aur neele rang kaagaz par feeke lagte hain. Text ke liye tez contrast rakho.` },
    { title: { en: 'Five covers in five colour styles', hi: 'Paanch rang style ke paanch cover' }, code: `<style>
  @page { size: A5; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  body { margin: 0; }
  .cover { width: 148mm; height: 209.8mm; padding: 16mm; display: flex; flex-direction: column; justify-content: flex-end; break-after: page; font-family: Georgia, serif; }
  .cover h1 { font-size: 40pt; font-weight: 400; line-height: 1; margin: 0 0 6mm; }
  .cover p { margin: 0; font-size: 12pt; }
  .one { background: linear-gradient(160deg, #ff9a44, #c2185b); color: white; }
  .two { background: white; border-left: 14mm solid #0b1f3a; color: #0b1f3a; }
  .three { background: #0f0f10; color: #e8c36a; }
  .four { background: linear-gradient(rgb(20 61 51 / 70%), rgb(20 61 51 / 85%)), url(photos/forest.jpg) center / cover; color: #f4efe6; }
  .five { background: linear-gradient(#f7f3ee 60%, #b5452c 60%); color: white; }
  @media screen { .cover { zoom: 0.55; margin: 12px auto; box-shadow: 0 8px 30px rgb(0 0 0 / 30%); } }
</style>
<div class="cover one"><h1>Sunset menu</h1><p>Gradient cover</p></div>
<div class="cover two"><h1>Annual report</h1><p>White with one band</p></div>
<div class="cover three"><h1>Gold club</h1><p>Dark with a gold accent</p></div>
<div class="cover four"><h1>Forest walks</h1><p>Photo with a green film</p></div>
<div class="cover five"><h1>Clay and fire</h1><p>Hard edge of two colours</p></div>` },
    { how: { en: `1. \`print-color-adjust: exact\` stands on \`*\`, so every colour is printed.
2. \`.two\`: only a thick left border. The cheapest premium trick.
3. \`.four\`: the photo gets a green film of 70 to 85%, so all your photos look like one family.
4. \`.five\`: both colours change at 60%, that gives the hard edge.`, hi: `1. \`print-color-adjust: exact\` \`*\` par hai, isliye har rang print hota hai.
2. \`.two\`: sirf mota left border. Sabse sasta premium trick.
3. \`.four\`: photo par 70 se 85% hari film, isliye saari photos ek parivaar ki lagti hain.
4. \`.five\`: dono rang 60% par badalte hain, isse saaf kinaara banta hai.` } },
    { title: { en: 'Watermark, highlight box and tinted table', hi: 'Watermark, highlight box aur halki rangi table' }, code: `<style>
  @page { size: A5; margin: 14mm; }
  * { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  body { font: 11pt Georgia, serif; }
  .mark { position: fixed; inset: 0; display: grid; place-items: center; z-index: -1; }
  .mark span { font-size: 90px; color: rgb(180 30 30 / 12%); transform: rotate(-35deg); }
  .note { background: #fff6d8; border-left: 3mm solid #e0a800; padding: 4mm; }
  table { width: 100%; border-collapse: collapse; margin-top: 6mm; }
  th { background: #7a1f2b; color: white; padding: 3mm; text-align: left; }
  td { padding: 3mm; }
  tr:nth-child(even) td { background: #f8ecee; }
</style>
<div class="mark"><span>COPY</span></div>
<h1>Order list</h1>
<p class="note">Please check the quantities before Friday.</p>
<table>
  <tr><th>Item</th><th>Boxes</th></tr>
  <tr><td>Lamps</td><td>12</td></tr>
  <tr><td>Candles</td><td>30</td></tr>
  <tr><td>Bells</td><td>8</td></tr>
</table>` },
    { how: { en: `1. The watermark is \`fixed\`, so it stands on every page, and \`z-index: -1\` puts it behind the text.
2. Its colour is 12% solid: visible, but the text stays readable.
3. The table uses a dark and a very light shade of the same red.`, hi: `1. Watermark \`fixed\` hai, isliye har page par, aur \`z-index: -1\` use text ke peeche rakhta hai.
2. Uska rang 12% thos: dikhta hai, par text padha jaata hai.
3. Table ek hi laal ke dark aur bahut halke shade use karti hai.` } },
    { quiz: [{ q: { en: '? Which line keeps background colours in the PDF?', hi: 'PDF mein background rang kaunsi line rakhti hai?' }, options: ['`color: print`', '`print-color-adjust: exact`', '`background: always`', '`@media color`'], answer: 1, why: { en: 'Older browsers want it with `-webkit-` in front.', hi: 'Purane browser `-webkit-` ke saath chahte hain.' } }, { q: { en: '? A client prints 500 copies on a cheap printer. Which style is wise?', hi: 'Client saste printer par 500 copy print karega. Kaunsa style samajhdaari hai?' }, options: [{ en: 'A dark page with light text', hi: 'Halke text wala dark page' }, { en: 'White pages with one accent colour', hi: 'Ek accent rang wale safed pages' }, { en: 'A photo on every page', hi: 'Har page par photo' }, { en: 'Yellow text on white', hi: 'Safed par peela text' }], answer: 1, why: { en: 'It saves ink and is easy to read.', hi: 'Ink bachti hai aur padhna aasaan.' } }] },
    { exercise: { task: { en: 'Keep all colours in the PDF: write the rule for `*` with `print-color-adjust: exact`.', hi: 'PDF mein saare rang rakho: `*` ke liye `print-color-adjust: exact` ka rule likho.' }, starter: `<style>
  h1 { background: navy; color: white; padding: 20px; }
</style>
<h1>Offer letter</h1>`, test: 'return same("\\u003cstyle>\\n  * { print-color-adjust: exact; }\\n  h1 { background: navy; color: white; padding: 20px; }\\n\\u003c/style>\\n\\u003ch1>Offer letter\\u003c/h1>") && ck([["src:/print-color-adjust\\\\s*:\\\\s*exact/","Write print-color-adjust: exact","print-color-adjust: exact likho"]]);', solution: `<style>
  * { print-color-adjust: exact; }
  h1 { background: navy; color: white; padding: 20px; }
</style>
<h1>Offer letter</h1>` } },
    { exercise: { task: { en: 'Accent style: `h2` in `#7a1f2b` with a line below (`2px solid #7a1f2b`), everything else stays black on white.', hi: 'Accent style: `h2` `#7a1f2b` mein, neeche line (`2px solid #7a1f2b`), baaki kaala safed.' }, starter: `<style>

</style>
<h2>Terms</h2>
<p>Payment within ten days.</p>`, test: 'return same("\\u003cstyle>\\n  h2 { color: #7a1f2b; border-bottom: 2px solid #7a1f2b; }\\n\\u003c/style>\\n\\u003ch2>Terms\\u003c/h2>\\n\\u003cp>Payment within ten days.\\u003c/p>");', solution: `<style>
  h2 { color: #7a1f2b; border-bottom: 2px solid #7a1f2b; }
</style>
<h2>Terms</h2>
<p>Payment within ten days.</p>` } },
    { exercise: { task: { en: 'Side band: `.sheet` gets a left border of 12mm, solid, in `#143d33`.', hi: 'Side patti: `.sheet` ko 12mm ka left border, solid, `#143d33`.' }, starter: `<style>
  .sheet { padding: 15mm; background: white; }
</style>
<div class="sheet"><h1>Yoga plan</h1></div>`, test: 'return same("\\u003cstyle>\\n  .sheet { padding: 15mm; background: white; border-left: 12mm solid #143d33; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\u003ch1>Yoga plan\\u003c/h1>\\u003c/div>");', solution: `<style>
  .sheet { padding: 15mm; background: white; border-left: 12mm solid #143d33; }
</style>
<div class="sheet"><h1>Yoga plan</h1></div>` } },
    { exercise: { task: { en: 'Watermark: `.mark` is `position: fixed`, `top: 40%`, `left: 20%`, 80 pixels big, in 10% black (`rgb(0 0 0 / 10%)`), turned by -30 degrees, `z-index: -1`.', hi: 'Watermark: `.mark` `position: fixed`, `top: 40%`, `left: 20%`, 80 pixel, 10% kaala (`rgb(0 0 0 / 10%)`), -30 degree ghuma, `z-index: -1`.' }, starter: `<style>

</style>
<div class="mark">DRAFT</div>
<h1>Contract</h1>`, test: 'return same("\\u003cstyle>\\n  .mark { position: fixed; top: 40%; left: 20%; font-size: 80px; color: rgb(0 0 0 / 10%); transform: rotate(-30deg); z-index: -1; }\\n\\u003c/style>\\n\\u003cdiv class=\\"mark\\">DRAFT\\u003c/div>\\n\\u003ch1>Contract\\u003c/h1>");', solution: `<style>
  .mark { position: fixed; top: 40%; left: 20%; font-size: 80px; color: rgb(0 0 0 / 10%); transform: rotate(-30deg); z-index: -1; }
</style>
<div class="mark">DRAFT</div>
<h1>Contract</h1>` } },
    { exercise: { task: { en: 'Dark PDF: `body` gets the background `#0f0f10` and the text `#e9e4da`, `h1` is `#e8c36a`, and the colours are kept (`print-color-adjust: exact` on `body`).', hi: 'Dark PDF: `body` background `#0f0f10`, text `#e9e4da`, `h1` `#e8c36a`, aur rang rakhe jaayein (`body` par `print-color-adjust: exact`).' }, starter: `<style>

</style>
<h1>Midnight menu</h1>
<p>Served after ten</p>`, test: 'return same("\\u003cstyle>\\n  body { background: #0f0f10; color: #e9e4da; print-color-adjust: exact; }\\n  h1 { color: #e8c36a; }\\n\\u003c/style>\\n\\u003ch1>Midnight menu\\u003c/h1>\\n\\u003cp>Served after ten\\u003c/p>") && ck([["src:/print-color-adjust\\\\s*:\\\\s*exact/","Write print-color-adjust: exact","print-color-adjust: exact likho"]]);', solution: `<style>
  body { background: #0f0f10; color: #e9e4da; print-color-adjust: exact; }
  h1 { color: #e8c36a; }
</style>
<h1>Midnight menu</h1>
<p>Served after ten</p>` } },
    { exercise: { task: { en: 'Colour code: every chapter sets its own variable `--c`; `h2` and the left line use it. Write the rule for `h2`: colour `var(--c)` and `border-left: 6px solid var(--c)`.', hi: 'Colour code: har chapter apna variable `--c` deta hai; `h2` aur left line use karte hain. `h2` ka rule likho: rang `var(--c)` aur `border-left: 6px solid var(--c)`.' }, starter: `<style>
  h2 { padding-left: 10px; }
</style>
<section style="--c: seagreen"><h2>Plants</h2></section>
<section style="--c: chocolate"><h2>Animals</h2></section>`, test: 'return same("\\u003cstyle>\\n  h2 { padding-left: 10px; color: var(--c); border-left: 6px solid var(--c); }\\n\\u003c/style>\\n\\u003csection style=\\"--c: seagreen\\">\\u003ch2>Plants\\u003c/h2>\\u003c/section>\\n\\u003csection style=\\"--c: chocolate\\">\\u003ch2>Animals\\u003c/h2>\\u003c/section>");', solution: `<style>
  h2 { padding-left: 10px; color: var(--c); border-left: 6px solid var(--c); }
</style>
<section style="--c: seagreen"><h2>Plants</h2></section>
<section style="--c: chocolate"><h2>Animals</h2></section>` } },
    { exercise: { task: { en: 'Photo with a colour film: `.cover` has the layers `linear-gradient(rgb(11 31 58 / 70%), rgb(11 31 58 / 70%))` over `photos/city.jpg` (centred, `cover`), 200 pixels high, text `white`.', hi: 'Rang ki film wali photo: `.cover` mein `photos/city.jpg` (beech, `cover`) ke upar parat `linear-gradient(rgb(11 31 58 / 70%), rgb(11 31 58 / 70%))`, 200 pixel lamba, text `white`.' }, starter: `<style>

</style>
<div class="cover"><h1>City plan</h1></div>`, test: 'return same("\\u003cstyle>\\n  .cover { height: 200px; color: white; background: linear-gradient(rgb(11 31 58 / 70%), rgb(11 31 58 / 70%)), url(photos/city.jpg) center / cover; }\\n\\u003c/style>\\n\\u003cdiv class=\\"cover\\">\\u003ch1>City plan\\u003c/h1>\\u003c/div>");', solution: `<style>
  .cover { height: 200px; color: white; background: linear-gradient(rgb(11 31 58 / 70%), rgb(11 31 58 / 70%)), url(photos/city.jpg) center / cover; }
</style>
<div class="cover"><h1>City plan</h1></div>` } },
  ],
};
