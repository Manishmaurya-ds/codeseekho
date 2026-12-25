export default {
  id: 'pdf-colour-styles',
  title: { en: 'Twelve colour styles and patterns for PDFs', hi: 'PDF ke barah rang style aur patterns' },
  blocks: [
    { en: `Colour decides how a PDF feels before anybody reads a word. These sets work together; take one and stay with it:

| Style | Ground | Text | Accent | Fits |
|---|---|---|---|---|
| Ink and gold | \`#0f1a2b\` | \`#f3ead7\` | \`#c9a45c\` | certificates, law |
| Forest | \`#f1f5ee\` | \`#1e3a2b\` | \`#4f8a5b\` | nature, food |
| Peach | \`#fff1e8\` | \`#5b2e20\` | \`#ff8a5c\` | invitations, bakery |
| Ocean | \`#eef7fb\` | \`#0b3954\` | \`#1b98c9\` | reports, clinics |
| Plum | \`#f7f0f6\` | \`#4a1942\` | \`#b5338a\` | beauty, fashion |
| Mustard | \`#fff8df\` | \`#3a3000\` | \`#e0a800\` | school, craft |
| Terracotta | \`#fbf2ec\` | \`#4d2a1c\` | \`#b9512f\` | architecture, pottery |
| Neon | \`#0a0a14\` | \`#f4f4ff\` | \`#39ff88\` | music, games |
| Mint | \`#effaf5\` | \`#12403a\` | \`#2bbf9c\` | health, start-ups |
| Brick and cream | \`#faf6ee\` | \`#3b1f1b\` | \`#a4343a\` | restaurants |
| Steel | \`#f3f5f7\` | \`#1f2a36\` | \`#5a7184\` | technology |
| Lilac | \`#f5f3ff\` | \`#2e2466\` | \`#7c5cff\` | apps, children |

Dark grounds look great on the screen but drink ink on paper. For files that people will print themselves, choose a light ground and put the colour into lines, headings and small boxes.`, hi: `Rang tay karta hai ki PDF kaisa lagta hai, koi ek shabd padhe usse pehle. Ye sets saath kaam karte hain; ek lo aur usi par raho:

| Style | Zameen | Text | Accent | Kahan |
|---|---|---|---|---|
| Ink and gold | \`#0f1a2b\` | \`#f3ead7\` | \`#c9a45c\` | certificate, kanoon |
| Forest | \`#f1f5ee\` | \`#1e3a2b\` | \`#4f8a5b\` | prakriti, khaana |
| Peach | \`#fff1e8\` | \`#5b2e20\` | \`#ff8a5c\` | invitation, bakery |
| Ocean | \`#eef7fb\` | \`#0b3954\` | \`#1b98c9\` | report, clinic |
| Plum | \`#f7f0f6\` | \`#4a1942\` | \`#b5338a\` | beauty, fashion |
| Mustard | \`#fff8df\` | \`#3a3000\` | \`#e0a800\` | school, craft |
| Terracotta | \`#fbf2ec\` | \`#4d2a1c\` | \`#b9512f\` | architecture, mitti |
| Neon | \`#0a0a14\` | \`#f4f4ff\` | \`#39ff88\` | music, games |
| Mint | \`#effaf5\` | \`#12403a\` | \`#2bbf9c\` | health, start-up |
| Brick and cream | \`#faf6ee\` | \`#3b1f1b\` | \`#a4343a\` | restaurant |
| Steel | \`#f3f5f7\` | \`#1f2a36\` | \`#5a7184\` | technology |
| Lilac | \`#f5f3ff\` | \`#2e2466\` | \`#7c5cff\` | app, bachche |

Gehri zameen screen par badhiya lagti hai par kaagaz par bahut ink peeti hai. Jo file log khud print karenge, uske liye halki zameen lo aur rang ko lines, headings aur chhote box mein daalo.` },
    { title: { en: 'One page, twelve styles', hi: 'Ek page, barah style' }, code: `<style>
  @page { size: A5; margin: 0; }
  body { margin: 0; font-family: Georgia, serif; }
  .sheet { --ground: #0f1a2b; --text: #f3ead7; --accent: #c9a45c; width: 148mm; height: 209.8mm; box-sizing: border-box; padding: 16mm; background: var(--ground); color: var(--text); border-top: 10mm solid var(--accent); print-color-adjust: exact; }
  .sheet h1 { font-size: 34pt; line-height: 1.05; margin: 40mm 0 6mm; }
  .sheet i { display: block; width: 24mm; height: 1.2mm; background: var(--accent); }
  @media screen { .sheet { zoom: 0.55; } }
  @media print { select { display: none; } }
</style>
<select id="pick" aria-label="Colour style"></select>
<div class="sheet" id="sheet"><h1>The colour speaks first</h1><i></i><p>Choose a style above and save it as a PDF.</p></div>
<script>
  const styles = { 'Ink and gold': '#0f1a2b #f3ead7 #c9a45c', Forest: '#f1f5ee #1e3a2b #4f8a5b', Peach: '#fff1e8 #5b2e20 #ff8a5c', Ocean: '#eef7fb #0b3954 #1b98c9', Plum: '#f7f0f6 #4a1942 #b5338a', Mustard: '#fff8df #3a3000 #e0a800', Terracotta: '#fbf2ec #4d2a1c #b9512f', Neon: '#0a0a14 #f4f4ff #39ff88', Mint: '#effaf5 #12403a #2bbf9c', 'Brick and cream': '#faf6ee #3b1f1b #a4343a', Steel: '#f3f5f7 #1f2a36 #5a7184', Lilac: '#f5f3ff #2e2466 #7c5cff' };
  pick.innerHTML = Object.keys(styles).map((name) => \`<option>\${name}</option>\`).join('');
  pick.onchange = () => {
    const [ground, text, accent] = styles[pick.value].split(' ');
    sheet.style.setProperty('--ground', ground);
    sheet.style.setProperty('--text', text);
    sheet.style.setProperty('--accent', accent);
  };
</script>` },
    { how: { en: `1. The sheet uses only three variables. Every colour on the page comes from them.
2. \`styles\` keeps three colours per name in one text, \`split(' ')\` takes them apart.
3. \`setProperty\` writes the new values, and the whole page changes at once.`, hi: `1. Sheet sirf teen variables istemaal karti hai. Page ka har rang unhi se aata hai.
2. \`styles\` har naam ke teen rang ek text mein rakhta hai, \`split(' ')\` unhe alag karta hai.
3. \`setProperty\` nayi value likhta hai, aur poora page ek saath badal jaata hai.` } },
    { title: { en: 'Patterns without a picture', hi: 'Bina picture ke patterns' }, code: `<style>
  .wall { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; }
  .wall div { height: 120px; border-radius: 12px; print-color-adjust: exact; }
  .stripes { background: repeating-linear-gradient(45deg, #ff8a5c 0 10px, #fff1e8 10px 20px); }
  .dots { background: radial-gradient(circle, #7c5cff 3px, transparent 4px) 0 0 / 18px 18px, #f5f3ff; }
  .checks { background: conic-gradient(#1e3a2b 25%, #f1f5ee 0 50%, #1e3a2b 0 75%, #f1f5ee 0) 0 0 / 40px 40px; }
  .waves { background: radial-gradient(circle at 50% 100%, transparent 14px, #1b98c9 15px 18px, transparent 19px) 0 0 / 40px 20px, #eef7fb; }
  .rays { background: repeating-conic-gradient(#e0a800 0 10deg, #fff8df 0 20deg); }
  .duo { background: url(photos/peaks.jpg) center / cover, #b5338a; background-blend-mode: screen; }
</style>
<div class="wall"><div class="stripes"></div><div class="dots"></div><div class="checks"></div><div class="waves"></div><div class="rays"></div><div class="duo"></div></div>` },
    { how: { en: `1. \`repeating-linear-gradient\` with hard borders (\`0 10px\`, \`10px 20px\`) gives stripes instead of a soft change.
2. A \`radial-gradient\` in a small \`background-size\` repeats as dots.
3. \`conic-gradient\` turns around the middle: four quarters make a chess board.
4. \`.duo\` mixes a black and white photo with one colour (\`background-blend-mode: screen\`). Magazines call that a duotone.`, hi: `1. \`repeating-linear-gradient\` sakht seema ke saath (\`0 10px\`, \`10px 20px\`) narm badlaav ki jagah patti deta hai.
2. Chhote \`background-size\` mein \`radial-gradient\` dots ban ke dohrata hai.
3. \`conic-gradient\` beech ke gird ghoomta hai: chaar chauthai se shatranj ka board.
4. \`.duo\` black and white photo ko ek rang se milata hai (\`background-blend-mode: screen\`). Magazines ise duotone kehti hain.` } },
    { exercise: { task: { en: 'A cover in **Terracotta**: `.cover` has the background `#fbf2ec`, the text `#4d2a1c` and a left border `14mm solid #b9512f`. The `h1` `Clay and light` is 40pt big. Colours are printed exactly.', hi: '**Terracotta** cover: `.cover` background `#fbf2ec`, text `#4d2a1c`, left border `14mm solid #b9512f`. `h1` `Clay and light` 40pt. Rang print hon.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .cover { background: #fbf2ec; color: #4d2a1c; border-left: 14mm solid #b9512f; print-color-adjust: exact; }\\n  h1 { font-size: 40pt; }\\n\\u003c/style>\\n\\u003cdiv class=\\"cover\\">\\u003ch1>Clay and light\\u003c/h1>\\u003c/div>");', solution: `<style>
  .cover { background: #fbf2ec; color: #4d2a1c; border-left: 14mm solid #b9512f; print-color-adjust: exact; }
  h1 { font-size: 40pt; }
</style>
<div class="cover"><h1>Clay and light</h1></div>` } },
    { exercise: { task: { en: 'A table in **Ocean**: `th` has the background `#0b3954` and the text `white`, every second row of `tbody` the background `#eef7fb`, all cells 3mm of padding. Collapse the borders. Printed exactly (on `table`).', hi: '**Ocean** table: `th` background `#0b3954`, text `white`, `tbody` ki har doosri row background `#eef7fb`, saare cells padding 3mm. Borders collapse. Rang print hon (`table` par).' }, starter: `<table>
  <thead><tr><th>Month</th><th>Visits</th></tr></thead>
  <tbody>
    <tr><td>May</td><td>1,200</td></tr>
    <tr><td>June</td><td>1,850</td></tr>
  </tbody>
</table>`, test: 'return same("\\u003cstyle>\\n  table { border-collapse: collapse; print-color-adjust: exact; }\\n  th { background: #0b3954; color: white; }\\n  tbody tr:nth-child(even) { background: #eef7fb; }\\n  th, td { padding: 3mm; }\\n\\u003c/style>\\n\\u003ctable>\\n  \\u003cthead>\\u003ctr>\\u003cth>Month\\u003c/th>\\u003cth>Visits\\u003c/th>\\u003c/tr>\\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003ctd>May\\u003c/td>\\u003ctd>1,200\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>June\\u003c/td>\\u003ctd>1,850\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n\\u003c/table>");', solution: `<style>
  table { border-collapse: collapse; print-color-adjust: exact; }
  th { background: #0b3954; color: white; }
  tbody tr:nth-child(even) { background: #eef7fb; }
  th, td { padding: 3mm; }
</style>
<table>
  <thead><tr><th>Month</th><th>Visits</th></tr></thead>
  <tbody>
    <tr><td>May</td><td>1,200</td></tr>
    <tr><td>June</td><td>1,850</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: 'A cover with stripes: `.band` is 60mm high with the background `repeating-linear-gradient(45deg, #ff8a5c 0 4mm, #fff1e8 4mm 8mm)`, printed exactly.', hi: 'Patti wala cover: `.band` 60mm lamba, background `repeating-linear-gradient(45deg, #ff8a5c 0 4mm, #fff1e8 4mm 8mm)`, rang print ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .band { height: 60mm; background: repeating-linear-gradient(45deg, #ff8a5c 0 4mm, #fff1e8 4mm 8mm); print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"band\\">\\u003c/div>");', solution: `<style>
  .band { height: 60mm; background: repeating-linear-gradient(45deg, #ff8a5c 0 4mm, #fff1e8 4mm 8mm); print-color-adjust: exact; }
</style>
<div class="band"></div>` } },
    { exercise: { task: { en: 'A duotone: `.duo` is 80mm high with the photo `photos/hills.jpg` (centred, `cover`) and the colour `#1b98c9` behind it, mixed with `background-blend-mode: screen`.', hi: 'Duotone: `.duo` 80mm lamba, photo `photos/hills.jpg` (beech, `cover`), peeche rang `#1b98c9`, `background-blend-mode: screen`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .duo { height: 80mm; background: url(photos/hills.jpg) center / cover, #1b98c9; background-blend-mode: screen; }\\n\\u003c/style>\\n\\u003cdiv class=\\"duo\\">\\u003c/div>");', solution: `<style>
  .duo { height: 80mm; background: url(photos/hills.jpg) center / cover, #1b98c9; background-blend-mode: screen; }
</style>
<div class="duo"></div>` } },
    { exercise: { task: { en: 'Big letters with an outline only: the `h1` `2027` is 120pt, `transparent`, with `-webkit-text-stroke: 1mm #7c5cff`.', hi: 'Sirf kinaare wale bade akshar: `h1` `2027`, 120pt, `transparent`, `-webkit-text-stroke: 1mm #7c5cff`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  h1 { font-size: 120pt; color: transparent; -webkit-text-stroke: 1mm #7c5cff; }\\n\\u003c/style>\\n\\u003ch1>2027\\u003c/h1>");', solution: `<style>
  h1 { font-size: 120pt; color: transparent; -webkit-text-stroke: 1mm #7c5cff; }
</style>
<h1>2027</h1>` } },
    { exercise: { task: { en: 'A cut corner: `.leaf` is 100 × 60mm in `#2bbf9c`, cut with `clip-path: polygon(0 0, 100% 0, 100% 70%, 85% 100%, 0 100%)`.', hi: 'Kata kona: `.leaf` 100 × 60mm, `#2bbf9c`, `clip-path: polygon(0 0, 100% 0, 100% 70%, 85% 100%, 0 100%)` se kata.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .leaf { width: 100mm; height: 60mm; background: #2bbf9c; clip-path: polygon(0 0, 100% 0, 100% 70%, 85% 100%, 0 100%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"leaf\\">\\u003c/div>");', solution: `<style>
  .leaf { width: 100mm; height: 60mm; background: #2bbf9c; clip-path: polygon(0 0, 100% 0, 100% 70%, 85% 100%, 0 100%); }
</style>
<div class="leaf"></div>` } },
    { exercise: { task: { en: 'Light and dark for the same file: in print the dark page becomes light. `body` has the background `#0a0a14` and the text `#f4f4ff`; in `@media print` the background `white` and the text `black`.', hi: 'Ek file, do roop: print mein gehra page halka ho. `body` background `#0a0a14`, text `#f4f4ff`; `@media print` mein background `white`, text `black`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  body { background: #0a0a14; color: #f4f4ff; }\\n  @media print { body { background: white; color: black; } }\\n\\u003c/style>\\n\\u003cp>Saves ink.\\u003c/p>");', solution: `<style>
  body { background: #0a0a14; color: #f4f4ff; }
  @media print { body { background: white; color: black; } }
</style>
<p>Saves ink.</p>` } },
  ],
};
