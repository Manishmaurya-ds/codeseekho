export default {
  id: 'pdf-by-hand',
  title: { en: 'Inside a PDF file', hi: 'PDF file ke andar' },
  blocks: [
    { en: `A PDF is a text file with numbered objects. You can write one by hand, without any library. It is a nice way to understand how it works.

- \`%PDF-1.4\`: this is a PDF.
- \`1 0 obj … endobj\`: object number 1. One is the catalogue, one the list of pages, one the page, one its content, one the font.
- \`<< /Type /Page >>\`: a dictionary of names and values.
- \`stream … endstream\`: the drawing commands.
- \`xref\`: a table that says at which byte each object starts.
- \`trailer\`: where to begin reading.`, hi: `PDF number wale objects ki text file hai. Bina library ke haath se likh sakte ho. Samajhne ka achha tareeka hai.

- \`%PDF-1.4\`: ye PDF hai.
- \`1 0 obj … endobj\`: object number 1. Ek catalogue, ek pages ki list, ek page, ek uska content, ek font.
- \`<< /Type /Page >>\`: naam aur values ki dictionary.
- \`stream … endstream\`: drawing commands.
- \`xref\`: table jo batati hai har object kis byte par shuru hota hai.
- \`trailer\`: padhna kahan se shuru karein.` },
    { title: { en: 'A PDF written by 25 lines of code', hi: '25 lines ke code se likha PDF' }, code: `<input id="words" value="Made by hand!" aria-label="Text"> <a id="get" download="hand.pdf" href="#">Download hand.pdf</a>
<pre id="view" style="font-size: 11px; background: #f3f0ea; padding: 10px; overflow: auto"></pre>
<script>
  function makePdf(text) {
    const safe = text.replace(/[\\\\()]/g, '\\\\$&');
    const draw = \`0.70 0.55 0.34 rg 0 0 300 60 re f BT /F1 26 Tf 1 1 1 rg 20 22 Td (\${safe}) Tj ET\`;
    const objects = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 150] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
      \`<< /Length \${draw.length} >>\\nstream\\n\${draw}\\nendstream\`,
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    ];
    let pdf = '%PDF-1.4\\n';
    const starts = [];
    objects.forEach((o, i) => { starts.push(pdf.length); pdf += \`\${i + 1} 0 obj\\n\${o}\\nendobj\\n\`; });
    const table = pdf.length;
    pdf += \`xref\\n0 6\\n0000000000 65535 f \\n\` + starts.map((s) => String(s).padStart(10, '0') + ' 00000 n \\n').join('');
    return pdf + \`trailer\\n<< /Size 6 /Root 1 0 R >>\\nstartxref\\n\${table}\\n%%EOF\`;
  }
  function update() {
    const pdf = makePdf(words.value);
    view.textContent = pdf;
    get.href = 'data:application/pdf;base64,' + btoa(pdf);
  }
  words.oninput = update;
  update();
</script>` },
    { how: { en: `1. \`draw\` holds the drawing commands: \`rg\` sets a colour (0 to 1), \`re f\` a filled rectangle, \`BT … ET\` a text, \`Tf\` font and size, \`Td\` the place, \`Tj\` the words.
2. In a PDF (0, 0) is at the **bottom** left. The sheet is 300 × 150 points.
3. \`starts\` remembers the byte where each object begins. The \`xref\` table needs it.
4. \`btoa\` packs the text into a data address, and the link downloads it. Open the file: it is a real PDF.
5. Works with Latin letters only. Other scripts need an embedded font. That is why we have libraries and the print window.`, hi: `1. \`draw\` mein drawing commands: \`rg\` rang (0 se 1), \`re f\` bhara rectangle, \`BT … ET\` text, \`Tf\` font aur size, \`Td\` jagah, \`Tj\` shabd.
2. PDF mein (0, 0) **neeche** left. Sheet 300 × 150 points.
3. \`starts\` yaad rakhta hai har object kis byte par shuru. \`xref\` table ko chahiye.
4. \`btoa\` text ko data address mein pack karta hai, link download karta hai. File kholo: asli PDF hai.
5. Sirf Latin akshar. Baaki lipi ko embedded font chahiye. Isliye library aur print window hain.` } },
    { quiz: [{ q: { en: '? What does the `xref` table hold?', hi: '`xref` table mein kya hota hai?' }, options: [{ en: 'The page numbers', hi: 'Page numbers' }, { en: 'The byte where each object starts', hi: 'Har object ka shuru ka byte' }, { en: 'The colours', hi: 'Rang' }, { en: 'The password', hi: 'Password' }], answer: 1, why: { en: 'So a reader can jump directly to any object.', hi: 'Isse reader seedha kisi object par ja sakta hai.' } }, { q: { en: '? Where is the point (0, 0) in a PDF?', hi: 'PDF mein point (0, 0) kahan?' }, options: [{ en: 'Top left', hi: 'Upar left' }, { en: 'Bottom left', hi: 'Neeche left' }, { en: 'Centre', hi: 'Beech' }, { en: 'Top right', hi: 'Upar right' }], answer: 1, why: { en: 'Different from canvas, SVG and CSS.', hi: 'Canvas, SVG aur CSS se alag.' } }] },
    { exercise: { task: { en: 'Make a download link for a text file: `get` gets the address `data:text/plain,` plus the encoded text of `note` (`encodeURIComponent`). The file is called `note.txt`.', hi: 'Text file ka download link banao: `get` ka address `data:text/plain,` aur `note` ka encoded text (`encodeURIComponent`). File ka naam `note.txt`.' }, starter: `<p id="note">Buy milk & bread</p>
<a id="get" href="#">Download</a>
<script>

</script>`, test: `return ck([["js:$('#get').getAttribute('download') === 'note.txt'","The link needs download=\\"note.txt\\".","Link ko download=\\"note.txt\\" chahiye."],["js:/^data:text\\\\/plain[^,]*,/.test($('#get').href) && decodeURIComponent($('#get').href.split(',').slice(1).join(',')) === 'Buy milk & bread'","The address should be data:text/plain, and the encoded text.","Address data:text/plain, aur encoded text ho."]]);`, solution: `<p id="note">Buy milk & bread</p>
<a id="get" href="#" download="note.txt">Download</a>
<script>
  get.href = 'data:text/plain,' + encodeURIComponent(note.textContent);
</script>` } },
    { exercise: { task: { en: 'Write the drawing command for a red filled rectangle: colour `1 0 0 rg`, then `x y width height re f` with 10, 20, 100 and 50. Put the text into `out`, with one space between all parts.', hi: 'Laal bhare rectangle ka drawing command likho: rang `1 0 0 rg`, phir `x y width height re f`, values 10, 20, 100, 50. Text `out` mein, har hisse ke beech ek space.' }, starter: '<code id="out"></code>', test: 'return same("\\u003ccode id=\\"out\\">1 0 0 rg 10 20 100 50 re f\\u003c/code>");', solution: '<code id="out">1 0 0 rg 10 20 100 50 re f</code>' } },
    { exercise: { task: { en: 'PDF colours go from 0 to 1. Write a function `pdfColour(r, g, b)` that turns 0 to 255 into text with two decimals: `pdfColour(255, 128, 0)` gives `1.00 0.50 0.00`.', hi: 'PDF ke rang 0 se 1. Function `pdfColour(r, g, b)` likho jo 0 se 255 ko do decimal wale text mein badle: `pdfColour(255, 128, 0)` deta hai `1.00 0.50 0.00`.' }, starter: `<p id="out"></p>
<script>
  function pdfColour(r, g, b) {

  }
  out.textContent = pdfColour(255, 128, 0);
</script>`, test: `return ck([["js:pdfColour(255, 128, 0) === '1.00 0.50 0.00' && pdfColour(0, 51, 255) === '0.00 0.20 1.00'","pdfColour(255, 128, 0) should give 1.00 0.50 0.00","pdfColour(255, 128, 0) se 1.00 0.50 0.00 aana chahiye"]]);`, solution: `<p id="out"></p>
<script>
  function pdfColour(r, g, b) {
    return [r, g, b].map((v) => (v / 255).toFixed(2)).join(' ');
  }
  out.textContent = pdfColour(255, 128, 0);
</script>` } },
  ],
};
