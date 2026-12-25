export default {
  id: 'pdf-libraries',
  title: { en: 'PDF libraries: jsPDF, pdf-lib and others', hi: 'PDF libraries: jsPDF, pdf-lib aur aur' },
  blocks: [
    { en: `With \`window.print()\` the visitor must choose "Save as PDF". With a **library** your page creates the PDF file itself and downloads it with one click.

| Library | Good for |
|---|---|
| **jsPDF** | new PDFs: text, lines, pictures, at exact places |
| **html2pdf.js** | turns a part of the page into a PDF, as a picture of it |
| **pdf-lib** | change existing PDFs: fill forms, stamp, merge |
| **Paged.js** | book pages with footnotes and running headers in every browser |
| **Puppeteer / Playwright** | on a server: Chrome prints HTML to PDF, thousands a day |

Which one? For designed pages the print way of this chapter is best: sharp text, all CSS, small files. For "one click and it is there" take jsPDF.`, hi: `\`window.print()\` mein visitor ko "Save as PDF" chunna padta hai. **Library** se page khud PDF file banata hai aur ek click mein download.

| Library | Kis liye |
|---|---|
| **jsPDF** | naye PDF: text, line, picture, exact jagah par |
| **html2pdf.js** | page ke hisse ko PDF banata hai, uski picture ki tarah |
| **pdf-lib** | maujooda PDF badlo: form bharo, mohar, jodo |
| **Paged.js** | har browser mein kitaab ke pages, footnotes aur headers |
| **Puppeteer / Playwright** | server par: Chrome HTML ko PDF karta hai, din mein hazaaron |

Kaunsa? Designed pages ke liye is chapter ka print tareeka best: saaf text, poora CSS, chhoti files. "Ek click aur ho gaya" ke liye jsPDF.` },
    { title: { en: 'A PDF with one click: jsPDF', hi: 'Ek click mein PDF: jsPDF' }, code: `<script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js"></script>
<button id="make">Download ticket.pdf</button>
<script>
  make.onclick = () => {
    const doc = new jspdf.jsPDF({ unit: 'mm', format: [150, 70], orientation: 'landscape' });
    doc.setFillColor(11, 31, 58);
    doc.rect(0, 0, 150, 70, 'F');
    doc.setTextColor(232, 195, 158);
    doc.setFontSize(26);
    doc.text('Moonlight Cinema', 12, 24);
    doc.setTextColor(255);
    doc.setFontSize(13);
    doc.text('Friday, 21:00', 12, 38);
    doc.text('Row C, Seat 14', 12, 47);
    doc.setDrawColor(232, 195, 158);
    doc.setLineDashPattern([2, 2], 0);
    doc.line(115, 5, 115, 65);
    doc.save('ticket.pdf');
  };
</script>` },
    { how: { en: `1. The first line loads jsPDF from the internet.
2. A new document of 150 × 70 mm. All numbers are millimetres, (0, 0) is the top left.
3. \`rect(x, y, width, height, 'F')\`: F means filled.
4. \`text('…', x, y)\`: y is the line on which the letters stand.
5. \`save\` downloads the file. Colours are RGB.`, hi: `1. Pehli line internet se jsPDF laati hai.
2. 150 × 70 mm ka naya document. Saare numbers millimetre, (0, 0) upar left.
3. \`rect(x, y, width, height, 'F')\`: F matlab bhara hua.
4. \`text('…', x, y)\`: y woh line hai jis par akshar khade hain.
5. \`save\` file download karta hai. Rang RGB.` } },
    { title: { en: 'Several pages, lines that break, page numbers', hi: 'Kai pages, line todna, page number' }, code: `<script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js"></script>
<textarea id="story" rows="5" style="width: 100%">Long ago a potter made a bowl that never stayed empty. Whoever ate from it had to tell a story, and the story filled it again. </textarea>
<button id="book">Make book.pdf</button> <span id="info"></span>
<script>
  book.onclick = () => {
    const doc = new jspdf.jsPDF({ format: 'a5' });
    doc.setFont('times', 'normal');
    const lines = doc.splitTextToSize(story.value.repeat(12), 118);
    let y = 20;
    for (const line of lines) {
      if (y > 190) { doc.addPage(); y = 20; }
      doc.text(line, 15, y);
      y += 8;
    }
    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i);
      doc.setFontSize(9);
      doc.text(\`\${i} / \${pages}\`, 74, 203, { align: 'center' });
    }
    info.textContent = \`\${pages} pages\`;
    doc.save('book.pdf');
  };
</script>` },
    { how: { en: `1. \`splitTextToSize\` cuts a long text into lines of at most 118 mm.
2. If \`y\` is too low, \`addPage()\` starts a new sheet.
3. At the end we go through all pages again and write the numbers.
4. The built-in fonts know only Latin letters. For Hindi you must load a font file with \`addFont\`, or use the print way.`, hi: `1. \`splitTextToSize\` lambe text ko zyada se zyada 118 mm ki lines mein kaatta hai.
2. \`y\` bahut neeche ho toh \`addPage()\` nayi sheet shuru karta hai.
3. Aakhir mein saare pages par phir jaakar numbers likhte hain.
4. Built-in fonts sirf Latin akshar jaante hain. Hindi ke liye \`addFont\` se font file laao, ya print tareeka use karo.` } },
    { title: { en: 'html2pdf.js, pdf-lib and Playwright', hi: 'html2pdf.js, pdf-lib aur Playwright' }, code: `// html2pdf.js: turn one element into a file
html2pdf().set({ filename: 'bill.pdf', margin: 10, jsPDF: { format: 'a4' } }).from(document.querySelector('#bill')).save();

// pdf-lib: write a name onto an existing PDF
const bytes = await fetch('empty-certificate.pdf').then((r) => r.arrayBuffer());
const pdf = await PDFLib.PDFDocument.load(bytes);
pdf.getPages()[0].drawText('Ananya Sharma', { x: 250, y: 300, size: 36 });
const url = URL.createObjectURL(new Blob([await pdf.save()], { type: 'application/pdf' }));

// Playwright on a server (Node): the same HTML as in this chapter, without any click
const page = await browser.newPage();
await page.goto('https://example.com/invoice/41');
await page.pdf({ path: 'invoice-41.pdf', preferCSSPageSize: true, printBackground: true });`, run: false, lang: 'js' },
    { how: { en: `1. html2pdf makes a photo of the element. Quick, but the text can't be selected.
2. In pdf-lib (0, 0) is the **bottom** left corner.
3. \`preferCSSPageSize\` uses your \`@page\` rule, \`printBackground\` keeps the colours.`, hi: `1. html2pdf element ki photo banata hai. Jaldi, par text select nahi hota.
2. pdf-lib mein (0, 0) **neeche** left kona hai.
3. \`preferCSSPageSize\` tumhara \`@page\` rule use karta hai, \`printBackground\` rang rakhta hai.` } },
    { quiz: [{ q: { en: '? You want sharp, selectable text and full CSS design. Which way?', hi: 'Saaf, select hone wala text aur poora CSS design chahiye. Kaunsa tareeka?' }, options: ['html2pdf.js', { en: '`window.print()` with `@page`', hi: '`@page` ke saath `window.print()`' }, { en: 'A screenshot', hi: 'Screenshot' }, 'Canvas'], answer: 1, why: { en: 'The browser prints real text with all your styles.', hi: 'Browser asli text saare styles ke saath print karta hai.' } }, { q: { en: '? Which library can fill an existing PDF form?', hi: 'Maujooda PDF form kaunsi library bhar sakti hai?' }, options: ['jsPDF', 'html2pdf.js', 'pdf-lib', 'Paged.js'], answer: 2, why: { en: 'jsPDF only writes new files.', hi: 'jsPDF sirf nayi files likhta hai.' } }] },
    { exercise: { task: { en: `With jsPDF: create a document \`doc\` in A5 (\`format: 'a5'\`), write \`Hello PDF\` at (20, 30) and save it as \`hello.pdf\`, when the button is clicked.`, hi: `jsPDF se: button click par A5 (\`format: 'a5'\`) document \`doc\` banao, (20, 30) par \`Hello PDF\` likho, \`hello.pdf\` naam se save karo.` }, starter: `<script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js"></script>
<button id="b">PDF</button>
<script>
  b.onclick = () => {

  };
</script>`, test: `return ck([["js:(() => { const log = []; window.jspdf = { jsPDF: function (o) { log.push(JSON.stringify(o || {})); return new Proxy({}, { get: (_, k) => (...a) => { log.push(k + ':' + a.slice(0, 3).join('|')); } }); } }; $('#b').click(); const s = log.join('\\\\n'); return /a5/i.test(log[0] || '') && s.includes('text:Hello PDF|20|30') && s.includes('save:hello.pdf'); })()","After the click: format a5, text('Hello PDF', 20, 30) and save('hello.pdf').","Click ke baad: format a5, text('Hello PDF', 20, 30) aur save('hello.pdf')."]]);`, solution: `<script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js"></script>
<button id="b">PDF</button>
<script>
  b.onclick = () => {
    const doc = new jspdf.jsPDF({ format: 'a5' });
    doc.text('Hello PDF', 20, 30);
    doc.save('hello.pdf');
  };
</script>` } },
    { exercise: { task: { en: 'Two pages: write `Page one` at (20, 20), add a page, write `Page two` at (20, 20), then save as `two.pdf`.', hi: 'Do pages: (20, 20) par `Page one` likho, page jodo, (20, 20) par `Page two` likho, phir `two.pdf` save karo.' }, starter: `<script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js"></script>
<button id="b">PDF</button>
<script>
  b.onclick = () => {
    const doc = new jspdf.jsPDF();

  };
</script>`, test: `return ck([["js:(() => { const log = []; window.jspdf = { jsPDF: function () { return new Proxy({}, { get: (_, k) => (...a) => { log.push(k + ':' + a.slice(0, 3).join('|')); } }); } }; $('#b').click(); const s = log.join('\\\\n'); return s.indexOf('text:Page one|20|20') >= 0 && s.indexOf('addPage') > s.indexOf('Page one') && s.indexOf('text:Page two|20|20') > s.indexOf('addPage') && s.indexOf('save:two.pdf') > s.indexOf('Page two'); })()","The order: text, addPage(), text, save.","Order: text, addPage(), text, save."]]);`, solution: `<script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js"></script>
<button id="b">PDF</button>
<script>
  b.onclick = () => {
    const doc = new jspdf.jsPDF();
    doc.text('Page one', 20, 20);
    doc.addPage();
    doc.text('Page two', 20, 20);
    doc.save('two.pdf');
  };
</script>` } },
    { exercise: { task: { en: 'A coloured bar: set the fill colour 180, 141, 87 and draw a filled rectangle at (0, 0), 210 wide and 20 high, then save as `bar.pdf`.', hi: 'Rangeen patti: fill rang 180, 141, 87 set karo, (0, 0) par 210 chauda, 20 lamba bhara rectangle banao, phir `bar.pdf` save karo.' }, starter: `<script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js"></script>
<button id="b">PDF</button>
<script>
  b.onclick = () => {
    const doc = new jspdf.jsPDF();

  };
</script>`, test: `return ck([["js:(() => { const log = []; window.jspdf = { jsPDF: function () { return new Proxy({}, { get: (_, k) => (...a) => { log.push(k + ':' + a.join('|')); } }); } }; $('#b').click(); const s = log.join('\\\\n'); return s.indexOf('setFillColor:180|141|87') >= 0 && s.indexOf('rect:0|0|210|20|F') > s.indexOf('setFillColor') && s.includes('save:bar.pdf'); })()","First setFillColor(180, 141, 87), then rect(0, 0, 210, 20, 'F'), then save('bar.pdf').","Pehle setFillColor(180, 141, 87), phir rect(0, 0, 210, 20, 'F'), phir save('bar.pdf')."]]);`, solution: `<script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js"></script>
<button id="b">PDF</button>
<script>
  b.onclick = () => {
    const doc = new jspdf.jsPDF();
    doc.setFillColor(180, 141, 87);
    doc.rect(0, 0, 210, 20, 'F');
    doc.save('bar.pdf');
  };
</script>` } },
  ],
};
