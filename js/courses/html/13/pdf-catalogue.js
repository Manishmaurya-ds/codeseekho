export default {
  id: 'pdf-catalogue',
  title: { en: 'Project: a lookbook with photos over whole pages', hi: 'Project: poore page ki photos wala lookbook' },
  blocks: [
    { en: 'Fashion labels, furniture makers and hotels send a **lookbook**: photos up to the edge, few words, a different layout on every page. The page here is square, because square pages look modern and fill a phone screen well.', hi: 'Fashion label, furniture wale aur hotel **lookbook** bhejte hain: kinaare tak photo, kam shabd, har page ka alag layout. Yahan page chaukor hai, kyunki chaukor page modern lagta hai aur phone screen achhe se bharta hai.' },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** The page: `.p` is 210 × 209.8mm, `position: relative`, hides what sticks out, starts a new page after itself. `.p img` is a block of 100% × 100%, `cover`.', hi: '**Step 1.** Page: `.p` 210 × 209.8mm, `position: relative`, bahar ka hissa chhupaye, apne baad naya page. `.p img` block, 100% × 100%, `cover`.' }, starter: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  /* Step 1: write here */
</style>`, test: 'return same("\\u003cstyle>\\n  @page { size: 210mm 210mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }\\n  @media screen { body { zoom: 0.43; } }\\n  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }\\n  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }\\n\\u003c/style>");', solution: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
</style>` } },
    { exercise: { task: { en: '**Step 2.** Page 1, one photo and one word: a `section` with the class `p`, the image `photos/ring.jpg` (`Gold ring with a clear stone`) and the `h1` `Meera`.', hi: '**Step 2.** Page 1, ek photo aur ek shabd: class `p` ka `section`, image `photos/ring.jpg` (`Gold ring with a clear stone`), `h1` `Meera`.' }, starter: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
</style>
<!-- Step 2: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: 210mm 210mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }\\n  @media screen { body { zoom: 0.43; } }\\n  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }\\n  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }\\n\\u003c/style>\\n\\u003csection class=\\"p\\">\\n  \\u003cimg src=\\"photos/ring.jpg\\" alt=\\"Gold ring with a clear stone\\">\\n  \\u003ch1>Meera\\u003c/h1>\\n\\u003c/section>");', solution: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>` } },
    { exercise: { task: { en: '**Step 3.** `h1` lies on the photo: `position: absolute`, 14mm from the left, 8mm from the bottom, no margin, 88pt, weight 400, line height 1, `white`.', hi: '**Step 3.** `h1` photo ke upar: `position: absolute`, left 14mm, neeche 8mm, margin 0, 88pt, weight 400, line height 1, `white`.' }, starter: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  /* Step 3: write here */
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: 210mm 210mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }\\n  @media screen { body { zoom: 0.43; } }\\n  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }\\n  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }\\n  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }\\n\\u003c/style>\\n\\u003csection class=\\"p\\">\\n  \\u003cimg src=\\"photos/ring.jpg\\" alt=\\"Gold ring with a clear stone\\">\\n  \\u003ch1>Meera\\u003c/h1>\\n\\u003c/section>");', solution: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>` } },
    { exercise: { task: { en: '**Step 4.** Page 2, half and half: a `section` with the classes `p` and `half`, a `div` with the `h2` `Cast in one piece` and the paragraph `Eighteen carat gold. Four days of work. No two are the same.`, then the image `photos/perfume.jpg` (`Bottle in amber light`).', hi: '**Step 4.** Page 2, aadha-aadha: `p` aur `half` classes ka `section`, `div` mein `h2` `Cast in one piece`, paragraph `Eighteen carat gold. Four days of work. No two are the same.`, phir image `photos/perfume.jpg` (`Bottle in amber light`).' }, starter: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>
<!-- Step 4: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: 210mm 210mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }\\n  @media screen { body { zoom: 0.43; } }\\n  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }\\n  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }\\n  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }\\n\\u003c/style>\\n\\u003csection class=\\"p\\">\\n  \\u003cimg src=\\"photos/ring.jpg\\" alt=\\"Gold ring with a clear stone\\">\\n  \\u003ch1>Meera\\u003c/h1>\\n\\u003c/section>\\n\\u003csection class=\\"p half\\">\\n  \\u003cdiv>\\n    \\u003ch2>Cast in one piece\\u003c/h2>\\n    \\u003cp>Eighteen carat gold. Four days of work. No two are the same.\\u003c/p>\\n  \\u003c/div>\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Bottle in amber light\\">\\n\\u003c/section>");', solution: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>
<section class="p half">
  <div>
    <h2>Cast in one piece</h2>
    <p>Eighteen carat gold. Four days of work. No two are the same.</p>
  </div>
  <img src="photos/perfume.jpg" alt="Bottle in amber light">
