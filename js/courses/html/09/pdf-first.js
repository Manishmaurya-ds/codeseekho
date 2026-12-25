export default {
  id: 'pdf-first',
  title: { en: 'Your first PDF', hi: 'Pehla PDF' },
  blocks: [
    { en: `Every browser can turn an HTML page into a PDF. No extra program, no money. Whatever you can build with HTML and CSS can become a PDF: a certificate, a bill, a resume, a book.

**How to save a page as PDF**

- **Computer**: Ctrl + P (Mac: Cmd + P), then "Save as PDF" as the printer.
- **Android**: menu ⋮ → Share → Print → "Save as PDF".
- **iPhone**: Share → Print → open the small preview with two fingers → Share → "Save to Files".
- **On this site**: run an example of this chapter and press the button **Print / PDF** above the result.

For a clean PDF without date and address at the edges, switch off "Headers and footers" in the print window. Switch on "Background graphics" if you use colours.`, hi: `Har browser HTML page ko PDF bana sakta hai. Na extra program, na paisa. HTML aur CSS se jo bana sako woh PDF ban sakta hai: certificate, bill, resume, kitaab.

**Page ko PDF kaise save karein**

- **Computer**: Ctrl + P (Mac: Cmd + P), phir printer mein "Save as PDF".
- **Android**: menu ⋮ → Share → Print → "Save as PDF".
- **iPhone**: Share → Print → chhote preview ko do ungliyon se kholo → Share → "Save to Files".
- **Is site par**: is chapter ka example run karo aur result ke upar **Print / PDF** button dabao.

Kinaaron par date aur address ke bina saaf PDF ke liye print window mein "Headers and footers" band karo. Rang use karte ho toh "Background graphics" chalu karo.` },
    { title: { en: 'A page with its own PDF button', hi: 'Apne PDF button wala page' }, code: `<style>
  body { font-family: Georgia, serif; }
  button { padding: 12px 24px; }
  @media print {
    .no-print { display: none; }
    body { font-size: 14pt; }
  }
</style>
<button class="no-print" onclick="window.print()">Save as PDF</button>
<h1>Lemon rice</h1>
<p>Cook two cups of rice and let it cool.</p>
<p>Fry mustard seeds, peanuts and curry leaves.</p>
<p>Mix everything with the juice of two lemons.</p>` },
    { how: { en: `1. \`window.print()\` opens the print window, so one click leads to the PDF.
2. Rules inside \`@media print\` count only on paper and in the PDF.
3. \`.no-print\` hides the button there. Nobody wants a button in a PDF.
4. On paper sizes are given in points: 1 pt = 1/72 inch. 11 to 12 pt is good for text.`, hi: `1. \`window.print()\` print window kholta hai, ek click se PDF tak.
2. \`@media print\` ke andar ke rules sirf kaagaz aur PDF mein lagte hain.
3. \`.no-print\` wahan button chhupata hai. PDF mein button kisi ko nahi chahiye.
4. Kaagaz par size points mein: 1 pt = 1/72 inch. Text ke liye 11 se 12 pt achha.` } },
    { title: { en: 'Things that exist only in the PDF', hi: 'Cheezein jo sirf PDF mein hain' }, code: `<style>
  .only-print { display: none; }
  @media print {
    .only-print { display: block; }
    nav, video, .ad { display: none; }
    a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 9pt; color: gray; }
  }
</style>
<nav><a href="#1">Home</a> <a href="#2">Recipes</a></nav>
<h1>Travel tips</h1>
<p>Book on the <a href="https://example.com/trains">railway page</a>.</p>
<p class="only-print">Printed from our website. Please recycle this paper.</p>` },
    { how: { en: `1. The menu disappears in the PDF, the last line appears.
2. On paper nobody can click. \`attr(href)\` writes the address behind the link.`, hi: `1. PDF mein menu gayab, aakhri line aa jaati hai.
2. Kaagaz par click nahi hota. \`attr(href)\` link ke peeche address likhta hai.` } },
    { quiz: [{ q: { en: '? Which rule counts only in the PDF?', hi: 'Sirf PDF mein kaunsa rule lagta hai?' }, options: ['`@media pdf`', '`@media print`', '`@page screen`', '`@media paper`'], answer: 1, why: { en: 'A PDF from the browser is a printed page.', hi: 'Browser ka PDF ek print kiya page hai.' } }, { q: { en: '? What does `window.print()` do?', hi: '`window.print()` kya karta hai?' }, options: [{ en: 'Prints without asking', hi: 'Bina pooche print' }, { en: 'Opens the print window, where you can save a PDF', hi: 'Print window kholta hai, jahan PDF save ho sakta hai' }, { en: 'Writes into the console', hi: 'Console mein likhta hai' }, { en: 'Downloads the HTML', hi: 'HTML download' }], answer: 1, why: { en: 'The visitor always decides.', hi: 'Faisla hamesha visitor ka.' } }, { q: { en: '? The coloured background is missing in the PDF. Why?', hi: 'PDF mein rangeen background nahi hai. Kyun?' }, options: [{ en: `HTML can't do it`, hi: 'HTML nahi kar sakta' }, { en: 'Browsers leave backgrounds out to save ink', hi: 'Browser ink bachane ke liye background chhod dete hain' }, { en: 'The colour is wrong', hi: 'Rang galat hai' }, { en: 'PDF has no colours', hi: 'PDF mein rang nahi hote' }], answer: 1, why: { en: 'The next lessons show how to force them with `print-color-adjust: exact`.', hi: 'Agle lessons mein `print-color-adjust: exact` se zabardasti rang lana dikhega.' } }] },
    { exercise: { task: { en: 'Write a button `Download PDF` that opens the print window.', hi: 'Button `Download PDF` likho jo print window khole.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["button=Download PDF",["js:(() => { let n = 0; const old = window.print; window.print = () => { n++; }; $('button').click(); window.print = old; return n === 1; })()","A click must call window.print().","Click par window.print() chale."]]);`, solution: '<button onclick="window.print()">Download PDF</button>' } },
    { exercise: { task: { en: 'Hide everything with the class `no-print` in the PDF.', hi: 'PDF mein class `no-print` wali har cheez chhupao.' }, starter: `<style>

</style>
<p class="no-print">Tap here to go back</p>
<h1>Ticket 118</h1>`, test: 'return same("\\u003cstyle>\\n  @media print {\\n    .no-print { display: none; }\\n  }\\n\\u003c/style>\\n\\u003cp class=\\"no-print\\">Tap here to go back\\u003c/p>\\n\\u003ch1>Ticket 118\\u003c/h1>");', solution: `<style>
  @media print {
    .no-print { display: none; }
  }
</style>
<p class="no-print">Tap here to go back</p>
<h1>Ticket 118</h1>` } },
    { exercise: { task: { en: 'The rule hides the menu everywhere. It should be hidden only in the PDF.', hi: 'Rule menu ko har jagah chhupata hai. Sirf PDF mein chhupna chahiye.' }, starter: `<style>
  nav { display: none; }
</style>
<nav><a href="#1">Home</a></nav>
<p>Letter to the school</p>`, test: `return same("\\u003cstyle>\\n  @media print {\\n    nav { display: none; }\\n  }\\n\\u003c/style>\\n\\u003cnav>\\u003ca href=\\"#1\\">Home\\u003c/a>\\u003c/nav>\\n\\u003cp>Letter to the school\\u003c/p>") && ck([["js:getComputedStyle($('nav')).display !== 'none'","On the screen the menu must be visible.","Screen par menu dikhna chahiye."]]);`, solution: `<style>
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#1">Home</a></nav>
<p>Letter to the school</p>` } },
    { exercise: { task: { en: 'Show `.stamp` only in the PDF: hidden on the screen, a block in print.', hi: '`.stamp` sirf PDF mein dikhao: screen par chhupa, print mein block.' }, starter: `<style>

</style>
<h1>Fee receipt</h1>
<p class="stamp">Paid</p>`, test: 'return same("\\u003cstyle>\\n  .stamp { display: none; }\\n  @media print {\\n    .stamp { display: block; }\\n  }\\n\\u003c/style>\\n\\u003ch1>Fee receipt\\u003c/h1>\\n\\u003cp class=\\"stamp\\">Paid\\u003c/p>");', solution: `<style>
  .stamp { display: none; }
  @media print {
    .stamp { display: block; }
  }
</style>
<h1>Fee receipt</h1>
<p class="stamp">Paid</p>` } },
    { exercise: { task: { en: 'In print, `body` gets letters of 12pt and black text (`black`), on the screen it stays as it is.', hi: 'Print mein `body` ko 12pt akshar aur `black` text, screen par jaisa hai waisa.' }, starter: `<style>
  body { font-size: 18px; color: gray; }
</style>
<p>Minutes of the meeting</p>`, test: 'return same("\\u003cstyle>\\n  body { font-size: 18px; color: gray; }\\n  @media print {\\n    body { font-size: 12pt; color: black; }\\n  }\\n\\u003c/style>\\n\\u003cp>Minutes of the meeting\\u003c/p>");', solution: `<style>
  body { font-size: 18px; color: gray; }
  @media print {
    body { font-size: 12pt; color: black; }
  }
</style>
<p>Minutes of the meeting</p>` } },
    { exercise: { task: { en: 'In print, write the address behind every link: `a::after` with the content `" (" attr(href) ")"`.', hi: 'Print mein har link ke peeche address likho: `a::after`, content `" (" attr(href) ")"`.' }, starter: `<style>

</style>
<p><a href="https://example.com/form">Open the form</a></p>`, test: 'return same("\\u003cstyle>\\n  @media print {\\n    a::after { content: \\" (\\" attr(href) \\")\\"; }\\n  }\\n\\u003c/style>\\n\\u003cp>\\u003ca href=\\"https://example.com/form\\">Open the form\\u003c/a>\\u003c/p>");', solution: `<style>
  @media print {
    a::after { content: " (" attr(href) ")"; }
  }
</style>
<p><a href="https://example.com/form">Open the form</a></p>` } },
    { exercise: { task: { en: 'Styles for print can stand in a file of their own. Link `print.css` with `media="print"`.', hi: 'Print styles apni file mein ho sakte hain. `print.css` ko `media="print"` ke saath link karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["link[rel=\\"stylesheet\\"][href=\\"print.css\\"][media=\\"print\\"]"]);', solution: '<link rel="stylesheet" href="print.css" media="print">' } },
  ],
};
