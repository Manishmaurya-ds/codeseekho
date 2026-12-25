export default {
  id: 'pdf-ticket',
  title: { en: 'Project: tickets with QR code and barcode', hi: 'Project: QR code aur barcode wale tickets' },
  blocks: [
    { en: `A ticket is a small wide PDF. The part everybody looks at is the code. You make both kinds yourself:

- **QR code**: a square of dots. The rules are long, so the lessons bring a finished small file, \`media/qr.js\`. \`qrSvg('text')\` gives a finished picture as SVG. Copy the file into your own projects.
- **Barcode (Code 39)**: every letter is nine bars and gaps, three of them wide. That is short enough to write by hand.`, hi: `Ticket ek chhota chauda PDF hai. Sab code ko dekhte hain. Dono tarah ke tum khud banaoge:

- **QR code**: bindiyon ka chaukor. Niyam lambe hain, isliye lessons mein taiyaar chhoti file hai, \`media/qr.js\`. \`qrSvg('text')\` SVG mein taiyaar picture deta hai. File apne projects mein copy kar lo.
- **Barcode (Code 39)**: har akshar nau patti aur khaali jagah, jinme teen chaudi. Itna chhota ki haath se likh sakte ho.` },
    { title: { en: 'Your own QR code', hi: 'Tumhara apna QR code' }, code: `<script src="media/qr.js"></script>
<input id="text" value="https://manishmaurya-ds.github.io/codeseekho/" style="width: 100%" aria-label="Text or address">
<div id="code" style="width: 220px"></div>
<script>
  function draw() { code.innerHTML = qrSvg(text.value || ' ', '#1b2a49'); }
  text.oninput = draw;
  draw();
</script>` },
    { how: { en: `1. The first \`script\` loads the file. After that the function \`qrSvg\` exists.
2. \`qrSvg(text, colour)\` gives SVG text. As \`innerHTML\` it becomes a picture that is sharp in every size, also in a PDF.
3. Every letter you type changes the pattern at once. Hold a phone camera on it: it works.
4. Keep the white edge and a dark colour on a light ground, otherwise cameras fail.`, hi: `1. Pehla \`script\` file load karta hai. Uske baad \`qrSvg\` function mil jaata hai.
2. \`qrSvg(text, colour)\` SVG text deta hai. \`innerHTML\` mein daalo to picture, har size mein saaf, PDF mein bhi.
3. Har akshar likhte hi pattern badalta hai. Phone ka camera dikhao: chalta hai.
4. White kinaara aur halki zameen par gehra rang rakho, warna camera nahi padhta.` } },
    { title: { en: 'A barcode in fifteen lines', hi: 'Pandrah line mein barcode' }, code: `<div id="bar"></div>
<script>
  // n = narrow, w = wide; bars and gaps take turns
  const CODE = { 0: 'nnnwwnwnn', 1: 'wnnwnnnnw', 2: 'nnwwnnnnw', 3: 'wnwwnnnnn', 4: 'nnnwwnnnw', 5: 'wnnwwnnnn', 6: 'nnwwwnnnn', 7: 'nnnwnnwnw', 8: 'wnnwnnwnn', 9: 'nnwwnnwnn', '-': 'nwnnnnwnw', '*': 'nwnnwnwnn' };
  function barcode(text) {
    let x = 10, bars = '';
    for (const letter of \`*\${text}*\`) {
      [...CODE[letter]].forEach((size, i) => {
        const w = size === 'w' ? 5 : 2;
        if (i % 2 === 0) bars += \`<rect x="\${x}" width="\${w}" height="70"/>\`;
        x += w;
      });
      x += 2;
    }
    return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \${x + 10} 90" width="\${x + 10}">\${bars}<text x="\${x / 2}" y="88" text-anchor="middle" font-family="monospace">\${text}</text></svg>\`;
  }
  bar.innerHTML = barcode('2026-0417');
</script>` },
    { how: { en: `1. \`CODE\` holds the pattern of each letter: nine parts, bar, gap, bar, gap …
2. Every code starts and ends with \`*\`. The scanner finds the beginning that way.
3. \`i % 2 === 0\`: the parts 0, 2, 4, 6, 8 are bars and become a black \`rect\`. The parts between are gaps, there only \`x\` moves on.
4. After each letter comes a narrow gap of 2.`, hi: `1. \`CODE\` mein har akshar ka pattern hai: nau hisse, patti, khaali, patti, khaali …
2. Har code \`*\` se shuru aur khatam hota hai. Isi se scanner shuruaat dhoondhta hai.
3. \`i % 2 === 0\`: hisse 0, 2, 4, 6, 8 patti hain aur kaala \`rect\` bante hain. Beech wale khaali hain, wahan sirf \`x\` aage badhta hai.
4. Har akshar ke baad 2 ki patli khaali jagah.` } },
    { h: { en: 'The ticket', hi: 'Ticket' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `.ticket` is 200 × 79.8mm, a flex box, with the background `#1a1033` and the text `#fff3e0`, and starts a new page after itself.', hi: '**Step 1.** `.ticket` 200 × 79.8mm, flex box, background `#1a1033`, text `#fff3e0`, apne baad naya page.' }, starter: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 10pt/1.4 system-ui, sans-serif; }
  @media screen { body { zoom: 0.45; } }
  /* Step 1: write here */
</style>`, test: 'return same("\\u003cstyle>\\n  @page { size: 200mm 80mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 10pt/1.4 system-ui, sans-serif; }\\n  @media screen { body { zoom: 0.45; } }\\n  .ticket { width: 200mm; height: 79.8mm; display: flex; background: #1a1033; color: #fff3e0; break-after: page; }\\n\\u003c/style>");', solution: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 10pt/1.4 system-ui, sans-serif; }
  @media screen { body { zoom: 0.45; } }
  .ticket { width: 200mm; height: 79.8mm; display: flex; background: #1a1033; color: #fff3e0; break-after: page; }
</style>` } },
    { exercise: { task: { en: '**Step 2.** The ticket: an `article` with the class `ticket`. In it a `div` with the class `main` (the `h1` `Neon Raga`, the paragraph `Friday 12 March 2027, 19:30`, the paragraph `Open air theatre, Jaipur`) and a `div` with the class `stub` (the paragraph `Row C, seat 14` and an empty `div` with the class `qr`).', hi: '**Step 2.** Ticket: class `ticket` ka `article`. Andar class `main` ka `div` (`h1` `Neon Raga`, paragraph `Friday 12 March 2027, 19:30`, paragraph `Open air theatre, Jaipur`) aur class `stub` ka `div` (paragraph `Row C, seat 14` aur class `qr` ka khaali `div`).' }, starter: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 10pt/1.4 system-ui, sans-serif; }
  @media screen { body { zoom: 0.45; } }
  .ticket { width: 200mm; height: 79.8mm; display: flex; background: #1a1033; color: #fff3e0; break-after: page; }
</style>
<!-- Step 2: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: 200mm 80mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 10pt/1.4 system-ui, sans-serif; }\\n  @media screen { body { zoom: 0.45; } }\\n  .ticket { width: 200mm; height: 79.8mm; display: flex; background: #1a1033; color: #fff3e0; break-after: page; }\\n\\u003c/style>\\n\\u003carticle class=\\"ticket\\">\\n  \\u003cdiv class=\\"main\\">\\n    \\u003ch1>Neon Raga\\u003c/h1>\\n    \\u003cp>Friday 12 March 2027, 19:30\\u003c/p>\\n    \\u003cp>Open air theatre, Jaipur\\u003c/p>\\n  \\u003c/div>\\n  \\u003cdiv class=\\"stub\\">\\n    \\u003cp>Row C, seat 14\\u003c/p>\\n    \\u003cdiv class=\\"qr\\">\\u003c/div>\\n  \\u003c/div>\\n\\u003c/article>");', solution: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 10pt/1.4 system-ui, sans-serif; }
  @media screen { body { zoom: 0.45; } }
  .ticket { width: 200mm; height: 79.8mm; display: flex; background: #1a1033; color: #fff3e0; break-after: page; }
</style>
<article class="ticket">
  <div class="main">
    <h1>Neon Raga</h1>
    <p>Friday 12 March 2027, 19:30</p>
    <p>Open air theatre, Jaipur</p>
  </div>
  <div class="stub">
    <p>Row C, seat 14</p>
    <div class="qr"></div>
  </div>
</article>` } },
    { exercise: { task: { en: '**Step 3.** `.main` takes the rest (`flex: 1`), padding 10mm, background: the shade `linear-gradient(90deg, #1a1033 20%, rgb(26 16 51 / 20%))` over `photos/guitar.jpg`, centred, `cover`. `h1`: 40pt, line height 1, no margin, colour `#ff6ad5`.', hi: '**Step 3.** `.main` baaki jagah (`flex: 1`), padding 10mm, background: chhaya `linear-gradient(90deg, #1a1033 20%, rgb(26 16 51 / 20%))`, neeche `photos/guitar.jpg`, beech, `cover`. `h1`: 40pt, line height 1, margin 0, rang `#ff6ad5`.' }, starter: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 10pt/1.4 system-ui, sans-serif; }
  @media screen { body { zoom: 0.45; } }
  .ticket { width: 200mm; height: 79.8mm; display: flex; background: #1a1033; color: #fff3e0; break-after: page; }
  /* Step 3: write here */
</style>
<article class="ticket">
  <div class="main">
    <h1>Neon Raga</h1>
    <p>Friday 12 March 2027, 19:30</p>
    <p>Open air theatre, Jaipur</p>
  </div>
  <div class="stub">
    <p>Row C, seat 14</p>
    <div class="qr"></div>
  </div>
</article>`, test: 'return same("\\u003cstyle>\\n  @page { size: 200mm 80mm; margin: 0; }\\n  * { box-sizing: border-box; print-color-adjust: exact; }\\n  body { margin: 0; font: 10pt/1.4 system-ui, sans-serif; }\\n  @media screen { body { zoom: 0.45; } }\\n  .ticket { width: 200mm; height: 79.8mm; display: flex; background: #1a1033; color: #fff3e0; break-after: page; }\\n  .main { flex: 1; padding: 10mm; background: linear-gradient(90deg, #1a1033 20%, rgb(26 16 51 / 20%)), url(photos/guitar.jpg) center / cover; }\\n  h1 { font-size: 40pt; line-height: 1; margin: 0; color: #ff6ad5; }\\n\\u003c/style>\\n\\u003carticle class=\\"ticket\\">\\n  \\u003cdiv class=\\"main\\">\\n    \\u003ch1>Neon Raga\\u003c/h1>\\n    \\u003cp>Friday 12 March 2027, 19:30\\u003c/p>\\n    \\u003cp>Open air theatre, Jaipur\\u003c/p>\\n  \\u003c/div>\\n  \\u003cdiv class=\\"stub\\">\\n    \\u003cp>Row C, seat 14\\u003c/p>\\n    \\u003cdiv class=\\"qr\\">\\u003c/div>\\n  \\u003c/div>\\n\\u003c/article>");', solution: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; font: 10pt/1.4 system-ui, sans-serif; }
  @media screen { body { zoom: 0.45; } }
  .ticket { width: 200mm; height: 79.8mm; display: flex; background: #1a1033; color: #fff3e0; break-after: page; }
  .main { flex: 1; padding: 10mm; background: linear-gradient(90deg, #1a1033 20%, rgb(26 16 51 / 20%)), url(photos/guitar.jpg) center / cover; }
  h1 { font-size: 40pt; line-height: 1; margin: 0; color: #ff6ad5; }
</style>
<article class="ticket">
  <div class="main">
    <h1>Neon Raga</h1>
    <p>Friday 12 March 2027, 19:30</p>
    <p>Open air theatre, Jaipur</p>
  </div>
  <div class="stub">
    <p>Row C, seat 14</p>
    <div class="qr"></div>
  </div>
</article>` } },
    { exercise: { task: { en: 'The part to tear off: `.stub` is 55mm wide, has 8mm of padding, centred text and a dashed line on the left (`0.6mm dashed #fff3e0`). `.qr` is 38mm wide, `margin: auto`, with a white background, 2mm of padding and corners of 2mm.', hi: 'Phaadne wala hissa: `.stub` 55mm chauda, padding 8mm, text beech, left mein dashed line (`0.6mm dashed #fff3e0`). `.qr` 38mm chauda, `margin: auto`, background `white`, padding 2mm, kone 2mm.' }, starter: `<div class="stub">
  <p>Row C, seat 14</p>
  <div class="qr"></div>
</div>`, test: 'return same("\\u003cstyle>\\n  .stub { width: 55mm; padding: 8mm; text-align: center; border-left: 0.6mm dashed #fff3e0; }\\n  .qr { width: 38mm; margin: auto; background: white; padding: 2mm; border-radius: 2mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"stub\\">\\n  \\u003cp>Row C, seat 14\\u003c/p>\\n  \\u003cdiv class=\\"qr\\">\\u003c/div>\\n\\u003c/div>");', solution: `<style>
  .stub { width: 55mm; padding: 8mm; text-align: center; border-left: 0.6mm dashed #fff3e0; }
  .qr { width: 38mm; margin: auto; background: white; padding: 2mm; border-radius: 2mm; }
</style>
<div class="stub">
  <p>Row C, seat 14</p>
  <div class="qr"></div>
</div>` } },
    { exercise: { task: { en: 'Put the code into the ticket: `.qr` gets the QR code of the text in its attribute `data-code`.', hi: 'Ticket mein code daalo: `.qr` mein uske `data-code` attribute ke text ka QR code aaye.' }, starter: `<script src="media/qr.js"></script>
<div class="qr" data-code="NR-2027-C14" style="width: 160px"></div>
<script>

</script>`, test: `return ck([["js:$('.qr svg') !== null","There should be a QR code in .qr",".qr mein QR code hona chahiye"],["js:$('.qr svg path:last-child').getAttribute('d') === new DOMParser().parseFromString(qrSvg('NR-2027-C14'), 'image/svg+xml').querySelector('path:last-child').getAttribute('d')","The code should hold the text of data-code: NR-2027-C14","Code mein data-code ka text ho: NR-2027-C14"]]);`, solution: `<script src="media/qr.js"></script>
<div class="qr" data-code="NR-2027-C14" style="width: 160px"></div>
<script>
  for (const box of document.querySelectorAll('.qr')) box.innerHTML = qrSvg(box.dataset.code);
</script>` } },
    { exercise: { task: { en: `A whole hall: \`seats('A', 3)\` gives \`['A1', 'A2', 'A3']\`. Then make one \`p\` for every seat of the rows A, B and C with 4 seats each in \`#all\`.`, hi: `Poora hall: \`seats('A', 3)\` de \`['A1', 'A2', 'A3']\`. Phir rows A, B, C ki 4-4 seats ke liye \`#all\` mein ek-ek \`p\`.` }, starter: `<div id="all"></div>
<script>

</script>`, test: `return ck([["js:seats('A', 3).join() === 'A1,A2,A3' && seats('K', 1).join() === 'K1'","seats('A', 3) should be ['A1', 'A2', 'A3']","seats('A', 3) ka jawab ['A1', 'A2', 'A3'] ho"],["js:$$('#all p').map((p) => p.textContent.trim()).join() === 'A1,A2,A3,A4,B1,B2,B3,B4,C1,C2,C3,C4'","#all should hold 12 seats, A1 to C4.","#all mein 12 seats ho, A1 se C4."]]);`, solution: `<div id="all"></div>
<script>
  function seats(row, count) {
    return Array.from({ length: count }, (_, i) => row + (i + 1));
  }
  for (const row of 'ABC') for (const seat of seats(row, 4)) {
    const p = document.createElement('p');
    p.textContent = seat;
    all.append(p);
  }
</script>` } },
    { exercise: { task: { en: 'A Wi-Fi code for guests: phones join a network when the QR text is `WIFI:T:WPA;S:name;P:password;;`. Write `wifi(name, password)` that gives this text, and put the code for `Cafe Guest` with `masala123` into `#w`.', hi: 'Mehmaan ke liye Wi-Fi code: QR text `WIFI:T:WPA;S:name;P:password;;` ho to phone network se jud jaata hai. `wifi(name, password)` likho jo ye text de, aur `Cafe Guest`, `masala123` ka code `#w` mein daalo.' }, starter: `<script src="media/qr.js"></script>
<div id="w" style="width: 200px"></div>
<script>

</script>`, test: `return ck([["js:wifi('a', 'b') === 'WIFI:T:WPA;S:a;P:b;;'","wifi('a', 'b') should be WIFI:T:WPA;S:a;P:b;;","wifi('a', 'b') ka jawab WIFI:T:WPA;S:a;P:b;; ho"],["js:$('#w svg path:last-child')?.getAttribute('d') === new DOMParser().parseFromString(qrSvg('WIFI:T:WPA;S:Cafe Guest;P:masala123;;'), 'image/svg+xml').querySelector('path:last-child').getAttribute('d')","#w should show the code for Cafe Guest and masala123.","#w mein Cafe Guest aur masala123 ka code ho."]]);`, solution: `<script src="media/qr.js"></script>
<div id="w" style="width: 200px"></div>
<script>
  function wifi(name, password) {
    return \`WIFI:T:WPA;S:\${name};P:\${password};;\`;
  }
  w.innerHTML = qrSvg(wifi('Cafe Guest', 'masala123'));
</script>` } },
  ],
};
