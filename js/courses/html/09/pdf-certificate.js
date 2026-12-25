export default {
  id: 'pdf-certificate',
  title: { en: 'Project: a certificate', hi: 'Project: certificate' },
  blocks: [
    { en: 'A certificate on A4 landscape with a double gold border, a seal and signatures. When it is finished, press **Print / PDF** and you have a real certificate.', hi: 'A4 landscape par certificate: double sunehra border, mohar aur signature. Ban jaaye toh **Print / PDF** dabao, asli certificate taiyaar.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Paper: A4 `landscape`, margin 0. `*` gets `box-sizing: border-box` and keeps its colours (`print-color-adjust: exact`). `body` has the margin 0.', hi: '**Step 1.** Kaagaz: A4 `landscape`, margin 0. `*` ko `box-sizing: border-box` aur rang rakhe (`print-color-adjust: exact`). `body` margin 0.' }, starter: `<style>
  /* Step 1: write here */
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
  </div>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; }\\n  @media screen { .sheet { zoom: 0.31; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cdiv class=\\"frame\\">\\n  \\u003c/div>\\n\\u003c/div>") && ck([["src:/print-color-adjust\\\\s*:\\\\s*exact/","Write print-color-adjust: exact","print-color-adjust: exact likho"]]);', solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
  </div>
</div>` } },
    { exercise: { task: { en: '**Step 2.** Write the text: `h1` `Certificate of Excellence`, a paragraph `This is presented to`, a paragraph with the class `name` `Ananya Sharma`, and a paragraph `for winning the first prize in the state mathematics contest 2026`.', hi: '**Step 2.** Text likho: `h1` `Certificate of Excellence`, paragraph `This is presented to`, class `name` wala paragraph `Ananya Sharma`, aur paragraph `for winning the first prize in the state mathematics contest 2026`.' }, starter: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <!-- Step 2: write here -->
  </div>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; }\\n  @media screen { .sheet { zoom: 0.31; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cdiv class=\\"frame\\">\\n    \\u003ch1>Certificate of Excellence\\u003c/h1>\\n    \\u003cp>This is presented to\\u003c/p>\\n    \\u003cp class=\\"name\\">Ananya Sharma\\u003c/p>\\n    \\u003cp>for winning the first prize in the state mathematics contest 2026\\u003c/p>\\n  \\u003c/div>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
  </div>
</div>` } },
    { exercise: { task: { en: '**Step 3.** `.sheet` is 297mm wide and 210mm high with 12mm of padding and the background `#fffdf6`. `.frame` is 100% high, has the border `3mm double #b08d57`, 16mm of padding, centred text and the font `Georgia, serif`.', hi: '**Step 3.** `.sheet` 297mm chauda, 210mm lamba, 12mm padding, background `#fffdf6`. `.frame` 100% lamba, border `3mm double #b08d57`, 16mm padding, text beech mein, font `Georgia, serif`.' }, starter: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  /* Step 3: write here */
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
  </div>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; }\\n  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }\\n  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }\\n  @media screen { .sheet { zoom: 0.31; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cdiv class=\\"frame\\">\\n    \\u003ch1>Certificate of Excellence\\u003c/h1>\\n    \\u003cp>This is presented to\\u003c/p>\\n    \\u003cp class=\\"name\\">Ananya Sharma\\u003c/p>\\n    \\u003cp>for winning the first prize in the state mathematics contest 2026\\u003c/p>\\n  \\u003c/div>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
  </div>
</div>` } },
    { exercise: { task: { en: '**Step 4.** Add the seal: a `div` with the class `seal` and the text `1st`.', hi: '**Step 4.** Mohar jodo: class `seal` wala `div`, text `1st`.' }, starter: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <!-- Step 4: write here -->
  </div>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; }\\n  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }\\n  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }\\n  @media screen { .sheet { zoom: 0.31; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cdiv class=\\"frame\\">\\n    \\u003ch1>Certificate of Excellence\\u003c/h1>\\n    \\u003cp>This is presented to\\u003c/p>\\n    \\u003cp class=\\"name\\">Ananya Sharma\\u003c/p>\\n    \\u003cp>for winning the first prize in the state mathematics contest 2026\\u003c/p>\\n    \\u003cdiv class=\\"seal\\">1st\\u003c/div>\\n  \\u003c/div>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <div class="seal">1st</div>
  </div>
</div>` } },
    { exercise: { task: { en: '**Step 5.** Letters: `h1` 44pt, weight 400, colour `#7a5a1e`. `.name` 38pt, `font-style: italic`, with 5mm of margin above and below (0 at the sides). `p` 15pt.', hi: '**Step 5.** Akshar: `h1` 44pt, weight 400, rang `#7a5a1e`. `.name` 38pt, `font-style: italic`, margin upar-neeche 5mm (side 0). `p` 15pt.' }, starter: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  /* Step 5: write here */
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <div class="seal">1st</div>
  </div>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; }\\n  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }\\n  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }\\n  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }\\n  p { font-size: 15pt; }\\n  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }\\n  @media screen { .sheet { zoom: 0.31; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cdiv class=\\"frame\\">\\n    \\u003ch1>Certificate of Excellence\\u003c/h1>\\n    \\u003cp>This is presented to\\u003c/p>\\n    \\u003cp class=\\"name\\">Ananya Sharma\\u003c/p>\\n    \\u003cp>for winning the first prize in the state mathematics contest 2026\\u003c/p>\\n    \\u003cdiv class=\\"seal\\">1st\\u003c/div>\\n  \\u003c/div>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }
  p { font-size: 15pt; }
  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <div class="seal">1st</div>
  </div>
</div>` } },
    { exercise: { task: { en: '**Step 6.** The seal: a circle of 30mm, centred with `margin: 6mm auto`, background `radial-gradient(#ffe9a8, #b08d57)`, text `white`, 18pt, `line-height: 30mm`.', hi: '**Step 6.** Mohar: 30mm ka gola, `margin: 6mm auto` se beech mein, background `radial-gradient(#ffe9a8, #b08d57)`, text `white`, 18pt, `line-height: 30mm`.' }, starter: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }
  p { font-size: 15pt; }
  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }
  /* Step 6: write here */
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <div class="seal">1st</div>
  </div>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; }\\n  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }\\n  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }\\n  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }\\n  p { font-size: 15pt; }\\n  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }\\n  .seal { width: 30mm; height: 30mm; border-radius: 50%; margin: 6mm auto; background: radial-gradient(#ffe9a8, #b08d57); color: white; font-size: 18pt; line-height: 30mm; }\\n  @media screen { .sheet { zoom: 0.31; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cdiv class=\\"frame\\">\\n    \\u003ch1>Certificate of Excellence\\u003c/h1>\\n    \\u003cp>This is presented to\\u003c/p>\\n    \\u003cp class=\\"name\\">Ananya Sharma\\u003c/p>\\n    \\u003cp>for winning the first prize in the state mathematics contest 2026\\u003c/p>\\n    \\u003cdiv class=\\"seal\\">1st\\u003c/div>\\n  \\u003c/div>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }
  p { font-size: 15pt; }
  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }
  .seal { width: 30mm; height: 30mm; border-radius: 50%; margin: 6mm auto; background: radial-gradient(#ffe9a8, #b08d57); color: white; font-size: 18pt; line-height: 30mm; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <div class="seal">1st</div>
  </div>
</div>` } },
    { exercise: { task: { en: '**Step 7.** The bottom: a `div` with the class `signs` and in it two `div`: `Date: 15 March 2026` and `Headmistress`.', hi: '**Step 7.** Neeche: class `signs` wala `div`, usme do `div`: `Date: 15 March 2026` aur `Headmistress`.' }, starter: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }
  p { font-size: 15pt; }
  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }
  .seal { width: 30mm; height: 30mm; border-radius: 50%; margin: 6mm auto; background: radial-gradient(#ffe9a8, #b08d57); color: white; font-size: 18pt; line-height: 30mm; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <div class="seal">1st</div>
    <!-- Step 7: write here -->
  </div>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; }\\n  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }\\n  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }\\n  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }\\n  p { font-size: 15pt; }\\n  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }\\n  .seal { width: 30mm; height: 30mm; border-radius: 50%; margin: 6mm auto; background: radial-gradient(#ffe9a8, #b08d57); color: white; font-size: 18pt; line-height: 30mm; }\\n  @media screen { .sheet { zoom: 0.31; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cdiv class=\\"frame\\">\\n    \\u003ch1>Certificate of Excellence\\u003c/h1>\\n    \\u003cp>This is presented to\\u003c/p>\\n    \\u003cp class=\\"name\\">Ananya Sharma\\u003c/p>\\n    \\u003cp>for winning the first prize in the state mathematics contest 2026\\u003c/p>\\n    \\u003cdiv class=\\"seal\\">1st\\u003c/div>\\n    \\u003cdiv class=\\"signs\\">\\n      \\u003cdiv>Date: 15 March 2026\\u003c/div>\\n      \\u003cdiv>Headmistress\\u003c/div>\\n    \\u003c/div>\\n  \\u003c/div>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }
  p { font-size: 15pt; }
  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }
  .seal { width: 30mm; height: 30mm; border-radius: 50%; margin: 6mm auto; background: radial-gradient(#ffe9a8, #b08d57); color: white; font-size: 18pt; line-height: 30mm; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <div class="seal">1st</div>
    <div class="signs">
      <div>Date: 15 March 2026</div>
      <div>Headmistress</div>
    </div>
  </div>
</div>` } },
    { exercise: { task: { en: '**Step 8.** `.signs` is a flex box with its parts at the edges. Each `div` in it has a line above (`1px solid #7a5a1e`), is 70mm wide and has 3mm of padding on top.', hi: '**Step 8.** `.signs` flex box, hisse kinaaron par. Uske har `div` ke upar line (`1px solid #7a5a1e`), 70mm chauda, upar 3mm padding.' }, starter: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }
  p { font-size: 15pt; }
  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }
  .seal { width: 30mm; height: 30mm; border-radius: 50%; margin: 6mm auto; background: radial-gradient(#ffe9a8, #b08d57); color: white; font-size: 18pt; line-height: 30mm; }
  /* Step 8: write here */
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <div class="seal">1st</div>
    <div class="signs">
      <div>Date: 15 March 2026</div>
      <div>Headmistress</div>
    </div>
  </div>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; }\\n  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }\\n  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }\\n  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }\\n  p { font-size: 15pt; }\\n  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }\\n  .seal { width: 30mm; height: 30mm; border-radius: 50%; margin: 6mm auto; background: radial-gradient(#ffe9a8, #b08d57); color: white; font-size: 18pt; line-height: 30mm; }\\n  .signs { display: flex; justify-content: space-between; }\\n  .signs div { border-top: 1px solid #7a5a1e; width: 70mm; padding-top: 3mm; }\\n  @media screen { .sheet { zoom: 0.31; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cdiv class=\\"frame\\">\\n    \\u003ch1>Certificate of Excellence\\u003c/h1>\\n    \\u003cp>This is presented to\\u003c/p>\\n    \\u003cp class=\\"name\\">Ananya Sharma\\u003c/p>\\n    \\u003cp>for winning the first prize in the state mathematics contest 2026\\u003c/p>\\n    \\u003cdiv class=\\"seal\\">1st\\u003c/div>\\n    \\u003cdiv class=\\"signs\\">\\n      \\u003cdiv>Date: 15 March 2026\\u003c/div>\\n      \\u003cdiv>Headmistress\\u003c/div>\\n    \\u003c/div>\\n  \\u003c/div>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 210mm; padding: 12mm; background: #fffdf6; }
  .frame { height: 100%; border: 3mm double #b08d57; padding: 16mm; text-align: center; font-family: Georgia, serif; }
  h1 { font-size: 44pt; font-weight: 400; color: #7a5a1e; }
  p { font-size: 15pt; }
  .name { font-size: 38pt; font-style: italic; margin: 5mm 0; }
  .seal { width: 30mm; height: 30mm; border-radius: 50%; margin: 6mm auto; background: radial-gradient(#ffe9a8, #b08d57); color: white; font-size: 18pt; line-height: 30mm; }
  .signs { display: flex; justify-content: space-between; }
  .signs div { border-top: 1px solid #7a5a1e; width: 70mm; padding-top: 3mm; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <div class="frame">
    <h1>Certificate of Excellence</h1>
    <p>This is presented to</p>
    <p class="name">Ananya Sharma</p>
    <p>for winning the first prize in the state mathematics contest 2026</p>
    <div class="seal">1st</div>
    <div class="signs">
      <div>Date: 15 March 2026</div>
      <div>Headmistress</div>
    </div>
  </div>
</div>` } },
    { title: { en: 'The premium version', hi: 'Premium version' }, code: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { position: relative; width: 297mm; height: 209.8mm; background: #0b1f3a; color: #f3ead8; font-family: Georgia, serif; overflow: hidden; }
  .sheet::before, .sheet::after { content: ""; position: absolute; width: 150mm; height: 150mm; background: linear-gradient(135deg, #8a6a2f, #f3d98b, #8a6a2f); transform: rotate(45deg); }
  .sheet::before { left: -115mm; top: -115mm; }
  .sheet::after { right: -115mm; bottom: -115mm; }
  .in { position: absolute; inset: 14mm; border: 0.4mm solid #c9a45c; padding: 18mm 30mm; text-align: center; }
  small { letter-spacing: 3mm; color: #c9a45c; font-size: 12pt; }
  h1 { font-size: 46pt; font-weight: 400; margin: 6mm 0 10mm; }
  .name { font-size: 40pt; margin: 6mm 0; background: linear-gradient(90deg, #c9a45c, #fff0c2, #c9a45c); background-clip: text; -webkit-background-clip: text; color: transparent; }
  @media print { .name { background: none; color: #ecd08c; } }
  .row { display: flex; justify-content: space-between; margin-top: 16mm; font-size: 12pt; }
  .row span { border-top: 0.3mm solid #c9a45c; padding-top: 2mm; width: 60mm; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet"><div class="in">
  <small>AWARDED TO</small>
  <h1>Certificate of Honour</h1>
  <p class="name">Ananya Sharma</p>
  <p>for two hundred hours of teaching younger students</p>
  <div class="row"><span>15 March 2026</span><span>Principal</span></div>
</div></div>` },
    { how: { en: `1. The gold corners are two big turned squares, mostly outside the sheet. \`overflow: hidden\` cuts them off.
2. Thin lines (0.3 to 0.4mm) look finer than thick ones.
3. The name is gold text: a gradient cut to the letters. Some PDF viewers show thin lines around such text, so in print it gets one plain gold colour.
4. The sheet is 209.8mm high instead of 210, so that rounding never creates an empty second page.`, hi: `1. Sunehre kone do bade ghume square hain, zyadatar sheet ke bahar. \`overflow: hidden\` kaat deta hai.
2. Patli lines (0.3 se 0.4mm) moti se behtar lagti hain.
3. Naam sunehra text hai: aksharon mein kata gradient. Kuch PDF viewer aise text ke aas-paas patli lines dikhate hain, isliye print mein ek saada sunehra rang.
4. Sheet 210 ki jagah 209.8mm, taaki rounding se khaali doosra page na bane.` } },
    { exercise: { task: { en: 'Your own certificate for anything (best friend, fastest eater …): `@page` in landscape, colours kept, a `.sheet`, a border, a name in big letters (`.name`), a date in a `time` element and a place for a signature (`.sign`).', hi: 'Kisi bhi cheez ka apna certificate (best friend, sabse tez khaane wala …): landscape `@page`, rang rakhe, `.sheet`, border, bade aksharon mein naam (`.name`), `time` element mein tareekh, signature ki jagah (`.sign`).' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["src:/@page\\\\s*\\\\{[^}]*landscape/","@page needs landscape.","@page mein landscape chahiye."],["src:/print-color-adjust\\\\s*:\\\\s*exact/","Keep the colours: print-color-adjust: exact","Rang rakho: print-color-adjust: exact"],".sheet .name",".sheet time[datetime]",".sheet .sign",["src:/border[\\\\w-]*\\\\s*:/","Give it a border.","Border do."],["js:parseFloat(getComputedStyle($('.name')).fontSize) >= 32","The name should be at least 24pt big.","Naam kam se kam 24pt ka ho."]]);`, solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; padding: 25mm; text-align: center; border: 6mm solid #143d33; font-family: Georgia, serif; }
  .name { font-size: 48pt; color: #143d33; }
  .sign { margin-top: 20mm; }
  @media screen { .sheet { zoom: 0.31; } }
</style>
<div class="sheet">
  <h1>Best Friend Award</h1>
  <p>goes to</p>
  <p class="name">Imran</p>
  <p>for sharing every lunch box since class 3</p>
  <p><time datetime="2026-08-02">2 August 2026</time></p>
  <p class="sign">Signed: the whole class</p>
</div>` } },
  ],
};
