export default {
  id: 'learn-pdf-sheet',
  title: { en: 'The daily sheet as PDF: masthead, tracker, two columns', hi: 'Daily sheet PDF: masthead, tracker, do columns' },
  blocks: [
    { en: `The PDF of a day looks like a page of a fine newspaper: a big name on top between two lines, the number of the day, a small tracker of all days, the contents with dots, a box "how to use this sheet", and then the words in two columns.

Ideas that make it look printed and not typed:

- cream paper up to the edge (\`@page\` without margin, padding inside)
- a double or thick line under the name
- three kinds of type only: serif for text, sans serif for small labels, italics for examples
- one warm colour for numbers and labels, one cool colour for Hindi
- a line of writing at the side of the page`, hi: `Ek din ka PDF achhe akhbaar ke page jaisa dikhta hai: upar do lines ke beech bada naam, din ka number, saare dino ka chhota tracker, dots wali contents, "kaise istemaal karein" ka box, phir do columns mein shabd.

Jin baaton se ye chhapa hua lagta hai, typed nahi:

- kinaare tak cream kaagaz (\`@page\` bina margin, padding andar)
- naam ke neeche moti ya double line
- sirf teen tarah ki likhai: text ke liye serif, chhote labels ke liye sans serif, examples italics
- numbers aur labels ke liye ek garam rang, Hindi ke liye ek thanda rang
- page ke side mein likhi line` },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** The sheet: `.page` is 210 × 296.8mm, `position: relative`, padding 14mm 20mm 14mm 14mm (`14mm 20mm 14mm 14mm`), background `var(--paper)`, a new page after itself. `.label` (for all small labels): 7pt, weight 700, letter spacing `0.18em`, colour `var(--rust)`, font family `Poppins, sans-serif`.', hi: '**Step 1.** Sheet: `.page` 210 × 296.8mm, `position: relative`, padding `14mm 20mm 14mm 14mm`, background `var(--paper)`, apne baad naya page. `.label` (saare chhote labels): 7pt, weight 700, letter spacing `0.18em`, rang `var(--rust)`, font family `Poppins, sans-serif`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  /* Step 1: write here */
</style>
<section class="page">
</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }\\n  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }\\n  @media screen { body { zoom: 0.46; } }\\n  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }\\n  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }\\n\\u003c/style>\\n\\u003csection class=\\"page\\">\\n\\u003c/section>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
</style>
<section class="page">
</section>` } },
    { exercise: { task: { en: '**Step 2.** The masthead: a `header` with a `div` of two `span` (both with the class `label`): `Day 4 of learning` and `Vol. 1, no. 04`, then the `h1` `100 Days <em>of</em> Words`.', hi: '**Step 2.** Masthead: `header` mein `div`, usme do `span` (dono par class `label`): `Day 4 of learning` aur `Vol. 1, no. 04`, phir `h1` `100 Days <em>of</em> Words`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
</style>
<section class="page">
  <!-- Step 2: write here -->
</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }\\n  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }\\n  @media screen { body { zoom: 0.46; } }\\n  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }\\n  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }\\n\\u003c/style>\\n\\u003csection class=\\"page\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\u003cspan class=\\"label\\">Day 4 of learning\\u003c/span> \\u003cspan class=\\"label\\">Vol. 1, no. 04\\u003c/span>\\u003c/div>\\n    \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n  \\u003c/header>\\n\\u003c/section>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
</section>` } },
    { exercise: { task: { en: '**Step 3.** `header` has a line above (`0.3mm solid #cdbf9f`), 2mm of padding above. `header div` is a flex box with its parts at the edges. `h1`: centred, 34pt, weight 600, line height 1.1, margin `4mm 0`, 3mm of padding below and the thick line `1mm solid var(--ink)` below. `h1 em` is `var(--rust)`.', hi: '**Step 3.** `header` upar line (`0.3mm solid #cdbf9f`), upar 2mm padding. `header div` flex box, hisse kinaaron par. `h1`: beech, 34pt, weight 600, line height 1.1, margin `4mm 0`, neeche 3mm padding aur moti line `1mm solid var(--ink)`. `h1 em` rang `var(--rust)`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  /* Step 3: write here */
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }\\n  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }\\n  @media screen { body { zoom: 0.46; } }\\n  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }\\n  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }\\n  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }\\n  header div { display: flex; justify-content: space-between; }\\n  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }\\n  h1 em { color: var(--rust); }\\n\\u003c/style>\\n\\u003csection class=\\"page\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\u003cspan class=\\"label\\">Day 4 of learning\\u003c/span> \\u003cspan class=\\"label\\">Vol. 1, no. 04\\u003c/span>\\u003c/div>\\n    \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n  \\u003c/header>\\n\\u003c/section>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
</section>` } },
    { exercise: { task: { en: '**Step 4.** The tracker: a `div` with the class `track`, in it a `strong` `04` and a `div` with the id `boxes`, followed by a `script` that puts 100 `i` into `#boxes`, the first four with the class `on`.', hi: '**Step 4.** Tracker: class `track` ka `div`, andar `strong` `04` aur id `boxes` ka `div`, uske baad `script` jo `#boxes` mein 100 `i` daale, pehle chaar par class `on`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <!-- Step 4: write here -->
