export default {
  id: 'pdf-lib-tickets-1',
  title: { en: 'PDFs: Tickets, signs, ways 1', hi: 'PDF: Ticket, sign, raasta 1' },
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
    { h: { en: 'Boarding pass: Monsoon Air', hi: 'Boarding pass: Monsoon Air' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Boarding pass.** Paper: 200 × 80mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Monsoon Air\`, \`PNQ\`, \`CCU\`, \`Ananya Sharma, 4 July 2027, 06:20\`, \`Seat\`, \`14A\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Boarding pass.** Kaagaz: 200 × 80mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Monsoon Air\`, \`PNQ\`, \`CCU\`, \`Ananya Sharma, 4 July 2027, 06:20\`, \`Seat\`, \`14A\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Monsoon Air\\")","This text is missing: Monsoon Air","Ye text nahi mila: Monsoon Air"],["js:has(\\"PNQ\\")","This text is missing: PNQ","Ye text nahi mila: PNQ"],["js:has(\\"CCU\\")","This text is missing: CCU","Ye text nahi mila: CCU"],["js:has(\\"Ananya Sharma, 4 July 2027, 06:20\\")","This text is missing: Ananya Sharma, 4 July 2027, 06:20","Ye text nahi mila: Ananya Sharma, 4 July 2027, 06:20"],["js:has(\\"Seat\\")","This text is missing: Seat","Ye text nahi mila: Seat"],["js:has(\\"14A\\")","This text is missing: 14A","Ye text nahi mila: 14A"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*200mm\\\\s+80mm/","@page needs size: 200mm 80mm","@page ko size: 200mm 80mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 200mm; height: 79.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; display: flex; }
  main { flex: 1; padding: 9mm; }
  header { font-weight: 700; color: #0f86b3; }
  .way { display: flex; align-items: center; gap: 5mm; font-size: 36pt; margin: 5mm 0; }
  .way i { flex: 1; border-top: 0.8mm dotted #0f86b3; }
  aside { width: 48mm; padding: 9mm; border-left: 0.6mm dashed #0f86b3; background: #cfe7f2; }
  aside strong { display: block; font-size: 44pt; }
  @media screen { body { zoom: 0.40; } }
</style>
<div class="sheet">
  <main>
    <header>Monsoon Air</header>
    <div class="way"><b>PNQ</b><i></i><b>CCU</b></div>
    <p>Ananya Sharma, 4 July 2027, 06:20</p>
  </main>
  <aside><small>Seat</small><strong>14A</strong></aside>
</div>` } },
    { h: { en: 'Boarding pass: Chandra Lines', hi: 'Boarding pass: Chandra Lines' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Boarding pass.** Paper: 200 × 80mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`Chandra Lines\`, \`EARTH\`, \`MOON\`, \`Kabir Sen, 20 July 2035, 06:00\`, \`Seat\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Boarding pass.** Kaagaz: 200 × 80mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`Chandra Lines\`, \`EARTH\`, \`MOON\`, \`Kabir Sen, 20 July 2035, 06:00\`, \`Seat\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Chandra Lines\\")","This text is missing: Chandra Lines","Ye text nahi mila: Chandra Lines"],["js:has(\\"EARTH\\")","This text is missing: EARTH","Ye text nahi mila: EARTH"],["js:has(\\"MOON\\")","This text is missing: MOON","Ye text nahi mila: MOON"],["js:has(\\"Kabir Sen, 20 July 2035, 06:00\\")","This text is missing: Kabir Sen, 20 July 2035, 06:00","Ye text nahi mila: Kabir Sen, 20 July 2035, 06:00"],["js:has(\\"Seat\\")","This text is missing: Seat","Ye text nahi mila: Seat"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*200mm\\\\s+80mm/","@page needs size: 200mm 80mm","@page ko size: 200mm 80mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 200mm; height: 79.8mm; overflow: hidden; background: #15122b; color: #f5efff; font-family: system-ui, sans-serif; display: flex; }
  main { flex: 1; padding: 9mm; }
  header { font-weight: 700; color: #ff9d5c; }
  .way { display: flex; align-items: center; gap: 5mm; font-size: 36pt; margin: 5mm 0; }
  .way i { flex: 1; border-top: 0.8mm dotted #ff9d5c; }
  aside { width: 48mm; padding: 9mm; border-left: 0.6mm dashed #ff9d5c; background: #28224a; }
  aside strong { display: block; font-size: 44pt; }
  @media screen { body { zoom: 0.40; } }
</style>
<div class="sheet">
  <main>
    <header>Chandra Lines</header>
    <div class="way"><b>EARTH</b><i></i><b>MOON</b></div>
    <p>Kabir Sen, 20 July 2035, 06:00</p>
  </main>
  <aside><small>Seat</small><strong>2</strong></aside>
</div>` } },
    { h: { en: 'Boarding pass: Night Train Club', hi: 'Boarding pass: Night Train Club' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Boarding pass.** Paper: 200 × 80mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Night Train Club\`, \`MAS\`, \`SBC\`, \`Leela Das, 9 May 2027, 23:15\`, \`Seat\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Boarding pass.** Kaagaz: 200 × 80mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Night Train Club\`, \`MAS\`, \`SBC\`, \`Leela Das, 9 May 2027, 23:15\`, \`Seat\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Night Train Club\\")","This text is missing: Night Train Club","Ye text nahi mila: Night Train Club"],["js:has(\\"MAS\\")","This text is missing: MAS","Ye text nahi mila: MAS"],["js:has(\\"SBC\\")","This text is missing: SBC","Ye text nahi mila: SBC"],["js:has(\\"Leela Das, 9 May 2027, 23:15\\")","This text is missing: Leela Das, 9 May 2027, 23:15","Ye text nahi mila: Leela Das, 9 May 2027, 23:15"],["js:has(\\"Seat\\")","This text is missing: Seat","Ye text nahi mila: Seat"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*200mm\\\\s+80mm/","@page needs size: 200mm 80mm","@page ko size: 200mm 80mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 200mm; height: 79.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; display: flex; }
  main { flex: 1; padding: 9mm; }
  header { font-weight: 700; color: #c98f00; }
  .way { display: flex; align-items: center; gap: 5mm; font-size: 36pt; margin: 5mm 0; }
  .way i { flex: 1; border-top: 0.8mm dotted #c98f00; }
  aside { width: 48mm; padding: 9mm; border-left: 0.6mm dashed #c98f00; background: #fbe9a6; }
  aside strong { display: block; font-size: 44pt; }
  @media screen { body { zoom: 0.40; } }
</style>
<div class="sheet">
  <main>
    <header>Night Train Club</header>
    <div class="way"><b>MAS</b><i></i><b>SBC</b></div>
    <p>Leela Das, 9 May 2027, 23:15</p>
  </main>
  <aside><small>Seat</small><strong>L4</strong></aside>
</div>` } },
    { h: { en: 'Concert ticket: Neon Raga', hi: 'Concert ticket: Neon Raga' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Concert ticket.** Paper: 180 × 70mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`Neon Raga\`, \`Open air theatre, Jaipur\`, \`12 March 2027, 19:30\`, \`Row C, seat 14\`.
- Pictures: \`photos/guitar.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Concert ticket.** Kaagaz: 180 × 70mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`Neon Raga\`, \`Open air theatre, Jaipur\`, \`12 March 2027, 19:30\`, \`Row C, seat 14\`.
- Pictures: \`photos/guitar.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Neon Raga\\")","This text is missing: Neon Raga","Ye text nahi mila: Neon Raga"],["js:has(\\"Open air theatre, Jaipur\\")","This text is missing: Open air theatre, Jaipur","Ye text nahi mila: Open air theatre, Jaipur"],["js:has(\\"12 March 2027, 19:30\\")","This text is missing: 12 March 2027, 19:30","Ye text nahi mila: 12 March 2027, 19:30"],["js:has(\\"Row C, seat 14\\")","This text is missing: Row C, seat 14","Ye text nahi mila: Row C, seat 14"],["js:SRC.includes('photos/guitar.jpg')","Use the picture photos/guitar.jpg","Picture photos/guitar.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*180mm\\\\s+70mm/","@page needs size: 180mm 70mm","@page ko size: 180mm 70mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 180mm 70mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 180mm; height: 69.8mm; overflow: hidden; background: #15122b; color: #f5efff; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 70mm 1fr; }
  .pic { background: url(photos/guitar.jpg) center / cover; }
  main { padding: 8mm; }
  h1 { font-size: 30pt; line-height: 1; margin: 0; color: #ff9d5c; }
  p { margin: 2mm 0; }
  strong { border: 0.5mm solid #ff9d5c; padding: 1.5mm 4mm; border-radius: 9mm; }
  @media screen { body { zoom: 0.44; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main>
    <h1>Neon Raga</h1>
    <p>Open air theatre, Jaipur</p>
    <p>12 March 2027, 19:30</p>
    <strong>Row C, seat 14</strong>
  </main>
</div>` } },
    { h: { en: 'Concert ticket: Midnight Mango', hi: 'Concert ticket: Midnight Mango' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Concert ticket.** Paper: 180 × 70mm, no margin. Colours: ground \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, second \`#1a1a2e\`.

- Text on it, in this order: \`Midnight Mango\`, \`Lighthouse Nine\`, \`1 June 2027, 21:00\`, \`Dance floor\`.
- Pictures: \`photos/headphones.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Concert ticket.** Kaagaz: 180 × 70mm, margin nahi. Rang: zameen \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, doosra \`#1a1a2e\`.

- Uspar text, isi kram mein: \`Midnight Mango\`, \`Lighthouse Nine\`, \`1 June 2027, 21:00\`, \`Dance floor\`.
- Pictures: \`photos/headphones.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Midnight Mango\\")","This text is missing: Midnight Mango","Ye text nahi mila: Midnight Mango"],["js:has(\\"Lighthouse Nine\\")","This text is missing: Lighthouse Nine","Ye text nahi mila: Lighthouse Nine"],["js:has(\\"1 June 2027, 21:00\\")","This text is missing: 1 June 2027, 21:00","Ye text nahi mila: 1 June 2027, 21:00"],["js:has(\\"Dance floor\\")","This text is missing: Dance floor","Ye text nahi mila: Dance floor"],["js:SRC.includes('photos/headphones.jpg')","Use the picture photos/headphones.jpg","Picture photos/headphones.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*180mm\\\\s+70mm/","@page needs size: 180mm 70mm","@page ko size: 180mm 70mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#39ff88')","Use the accent colour #39ff88","Accent rang #39ff88 lagao"]]);`, solution: `<style>
  @page { size: 180mm 70mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 180mm; height: 69.8mm; overflow: hidden; background: #0a0a14; color: #f4f4ff; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 70mm 1fr; }
  .pic { background: url(photos/headphones.jpg) center / cover; }
  main { padding: 8mm; }
  h1 { font-size: 30pt; line-height: 1; margin: 0; color: #39ff88; }
  p { margin: 2mm 0; }
  strong { border: 0.5mm solid #39ff88; padding: 1.5mm 4mm; border-radius: 9mm; }
  @media screen { body { zoom: 0.44; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main>
    <h1>Midnight Mango</h1>
    <p>Lighthouse Nine</p>
    <p>1 June 2027, 21:00</p>
    <strong>Dance floor</strong>
  </main>
</div>` } },
    { h: { en: 'Concert ticket: Forty Strings', hi: 'Concert ticket: Forty Strings' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Concert ticket.** Paper: 180 × 70mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`Forty Strings\`, \`Old courtyard, Lucknow\`, \`8 November 2027, 18:00\`, \`Cushion 7\`.
- Pictures: \`photos/hills.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Concert ticket.** Kaagaz: 180 × 70mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`Forty Strings\`, \`Old courtyard, Lucknow\`, \`8 November 2027, 18:00\`, \`Cushion 7\`.
- Pictures: \`photos/hills.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Forty Strings\\")","This text is missing: Forty Strings","Ye text nahi mila: Forty Strings"],["js:has(\\"Old courtyard, Lucknow\\")","This text is missing: Old courtyard, Lucknow","Ye text nahi mila: Old courtyard, Lucknow"],["js:has(\\"8 November 2027, 18:00\\")","This text is missing: 8 November 2027, 18:00","Ye text nahi mila: 8 November 2027, 18:00"],["js:has(\\"Cushion 7\\")","This text is missing: Cushion 7","Ye text nahi mila: Cushion 7"],["js:SRC.includes('photos/hills.jpg')","Use the picture photos/hills.jpg","Picture photos/hills.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*180mm\\\\s+70mm/","@page needs size: 180mm 70mm","@page ko size: 180mm 70mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 180mm 70mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 180mm; height: 69.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 70mm 1fr; }
  .pic { background: url(photos/hills.jpg) center / cover; }
  main { padding: 8mm; }
  h1 { font-size: 30pt; line-height: 1; margin: 0; color: #a07a2c; }
  p { margin: 2mm 0; }
  strong { border: 0.5mm solid #a07a2c; padding: 1.5mm 4mm; border-radius: 9mm; }
  @media screen { body { zoom: 0.44; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main>
    <h1>Forty Strings</h1>
    <p>Old courtyard, Lucknow</p>
    <p>8 November 2027, 18:00</p>
    <strong>Cushion 7</strong>
  </main>
</div>` } },
    { h: { en: 'Door sign: Quiet, please', hi: 'Darwaze ka sign: Quiet, please' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Door sign.** Paper: 297 × 210mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`Quiet, please\`, \`Somebody is being brave in here\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Darwaze ka sign.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`Quiet, please\`, \`Somebody is being brave in here\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Quiet, please\\")","This text is missing: Quiet, please","Ye text nahi mila: Quiet, please"],["js:has(\\"Somebody is being brave in here\\")","This text is missing: Somebody is being brave in here","Ye text nahi mila: Somebody is being brave in here"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; font-family: system-ui, sans-serif; display: grid; place-content: center; text-align: center; background: #e1251b; color: white; border: 5mm solid white; outline: 1.5mm solid #e1251b; outline-offset: -4mm; }
  h1 { font-size: 90pt; line-height: 0.9; margin: 0; }
  p { font-size: 22pt; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Quiet, please</h1>
  <p>Somebody is being brave in here</p>
</div>` } },
    { h: { en: 'Door sign: Come in', hi: 'Darwaze ka sign: Come in' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Door sign.** Paper: 297 × 210mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Come in\`, \`The bell has been broken since 2019\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Darwaze ka sign.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Come in\`, \`The bell has been broken since 2019\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Come in\\")","This text is missing: Come in","Ye text nahi mila: Come in"],["js:has(\\"The bell has been broken since 2019\\")","This text is missing: The bell has been broken since 2019","Ye text nahi mila: The bell has been broken since 2019"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; font-family: system-ui, sans-serif; display: grid; place-content: center; text-align: center; background: #3f7a4d; color: white; border: 5mm solid white; outline: 1.5mm solid #3f7a4d; outline-offset: -4mm; }
  h1 { font-size: 90pt; line-height: 0.9; margin: 0; }
  p { font-size: 22pt; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Come in</h1>
  <p>The bell has been broken since 2019</p>
</div>` } },
    { h: { en: 'Door sign: Back at three', hi: 'Darwaze ka sign: Back at three' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Door sign.** Paper: 297 × 210mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Back at three\`, \`Gone swimming. You should too.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Darwaze ka sign.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Back at three\`, \`Gone swimming. You should too.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Back at three\\")","This text is missing: Back at three","Ye text nahi mila: Back at three"],["js:has(\\"Gone swimming. You should too.\\")","This text is missing: Gone swimming. You should too.","Ye text nahi mila: Gone swimming. You should too."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; font-family: system-ui, sans-serif; display: grid; place-content: center; text-align: center; background: #0f86b3; color: white; border: 5mm solid white; outline: 1.5mm solid #0f86b3; outline-offset: -4mm; }
  h1 { font-size: 90pt; line-height: 0.9; margin: 0; }
  p { font-size: 22pt; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Back at three</h1>
  <p>Gone swimming. You should too.</p>
</div>` } },
  ],
};
