export default {
  id: 'print-basics',
  title: { en: 'A page that prints well', hi: 'Page jo achha print ho' },
  blocks: [
    { en: 'Everybody prints sometimes: a ticket, a recipe, an invoice. And "print" is also "save as PDF". Inside of `@media print { … }` stands what is different on paper. Above the preview you find **Print / PDF** as soon as the CSS talks about printing.', hi: 'Har koi kabhi print karta hai: ticket, recipe, bill. Aur "print" yaani "PDF save karo" bhi. `@media print { … }` mein wo jo kaagaz par alag. CSS mein print ho to preview ke upar **Print / PDF** dikhta hai.' },
    { title: { en: 'The print kit', hi: 'Print kit' }, code: `@media print {
  nav, button { display: none; }
  body { background: white; color: black; font: 12pt/1.5 Georgia, serif; }
  a::after { content: " (" attr(href) ")"; font-size: 9pt; }
}`, html: `<style data-cs>
@layer base {
  body { background: #fff3d6; } nav { background: #1b2a49; color: white; padding: 12px; }
}
</style>
<nav>Home Rooms Food</nav><h1>Lemon rice</h1><p>Rice, lemon, peanuts, patience. <a href="https://example.org/rice">More</a></p><details><summary>Tips</summary><p>Yesterday's rice is the best.</p></details><button>Print</button>` },
    { how: { en: `1. What cannot be clicked on paper disappears.
2. White paper, black letters, a size in points.
3. A link on paper needs its address in words.`, hi: `1. Jo kaagaz par click nahi hota wo gayab.
2. Safed kaagaz, kaale akshar, size point mein.
3. Kaagaz par link ko apna address shabdon mein chahiye.` } },
    { exercise: { task: { en: 'On paper: no `nav`, no `button`.', hi: 'Kaagaz par: `nav` nahi, `button` nahi.' }, html: `<style data-cs>
@layer base {
  body { background: #fff3d6; } nav { background: #1b2a49; color: white; padding: 12px; }
}
</style>
<nav>Home Rooms Food</nav><h1>Lemon rice</h1><p>Rice, lemon, peanuts, patience. <a href="https://example.org/rice">More</a></p><details><summary>Tips</summary><p>Yesterday's rice is the best.</p></details><button>Print</button>`, starter: '', test: 'return sheet("@media print {\\n  nav, button {\\n    display: none;\\n  }\\n}");', solution: `@media print {
  nav, button {
    display: none;
  }
}` } },
    { exercise: { task: { en: 'On paper: letters `11pt`, `black`; the title `24pt`.', hi: 'Kaagaz par: akshar `11pt`, `black`; title `24pt`.' }, html: `<style data-cs>
@layer base {
  body { background: #fff3d6; } nav { background: #1b2a49; color: white; padding: 12px; }
}
</style>
<nav>Home Rooms Food</nav><h1>Lemon rice</h1><p>Rice, lemon, peanuts, patience. <a href="https://example.org/rice">More</a></p><details><summary>Tips</summary><p>Yesterday's rice is the best.</p></details><button>Print</button>`, starter: '', test: 'return sheet("@media print {\\n  body {\\n    font-size: 11pt;\\n    color: black;\\n  }\\n  h1 {\\n    font-size: 24pt;\\n  }\\n}");', solution: `@media print {
  body {
    font-size: 11pt;
    color: black;
  }
  h1 {
    font-size: 24pt;
  }
}` } },
    { exercise: { task: { en: 'On paper the closed tips are open: `details::details-content` with `content-visibility: visible` and `display: block`.', hi: 'Kaagaz par band tips khule: `details::details-content` par `content-visibility: visible`, `display: block`.' }, html: `<style data-cs>
@layer base {
  body { background: #fff3d6; } nav { background: #1b2a49; color: white; padding: 12px; }
}
</style>
<nav>Home Rooms Food</nav><h1>Lemon rice</h1><p>Rice, lemon, peanuts, patience. <a href="https://example.org/rice">More</a></p><details><summary>Tips</summary><p>Yesterday's rice is the best.</p></details><button>Print</button>`, starter: '', test: 'return sheet("@media print {\\n  details::details-content {\\n    content-visibility: visible;\\n    display: block;\\n  }\\n}");', solution: `@media print {
  details::details-content {
    content-visibility: visible;
    display: block;
  }
}` } },
    { exercise: { task: { en: 'Only addresses that leave the site stand behind their links: `a[href^="http"]::after` with `content: " <" attr(href) ">"`.', hi: 'Sirf bahar wale links ke address: `a[href^="http"]::after`, `content: " <" attr(href) ">"`.' }, html: `<style data-cs>
@layer base {
  body { background: #fff3d6; } nav { background: #1b2a49; color: white; padding: 12px; }
}
</style>
<nav>Home Rooms Food</nav><h1>Lemon rice</h1><p>Rice, lemon, peanuts, patience. <a href="https://example.org/rice">More</a></p><details><summary>Tips</summary><p>Yesterday's rice is the best.</p></details><button>Print</button>`, starter: '', test: 'return sheet("@media print {\\n  a[href^=\\"http\\"]::after {\\n    content: \\" \\u003c\\" attr(href) \\">\\";\\n  }\\n}");', solution: `@media print {
  a[href^="http"]::after {
    content: " <" attr(href) ">";
  }
}` } },
    { quiz: [{ q: { en: 'Why do people see a print button above the preview only sometimes?', hi: 'Preview ke upar print button kabhi-kabhi hi kyun?' }, options: [{ en: 'By chance', hi: 'Kismat se' }, { en: 'It appears when the CSS contains rules for print', hi: 'Tab dikhta hai jab CSS mein print ke rules hon' }, { en: 'Only on computers', hi: 'Sirf computer par' }], answer: 1, why: { en: '`@media print` or `@page` in your code switches it on.', hi: 'Code mein `@media print` ya `@page` use chalu karta hai.' } }] },
  ],
};