</section>`, test: `return ck([".track strong=04",["js:$$('#boxes i').length === 100 && $$('#boxes i.on').length === 4 && $$('#boxes i')[3].classList.contains('on')","100 boxes, the first 4 with the class on.","100 box, pehle 4 par class on."]]);`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
</section>` } },
    { exercise: { task: { en: '**Step 5.** `.track` is a flex box, `align-items: center`, gap 8mm. `.track strong`: 40pt, line height 1, `var(--teal)`. `#boxes` takes the rest (`flex: 1`) and is a grid with 25 equal columns, gap 1mm. `#boxes i`: 4mm high, background `var(--sand)`, border `0.2mm solid #dccfb2`, corners 0.6mm. `#boxes .on` has the background `var(--rust)`.', hi: '**Step 5.** `.track` flex box, `align-items: center`, gap 8mm. `.track strong`: 40pt, line height 1, `var(--teal)`. `#boxes` baaki jagah (`flex: 1`), 25 barabar columns ka grid, gap 1mm. `#boxes i`: 4mm lamba, background `var(--sand)`, border `0.2mm solid #dccfb2`, kone 0.6mm. `#boxes .on` background `var(--rust)`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  /* Step 5: write here */
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
</section>`, test: `return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }\\n  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }\\n  @media screen { body { zoom: 0.46; } }\\n  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }\\n  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }\\n  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }\\n  header div { display: flex; justify-content: space-between; }\\n  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }\\n  h1 em { color: var(--rust); }\\n  .track { display: flex; align-items: center; gap: 8mm; }\\n  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }\\n  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }\\n  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }\\n  #boxes .on { background: var(--rust); }\\n\\u003c/style>\\n\\u003csection class=\\"page\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\u003cspan class=\\"label\\">Day 4 of learning\\u003c/span> \\u003cspan class=\\"label\\">Vol. 1, no. 04\\u003c/span>\\u003c/div>\\n    \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"track\\">\\n    \\u003cstrong>04\\u003c/strong>\\n    \\u003cdiv id=\\"boxes\\">\\u003c/div>\\n  \\u003c/div>\\n  \\u003cscript>\\n    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`\\u003ci class=\\"\${i \\u003c 4 ? 'on' : ''}\\">\\u003c/i>\`).join('');\\n  \\u003c/script>\\n\\u003c/section>");`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  .track { display: flex; align-items: center; gap: 8mm; }
  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }
  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }
  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }
  #boxes .on { background: var(--rust); }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
