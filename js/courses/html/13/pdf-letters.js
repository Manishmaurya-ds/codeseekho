export default {
  id: 'pdf-letters',
  title: { en: 'Letters: offer, quotation, agreement, experience', hi: 'Letters: offer, quotation, agreement, experience' },
  blocks: [
    { en: `Offices live from letters. They all share one frame: letterhead, date, address, subject, text, signature. Build the frame once, and every letter after that is only text.

What makes a letter look serious: one font, 11 or 12 points, wide margins (25mm), a thin line under the letterhead, no colours except the one of the logo.`, hi: `Office letters se chalta hai. Sabka dhaancha ek hai: letterhead, tareekh, address, vishay, text, signature. Dhaancha ek baar banao, uske baad har letter sirf text hai.

Letter gambhir kab lagta hai: ek font, 11 ya 12 point, chaude margin (25mm), letterhead ke neeche patli line, logo ke rang ke alawa koi rang nahi.` },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** The letterhead: a `header` with the image `pics/logo.svg` (empty `alt`, width 54) and a `div` with the `strong` `Blue Kite Technologies`, a line break and `14 Lake Road, Kolkata 700029`.', hi: '**Step 1.** Letterhead: `header` mein image `pics/logo.svg` (khaali `alt`, width 54) aur `div` mein `strong` `Blue Kite Technologies`, line break, `14 Lake Road, Kolkata 700029`.' }, starter: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
</style>
<!-- Step 1: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 25mm; }\\n  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003cimg src=\\"pics/logo.svg\\" alt=\\"\\" width=\\"54\\">\\n  \\u003cdiv>\\u003cstrong>Blue Kite Technologies\\u003c/strong>\\u003cbr>14 Lake Road, Kolkata 700029\\u003c/div>\\n\\u003c/header>");', solution: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>` } },
    { exercise: { task: { en: '**Step 2.** `header` is a flex box, `align-items: center`, gap 5mm, a line below (`0.3mm solid #1f5f99`), 5mm of padding below and 12mm of margin below. `strong` in it is 15pt in `#1f5f99`.', hi: '**Step 2.** `header` flex box, `align-items: center`, gap 5mm, neeche line (`0.3mm solid #1f5f99`), neeche 5mm padding, neeche 12mm margin. Uska `strong` 15pt, rang `#1f5f99`.' }, starter: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  /* Step 2: write here */
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 25mm; }\\n  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }\\n  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }\\n  header strong { font-size: 15pt; color: #1f5f99; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003cimg src=\\"pics/logo.svg\\" alt=\\"\\" width=\\"54\\">\\n  \\u003cdiv>\\u003cstrong>Blue Kite Technologies\\u003c/strong>\\u003cbr>14 Lake Road, Kolkata 700029\\u003c/div>\\n\\u003c/header>");', solution: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }
  header strong { font-size: 15pt; color: #1f5f99; }
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>` } },
    { exercise: { task: { en: '**Step 3.** The top of the letter: a paragraph with the class `date` and the text `4 January 2027`, an `address` with the lines `Ravi Das`, `22 Park Street`, `Kolkata`, and a paragraph with a `strong` `Subject: Offer of the position of web developer`.', hi: '**Step 3.** Letter ka upar: class `date` ka paragraph `4 January 2027`, `address` mein lines `Ravi Das`, `22 Park Street`, `Kolkata`, aur paragraph mein `strong` `Subject: Offer of the position of web developer`.' }, starter: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }
  header strong { font-size: 15pt; color: #1f5f99; }
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>
<!-- Step 3: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 25mm; }\\n  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }\\n  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }\\n  header strong { font-size: 15pt; color: #1f5f99; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003cimg src=\\"pics/logo.svg\\" alt=\\"\\" width=\\"54\\">\\n  \\u003cdiv>\\u003cstrong>Blue Kite Technologies\\u003c/strong>\\u003cbr>14 Lake Road, Kolkata 700029\\u003c/div>\\n\\u003c/header>\\n\\u003cp class=\\"date\\">4 January 2027\\u003c/p>\\n\\u003caddress>\\n  Ravi Das\\u003cbr>\\n  22 Park Street\\u003cbr>\\n  Kolkata\\n\\u003c/address>\\n\\u003cp>\\u003cstrong>Subject: Offer of the position of web developer\\u003c/strong>\\u003c/p>");', solution: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }
  header strong { font-size: 15pt; color: #1f5f99; }
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>
<p class="date">4 January 2027</p>
<address>
  Ravi Das<br>
  22 Park Street<br>
  Kolkata
</address>
<p><strong>Subject: Offer of the position of web developer</strong></p>` } },
    { exercise: { task: { en: '**Step 4.** `.date` stands on the right. `address` is not italic (`font-style: normal`). Paragraphs have no line alone at the end or start of a page: `orphans: 3; widows: 3`.', hi: '**Step 4.** `.date` right mein. `address` tircha nahi (`font-style: normal`). Paragraph ki akeli line page ke ant ya shuru mein na rahe: `orphans: 3; widows: 3`.' }, starter: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }
  header strong { font-size: 15pt; color: #1f5f99; }
  /* Step 4: write here */
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>
<p class="date">4 January 2027</p>
<address>
  Ravi Das<br>
  22 Park Street<br>
  Kolkata
</address>
<p><strong>Subject: Offer of the position of web developer</strong></p>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 25mm; }\\n  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }\\n  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }\\n  header strong { font-size: 15pt; color: #1f5f99; }\\n  .date { text-align: right; }\\n  address { font-style: normal; }\\n  p { orphans: 3; widows: 3; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003cimg src=\\"pics/logo.svg\\" alt=\\"\\" width=\\"54\\">\\n  \\u003cdiv>\\u003cstrong>Blue Kite Technologies\\u003c/strong>\\u003cbr>14 Lake Road, Kolkata 700029\\u003c/div>\\n\\u003c/header>\\n\\u003cp class=\\"date\\">4 January 2027\\u003c/p>\\n\\u003caddress>\\n  Ravi Das\\u003cbr>\\n  22 Park Street\\u003cbr>\\n  Kolkata\\n\\u003c/address>\\n\\u003cp>\\u003cstrong>Subject: Offer of the position of web developer\\u003c/strong>\\u003c/p>");', solution: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }
  header strong { font-size: 15pt; color: #1f5f99; }
  .date { text-align: right; }
  address { font-style: normal; }
  p { orphans: 3; widows: 3; }
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>
<p class="date">4 January 2027</p>
<address>
  Ravi Das<br>
  22 Park Street<br>
  Kolkata
</address>
<p><strong>Subject: Offer of the position of web developer</strong></p>` } },
    { exercise: { task: { en: '**Step 5.** The conditions: a `table` with three rows, each a `th` (`scope="row"`) and a `td`: `Start` `1 February 2027`, `Salary` `₹6,00,000 a year`, `Place` `Kolkata, two days from home`. After it a `div` with the class `sign` and two paragraphs: `For Blue Kite Technologies` and `Accepted by Ravi Das`.', hi: '**Step 5.** Sharten: `table` mein teen rows, har ek mein `th` (`scope="row"`) aur `td`: `Start` `1 February 2027`, `Salary` `₹6,00,000 a year`, `Place` `Kolkata, two days from home`. Uske baad class `sign` ka `div`, do paragraph: `For Blue Kite Technologies` aur `Accepted by Ravi Das`.' }, starter: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }
  header strong { font-size: 15pt; color: #1f5f99; }
  .date { text-align: right; }
  address { font-style: normal; }
  p { orphans: 3; widows: 3; }
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>
<p class="date">4 January 2027</p>
<address>
  Ravi Das<br>
  22 Park Street<br>
  Kolkata
</address>
<p><strong>Subject: Offer of the position of web developer</strong></p>
<!-- Step 5: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 25mm; }\\n  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }\\n  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }\\n  header strong { font-size: 15pt; color: #1f5f99; }\\n  .date { text-align: right; }\\n  address { font-style: normal; }\\n  p { orphans: 3; widows: 3; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003cimg src=\\"pics/logo.svg\\" alt=\\"\\" width=\\"54\\">\\n  \\u003cdiv>\\u003cstrong>Blue Kite Technologies\\u003c/strong>\\u003cbr>14 Lake Road, Kolkata 700029\\u003c/div>\\n\\u003c/header>\\n\\u003cp class=\\"date\\">4 January 2027\\u003c/p>\\n\\u003caddress>\\n  Ravi Das\\u003cbr>\\n  22 Park Street\\u003cbr>\\n  Kolkata\\n\\u003c/address>\\n\\u003cp>\\u003cstrong>Subject: Offer of the position of web developer\\u003c/strong>\\u003c/p>\\n\\u003ctable>\\n  \\u003ctr>\\u003cth scope=\\"row\\">Start\\u003c/th>\\u003ctd>1 February 2027\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003cth scope=\\"row\\">Salary\\u003c/th>\\u003ctd>₹6,00,000 a year\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003cth scope=\\"row\\">Place\\u003c/th>\\u003ctd>Kolkata, two days from home\\u003c/td>\\u003c/tr>\\n\\u003c/table>\\n\\u003cdiv class=\\"sign\\">\\n  \\u003cp>For Blue Kite Technologies\\u003c/p>\\n  \\u003cp>Accepted by Ravi Das\\u003c/p>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }
  header strong { font-size: 15pt; color: #1f5f99; }
  .date { text-align: right; }
  address { font-style: normal; }
  p { orphans: 3; widows: 3; }
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>
<p class="date">4 January 2027</p>
<address>
  Ravi Das<br>
  22 Park Street<br>
  Kolkata
</address>
<p><strong>Subject: Offer of the position of web developer</strong></p>
<table>
  <tr><th scope="row">Start</th><td>1 February 2027</td></tr>
  <tr><th scope="row">Salary</th><td>₹6,00,000 a year</td></tr>
  <tr><th scope="row">Place</th><td>Kolkata, two days from home</td></tr>
</table>
<div class="sign">
  <p>For Blue Kite Technologies</p>
  <p>Accepted by Ravi Das</p>
</div>` } },
    { exercise: { task: { en: '**Step 6.** `th` stands on the left and has 12mm of padding on the right. `.sign` is a flex box with its parts at the edges, 30mm of margin above, and never breaks. `.sign p` has a line above (`0.3mm solid black`) and 2mm of padding above.', hi: '**Step 6.** `th` left mein, right mein 12mm padding. `.sign` flex box, hisse kinaaron par, upar 30mm margin, kabhi na toote. `.sign p` upar line (`0.3mm solid black`), upar 2mm padding.' }, starter: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }
  header strong { font-size: 15pt; color: #1f5f99; }
  .date { text-align: right; }
  address { font-style: normal; }
  p { orphans: 3; widows: 3; }
  /* Step 6: write here */
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>
<p class="date">4 January 2027</p>
<address>
  Ravi Das<br>
  22 Park Street<br>
  Kolkata
</address>
<p><strong>Subject: Offer of the position of web developer</strong></p>
<table>
  <tr><th scope="row">Start</th><td>1 February 2027</td></tr>
  <tr><th scope="row">Salary</th><td>₹6,00,000 a year</td></tr>
  <tr><th scope="row">Place</th><td>Kolkata, two days from home</td></tr>
</table>
<div class="sign">
  <p>For Blue Kite Technologies</p>
  <p>Accepted by Ravi Das</p>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 25mm; }\\n  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }\\n  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }\\n  header strong { font-size: 15pt; color: #1f5f99; }\\n  .date { text-align: right; }\\n  address { font-style: normal; }\\n  p { orphans: 3; widows: 3; }\\n  th { text-align: left; padding-right: 12mm; }\\n  .sign { display: flex; justify-content: space-between; margin-top: 30mm; break-inside: avoid; }\\n  .sign p { border-top: 0.3mm solid black; padding-top: 2mm; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003cimg src=\\"pics/logo.svg\\" alt=\\"\\" width=\\"54\\">\\n  \\u003cdiv>\\u003cstrong>Blue Kite Technologies\\u003c/strong>\\u003cbr>14 Lake Road, Kolkata 700029\\u003c/div>\\n\\u003c/header>\\n\\u003cp class=\\"date\\">4 January 2027\\u003c/p>\\n\\u003caddress>\\n  Ravi Das\\u003cbr>\\n  22 Park Street\\u003cbr>\\n  Kolkata\\n\\u003c/address>\\n\\u003cp>\\u003cstrong>Subject: Offer of the position of web developer\\u003c/strong>\\u003c/p>\\n\\u003ctable>\\n  \\u003ctr>\\u003cth scope=\\"row\\">Start\\u003c/th>\\u003ctd>1 February 2027\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003cth scope=\\"row\\">Salary\\u003c/th>\\u003ctd>₹6,00,000 a year\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003cth scope=\\"row\\">Place\\u003c/th>\\u003ctd>Kolkata, two days from home\\u003c/td>\\u003c/tr>\\n\\u003c/table>\\n\\u003cdiv class=\\"sign\\">\\n  \\u003cp>For Blue Kite Technologies\\u003c/p>\\n  \\u003cp>Accepted by Ravi Das\\u003c/p>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 25mm; }
  body { font: 11.5pt/1.6 Georgia, serif; color: #1c1c1c; }
  header { display: flex; align-items: center; gap: 5mm; border-bottom: 0.3mm solid #1f5f99; padding-bottom: 5mm; margin-bottom: 12mm; }
  header strong { font-size: 15pt; color: #1f5f99; }
  .date { text-align: right; }
  address { font-style: normal; }
  p { orphans: 3; widows: 3; }
  th { text-align: left; padding-right: 12mm; }
  .sign { display: flex; justify-content: space-between; margin-top: 30mm; break-inside: avoid; }
  .sign p { border-top: 0.3mm solid black; padding-top: 2mm; }
</style>
<header>
  <img src="pics/logo.svg" alt="" width="54">
  <div><strong>Blue Kite Technologies</strong><br>14 Lake Road, Kolkata 700029</div>
</header>
<p class="date">4 January 2027</p>
<address>
  Ravi Das<br>
  22 Park Street<br>
  Kolkata
</address>
<p><strong>Subject: Offer of the position of web developer</strong></p>
<table>
  <tr><th scope="row">Start</th><td>1 February 2027</td></tr>
  <tr><th scope="row">Salary</th><td>₹6,00,000 a year</td></tr>
  <tr><th scope="row">Place</th><td>Kolkata, two days from home</td></tr>
</table>
<div class="sign">
  <p>For Blue Kite Technologies</p>
  <p>Accepted by Ravi Das</p>
</div>` } },
    { warn: { en: 'A letter that promises money or work has legal weight. Let a lawyer or an experienced person read the text before it goes out. The page can only make it look good.', hi: 'Paise ya naukri ka vaada karne wala letter kanooni wazan rakhta hai. Bhejne se pehle lawyer ya anubhavi insaan se padhwao. Page sirf use sundar bana sakta hai.' } },
    { exercise: { task: { en: 'Numbered clauses for an agreement: `ol` with the class `law`, two `li`: `Payment` (a `strong`) with an inner `ol` of `Half at the start.` and `Half after delivery.`, and `Time` (a `strong`) with an inner `ol` of `Four weeks from the first payment.` The CSS numbers them as 1, 1.1, 1.2, 2, 2.1.', hi: 'Agreement ke number wale clauses: class `law` ki `ol`, do `li`: `Payment` (`strong`) aur andar `ol` mein `Half at the start.`, `Half after delivery.`; `Time` (`strong`) aur andar `ol` mein `Four weeks from the first payment.` CSS number deta hai: 1, 1.1, 1.2, 2, 2.1.' }, starter: `<style>
  .law, .law ol { list-style: none; counter-reset: c; }
  .law li { counter-increment: c; }
  .law li::before { content: counters(c, ".") " "; }
</style>`, test: 'return same("\\u003cstyle>\\n  .law, .law ol { list-style: none; counter-reset: c; }\\n  .law li { counter-increment: c; }\\n  .law li::before { content: counters(c, \\".\\") \\" \\"; }\\n\\u003c/style>\\n\\u003col class=\\"law\\">\\n  \\u003cli>\\u003cstrong>Payment\\u003c/strong>\\n    \\u003col>\\n      \\u003cli>Half at the start.\\u003c/li>\\n      \\u003cli>Half after delivery.\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/li>\\n  \\u003cli>\\u003cstrong>Time\\u003c/strong>\\n    \\u003col>\\n      \\u003cli>Four weeks from the first payment.\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/li>\\n\\u003c/ol>");', solution: `<style>
  .law, .law ol { list-style: none; counter-reset: c; }
  .law li { counter-increment: c; }
  .law li::before { content: counters(c, ".") " "; }
</style>
<ol class="law">
  <li><strong>Payment</strong>
    <ol>
      <li>Half at the start.</li>
      <li>Half after delivery.</li>
    </ol>
  </li>
  <li><strong>Time</strong>
    <ol>
      <li>Four weeks from the first payment.</li>
    </ol>
  </li>
</ol>` } },
    { exercise: { task: { en: 'A quotation that adds up: every `tr` in `#items` has the number in `data-qty` and the price in `data-price`. Write quantity × price into the last cell of each row and the sum plus 18 % GST into `#total`, both like `₹12,000`.', hi: 'Khud jodne wala quotation: `#items` ki har `tr` mein ginti `data-qty`, daam `data-price`. Har row ke aakhri cell mein ginti × daam, aur `#total` mein jod + 18 % GST, dono jaise `₹12,000`.' }, starter: `<table>
  <tbody id="items">
    <tr data-qty="2" data-price="6000"><td>Logo</td><td></td></tr>
    <tr data-qty="5" data-price="4000"><td>Page</td><td></td></tr>
  </tbody>
</table>
<p>With GST: <b id="total"></b></p>
<script>

</script>`, test: `return ck([["js:$$('#items td:last-child').map((x) => x.textContent.trim()).join('|') === '₹12,000|₹20,000'","The lines should be ₹12,000 and ₹20,000.","Lines ₹12,000 aur ₹20,000 ho."],["js:$('#total').textContent.trim() === '₹37,760'","The total should be ₹37,760.","Total ₹37,760 ho."]]);`, solution: `<table>
  <tbody id="items">
    <tr data-qty="2" data-price="6000"><td>Logo</td><td></td></tr>
    <tr data-qty="5" data-price="4000"><td>Page</td><td></td></tr>
  </tbody>
</table>
<p>With GST: <b id="total"></b></p>
<script>
  const money = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  let sum = 0;
  for (const row of items.rows) {
    const line = row.dataset.qty * row.dataset.price;
    row.cells[1].textContent = money(line);
    sum += line;
  }
  total.textContent = money(sum * 1.18);
</script>` } },
    { exercise: { task: { en: 'One letter, many people: `letter(person)` gives the text of a paragraph with the name and the date: `<p>Dear Asha, your first day is 1 March.</p>`. Fill `#all` with the letters for both people.', hi: 'Ek letter, kai log: `letter(person)` naam aur tareekh wala paragraph de: `<p>Dear Asha, your first day is 1 March.</p>`. `#all` mein dono ke letters bharo.' }, starter: `<div id="all"></div>
<script>
  const people = [{ name: 'Asha', day: '1 March' }, { name: 'Omar', day: '8 March' }];

</script>`, test: `return ck([["js:letter({ name: 'Zoya', day: '2 May' }).replace(/\\\\s+/g, ' ').trim() === '\\u003cp>Dear Zoya, your first day is 2 May.\\u003c/p>'","letter({ name: 'Zoya', day: '2 May' }) should give \\u003cp>Dear Zoya, your first day is 2 May.\\u003c/p>","letter({ name: 'Zoya', day: '2 May' }) ye de: \\u003cp>Dear Zoya, your first day is 2 May.\\u003c/p>"],["js:$$('#all p').length === 2 && $$('#all p')[1].textContent.trim() === 'Dear Omar, your first day is 8 March.'","#all should hold two letters.","#all mein do letters ho."]]);`, solution: `<div id="all"></div>
<script>
  const people = [{ name: 'Asha', day: '1 March' }, { name: 'Omar', day: '8 March' }];
  function letter(person) {
    return \`<p>Dear \${person.name}, your first day is \${person.day}.</p>\`;
  }
  all.innerHTML = people.map(letter).join('');
</script>` } },
  ],
};
