export default {
  id: 'pdf-invoice',
  title: { en: 'Project: invoice and receipt', hi: 'Project: invoice aur receipt' },
  blocks: [
    { en: 'Shops and freelancers need bills. You build an invoice on A4 with GST, then a small till receipt.', hi: 'Shop aur freelancer ko bill chahiye. Tum GST wala A4 invoice banaoge, phir chhoti receipt.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** The top: a `header` with a `div` (`h1` `Studio Neem`, paragraph `GSTIN 27ABCDE1234F1Z5`) and a second `div` with the class `right` (`h2` `INVOICE`, paragraph `No. 2026-041`).', hi: '**Step 1.** Upar: `header` mein ek `div` (`h1` `Studio Neem`, paragraph `GSTIN 27ABCDE1234F1Z5`) aur class `right` wala doosra `div` (`h2` `INVOICE`, paragraph `No. 2026-041`).' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
</style>
<div class="sheet">
  <!-- Step 1: write here -->
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }\\n  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Studio Neem\\u003c/h1>\\n      \\u003cp>GSTIN 27ABCDE1234F1Z5\\u003c/p>\\n    \\u003c/div>\\n    \\u003cdiv class=\\"right\\">\\n      \\u003ch2>INVOICE\\u003c/h2>\\n      \\u003cp>No. 2026-041\\u003c/p>\\n    \\u003c/div>\\n  \\u003c/header>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
</div>` } },
    { exercise: { task: { en: '**Step 2.** `header`: flex, parts at the edges, a line below (`3px solid #0f766e`), 8mm of padding at the bottom. `h1` and `h2` have the margin 0 and the colour `#0f766e`. `.right` has its text on the right.', hi: '**Step 2.** `header`: flex, hisse kinaaron par, neeche line (`3px solid #0f766e`), neeche 8mm padding. `h1` aur `h2` margin 0, rang `#0f766e`. `.right` ka text right mein.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  /* Step 2: write here */
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }\\n  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }\\n  h1, h2 { margin: 0; color: #0f766e; }\\n  .right { text-align: right; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Studio Neem\\u003c/h1>\\n      \\u003cp>GSTIN 27ABCDE1234F1Z5\\u003c/p>\\n    \\u003c/div>\\n    \\u003cdiv class=\\"right\\">\\n      \\u003ch2>INVOICE\\u003c/h2>\\n      \\u003cp>No. 2026-041\\u003c/p>\\n    \\u003c/div>\\n  \\u003c/header>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
</div>` } },
    { exercise: { task: { en: '**Step 3.** The customer: a `section` with the class `to`: a paragraph `Bill to` and a paragraph with three lines: `Lotus Books`, `9 College Road`, `Nashik 422005`.', hi: '**Step 3.** Customer: class `to` wala `section`: paragraph `Bill to` aur teen lines wala paragraph: `Lotus Books`, `9 College Road`, `Nashik 422005`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <!-- Step 3: write here -->
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }\\n  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }\\n  h1, h2 { margin: 0; color: #0f766e; }\\n  .right { text-align: right; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Studio Neem\\u003c/h1>\\n      \\u003cp>GSTIN 27ABCDE1234F1Z5\\u003c/p>\\n    \\u003c/div>\\n    \\u003cdiv class=\\"right\\">\\n      \\u003ch2>INVOICE\\u003c/h2>\\n      \\u003cp>No. 2026-041\\u003c/p>\\n    \\u003c/div>\\n  \\u003c/header>\\n  \\u003csection class=\\"to\\">\\n    \\u003cp>Bill to\\u003c/p>\\n    \\u003cp>Lotus Books\\u003cbr>9 College Road\\u003cbr>Nashik 422005\\u003c/p>\\n  \\u003c/section>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
</div>` } },
    { exercise: { task: { en: '**Step 4.** `.to`: background `#ecf7f5`, 6mm of padding, 8mm of margin above and below (0 at the sides), corners 3mm.', hi: '**Step 4.** `.to`: background `#ecf7f5`, 6mm padding, margin upar-neeche 8mm (side 0), kone 3mm.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  /* Step 4: write here */
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }\\n  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }\\n  h1, h2 { margin: 0; color: #0f766e; }\\n  .right { text-align: right; }\\n  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Studio Neem\\u003c/h1>\\n      \\u003cp>GSTIN 27ABCDE1234F1Z5\\u003c/p>\\n    \\u003c/div>\\n    \\u003cdiv class=\\"right\\">\\n      \\u003ch2>INVOICE\\u003c/h2>\\n      \\u003cp>No. 2026-041\\u003c/p>\\n    \\u003c/div>\\n  \\u003c/header>\\n  \\u003csection class=\\"to\\">\\n    \\u003cp>Bill to\\u003c/p>\\n    \\u003cp>Lotus Books\\u003cbr>9 College Road\\u003cbr>Nashik 422005\\u003c/p>\\n  \\u003c/section>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
</div>` } },
    { exercise: { task: { en: '**Step 5.** The table: `thead` with `Work`, `Hours`, `Rate`, `Amount`; `tbody` with `Logo`, `10`, `800`, `8,000` and `Website`, `25`, `900`, `22,500`; `tfoot` with three rows, each a `th` over three columns and a `td`: `Subtotal` `30,500`, `GST 18%` `5,490`, `Total` `₹35,990`.', hi: '**Step 5.** Table: `thead` mein `Work`, `Hours`, `Rate`, `Amount`; `tbody` mein `Logo`, `10`, `800`, `8,000` aur `Website`, `25`, `900`, `22,500`; `tfoot` mein teen rows, har ek mein teen columns par `th` aur ek `td`: `Subtotal` `30,500`, `GST 18%` `5,490`, `Total` `₹35,990`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
  <!-- Step 5: write here -->
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }\\n  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }\\n  h1, h2 { margin: 0; color: #0f766e; }\\n  .right { text-align: right; }\\n  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Studio Neem\\u003c/h1>\\n      \\u003cp>GSTIN 27ABCDE1234F1Z5\\u003c/p>\\n    \\u003c/div>\\n    \\u003cdiv class=\\"right\\">\\n      \\u003ch2>INVOICE\\u003c/h2>\\n      \\u003cp>No. 2026-041\\u003c/p>\\n    \\u003c/div>\\n  \\u003c/header>\\n  \\u003csection class=\\"to\\">\\n    \\u003cp>Bill to\\u003c/p>\\n    \\u003cp>Lotus Books\\u003cbr>9 College Road\\u003cbr>Nashik 422005\\u003c/p>\\n  \\u003c/section>\\n  \\u003ctable>\\n    \\u003cthead>\\n      \\u003ctr>\\u003cth>Work\\u003c/th>\\u003cth>Hours\\u003c/th>\\u003cth>Rate\\u003c/th>\\u003cth>Amount\\u003c/th>\\u003c/tr>\\n    \\u003c/thead>\\n    \\u003ctbody>\\n      \\u003ctr>\\u003ctd>Logo\\u003c/td>\\u003ctd>10\\u003c/td>\\u003ctd>800\\u003c/td>\\u003ctd>8,000\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003ctd>Website\\u003c/td>\\u003ctd>25\\u003c/td>\\u003ctd>900\\u003c/td>\\u003ctd>22,500\\u003c/td>\\u003c/tr>\\n    \\u003c/tbody>\\n    \\u003ctfoot>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">Subtotal\\u003c/th>\\u003ctd>30,500\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">GST 18%\\u003c/th>\\u003ctd>5,490\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">Total\\u003c/th>\\u003ctd>₹35,990\\u003c/td>\\u003c/tr>\\n    \\u003c/tfoot>\\n  \\u003c/table>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
  <table>
    <thead>
      <tr><th>Work</th><th>Hours</th><th>Rate</th><th>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>Logo</td><td>10</td><td>800</td><td>8,000</td></tr>
      <tr><td>Website</td><td>25</td><td>900</td><td>22,500</td></tr>
    </tbody>
    <tfoot>
      <tr><th colspan="3">Subtotal</th><td>30,500</td></tr>
      <tr><th colspan="3">GST 18%</th><td>5,490</td></tr>
      <tr><th colspan="3">Total</th><td>₹35,990</td></tr>
    </tfoot>
  </table>
</div>` } },
    { exercise: { task: { en: '**Step 6.** `table` 100% wide, single lines. `th` and `td`: 4mm of padding, text on the right. `th:first-child` and `td:first-child`: text on the left. `thead`: background `#0f766e`, text `white`. `tbody td`: a line below `1px solid #d5e5e2`.', hi: '**Step 6.** `table` 100% chaudi, single lines. `th` aur `td`: 4mm padding, text right. `th:first-child` aur `td:first-child`: text left. `thead`: background `#0f766e`, text `white`. `tbody td`: neeche line `1px solid #d5e5e2`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }
  /* Step 6: write here */
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
  <table>
    <thead>
      <tr><th>Work</th><th>Hours</th><th>Rate</th><th>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>Logo</td><td>10</td><td>800</td><td>8,000</td></tr>
      <tr><td>Website</td><td>25</td><td>900</td><td>22,500</td></tr>
    </tbody>
    <tfoot>
      <tr><th colspan="3">Subtotal</th><td>30,500</td></tr>
      <tr><th colspan="3">GST 18%</th><td>5,490</td></tr>
      <tr><th colspan="3">Total</th><td>₹35,990</td></tr>
    </tfoot>
  </table>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }\\n  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }\\n  h1, h2 { margin: 0; color: #0f766e; }\\n  .right { text-align: right; }\\n  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }\\n  table { width: 100%; border-collapse: collapse; }\\n  th, td { padding: 4mm; text-align: right; }\\n  th:first-child, td:first-child { text-align: left; }\\n  thead { background: #0f766e; color: white; }\\n  tbody td { border-bottom: 1px solid #d5e5e2; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Studio Neem\\u003c/h1>\\n      \\u003cp>GSTIN 27ABCDE1234F1Z5\\u003c/p>\\n    \\u003c/div>\\n    \\u003cdiv class=\\"right\\">\\n      \\u003ch2>INVOICE\\u003c/h2>\\n      \\u003cp>No. 2026-041\\u003c/p>\\n    \\u003c/div>\\n  \\u003c/header>\\n  \\u003csection class=\\"to\\">\\n    \\u003cp>Bill to\\u003c/p>\\n    \\u003cp>Lotus Books\\u003cbr>9 College Road\\u003cbr>Nashik 422005\\u003c/p>\\n  \\u003c/section>\\n  \\u003ctable>\\n    \\u003cthead>\\n      \\u003ctr>\\u003cth>Work\\u003c/th>\\u003cth>Hours\\u003c/th>\\u003cth>Rate\\u003c/th>\\u003cth>Amount\\u003c/th>\\u003c/tr>\\n    \\u003c/thead>\\n    \\u003ctbody>\\n      \\u003ctr>\\u003ctd>Logo\\u003c/td>\\u003ctd>10\\u003c/td>\\u003ctd>800\\u003c/td>\\u003ctd>8,000\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003ctd>Website\\u003c/td>\\u003ctd>25\\u003c/td>\\u003ctd>900\\u003c/td>\\u003ctd>22,500\\u003c/td>\\u003c/tr>\\n    \\u003c/tbody>\\n    \\u003ctfoot>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">Subtotal\\u003c/th>\\u003ctd>30,500\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">GST 18%\\u003c/th>\\u003ctd>5,490\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">Total\\u003c/th>\\u003ctd>₹35,990\\u003c/td>\\u003c/tr>\\n    \\u003c/tfoot>\\n  \\u003c/table>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 4mm; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
  thead { background: #0f766e; color: white; }
  tbody td { border-bottom: 1px solid #d5e5e2; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
  <table>
    <thead>
      <tr><th>Work</th><th>Hours</th><th>Rate</th><th>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>Logo</td><td>10</td><td>800</td><td>8,000</td></tr>
      <tr><td>Website</td><td>25</td><td>900</td><td>22,500</td></tr>
    </tbody>
    <tfoot>
      <tr><th colspan="3">Subtotal</th><td>30,500</td></tr>
      <tr><th colspan="3">GST 18%</th><td>5,490</td></tr>
      <tr><th colspan="3">Total</th><td>₹35,990</td></tr>
    </tfoot>
  </table>
</div>` } },
    { exercise: { task: { en: '**Step 7.** The end: a `footer` with the paragraph `Please pay within 15 days. Thank you!`', hi: '**Step 7.** Ant: `footer` mein paragraph `Please pay within 15 days. Thank you!`' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 4mm; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
  thead { background: #0f766e; color: white; }
  tbody td { border-bottom: 1px solid #d5e5e2; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
  <table>
    <thead>
      <tr><th>Work</th><th>Hours</th><th>Rate</th><th>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>Logo</td><td>10</td><td>800</td><td>8,000</td></tr>
      <tr><td>Website</td><td>25</td><td>900</td><td>22,500</td></tr>
    </tbody>
    <tfoot>
      <tr><th colspan="3">Subtotal</th><td>30,500</td></tr>
      <tr><th colspan="3">GST 18%</th><td>5,490</td></tr>
      <tr><th colspan="3">Total</th><td>₹35,990</td></tr>
    </tfoot>
  </table>
  <!-- Step 7: write here -->
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }\\n  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }\\n  h1, h2 { margin: 0; color: #0f766e; }\\n  .right { text-align: right; }\\n  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }\\n  table { width: 100%; border-collapse: collapse; }\\n  th, td { padding: 4mm; text-align: right; }\\n  th:first-child, td:first-child { text-align: left; }\\n  thead { background: #0f766e; color: white; }\\n  tbody td { border-bottom: 1px solid #d5e5e2; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Studio Neem\\u003c/h1>\\n      \\u003cp>GSTIN 27ABCDE1234F1Z5\\u003c/p>\\n    \\u003c/div>\\n    \\u003cdiv class=\\"right\\">\\n      \\u003ch2>INVOICE\\u003c/h2>\\n      \\u003cp>No. 2026-041\\u003c/p>\\n    \\u003c/div>\\n  \\u003c/header>\\n  \\u003csection class=\\"to\\">\\n    \\u003cp>Bill to\\u003c/p>\\n    \\u003cp>Lotus Books\\u003cbr>9 College Road\\u003cbr>Nashik 422005\\u003c/p>\\n  \\u003c/section>\\n  \\u003ctable>\\n    \\u003cthead>\\n      \\u003ctr>\\u003cth>Work\\u003c/th>\\u003cth>Hours\\u003c/th>\\u003cth>Rate\\u003c/th>\\u003cth>Amount\\u003c/th>\\u003c/tr>\\n    \\u003c/thead>\\n    \\u003ctbody>\\n      \\u003ctr>\\u003ctd>Logo\\u003c/td>\\u003ctd>10\\u003c/td>\\u003ctd>800\\u003c/td>\\u003ctd>8,000\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003ctd>Website\\u003c/td>\\u003ctd>25\\u003c/td>\\u003ctd>900\\u003c/td>\\u003ctd>22,500\\u003c/td>\\u003c/tr>\\n    \\u003c/tbody>\\n    \\u003ctfoot>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">Subtotal\\u003c/th>\\u003ctd>30,500\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">GST 18%\\u003c/th>\\u003ctd>5,490\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">Total\\u003c/th>\\u003ctd>₹35,990\\u003c/td>\\u003c/tr>\\n    \\u003c/tfoot>\\n  \\u003c/table>\\n  \\u003cfooter>\\u003cp>Please pay within 15 days. Thank you!\\u003c/p>\\u003c/footer>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 4mm; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
  thead { background: #0f766e; color: white; }
  tbody td { border-bottom: 1px solid #d5e5e2; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
  <table>
    <thead>
      <tr><th>Work</th><th>Hours</th><th>Rate</th><th>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>Logo</td><td>10</td><td>800</td><td>8,000</td></tr>
      <tr><td>Website</td><td>25</td><td>900</td><td>22,500</td></tr>
    </tbody>
    <tfoot>
      <tr><th colspan="3">Subtotal</th><td>30,500</td></tr>
      <tr><th colspan="3">GST 18%</th><td>5,490</td></tr>
      <tr><th colspan="3">Total</th><td>₹35,990</td></tr>
    </tfoot>
  </table>
  <footer><p>Please pay within 15 days. Thank you!</p></footer>
</div>` } },
    { exercise: { task: { en: '**Step 8.** The last row of the foot (`tfoot tr:last-child`) has the background `#ecf7f5`, 14pt and weight 700. `footer` has 15mm of margin on top and the colour `#5c6b73`.', hi: '**Step 8.** Foot ki aakhri row (`tfoot tr:last-child`) background `#ecf7f5`, 14pt, weight 700. `footer` ka upar margin 15mm, rang `#5c6b73`.' }, starter: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 4mm; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
  thead { background: #0f766e; color: white; }
  tbody td { border-bottom: 1px solid #d5e5e2; }
  /* Step 8: write here */
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
  <table>
    <thead>
      <tr><th>Work</th><th>Hours</th><th>Rate</th><th>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>Logo</td><td>10</td><td>800</td><td>8,000</td></tr>
      <tr><td>Website</td><td>25</td><td>900</td><td>22,500</td></tr>
    </tbody>
    <tfoot>
      <tr><th colspan="3">Subtotal</th><td>30,500</td></tr>
      <tr><th colspan="3">GST 18%</th><td>5,490</td></tr>
      <tr><th colspan="3">Total</th><td>₹35,990</td></tr>
    </tfoot>
  </table>
  <footer><p>Please pay within 15 days. Thank you!</p></footer>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }\\n  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }\\n  @media screen { .sheet { zoom: 0.43; } }\\n  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }\\n  h1, h2 { margin: 0; color: #0f766e; }\\n  .right { text-align: right; }\\n  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }\\n  table { width: 100%; border-collapse: collapse; }\\n  th, td { padding: 4mm; text-align: right; }\\n  th:first-child, td:first-child { text-align: left; }\\n  thead { background: #0f766e; color: white; }\\n  tbody td { border-bottom: 1px solid #d5e5e2; }\\n  tfoot tr:last-child { background: #ecf7f5; font-size: 14pt; font-weight: 700; }\\n  footer { margin-top: 15mm; color: #5c6b73; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Studio Neem\\u003c/h1>\\n      \\u003cp>GSTIN 27ABCDE1234F1Z5\\u003c/p>\\n    \\u003c/div>\\n    \\u003cdiv class=\\"right\\">\\n      \\u003ch2>INVOICE\\u003c/h2>\\n      \\u003cp>No. 2026-041\\u003c/p>\\n    \\u003c/div>\\n  \\u003c/header>\\n  \\u003csection class=\\"to\\">\\n    \\u003cp>Bill to\\u003c/p>\\n    \\u003cp>Lotus Books\\u003cbr>9 College Road\\u003cbr>Nashik 422005\\u003c/p>\\n  \\u003c/section>\\n  \\u003ctable>\\n    \\u003cthead>\\n      \\u003ctr>\\u003cth>Work\\u003c/th>\\u003cth>Hours\\u003c/th>\\u003cth>Rate\\u003c/th>\\u003cth>Amount\\u003c/th>\\u003c/tr>\\n    \\u003c/thead>\\n    \\u003ctbody>\\n      \\u003ctr>\\u003ctd>Logo\\u003c/td>\\u003ctd>10\\u003c/td>\\u003ctd>800\\u003c/td>\\u003ctd>8,000\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003ctd>Website\\u003c/td>\\u003ctd>25\\u003c/td>\\u003ctd>900\\u003c/td>\\u003ctd>22,500\\u003c/td>\\u003c/tr>\\n    \\u003c/tbody>\\n    \\u003ctfoot>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">Subtotal\\u003c/th>\\u003ctd>30,500\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">GST 18%\\u003c/th>\\u003ctd>5,490\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth colspan=\\"3\\">Total\\u003c/th>\\u003ctd>₹35,990\\u003c/td>\\u003c/tr>\\n    \\u003c/tfoot>\\n  \\u003c/table>\\n  \\u003cfooter>\\u003cp>Please pay within 15 days. Thank you!\\u003c/p>\\u003c/footer>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.5 system-ui, sans-serif; color: #1d2430; }
  .sheet { width: 210mm; min-height: 296.8mm; padding: 18mm; background: white; }
  @media screen { .sheet { zoom: 0.43; } }
  header { display: flex; justify-content: space-between; border-bottom: 3px solid #0f766e; padding-bottom: 8mm; }
  h1, h2 { margin: 0; color: #0f766e; }
  .right { text-align: right; }
  .to { background: #ecf7f5; padding: 6mm; margin: 8mm 0; border-radius: 3mm; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 4mm; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
  thead { background: #0f766e; color: white; }
  tbody td { border-bottom: 1px solid #d5e5e2; }
  tfoot tr:last-child { background: #ecf7f5; font-size: 14pt; font-weight: 700; }
  footer { margin-top: 15mm; color: #5c6b73; }
</style>
<div class="sheet">
  <header>
    <div>
      <h1>Studio Neem</h1>
      <p>GSTIN 27ABCDE1234F1Z5</p>
    </div>
    <div class="right">
      <h2>INVOICE</h2>
      <p>No. 2026-041</p>
    </div>
  </header>
  <section class="to">
    <p>Bill to</p>
    <p>Lotus Books<br>9 College Road<br>Nashik 422005</p>
  </section>
  <table>
    <thead>
      <tr><th>Work</th><th>Hours</th><th>Rate</th><th>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>Logo</td><td>10</td><td>800</td><td>8,000</td></tr>
      <tr><td>Website</td><td>25</td><td>900</td><td>22,500</td></tr>
    </tbody>
    <tfoot>
      <tr><th colspan="3">Subtotal</th><td>30,500</td></tr>
      <tr><th colspan="3">GST 18%</th><td>5,490</td></tr>
      <tr><th colspan="3">Total</th><td>₹35,990</td></tr>
    </tfoot>
  </table>
  <footer><p>Please pay within 15 days. Thank you!</p></footer>
</div>` } },
    { h: { en: 'A bill that calculates', hi: 'Khud hisaab karne wala bill' } },
    { title: { en: 'Change the numbers, the total follows', hi: 'Number badlo, total khud aayega' }, code: `<style>
  @page { size: 80mm 160mm; margin: 4mm; }
  body { font: 13px/1.5 monospace; max-width: 72mm; margin: auto; }
  h1 { font-size: 18px; text-align: center; margin: 0; }
  table { width: 100%; border-collapse: collapse; }
  td:nth-child(n+2), th:nth-child(n+2) { text-align: right; }
  hr { border: 0; border-top: 1px dashed; }
  input { width: 40px; font: inherit; text-align: right; }
  .sum { font-size: 17px; font-weight: 700; text-align: right; }
  @media print { button { display: none; } input { border: 0; } }
</style>
<h1>Chai Tapri</h1>
<p style="text-align: center; margin: 0"><span id="date"></span></p>
<hr>
<table id="bill">
  <tr><th style="text-align: left">Item</th><th>Qty</th><th>Rate</th><th>Sum</th></tr>
  <tr data-rate="15"><td>Tea</td><td><input type="number" value="3" min="0"></td><td>15</td><td></td></tr>
  <tr data-rate="20"><td>Samosa</td><td><input type="number" value="2" min="0"></td><td>20</td><td></td></tr>
  <tr data-rate="10"><td>Biscuit</td><td><input type="number" value="5" min="0"></td><td>10</td><td></td></tr>
</table>
<hr>
<p class="sum">Total ₹<span id="total"></span></p>
<button onclick="window.print()">Save as PDF</button>
<script>
  function count() {
    let total = 0;
    document.querySelectorAll('tr[data-rate]').forEach((row) => {
      const sum = row.dataset.rate * row.querySelector('input').value;
      row.cells[3].textContent = sum;
      total += sum;
    });
    document.getElementById('total').textContent = total;
  }
  bill.oninput = count;
  date.textContent = new Date().toLocaleDateString('en-IN');
  count();
</script>` },
    { how: { en: `1. The paper is 80mm wide, like the roll in a shop.
2. Every row carries its price in \`data-rate\`.
3. \`count()\` goes through the rows: quantity × rate, and adds everything.
4. In print the button disappears and the input fields lose their border, so they look like normal text.`, hi: `1. Kaagaz 80mm chauda, shop ke roll jaisa.
2. Har row apna daam \`data-rate\` mein rakhti hai.
3. \`count()\` har row par jaata hai: quantity × rate, aur sab jodta hai.
4. Print mein button gayab aur input ka border nahi, toh normal text lagta hai.` } },
    { exercise: { task: { en: 'Finish the script: `net` is quantity × price, `tax` is 18% of it, `all` is both together. All three are written into the page.', hi: 'Script poora karo: `net` = quantity × price, `tax` uska 18%, `all` dono saath. Teeno page mein likho.' }, starter: `<p>2 chairs at ₹1500</p>
<p>Net: <b id="net"></b></p>
<p>GST 18%: <b id="tax"></b></p>
<p>Total: <b id="all"></b></p>
<script>
  const quantity = 2, price = 1500;

</script>`, test: `return ck([["js:Number($('#net').textContent) === 3000","Net should be 3000.","Net 3000 hona chahiye."],["js:Math.abs(Number($('#tax').textContent) - 540) \\u003c 0.01","The tax should be 540.","Tax 540 hona chahiye."],["js:Math.abs(Number($('#all').textContent) - 3540) \\u003c 0.01","The total should be 3540.","Total 3540 hona chahiye."]]);`, solution: `<p>2 chairs at ₹1500</p>
<p>Net: <b id="net"></b></p>
<p>GST 18%: <b id="tax"></b></p>
<p>Total: <b id="all"></b></p>
<script>
  const quantity = 2, price = 1500;
  const value = quantity * price;
  net.textContent = value;
  tax.textContent = value * 0.18;
  all.textContent = value + value * 0.18;
</script>` } },
    { exercise: { task: { en: `Show money the Indian way: write 1234567 as \`₹12,34,567\` into \`out\` with \`toLocaleString('en-IN')\`.`, hi: `Paisa Indian tareeke se dikhao: 1234567 ko \`toLocaleString('en-IN')\` se \`out\` mein \`₹12,34,567\` likho.` }, starter: `<p id="out"></p>
<script>
  const amount = 1234567;

</script>`, test: `return ck([["js:$('#out').textContent.replace(/\\\\s/g, '') === '₹12,34,567'","The text should be ₹12,34,567.","Text ₹12,34,567 ho."],["src:/toLocaleString|NumberFormat/","Let toLocaleString do the work.","toLocaleString se karvao."]]);`, solution: `<p id="out"></p>
<script>
  const amount = 1234567;
  out.textContent = '₹' + amount.toLocaleString('en-IN');
</script>` } },
    { exercise: { task: { en: 'Write a letterhead for A4: `@page` A4 without margin, a `header` with a business name (`h1`), a coloured band (`border-bottom` or `background`), an empty `main` at least 150mm high, and a `footer` with phone and mail as links.', hi: 'A4 letterhead: bina margin `@page` A4, `header` mein business naam (`h1`), rangeen patti (`border-bottom` ya `background`), kam se kam 150mm lamba khaali `main`, aur `footer` mein phone aur mail links.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["src:/@page\\\\s*\\\\{[^}]*A4/i","@page needs size: A4.","@page mein size: A4 chahiye."],"header h1","main{min-height:*}",["js:$('main').offsetHeight >= 560","main should be at least 150mm high.","main kam se kam 150mm lamba ho."],"footer a[href^=\\"tel:\\"]","footer a[href^=\\"mailto:\\"]"]);`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font-family: Georgia, serif; }
  header { background: #7a1f2b; color: white; padding: 12mm 18mm; }
  main { min-height: 210mm; padding: 18mm; }
  footer { border-top: 1px solid #7a1f2b; margin: 0 18mm; padding-top: 4mm; font-size: 10pt; }
</style>
<header><h1>Verma and Daughters</h1></header>
<main></main>
<footer><a href="tel:+911412345678">0141 234 5678</a> <a href="mailto:office@example.com">office@example.com</a></footer>` } },
  ],
};