</section>` } },
    { exercise: { task: { en: '**Step 6.** The words: a `div` with the class `words` and two `article`. First: `h2` with `Frugal <small>FROO-gul</small>`, a paragraph `lang="hi"` with `किफ़ायती`, the paragraph `careful with money and things`, a paragraph with the class `extra` and the text `<b>Trick</b> A plain fruit is a frugal lunch.` Second: `Brisk <small>brisk</small>`, `फुर्तीला`, `quick and full of energy`, without a trick.', hi: '**Step 6.** Shabd: class `words` ka `div`, do `article`. Pehla: `h2` mein `Frugal <small>FROO-gul</small>`, `lang="hi"` paragraph `किफ़ायती`, paragraph `careful with money and things`, class `extra` ka paragraph `<b>Trick</b> A plain fruit is a frugal lunch.` Doosra: `Brisk <small>brisk</small>`, `फुर्तीला`, `quick and full of energy`, bina trick.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  .track { display: flex; align-items: center; gap: 8mm; }
  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }
  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }
  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }
  #boxes .on { background: var(--rust); }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
  <!-- Step 6: write here -->
</section>`, test: `return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }\\n  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }\\n  @media screen { body { zoom: 0.46; } }\\n  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }\\n  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }\\n  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }\\n  header div { display: flex; justify-content: space-between; }\\n  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }\\n  h1 em { color: var(--rust); }\\n  .track { display: flex; align-items: center; gap: 8mm; }\\n  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }\\n  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }\\n  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }\\n  #boxes .on { background: var(--rust); }\\n\\u003c/style>\\n\\u003csection class=\\"page\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\u003cspan class=\\"label\\">Day 4 of learning\\u003c/span> \\u003cspan class=\\"label\\">Vol. 1, no. 04\\u003c/span>\\u003c/div>\\n    \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"track\\">\\n    \\u003cstrong>04\\u003c/strong>\\n    \\u003cdiv id=\\"boxes\\">\\u003c/div>\\n  \\u003c/div>\\n  \\u003cscript>\\n    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`\\u003ci class=\\"\${i \\u003c 4 ? 'on' : ''}\\">\\u003c/i>\`).join('');\\n  \\u003c/script>\\n  \\u003cdiv class=\\"words\\">\\n    \\u003carticle>\\n      \\u003ch2>Frugal \\u003csmall>FROO-gul\\u003c/small>\\u003c/h2>\\n      \\u003cp lang=\\"hi\\">किफ़ायती\\u003c/p>\\n      \\u003cp>careful with money and things\\u003c/p>\\n      \\u003cp class=\\"extra\\">\\u003cb>Trick\\u003c/b> A plain fruit is a frugal lunch.\\u003c/p>\\n    \\u003c/article>\\n    \\u003carticle>\\n      \\u003ch2>Brisk \\u003csmall>brisk\\u003c/small>\\u003c/h2>\\n      \\u003cp lang=\\"hi\\">फुर्तीला\\u003c/p>\\n      \\u003cp>quick and full of energy\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/div>\\n\\u003c/section>");`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  .track { display: flex; align-items: center; gap: 8mm; }
  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }
  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }
  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }
  #boxes .on { background: var(--rust); }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
  <div class="words">
    <article>
      <h2>Frugal <small>FROO-gul</small></h2>
      <p lang="hi">किफ़ायती</p>
      <p>careful with money and things</p>
      <p class="extra"><b>Trick</b> A plain fruit is a frugal lunch.</p>
    </article>
    <article>
      <h2>Brisk <small>brisk</small></h2>
      <p lang="hi">फुर्तीला</p>
      <p>quick and full of energy</p>
    </article>
  </div>
</section>` } },
    { exercise: { task: { en: '**Step 7.** `.words`: two columns (`columns: 2`), column gap 8mm, a line between them (`column-rule: 0.3mm solid #dccfb2`), 8mm of margin above. `article` never breaks and has 5mm of margin below. `h2`: 14pt, no margin. `h2 small`: 7pt, padding `0.6mm 1.6mm`, corners 1mm, background `#f8e4dc`, colour `var(--rust)`. `[lang="hi"]` is bold in `var(--teal)`. `article p` has the margin `1mm 0`. `.extra`: padding 2mm, border `0.3mm dashed #c9a24b`, corners 1.5mm.', hi: '**Step 7.** `.words`: do columns (`columns: 2`), column gap 8mm, beech line (`column-rule: 0.3mm solid #dccfb2`), upar 8mm margin. `article` na toote, neeche 5mm margin. `h2`: 14pt, margin 0. `h2 small`: 7pt, padding `0.6mm 1.6mm`, kone 1mm, background `#f8e4dc`, rang `var(--rust)`. `[lang="hi"]` bold, `var(--teal)`. `article p` margin `1mm 0`. `.extra`: padding 2mm, border `0.3mm dashed #c9a24b`, kone 1.5mm.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  .track { display: flex; align-items: center; gap: 8mm; }
  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }
  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }
  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }
  #boxes .on { background: var(--rust); }
  /* Step 7: write here */
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
  <div class="words">
    <article>
      <h2>Frugal <small>FROO-gul</small></h2>
      <p lang="hi">किफ़ायती</p>
      <p>careful with money and things</p>
      <p class="extra"><b>Trick</b> A plain fruit is a frugal lunch.</p>
    </article>
    <article>
      <h2>Brisk <small>brisk</small></h2>
      <p lang="hi">फुर्तीला</p>
      <p>quick and full of energy</p>
    </article>
  </div>