</section>` } },
    { exercise: { task: { en: '**Step 5.** `.half` is a grid with two equal columns and the background `#f3ece4`. `.half div` stands at the bottom (`align-self: end`) with 14mm of padding. `h2`: 30pt, weight 400, line height 1.1.', hi: '**Step 5.** `.half` do barabar columns ka grid, background `#f3ece4`. `.half div` neeche (`align-self: end`), padding 14mm. `h2`: 30pt, weight 400, line height 1.1.' }, starter: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }
  /* Step 5: write here */
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>
<section class="p half">
  <div>
    <h2>Cast in one piece</h2>
    <p>Eighteen carat gold. Four days of work. No two are the same.</p>
  </div>
  <img src="photos/perfume.jpg" alt="Bottle in amber light">
</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: 210mm 210mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }\\n  @media screen { body { zoom: 0.43; } }\\n  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }\\n  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }\\n  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }\\n  .half { display: grid; grid-template-columns: 1fr 1fr; background: #f3ece4; }\\n  .half div { align-self: end; padding: 14mm; }\\n  h2 { font-size: 30pt; font-weight: 400; line-height: 1.1; }\\n\\u003c/style>\\n\\u003csection class=\\"p\\">\\n  \\u003cimg src=\\"photos/ring.jpg\\" alt=\\"Gold ring with a clear stone\\">\\n  \\u003ch1>Meera\\u003c/h1>\\n\\u003c/section>\\n\\u003csection class=\\"p half\\">\\n  \\u003cdiv>\\n    \\u003ch2>Cast in one piece\\u003c/h2>\\n    \\u003cp>Eighteen carat gold. Four days of work. No two are the same.\\u003c/p>\\n  \\u003c/div>\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Bottle in amber light\\">\\n\\u003c/section>");', solution: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }
  .half { display: grid; grid-template-columns: 1fr 1fr; background: #f3ece4; }
  .half div { align-self: end; padding: 14mm; }
  h2 { font-size: 30pt; font-weight: 400; line-height: 1.1; }
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>
<section class="p half">
  <div>
    <h2>Cast in one piece</h2>
    <p>Eighteen carat gold. Four days of work. No two are the same.</p>
  </div>
  <img src="photos/perfume.jpg" alt="Bottle in amber light">
</section>` } },
    { exercise: { task: { en: '**Step 6.** Page 3, a wall of four: a `section` with the classes `p` and `wall` and the images `photos/watch.jpg` (`Watch`), `photos/cup.jpg` (`Cup`), `photos/serum.jpg` (`Serum`), `photos/room.jpg` (`Room`).', hi: '**Step 6.** Page 3, chaar ki deewar: `p` aur `wall` classes ka `section`, images `photos/watch.jpg` (`Watch`), `photos/cup.jpg` (`Cup`), `photos/serum.jpg` (`Serum`), `photos/room.jpg` (`Room`).' }, starter: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }
  .half { display: grid; grid-template-columns: 1fr 1fr; background: #f3ece4; }
  .half div { align-self: end; padding: 14mm; }
  h2 { font-size: 30pt; font-weight: 400; line-height: 1.1; }
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>
<section class="p half">
  <div>
    <h2>Cast in one piece</h2>
    <p>Eighteen carat gold. Four days of work. No two are the same.</p>
  </div>
  <img src="photos/perfume.jpg" alt="Bottle in amber light">
</section>
<!-- Step 6: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: 210mm 210mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }\\n  @media screen { body { zoom: 0.43; } }\\n  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }\\n  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }\\n  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }\\n  .half { display: grid; grid-template-columns: 1fr 1fr; background: #f3ece4; }\\n  .half div { align-self: end; padding: 14mm; }\\n  h2 { font-size: 30pt; font-weight: 400; line-height: 1.1; }\\n\\u003c/style>\\n\\u003csection class=\\"p\\">\\n  \\u003cimg src=\\"photos/ring.jpg\\" alt=\\"Gold ring with a clear stone\\">\\n  \\u003ch1>Meera\\u003c/h1>\\n\\u003c/section>\\n\\u003csection class=\\"p half\\">\\n  \\u003cdiv>\\n    \\u003ch2>Cast in one piece\\u003c/h2>\\n    \\u003cp>Eighteen carat gold. Four days of work. No two are the same.\\u003c/p>\\n  \\u003c/div>\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Bottle in amber light\\">\\n\\u003c/section>\\n\\u003csection class=\\"p wall\\">\\n  \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Watch\\">\\n  \\u003cimg src=\\"photos/cup.jpg\\" alt=\\"Cup\\">\\n  \\u003cimg src=\\"photos/serum.jpg\\" alt=\\"Serum\\">\\n  \\u003cimg src=\\"photos/room.jpg\\" alt=\\"Room\\">\\n\\u003c/section>");', solution: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }
  .half { display: grid; grid-template-columns: 1fr 1fr; background: #f3ece4; }
  .half div { align-self: end; padding: 14mm; }
  h2 { font-size: 30pt; font-weight: 400; line-height: 1.1; }
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>
<section class="p half">
  <div>
    <h2>Cast in one piece</h2>
    <p>Eighteen carat gold. Four days of work. No two are the same.</p>
  </div>
  <img src="photos/perfume.jpg" alt="Bottle in amber light">
</section>
<section class="p wall">
  <img src="photos/watch.jpg" alt="Watch">
  <img src="photos/cup.jpg" alt="Cup">
  <img src="photos/serum.jpg" alt="Serum">
  <img src="photos/room.jpg" alt="Room">
</section>` } },
    { exercise: { task: { en: '**Step 7.** `.wall` is a grid with two columns (`2fr 1fr`) and two rows (`1fr 2fr`), a gap of 3mm, 3mm of padding and a `white` background.', hi: '**Step 7.** `.wall` grid: do columns (`2fr 1fr`), do rows (`1fr 2fr`), gap 3mm, padding 3mm, background `white`.' }, starter: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }
  .half { display: grid; grid-template-columns: 1fr 1fr; background: #f3ece4; }
  .half div { align-self: end; padding: 14mm; }
  h2 { font-size: 30pt; font-weight: 400; line-height: 1.1; }
  /* Step 7: write here */
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>
<section class="p half">
  <div>
    <h2>Cast in one piece</h2>
    <p>Eighteen carat gold. Four days of work. No two are the same.</p>
  </div>
  <img src="photos/perfume.jpg" alt="Bottle in amber light">
</section>
<section class="p wall">
  <img src="photos/watch.jpg" alt="Watch">
  <img src="photos/cup.jpg" alt="Cup">
  <img src="photos/serum.jpg" alt="Serum">
  <img src="photos/room.jpg" alt="Room">
</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: 210mm 210mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }\\n  @media screen { body { zoom: 0.43; } }\\n  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }\\n  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }\\n  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }\\n  .half { display: grid; grid-template-columns: 1fr 1fr; background: #f3ece4; }\\n  .half div { align-self: end; padding: 14mm; }\\n  h2 { font-size: 30pt; font-weight: 400; line-height: 1.1; }\\n  .wall { display: grid; grid-template-columns: 2fr 1fr; grid-template-rows: 1fr 2fr; gap: 3mm; padding: 3mm; background: white; }\\n\\u003c/style>\\n\\u003csection class=\\"p\\">\\n  \\u003cimg src=\\"photos/ring.jpg\\" alt=\\"Gold ring with a clear stone\\">\\n  \\u003ch1>Meera\\u003c/h1>\\n\\u003c/section>\\n\\u003csection class=\\"p half\\">\\n  \\u003cdiv>\\n    \\u003ch2>Cast in one piece\\u003c/h2>\\n    \\u003cp>Eighteen carat gold. Four days of work. No two are the same.\\u003c/p>\\n  \\u003c/div>\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Bottle in amber light\\">\\n\\u003c/section>\\n\\u003csection class=\\"p wall\\">\\n  \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Watch\\">\\n  \\u003cimg src=\\"photos/cup.jpg\\" alt=\\"Cup\\">\\n  \\u003cimg src=\\"photos/serum.jpg\\" alt=\\"Serum\\">\\n  \\u003cimg src=\\"photos/room.jpg\\" alt=\\"Room\\">\\n\\u003c/section>");', solution: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 11pt/1.6 Georgia, serif; color: #2a211b; }
  @media screen { body { zoom: 0.43; } }
  .p { width: 210mm; height: 209.8mm; position: relative; overflow: hidden; break-after: page; }
  .p img { display: block; width: 100%; height: 100%; object-fit: cover; }
  h1 { position: absolute; left: 14mm; bottom: 8mm; margin: 0; font-size: 88pt; font-weight: 400; line-height: 1; color: white; }
  .half { display: grid; grid-template-columns: 1fr 1fr; background: #f3ece4; }
  .half div { align-self: end; padding: 14mm; }
  h2 { font-size: 30pt; font-weight: 400; line-height: 1.1; }
  .wall { display: grid; grid-template-columns: 2fr 1fr; grid-template-rows: 1fr 2fr; gap: 3mm; padding: 3mm; background: white; }
</style>
<section class="p">
  <img src="photos/ring.jpg" alt="Gold ring with a clear stone">
  <h1>Meera</h1>
</section>
<section class="p half">
  <div>
    <h2>Cast in one piece</h2>
    <p>Eighteen carat gold. Four days of work. No two are the same.</p>
  </div>
  <img src="photos/perfume.jpg" alt="Bottle in amber light">
</section>
<section class="p wall">
  <img src="photos/watch.jpg" alt="Watch">
  <img src="photos/cup.jpg" alt="Cup">
  <img src="photos/serum.jpg" alt="Serum">
  <img src="photos/room.jpg" alt="Room">
</section>` } },
    { exercise: { task: { en: 'A price list page: `dl` in three columns (`columns: 3`), the entries `Ring` `₹2,40,000` and `Cup` `₹1,900`, each in a `div` that never breaks. `dt` is in small capitals (`font-variant: small-caps`).', hi: 'Price list page: `dl` teen columns mein (`columns: 3`), entries `Ring` `₹2,40,000` aur `Cup` `₹1,900`, har ek `div` mein jo na toote. `dt` small capitals mein (`font-variant: small-caps`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  dl { columns: 3; }\\n  div { break-inside: avoid; }\\n  dt { font-variant: small-caps; }\\n\\u003c/style>\\n\\u003cdl>\\n  \\u003cdiv>\\u003cdt>Ring\\u003c/dt>\\u003cdd>₹2,40,000\\u003c/dd>\\u003c/div>\\n  \\u003cdiv>\\u003cdt>Cup\\u003c/dt>\\u003cdd>₹1,900\\u003c/dd>\\u003c/div>\\n\\u003c/dl>");', solution: `<style>
  dl { columns: 3; }
  div { break-inside: avoid; }
  dt { font-variant: small-caps; }
</style>
<dl>
  <div><dt>Ring</dt><dd>₹2,40,000</dd></div>
  <div><dt>Cup</dt><dd>₹1,900</dd></div>
</dl>` } },
  ],
};
