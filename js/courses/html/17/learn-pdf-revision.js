export default {
  id: 'learn-pdf-revision',
  title: { en: 'The revision sheet: a table over many pages, and the golden box', hi: 'Revision sheet: kai pages ki table, aur golden box' },
  blocks: [
    { en: `After ten days comes a sheet with all words: one line per word, a small box to tick, the Hindi word, the short meaning. That is a table over many pages. Three rules keep it readable:

1. The head repeats on every page: \`thead\` does that by itself in print.
2. A row never breaks: \`tr { break-inside: avoid; }\`.
3. A heading for a group never stands alone at the foot of a page: \`break-after: avoid\`.

The last page thanks the reader in a golden frame.`, hi: `Das din ke baad saare shabdon ki sheet: har shabd ek line, tick karne ka chhota box, Hindi shabd, chhota matlab. Ye kai pages ki table hai. Teen niyam use padhne layak rakhte hain:

1. Head har page par dohrata hai: print mein \`thead\` khud karta hai.
2. Row kabhi nahi tootti: \`tr { break-inside: avoid; }\`.
3. Group ki heading page ke ant mein akeli nahi: \`break-after: avoid\`.

Aakhri page golden frame mein dhanyavaad deta hai.` },
    { title: { en: 'Table and golden box', hi: 'Table aur golden box' }, code: `<style>
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; background: #fbf7ef; color: #2a2521; font: 9.5pt/1.45 Lora, Georgia, serif; padding: 3mm; }
  @media screen { body { zoom: 0.62; } }
  table { width: 100%; border-collapse: collapse; }
  thead th { font: 700 7pt Poppins, sans-serif; letter-spacing: 0.12em; color: #a3472f; text-align: left; border-bottom: 0.6mm solid #2a2521; padding: 2mm 1mm; }
  tr { break-inside: avoid; }
  td { padding: 1.8mm 1mm; border-bottom: 0.2mm solid #e1d5bc; }
  tbody tr:nth-child(even) { background: #f6eedf; }
  .group td { font: 700 7.5pt Poppins, sans-serif; color: #1f5e5b; background: #fbf7ef; padding-top: 4mm; }
  .tick { display: inline-block; width: 3.4mm; height: 3.4mm; border: 0.3mm solid #8d8069; border-radius: 0.6mm; }
  [lang="hi"] { color: #1f5e5b; font-weight: 600; }
  .gold { margin-top: 10mm; padding: 8mm; text-align: center; border-radius: 4mm; border: 1.4mm solid transparent; background: linear-gradient(#fffdf6, #fbf3dd) padding-box, linear-gradient(135deg, #8a6a1f, #f5dc8d, #b98f36, #fbeab0, #8a6a1f) border-box; box-shadow: 0 2mm 6mm rgb(120 90 20 / 25%); break-inside: avoid; }
</style>
<table>
  <thead><tr><th></th><th>Word</th><th>हिंदी</th><th>Meaning</th><th>Day</th></tr></thead>
  <tbody id="rows"></tbody>
</table>
<div class="gold"><h2>Ten days, one hundred words</h2><p>Tick what you know. Read the rest again tonight.</p></div>
<script>
  const groups = { 'Useful words': [['Frugal', 'किफ़ायती', 'careful with money', 1], ['Brisk', 'फुर्तीला', 'quick and fresh', 1], ['Lucid', 'स्पष्ट', 'easy to understand', 2]], 'Science': [['Lustre', 'चमक', 'a soft shine', 2], ['Molten', 'पिघला हुआ', 'melted by heat', 3]] };
  rows.innerHTML = Object.entries(groups).map(([name, words]) => \`<tr class="group"><td colspan="5">\${name}</td></tr>\` + words.map(([w, h, m, d]) => \`<tr><td><i class="tick"></i></td><td><b>\${w}</b></td><td lang="hi">\${h}</td><td>\${m}</td><td>\${d}</td></tr>\`).join('')).join('');
</script>` },
    { how: { en: `1. \`thead\` stands once in the HTML, but the browser prints it on top of every page.
2. The group line is a row with one cell over all five columns (\`colspan="5"\`).
3. The golden frame: the border is \`transparent\`, and two backgrounds lie behind it. The first fills only the inside (\`padding-box\`), the second, a gradient of dark and light gold, reaches under the border (\`border-box\`).`, hi: `1. \`thead\` HTML mein ek baar hai, par browser har page ke upar chhapta hai.
2. Group ki line ek row hai jisme ek cell paanchon columns par (\`colspan="5"\`).
3. Golden frame: border \`transparent\` hai, peeche do background. Pehla sirf andar (\`padding-box\`), doosra, gehre-halke sone ka gradient, border ke neeche tak (\`border-box\`).` } },
    { exercise: { task: { en: 'The rules of a long table: `tr` never breaks inside, `thead` is a `table-header-group`, `.group` never has a page break right after it (`break-after: avoid`).', hi: 'Lambi table ke niyam: `tr` andar se na toote, `thead` `table-header-group` ho, `.group` ke theek baad page na toote (`break-after: avoid`).' }, starter: `<table>
  <thead><tr><th>Word</th></tr></thead>
  <tbody><tr class="group"><td>Science</td></tr><tr><td>Lustre</td></tr></tbody>
</table>`, test: 'return same("\\u003cstyle>\\n  tr { break-inside: avoid; }\\n  thead { display: table-header-group; }\\n  .group { break-after: avoid; }\\n\\u003c/style>\\n\\u003ctable>\\n  \\u003cthead>\\u003ctr>\\u003cth>Word\\u003c/th>\\u003c/tr>\\u003c/thead>\\n  \\u003ctbody>\\u003ctr class=\\"group\\">\\u003ctd>Science\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Lustre\\u003c/td>\\u003c/tr>\\u003c/tbody>\\n\\u003c/table>");', solution: `<style>
  tr { break-inside: avoid; }
  thead { display: table-header-group; }
  .group { break-after: avoid; }
</style>
<table>
  <thead><tr><th>Word</th></tr></thead>
  <tbody><tr class="group"><td>Science</td></tr><tr><td>Lustre</td></tr></tbody>
</table>` } },
    { exercise: { task: { en: 'The golden frame: `.gold` has the padding 8mm, the border `1.4mm solid transparent`, corners 4mm and the background `linear-gradient(#fffdf6, #fbf3dd) padding-box, linear-gradient(135deg, #8a6a1f, #f5dc8d, #b98f36) border-box`.', hi: 'Golden frame: `.gold` padding 8mm, border `1.4mm solid transparent`, kone 4mm, background `linear-gradient(#fffdf6, #fbf3dd) padding-box, linear-gradient(135deg, #8a6a1f, #f5dc8d, #b98f36) border-box`.' }, starter: '<div class="gold">Thank you</div>', test: 'return same("\\u003cstyle>\\n  .gold { padding: 8mm; border: 1.4mm solid transparent; border-radius: 4mm; background: linear-gradient(#fffdf6, #fbf3dd) padding-box, linear-gradient(135deg, #8a6a1f, #f5dc8d, #b98f36) border-box; }\\n\\u003c/style>\\n\\u003cdiv class=\\"gold\\">Thank you\\u003c/div>");', solution: `<style>
  .gold { padding: 8mm; border: 1.4mm solid transparent; border-radius: 4mm; background: linear-gradient(#fffdf6, #fbf3dd) padding-box, linear-gradient(135deg, #8a6a1f, #f5dc8d, #b98f36) border-box; }
</style>
<div class="gold">Thank you</div>` } },
    { exercise: { task: { en: 'A box to tick: `.tick` is `inline-block`, 3.4 × 3.4mm, with the border `0.3mm solid #8d8069` and corners of 0.6mm.', hi: 'Tick ka box: `.tick` `inline-block`, 3.4 × 3.4mm, border `0.3mm solid #8d8069`, kone 0.6mm.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .tick { display: inline-block; width: 3.4mm; height: 3.4mm; border: 0.3mm solid #8d8069; border-radius: 0.6mm; }\\n\\u003c/style>\\n\\u003ci class=\\"tick\\">\\u003c/i>");', solution: `<style>
  .tick { display: inline-block; width: 3.4mm; height: 3.4mm; border: 0.3mm solid #8d8069; border-radius: 0.6mm; }
</style>
<i class="tick"></i>` } },
    { exercise: { task: { en: 'Ten days in one list: `collect(days, from, to)` gives all items of the days `from` to `to` (both included) in one list, each with its `day`.', hi: 'Das din ek list mein: `collect(days, from, to)` din `from` se `to` (dono shaamil) ke saare items ek list mein de, har ek mein uska `day`.' }, starter: `<p>Revision</p>
<script>
  function collect(days, from, to) {

  }
</script>`, test: `return ck([["js:(() => { const d = [{ day: 1, sections: [{ items: [{ word: 'a' }] }, { items: [{ word: 'b' }] }] }, { day: 2, sections: [{ items: [{ word: 'c' }] }] }, { day: 3, sections: [{ items: [{ word: 'd' }] }] }]; return collect(d, 1, 2).map((x) => x.word + x.day).join() === 'a1,b1,c2'; })()","Days 1 to 2 of the example give a1, b1, c2.","Example ke din 1 se 2: a1, b1, c2."]]);`, solution: `<p>Revision</p>
<script>
  function collect(days, from, to) {
    return days.filter((d) => d.day >= from && d.day <= to).flatMap((d) => d.sections.flatMap((s) => s.items.map((x) => ({ ...x, day: d.day }))));
  }
</script>` } },
  ],
};
