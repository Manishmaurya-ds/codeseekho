export default {
  id: 'pdf-lib-tickets-2',
  title: { en: 'PDFs: Tickets, signs, ways 2', hi: 'PDF: Ticket, sign, raasta 2' },
  blocks: [
    { en: `Eighty kinds of printed things, each in its own colours. The finished sheet above each task is one good answer.

1. Write \`@page\` with the size first, then one \`.sheet\` that is exactly as big (0.2mm less in height, so no empty page follows).
2. All measures in mm, all letters in pt. So the screen can never surprise you.
3. Colours: ground, text, one accent, one second colour. Not more.
4. \`@media screen { body { zoom: 0.4; } }\` makes the sheet small enough for a phone, only on the screen.
5. **Print / PDF** above the preview saves it as a real file. Choose "no margins" and "background graphics" if your browser asks.`, hi: `Assi tarah ki chhapi hui cheezein, har ek apne rangon mein. Har task ke upar taiyaar sheet ek achha jawab hai.

1. Pehle size ke saath \`@page\`, phir ek \`.sheet\` jo bilkul utni hi badi ho (height mein 0.2mm kam, taaki khaali page na aaye).
2. Saare naap mm mein, saare akshar pt mein. Tab screen kabhi dhokha nahi degi.
3. Rang: zameen, text, ek accent, ek doosra rang. Zyada nahi.
4. \`@media screen { body { zoom: 0.4; } }\` sheet ko phone ke liye chhota karta hai, sirf screen par.
5. Preview ke upar **Print / PDF** use asli file banata hai. Browser poochhe to "no margins" aur "background graphics" chuno.` },
    { h: { en: 'Wi-Fi sign with QR code: Free internet, strong tea', hi: 'QR code wala Wi-Fi sign: Free internet, strong tea' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Wi-Fi sign with QR code.** Paper: 148 × 210mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Free internet, strong tea\`, \`Monsoon Mug\`, \`slowrain12\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**QR code wala Wi-Fi sign.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Free internet, strong tea\`, \`Monsoon Mug\`, \`slowrain12\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Free internet, strong tea\\")","This text is missing: Free internet, strong tea","Ye text nahi mila: Free internet, strong tea"],["js:has(\\"Monsoon Mug\\")","This text is missing: Monsoon Mug","Ye text nahi mila: Monsoon Mug"],["js:has(\\"slowrain12\\")","This text is missing: slowrain12","Ye text nahi mila: slowrain12"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; text-align: center; padding: 16mm; }
  h1 { font-size: 28pt; line-height: 1; margin: 0; }
  #qr { width: 90mm; margin: 10mm auto; border: 2mm solid #159a7c; border-radius: 6mm; overflow: hidden; }
  p { font-size: 16pt; }
  b { font-family: monospace; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Free internet, strong tea</h1>
  <div id="qr"></div>
  <p>Monsoon Mug<br><b>slowrain12</b></p>
  <script src="media/qr.js"></script>
  <script>
    document.getElementById('qr').innerHTML = qrSvg('WIFI:T:WPA;S:Monsoon Mug;P:slowrain12;;', '#12403a');
  </script>
</div>` } },
    { h: { en: 'Wi-Fi sign with QR code: Guests, this is for you', hi: 'QR code wala Wi-Fi sign: Guests, this is for you' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Wi-Fi sign with QR code.** Paper: 148 × 210mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`Guests, this is for you\`, \`Room Forty\`, \`desk-and-bed\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**QR code wala Wi-Fi sign.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`Guests, this is for you\`, \`Room Forty\`, \`desk-and-bed\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Guests, this is for you\\")","This text is missing: Guests, this is for you","Ye text nahi mila: Guests, this is for you"],["js:has(\\"Room Forty\\")","This text is missing: Room Forty","Ye text nahi mila: Room Forty"],["js:has(\\"desk-and-bed\\")","This text is missing: desk-and-bed","Ye text nahi mila: desk-and-bed"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: system-ui, sans-serif; text-align: center; padding: 16mm; }
  h1 { font-size: 28pt; line-height: 1; margin: 0; }
  #qr { width: 90mm; margin: 10mm auto; border: 2mm solid #6a48f0; border-radius: 6mm; overflow: hidden; }
  p { font-size: 16pt; }
  b { font-family: monospace; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Guests, this is for you</h1>
  <div id="qr"></div>
  <p>Room Forty<br><b>desk-and-bed</b></p>
  <script src="media/qr.js"></script>
  <script>
    document.getElementById('qr').innerHTML = qrSvg('WIFI:T:WPA;S:Room Forty;P:desk-and-bed;;', '#2e2466');
  </script>
</div>` } },
    { h: { en: 'How to find us: To Lighthouse Nine', hi: 'Hum tak kaise pahunchein: To Lighthouse Nine' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**How to find us.** Paper: 148 × 210mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`To Lighthouse Nine\`, \`Train to Alleppey\`, \`Bus 12 until the last stop\`, \`Walk towards the noise\`, \`112 steps up\`, \`Ring twice. Once is the wind.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Hum tak kaise pahunchein.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`To Lighthouse Nine\`, \`Train to Alleppey\`, \`Bus 12 until the last stop\`, \`Walk towards the noise\`, \`112 steps up\`, \`Ring twice. Once is the wind.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"To Lighthouse Nine\\")","This text is missing: To Lighthouse Nine","Ye text nahi mila: To Lighthouse Nine"],["js:has(\\"Train to Alleppey\\")","This text is missing: Train to Alleppey","Ye text nahi mila: Train to Alleppey"],["js:has(\\"Bus 12 until the last stop\\")","This text is missing: Bus 12 until the last stop","Ye text nahi mila: Bus 12 until the last stop"],["js:has(\\"Walk towards the noise\\")","This text is missing: Walk towards the noise","Ye text nahi mila: Walk towards the noise"],["js:has(\\"112 steps up\\")","This text is missing: 112 steps up","Ye text nahi mila: 112 steps up"],["js:has(\\"Ring twice. Once is the wind.\\")","This text is missing: Ring twice. Once is the wind.","Ye text nahi mila: Ring twice. Once is the wind."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 26pt; line-height: 1; margin: 0 0 10mm; }
  ol { list-style: none; padding: 0 0 0 10mm; border-left: 1mm solid #0f86b3; counter-reset: s; }
  li { counter-increment: s; position: relative; padding: 0 0 11mm; font-size: 14pt; }
  li::before { content: counter(s); position: absolute; left: -15.5mm; width: 10mm; height: 10mm; border-radius: 50%; background: #0f86b3; color: white; display: grid; place-items: center; }
  li:last-child { padding: 0; }
  footer { margin-top: 10mm; background: #cfe7f2; padding: 5mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>To Lighthouse Nine</h1>
  <ol>
    <li>Train to Alleppey</li>
    <li>Bus 12 until the last stop</li>
    <li>Walk towards the noise</li>
    <li>112 steps up</li>
  </ol>
  <footer>Ring twice. Once is the wind.</footer>
</div>` } },
    { h: { en: 'How to find us: To the wedding', hi: 'Hum tak kaise pahunchein: To the wedding' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**How to find us.** Paper: 148 × 210mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`To the wedding\`, \`Leave the highway at the blue temple\`, \`Second left after the well\`, \`Follow the lights\`, \`Lost? Ask for the house with the elephant.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Hum tak kaise pahunchein.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`To the wedding\`, \`Leave the highway at the blue temple\`, \`Second left after the well\`, \`Follow the lights\`, \`Lost? Ask for the house with the elephant.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"To the wedding\\")","This text is missing: To the wedding","Ye text nahi mila: To the wedding"],["js:has(\\"Leave the highway at the blue temple\\")","This text is missing: Leave the highway at the blue temple","Ye text nahi mila: Leave the highway at the blue temple"],["js:has(\\"Second left after the well\\")","This text is missing: Second left after the well","Ye text nahi mila: Second left after the well"],["js:has(\\"Follow the lights\\")","This text is missing: Follow the lights","Ye text nahi mila: Follow the lights"],["js:has(\\"Lost? Ask for the house with the elephant.\\")","This text is missing: Lost? Ask for the house with the elephant.","Ye text nahi mila: Lost? Ask for the house with the elephant."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 26pt; line-height: 1; margin: 0 0 10mm; }
  ol { list-style: none; padding: 0 0 0 10mm; border-left: 1mm solid #b9512f; counter-reset: s; }
  li { counter-increment: s; position: relative; padding: 0 0 11mm; font-size: 14pt; }
  li::before { content: counter(s); position: absolute; left: -15.5mm; width: 10mm; height: 10mm; border-radius: 50%; background: #b9512f; color: white; display: grid; place-items: center; }
  li:last-child { padding: 0; }
  footer { margin-top: 10mm; background: #f1d9cb; padding: 5mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>To the wedding</h1>
  <ol>
    <li>Leave the highway at the blue temple</li>
    <li>Second left after the well</li>
    <li>Follow the lights</li>
  </ol>
  <footer>Lost? Ask for the house with the elephant.</footer>
</div>` } },
    { h: { en: 'Programme of an evening: Forty Strings', hi: 'Shaam ka programme: Forty Strings' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Programme of an evening.** Paper: 148 × 210mm, no margin. Colours: ground \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, second \`#1b2a44\`.

- Text on it, in this order: \`Forty Strings\`, \`An evening in four parts\`, \`18:00\`, \`Tea and tuning\`, \`18:30\`, \`Raga of the evening\`, \`19:15\`, \`Break, with something fried\`, \`19:45\`, \`Everybody together\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Shaam ka programme.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, doosra \`#1b2a44\`.

- Uspar text, isi kram mein: \`Forty Strings\`, \`An evening in four parts\`, \`18:00\`, \`Tea and tuning\`, \`18:30\`, \`Raga of the evening\`, \`19:15\`, \`Break, with something fried\`, \`19:45\`, \`Everybody together\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Forty Strings\\")","This text is missing: Forty Strings","Ye text nahi mila: Forty Strings"],["js:has(\\"An evening in four parts\\")","This text is missing: An evening in four parts","Ye text nahi mila: An evening in four parts"],["js:has(\\"18:00\\")","This text is missing: 18:00","Ye text nahi mila: 18:00"],["js:has(\\"Tea and tuning\\")","This text is missing: Tea and tuning","Ye text nahi mila: Tea and tuning"],["js:has(\\"18:30\\")","This text is missing: 18:30","Ye text nahi mila: 18:30"],["js:has(\\"Raga of the evening\\")","This text is missing: Raga of the evening","Ye text nahi mila: Raga of the evening"],["js:has(\\"19:15\\")","This text is missing: 19:15","Ye text nahi mila: 19:15"],["js:has(\\"Break, with something fried\\")","This text is missing: Break, with something fried","Ye text nahi mila: Break, with something fried"],["js:has(\\"19:45\\")","This text is missing: 19:45","Ye text nahi mila: 19:45"],["js:has(\\"Everybody together\\")","This text is missing: Everybody together","Ye text nahi mila: Everybody together"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the accent colour #c9a45c","Accent rang #c9a45c lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #0f1a2b; color: #f3ead7; font-family: Georgia, serif; padding: 16mm 14mm; }
  h1 { font-size: 34pt; line-height: 1; margin: 0; color: #c9a45c; }
  dl { display: grid; grid-template-columns: 24mm 1fr; gap: 6mm 4mm; margin-top: 14mm; }
  dt { font-weight: 700; }
  dd { margin: 0; border-left: 0.6mm solid #c9a45c; padding-left: 5mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Forty Strings</h1>
  <p>An evening in four parts</p>
  <dl>
    <dt>18:00</dt><dd>Tea and tuning</dd>
    <dt>18:30</dt><dd>Raga of the evening</dd>
    <dt>19:15</dt><dd>Break, with something fried</dd>
    <dt>19:45</dt><dd>Everybody together</dd>
  </dl>
</div>` } },
    { h: { en: 'Programme of an evening: Sports day', hi: 'Shaam ka programme: Sports day' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Programme of an evening.** Paper: 148 × 210mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Sports day\`, \`Hill School, 4 March\`, \`9:00\`, \`Running, small ones\`, \`10:00\`, \`Running, big ones\`, \`11:00\`, \`Sack race for parents\`, \`12:00\`, \`Lunch and lost shoes\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Shaam ka programme.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Sports day\`, \`Hill School, 4 March\`, \`9:00\`, \`Running, small ones\`, \`10:00\`, \`Running, big ones\`, \`11:00\`, \`Sack race for parents\`, \`12:00\`, \`Lunch and lost shoes\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Sports day\\")","This text is missing: Sports day","Ye text nahi mila: Sports day"],["js:has(\\"Hill School, 4 March\\")","This text is missing: Hill School, 4 March","Ye text nahi mila: Hill School, 4 March"],["js:has(\\"9:00\\")","This text is missing: 9:00","Ye text nahi mila: 9:00"],["js:has(\\"Running, small ones\\")","This text is missing: Running, small ones","Ye text nahi mila: Running, small ones"],["js:has(\\"10:00\\")","This text is missing: 10:00","Ye text nahi mila: 10:00"],["js:has(\\"Running, big ones\\")","This text is missing: Running, big ones","Ye text nahi mila: Running, big ones"],["js:has(\\"11:00\\")","This text is missing: 11:00","Ye text nahi mila: 11:00"],["js:has(\\"Sack race for parents\\")","This text is missing: Sack race for parents","Ye text nahi mila: Sack race for parents"],["js:has(\\"12:00\\")","This text is missing: 12:00","Ye text nahi mila: 12:00"],["js:has(\\"Lunch and lost shoes\\")","This text is missing: Lunch and lost shoes","Ye text nahi mila: Lunch and lost shoes"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: Georgia, serif; padding: 16mm 14mm; }
  h1 { font-size: 34pt; line-height: 1; margin: 0; color: #159a7c; }
  dl { display: grid; grid-template-columns: 24mm 1fr; gap: 6mm 4mm; margin-top: 14mm; }
  dt { font-weight: 700; }
  dd { margin: 0; border-left: 0.6mm solid #159a7c; padding-left: 5mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Sports day</h1>
  <p>Hill School, 4 March</p>
  <dl>
    <dt>9:00</dt><dd>Running, small ones</dd>
    <dt>10:00</dt><dd>Running, big ones</dd>
    <dt>11:00</dt><dd>Sack race for parents</dd>
    <dt>12:00</dt><dd>Lunch and lost shoes</dd>
  </dl>
</div>` } },
  ],
};