</section>`, test: `return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }\\n  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }\\n  @media screen { body { zoom: 0.46; } }\\n  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }\\n  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }\\n  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }\\n  header div { display: flex; justify-content: space-between; }\\n  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }\\n  h1 em { color: var(--rust); }\\n  .track { display: flex; align-items: center; gap: 8mm; }\\n  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }\\n  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }\\n  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }\\n  #boxes .on { background: var(--rust); }\\n  .words { columns: 2; column-gap: 8mm; column-rule: 0.3mm solid #dccfb2; margin-top: 8mm; }\\n  article { break-inside: avoid; margin-bottom: 5mm; }\\n  h2 { font-size: 14pt; margin: 0; }\\n  h2 small { font-size: 7pt; padding: 0.6mm 1.6mm; border-radius: 1mm; background: #f8e4dc; color: var(--rust); }\\n  [lang=\\"hi\\"] { font-weight: bold; color: var(--teal); }\\n  article p { margin: 1mm 0; }\\n  .extra { padding: 2mm; border: 0.3mm dashed #c9a24b; border-radius: 1.5mm; }\\n\\u003c/style>\\n\\u003csection class=\\"page\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\u003cspan class=\\"label\\">Day 4 of learning\\u003c/span> \\u003cspan class=\\"label\\">Vol. 1, no. 04\\u003c/span>\\u003c/div>\\n    \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"track\\">\\n    \\u003cstrong>04\\u003c/strong>\\n    \\u003cdiv id=\\"boxes\\">\\u003c/div>\\n  \\u003c/div>\\n  \\u003cscript>\\n    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`\\u003ci class=\\"\${i \\u003c 4 ? 'on' : ''}\\">\\u003c/i>\`).join('');\\n  \\u003c/script>\\n  \\u003cdiv class=\\"words\\">\\n    \\u003carticle>\\n      \\u003ch2>Frugal \\u003csmall>FROO-gul\\u003c/small>\\u003c/h2>\\n      \\u003cp lang=\\"hi\\">किफ़ायती\\u003c/p>\\n      \\u003cp>careful with money and things\\u003c/p>\\n      \\u003cp class=\\"extra\\">\\u003cb>Trick\\u003c/b> A plain fruit is a frugal lunch.\\u003c/p>\\n    \\u003c/article>\\n    \\u003carticle>\\n      \\u003ch2>Brisk \\u003csmall>brisk\\u003c/small>\\u003c/h2>\\n      \\u003cp lang=\\"hi\\">फुर्तीला\\u003c/p>\\n      \\u003cp>quick and full of energy\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/div>\\n\\u003c/section>");`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  .track { display: flex; align-items: center; gap: 8mm; }
  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }
  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }
  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }
  #boxes .on { background: var(--rust); }
  .words { columns: 2; column-gap: 8mm; column-rule: 0.3mm solid #dccfb2; margin-top: 8mm; }
  article { break-inside: avoid; margin-bottom: 5mm; }
  h2 { font-size: 14pt; margin: 0; }
  h2 small { font-size: 7pt; padding: 0.6mm 1.6mm; border-radius: 1mm; background: #f8e4dc; color: var(--rust); }
  [lang="hi"] { font-weight: bold; color: var(--teal); }
  article p { margin: 1mm 0; }
  .extra { padding: 2mm; border: 0.3mm dashed #c9a24b; border-radius: 1.5mm; }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
  <div class="words">
    <article>
      <h2>Frugal <small>FROO-gul</small></h2>
      <p lang="hi">किफ़ायती</p>
      <p>careful with money and things</p>
      <p class="extra"><b>Trick</b> A plain fruit is a frugal lunch.</p>
    </article>
    <article>
      <h2>Brisk <small>brisk</small></h2>
      <p lang="hi">फुर्तीला</p>
      <p>quick and full of energy</p>
    </article>
  </div>
</section>` } },
    { exercise: { task: { en: '**Step 8.** The foot and the side: a `footer` with the text `Made by the Shabd team` and an `aside` with the class `label` and the text `With regards`.', hi: '**Step 8.** Neeche aur side: `footer`, text `Made by the Shabd team`, aur class `label` ka `aside`, text `With regards`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  .track { display: flex; align-items: center; gap: 8mm; }
  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }
  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }
  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }
  #boxes .on { background: var(--rust); }
  .words { columns: 2; column-gap: 8mm; column-rule: 0.3mm solid #dccfb2; margin-top: 8mm; }
  article { break-inside: avoid; margin-bottom: 5mm; }
  h2 { font-size: 14pt; margin: 0; }
  h2 small { font-size: 7pt; padding: 0.6mm 1.6mm; border-radius: 1mm; background: #f8e4dc; color: var(--rust); }
  [lang="hi"] { font-weight: bold; color: var(--teal); }
  article p { margin: 1mm 0; }
  .extra { padding: 2mm; border: 0.3mm dashed #c9a24b; border-radius: 1.5mm; }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
  <div class="words">
    <article>
      <h2>Frugal <small>FROO-gul</small></h2>
      <p lang="hi">किफ़ायती</p>
      <p>careful with money and things</p>
      <p class="extra"><b>Trick</b> A plain fruit is a frugal lunch.</p>
    </article>
    <article>
      <h2>Brisk <small>brisk</small></h2>
      <p lang="hi">फुर्तीला</p>
      <p>quick and full of energy</p>
    </article>
  </div>
  <!-- Step 8: write here -->
</section>`, test: `return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }\\n  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }\\n  @media screen { body { zoom: 0.46; } }\\n  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }\\n  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }\\n  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }\\n  header div { display: flex; justify-content: space-between; }\\n  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }\\n  h1 em { color: var(--rust); }\\n  .track { display: flex; align-items: center; gap: 8mm; }\\n  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }\\n  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }\\n  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }\\n  #boxes .on { background: var(--rust); }\\n  .words { columns: 2; column-gap: 8mm; column-rule: 0.3mm solid #dccfb2; margin-top: 8mm; }\\n  article { break-inside: avoid; margin-bottom: 5mm; }\\n  h2 { font-size: 14pt; margin: 0; }\\n  h2 small { font-size: 7pt; padding: 0.6mm 1.6mm; border-radius: 1mm; background: #f8e4dc; color: var(--rust); }\\n  [lang=\\"hi\\"] { font-weight: bold; color: var(--teal); }\\n  article p { margin: 1mm 0; }\\n  .extra { padding: 2mm; border: 0.3mm dashed #c9a24b; border-radius: 1.5mm; }\\n\\u003c/style>\\n\\u003csection class=\\"page\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\u003cspan class=\\"label\\">Day 4 of learning\\u003c/span> \\u003cspan class=\\"label\\">Vol. 1, no. 04\\u003c/span>\\u003c/div>\\n    \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"track\\">\\n    \\u003cstrong>04\\u003c/strong>\\n    \\u003cdiv id=\\"boxes\\">\\u003c/div>\\n  \\u003c/div>\\n  \\u003cscript>\\n    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`\\u003ci class=\\"\${i \\u003c 4 ? 'on' : ''}\\">\\u003c/i>\`).join('');\\n  \\u003c/script>\\n  \\u003cdiv class=\\"words\\">\\n    \\u003carticle>\\n      \\u003ch2>Frugal \\u003csmall>FROO-gul\\u003c/small>\\u003c/h2>\\n      \\u003cp lang=\\"hi\\">किफ़ायती\\u003c/p>\\n      \\u003cp>careful with money and things\\u003c/p>\\n      \\u003cp class=\\"extra\\">\\u003cb>Trick\\u003c/b> A plain fruit is a frugal lunch.\\u003c/p>\\n    \\u003c/article>\\n    \\u003carticle>\\n      \\u003ch2>Brisk \\u003csmall>brisk\\u003c/small>\\u003c/h2>\\n      \\u003cp lang=\\"hi\\">फुर्तीला\\u003c/p>\\n      \\u003cp>quick and full of energy\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/div>\\n  \\u003cfooter>Made by the Shabd team\\u003c/footer>\\n  \\u003caside class=\\"label\\">With regards\\u003c/aside>\\n\\u003c/section>");`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  .track { display: flex; align-items: center; gap: 8mm; }
  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }
  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }
  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }
  #boxes .on { background: var(--rust); }
  .words { columns: 2; column-gap: 8mm; column-rule: 0.3mm solid #dccfb2; margin-top: 8mm; }
  article { break-inside: avoid; margin-bottom: 5mm; }
  h2 { font-size: 14pt; margin: 0; }
  h2 small { font-size: 7pt; padding: 0.6mm 1.6mm; border-radius: 1mm; background: #f8e4dc; color: var(--rust); }
  [lang="hi"] { font-weight: bold; color: var(--teal); }
  article p { margin: 1mm 0; }
  .extra { padding: 2mm; border: 0.3mm dashed #c9a24b; border-radius: 1.5mm; }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
  <div class="words">
    <article>
      <h2>Frugal <small>FROO-gul</small></h2>
      <p lang="hi">किफ़ायती</p>
      <p>careful with money and things</p>
      <p class="extra"><b>Trick</b> A plain fruit is a frugal lunch.</p>
    </article>
    <article>
      <h2>Brisk <small>brisk</small></h2>
      <p lang="hi">फुर्तीला</p>
      <p>quick and full of energy</p>
    </article>
  </div>
  <footer>Made by the Shabd team</footer>
  <aside class="label">With regards</aside>
</section>` } },
    { exercise: { task: { en: '**Step 9.** `footer`: `absolute`, `inset: auto 20mm 9mm 14mm`, a line above (`0.3mm solid #cdbf9f`), 2mm of padding above, 7.5pt. `aside`: `absolute`, 7mm from the right, 45% from the top, `writing-mode: vertical-rl`.', hi: '**Step 9.** `footer`: `absolute`, `inset: auto 20mm 9mm 14mm`, upar line (`0.3mm solid #cdbf9f`), upar 2mm padding, 7.5pt. `aside`: `absolute`, right se 7mm, upar se 45%, `writing-mode: vertical-rl`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  .track { display: flex; align-items: center; gap: 8mm; }
  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }
  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }
  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }
  #boxes .on { background: var(--rust); }
  .words { columns: 2; column-gap: 8mm; column-rule: 0.3mm solid #dccfb2; margin-top: 8mm; }
  article { break-inside: avoid; margin-bottom: 5mm; }
  h2 { font-size: 14pt; margin: 0; }
  h2 small { font-size: 7pt; padding: 0.6mm 1.6mm; border-radius: 1mm; background: #f8e4dc; color: var(--rust); }
  [lang="hi"] { font-weight: bold; color: var(--teal); }
  article p { margin: 1mm 0; }
  .extra { padding: 2mm; border: 0.3mm dashed #c9a24b; border-radius: 1.5mm; }
  /* Step 9: write here */
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
  <div class="words">
    <article>
      <h2>Frugal <small>FROO-gul</small></h2>
      <p lang="hi">किफ़ायती</p>
      <p>careful with money and things</p>
      <p class="extra"><b>Trick</b> A plain fruit is a frugal lunch.</p>
    </article>
    <article>
      <h2>Brisk <small>brisk</small></h2>
      <p lang="hi">फुर्तीला</p>
      <p>quick and full of energy</p>
    </article>
  </div>
  <footer>Made by the Shabd team</footer>
  <aside class="label">With regards</aside>
</section>`, test: `return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }\\n  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }\\n  @media screen { body { zoom: 0.46; } }\\n  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }\\n  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }\\n  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }\\n  header div { display: flex; justify-content: space-between; }\\n  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }\\n  h1 em { color: var(--rust); }\\n  .track { display: flex; align-items: center; gap: 8mm; }\\n  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }\\n  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }\\n  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }\\n  #boxes .on { background: var(--rust); }\\n  .words { columns: 2; column-gap: 8mm; column-rule: 0.3mm solid #dccfb2; margin-top: 8mm; }\\n  article { break-inside: avoid; margin-bottom: 5mm; }\\n  h2 { font-size: 14pt; margin: 0; }\\n  h2 small { font-size: 7pt; padding: 0.6mm 1.6mm; border-radius: 1mm; background: #f8e4dc; color: var(--rust); }\\n  [lang=\\"hi\\"] { font-weight: bold; color: var(--teal); }\\n  article p { margin: 1mm 0; }\\n  .extra { padding: 2mm; border: 0.3mm dashed #c9a24b; border-radius: 1.5mm; }\\n  footer { position: absolute; inset: auto 20mm 9mm 14mm; border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; font-size: 7.5pt; }\\n  aside { position: absolute; right: 7mm; top: 45%; writing-mode: vertical-rl; }\\n\\u003c/style>\\n\\u003csection class=\\"page\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\u003cspan class=\\"label\\">Day 4 of learning\\u003c/span> \\u003cspan class=\\"label\\">Vol. 1, no. 04\\u003c/span>\\u003c/div>\\n    \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"track\\">\\n    \\u003cstrong>04\\u003c/strong>\\n    \\u003cdiv id=\\"boxes\\">\\u003c/div>\\n  \\u003c/div>\\n  \\u003cscript>\\n    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`\\u003ci class=\\"\${i \\u003c 4 ? 'on' : ''}\\">\\u003c/i>\`).join('');\\n  \\u003c/script>\\n  \\u003cdiv class=\\"words\\">\\n    \\u003carticle>\\n      \\u003ch2>Frugal \\u003csmall>FROO-gul\\u003c/small>\\u003c/h2>\\n      \\u003cp lang=\\"hi\\">किफ़ायती\\u003c/p>\\n      \\u003cp>careful with money and things\\u003c/p>\\n      \\u003cp class=\\"extra\\">\\u003cb>Trick\\u003c/b> A plain fruit is a frugal lunch.\\u003c/p>\\n    \\u003c/article>\\n    \\u003carticle>\\n      \\u003ch2>Brisk \\u003csmall>brisk\\u003c/small>\\u003c/h2>\\n      \\u003cp lang=\\"hi\\">फुर्तीला\\u003c/p>\\n      \\u003cp>quick and full of energy\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/div>\\n  \\u003cfooter>Made by the Shabd team\\u003c/footer>\\n  \\u003caside class=\\"label\\">With regards\\u003c/aside>\\n\\u003c/section>");`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --sand: #f3eadb; }
  body { margin: 0; font: 9.5pt/1.45 Lora, Georgia, serif; color: var(--ink); }
  @media screen { body { zoom: 0.46; } }
  .page { position: relative; width: 210mm; height: 296.8mm; padding: 14mm 20mm 14mm 14mm; background: var(--paper); break-after: page; }
  .label { font-size: 7pt; font-weight: 700; letter-spacing: 0.18em; color: var(--rust); font-family: Poppins, sans-serif; }
  header { border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; }
  header div { display: flex; justify-content: space-between; }
  h1 { text-align: center; font-size: 34pt; font-weight: 600; line-height: 1.1; margin: 4mm 0; padding-bottom: 3mm; border-bottom: 1mm solid var(--ink); }
  h1 em { color: var(--rust); }
  .track { display: flex; align-items: center; gap: 8mm; }
  .track strong { font-size: 40pt; line-height: 1; color: var(--teal); }
  #boxes { flex: 1; display: grid; grid-template-columns: repeat(25, 1fr); gap: 1mm; }
  #boxes i { height: 4mm; background: var(--sand); border: 0.2mm solid #dccfb2; border-radius: 0.6mm; }
  #boxes .on { background: var(--rust); }
  .words { columns: 2; column-gap: 8mm; column-rule: 0.3mm solid #dccfb2; margin-top: 8mm; }
  article { break-inside: avoid; margin-bottom: 5mm; }
  h2 { font-size: 14pt; margin: 0; }
  h2 small { font-size: 7pt; padding: 0.6mm 1.6mm; border-radius: 1mm; background: #f8e4dc; color: var(--rust); }
  [lang="hi"] { font-weight: bold; color: var(--teal); }
  article p { margin: 1mm 0; }
  .extra { padding: 2mm; border: 0.3mm dashed #c9a24b; border-radius: 1.5mm; }
  footer { position: absolute; inset: auto 20mm 9mm 14mm; border-top: 0.3mm solid #cdbf9f; padding-top: 2mm; font-size: 7.5pt; }
  aside { position: absolute; right: 7mm; top: 45%; writing-mode: vertical-rl; }
</style>
<section class="page">
  <header>
    <div><span class="label">Day 4 of learning</span> <span class="label">Vol. 1, no. 04</span></div>
    <h1>100 Days <em>of</em> Words</h1>
  </header>
  <div class="track">
    <strong>04</strong>
    <div id="boxes"></div>
  </div>
  <script>
    boxes.innerHTML = Array.from({ length: 100 }, (_, i) => \`<i class="\${i < 4 ? 'on' : ''}"></i>\`).join('');
  </script>
  <div class="words">
    <article>
      <h2>Frugal <small>FROO-gul</small></h2>
      <p lang="hi">किफ़ायती</p>
      <p>careful with money and things</p>
      <p class="extra"><b>Trick</b> A plain fruit is a frugal lunch.</p>
    </article>
    <article>
      <h2>Brisk <small>brisk</small></h2>
      <p lang="hi">फुर्तीला</p>
      <p>quick and full of energy</p>
    </article>
  </div>
  <footer>Made by the Shabd team</footer>
  <aside class="label">With regards</aside>
</section>` } },
    { exercise: { task: { en: 'The contents with numbers: an `ol` with the class `toc` and `<li>Confused words <b>2</b></li>`, `<li>Science words <b>3</b></li>`, `<li>Idioms <b>1</b></li>`. Each `li` is a flex box, `align-items: baseline`; `li b` grows (`flex: 1`), is a flex box too, and its `::before` draws the dots: empty `content`, `flex: 1`, `border-bottom: 1px dotted #b8a988`, margin `0 2mm`.', hi: 'Numbers wali contents: class `toc` ki `ol`: `<li>Confused words <b>2</b></li>`, `<li>Science words <b>3</b></li>`, `<li>Idioms <b>1</b></li>`. Har `li` flex box, `align-items: baseline`; `li b` badhe (`flex: 1`), khud bhi flex box, uska `::before` dots banaye: khaali `content`, `flex: 1`, `border-bottom: 1px dotted #b8a988`, margin `0 2mm`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .toc li { display: flex; align-items: baseline; }\\n  .toc b { flex: 1; display: flex; }\\n  .toc b::before { content: \\"\\"; flex: 1; border-bottom: 1px dotted #b8a988; margin: 0 2mm; }\\n\\u003c/style>\\n\\u003col class=\\"toc\\">\\n  \\u003cli>Confused words \\u003cb>2\\u003c/b>\\u003c/li>\\n  \\u003cli>Science words \\u003cb>3\\u003c/b>\\u003c/li>\\n  \\u003cli>Idioms \\u003cb>1\\u003c/b>\\u003c/li>\\n\\u003c/ol>");', solution: `<style>
  .toc li { display: flex; align-items: baseline; }
  .toc b { flex: 1; display: flex; }
  .toc b::before { content: ""; flex: 1; border-bottom: 1px dotted #b8a988; margin: 0 2mm; }
</style>
<ol class="toc">
  <li>Confused words <b>2</b></li>
  <li>Science words <b>3</b></li>
  <li>Idioms <b>1</b></li>
</ol>` } },
  ],
};
