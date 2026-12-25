export default {
  id: 'master-print',
  title: { en: 'Master: Pages for paper and PDF', hi: 'Master: Kaagaz aur PDF ke pages' },
  blocks: [
    { en: `One skill, twenty times: **Pages for paper and PDF**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`@page\` sets the paper: \`size\` and \`margin\`. \`@media print\` hides what paper does not need. \`break-before: page\` starts a new sheet.`, hi: `Ek skill, bees baar: **Kaagaz aur PDF ke pages**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`@page\` kaagaz batata hai: \`size\` aur \`margin\`. \`@media print\` wo chhupata hai jo kaagaz par nahi chahiye. \`break-before: page\` nayi sheet shuru karta hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  @page { size: A4; margin: 20mm; }
  @media print { nav { display: none; } }
</style>
<nav>Back</nav>
<h1>On paper</h1>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Report of the year\` (h1), \`Page one.\` (p), \`Money\` (h2), \`Page two.\` (p)
- paper \`A4\` with a margin of \`20mm\`, letters (body) \`11pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Report of the year\` (h1), \`Page one.\` (p), \`Money\` (h2), \`Page two.\` (p)
- kaagaz \`A4\`, margin \`20mm\`, akshar (body) \`11pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>
  ___ { ___: A4; margin: ___; }
  body { font-size: 11pt; }
  h2 { ___: page; }
  ___ {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Report of the year</h1>
<p>Page one.</p>
<h2>Money</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Report of the year","h2=Money","nav a[href=\\"#home\\"]=Back to the page","@page{size: A4; margin: 20mm}","rule:body{font-size: 11pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A4; margin: 20mm; }
  body { font-size: 11pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Report of the year</h1>
<p>Page one.</p>
<h2>Money</h2>
<p>Page two.</p>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Song sheet\` (h1), \`Page one.\` (p), \`Second song\` (h2), \`Page two.\` (p)
- paper \`A5\` with a margin of \`12mm\`, letters (body) \`13pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Song sheet\` (h1), \`Page one.\` (p), \`Second song\` (h2), \`Page two.\` (p)
- kaagaz \`A5\`, margin \`12mm\`, akshar (body) \`13pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>
  ___ { ___: A5; margin: ___; }
  body { font-size: 13pt; }
  h2 { ___: page; }
  ___ {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Song sheet</h1>
<p>Page one.</p>
<h2>Second song</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Song sheet","h2=Second song","nav a[href=\\"#home\\"]=Back to the page","@page{size: A5; margin: 12mm}","rule:body{font-size: 13pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A5; margin: 12mm; }
  body { font-size: 13pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Song sheet</h1>
<p>Page one.</p>
<h2>Second song</h2>
<p>Page two.</p>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Wall plan\` (h1), \`Page one.\` (p), \`Holidays\` (h2), \`Page two.\` (p)
- paper \`A3 landscape\` with a margin of \`15mm\`, letters (body) \`14pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Wall plan\` (h1), \`Page one.\` (p), \`Holidays\` (h2), \`Page two.\` (p)
- kaagaz \`A3 landscape\`, margin \`15mm\`, akshar (body) \`14pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>
  ___ { ___: A3 landscape; margin: ___; }
  body { font-size: 14pt; }
  h2 { ___: page; }
  ___ {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Wall plan</h1>
<p>Page one.</p>
<h2>Holidays</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Wall plan","h2=Holidays","nav a[href=\\"#home\\"]=Back to the page","@page{size: A3 landscape; margin: 15mm}","rule:body{font-size: 14pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A3 landscape; margin: 15mm; }
  body { font-size: 14pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Wall plan</h1>
<p>Page one.</p>
<h2>Holidays</h2>
<p>Page two.</p>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Test for class six\` (h1), \`Page one.\` (p), \`Part B\` (h2), \`Page two.\` (p)
- paper \`A4\` with a margin of \`18mm\`, letters (body) \`12pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Test for class six\` (h1), \`Page one.\` (p), \`Part B\` (h2), \`Page two.\` (p)
- kaagaz \`A4\`, margin \`18mm\`, akshar (body) \`12pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>
  ___ { ___: A4; margin: ___; }
  body { font-size: 12pt; }
  h2 { ___: page; }
  ___ {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Test for class six</h1>
<p>Page one.</p>
<h2>Part B</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Test for class six","h2=Part B","nav a[href=\\"#home\\"]=Back to the page","@page{size: A4; margin: 18mm}","rule:body{font-size: 12pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A4; margin: 18mm; }
  body { font-size: 12pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Test for class six</h1>
<p>Page one.</p>
<h2>Part B</h2>
<p>Page two.</p>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Small recipe book\` (h1), \`Page one.\` (p), \`Soups\` (h2), \`Page two.\` (p)
- paper \`105mm 148mm\` with a margin of \`8mm\`, letters (body) \`9pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Small recipe book\` (h1), \`Page one.\` (p), \`Soups\` (h2), \`Page two.\` (p)
- kaagaz \`105mm 148mm\`, margin \`8mm\`, akshar (body) \`9pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>

</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Small recipe book</h1>
<p>Page one.</p>
<h2>Soups</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Small recipe book","h2=Soups","nav a[href=\\"#home\\"]=Back to the page","@page{size: 105mm 148mm; margin: 8mm}","rule:body{font-size: 9pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: 105mm 148mm; margin: 8mm; }
  body { font-size: 9pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Small recipe book</h1>
<p>Page one.</p>
<h2>Soups</h2>
<p>Page two.</p>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Certificate\` (h1), \`Page one.\` (p), \`Rules\` (h2), \`Page two.\` (p)
- paper \`A4 landscape\` with a margin of \`10mm\`, letters (body) \`16pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Certificate\` (h1), \`Page one.\` (p), \`Rules\` (h2), \`Page two.\` (p)
- kaagaz \`A4 landscape\`, margin \`10mm\`, akshar (body) \`16pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>

</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Certificate</h1>
<p>Page one.</p>
<h2>Rules</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Certificate","h2=Rules","nav a[href=\\"#home\\"]=Back to the page","@page{size: A4 landscape; margin: 10mm}","rule:body{font-size: 16pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A4 landscape; margin: 10mm; }
  body { font-size: 16pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Certificate</h1>
<p>Page one.</p>
<h2>Rules</h2>
<p>Page two.</p>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Letter to the owner\` (h1), \`Page one.\` (p), \`Photos\` (h2), \`Page two.\` (p)
- paper \`letter\` with a margin of \`25mm\`, letters (body) \`11.5pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Letter to the owner\` (h1), \`Page one.\` (p), \`Photos\` (h2), \`Page two.\` (p)
- kaagaz \`letter\`, margin \`25mm\`, akshar (body) \`11.5pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>

</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Letter to the owner</h1>
<p>Page one.</p>
<h2>Photos</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Letter to the owner","h2=Photos","nav a[href=\\"#home\\"]=Back to the page","@page{size: letter; margin: 25mm}","rule:body{font-size: 11.5pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: letter; margin: 25mm; }
  body { font-size: 11.5pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Letter to the owner</h1>
<p>Page one.</p>
<h2>Photos</h2>
<p>Page two.</p>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Garden diary\` (h1), \`Page one.\` (p), \`March\` (h2), \`Page two.\` (p)
- paper \`A5\` with a margin of \`14mm\`, letters (body) \`10pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Garden diary\` (h1), \`Page one.\` (p), \`March\` (h2), \`Page two.\` (p)
- kaagaz \`A5\`, margin \`14mm\`, akshar (body) \`10pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>

</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Garden diary</h1>
<p>Page one.</p>
<h2>March</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Garden diary","h2=March","nav a[href=\\"#home\\"]=Back to the page","@page{size: A5; margin: 14mm}","rule:body{font-size: 10pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A5; margin: 14mm; }
  body { font-size: 10pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Garden diary</h1>
<p>Page one.</p>
<h2>March</h2>
<p>Page two.</p>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Rules of the pool\` (h1), \`Page one.\` (p), \`For children\` (h2), \`Page two.\` (p)
- paper \`A3\` with a margin of \`22mm\`, letters (body) \`20pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Rules of the pool\` (h1), \`Page one.\` (p), \`For children\` (h2), \`Page two.\` (p)
- kaagaz \`A3\`, margin \`22mm\`, akshar (body) \`20pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>
  .page { paper: A3; margin: 22mm; }
  body { font-size: 20pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: hidden; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Rules of the pool</h1>
<p>Page one.</p>
<h2>For children</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Rules of the pool","h2=For children","nav a[href=\\"#home\\"]=Back to the page","@page{size: A3; margin: 22mm}","rule:body{font-size: 20pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A3; margin: 22mm; }
  body { font-size: 20pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Rules of the pool</h1>
<p>Page one.</p>
<h2>For children</h2>
<p>Page two.</p>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Menu for ten\` (h1), \`Page one.\` (p), \`Drinks\` (h2), \`Page two.\` (p)
- paper \`A5 landscape\` with a margin of \`9mm\`, letters (body) \`12.5pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Menu for ten\` (h1), \`Page one.\` (p), \`Drinks\` (h2), \`Page two.\` (p)
- kaagaz \`A5 landscape\`, margin \`9mm\`, akshar (body) \`12.5pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>
  .page { size: A5 landscape; margin: 9mm; }
  body { font-size: 12.5pt; }
  h2 { break: page; }
  @media paper {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Menu for ten</h1>
<p>Page one.</p>
<h2>Drinks</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Menu for ten","h2=Drinks","nav a[href=\\"#home\\"]=Back to the page","@page{size: A5 landscape; margin: 9mm}","rule:body{font-size: 12.5pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A5 landscape; margin: 9mm; }
  body { font-size: 12.5pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Menu for ten</h1>
<p>Page one.</p>
<h2>Drinks</h2>
<p>Page two.</p>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Invoice 2027-04\` (h1), \`Page one.\` (p), \`How to pay\` (h2), \`Page two.\` (p)
- paper \`A4\` with a margin of \`16mm\`, letters (body) \`10.5pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Invoice 2027-04\` (h1), \`Page one.\` (p), \`How to pay\` (h2), \`Page two.\` (p)
- kaagaz \`A4\`, margin \`16mm\`, akshar (body) \`10.5pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>
  @page { paper: A4; margin: 16mm; }
  body { font-size: 10.5pt; }
  h2 { break: page; }
  @media print {
    nav { display: hidden; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Invoice 2027-04</h1>
<p>Page one.</p>
<h2>How to pay</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Invoice 2027-04","h2=How to pay","nav a[href=\\"#home\\"]=Back to the page","@page{size: A4; margin: 16mm}","rule:body{font-size: 10.5pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A4; margin: 16mm; }
  body { font-size: 10.5pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Invoice 2027-04</h1>
<p>Page one.</p>
<h2>How to pay</h2>
<p>Page two.</p>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Play in three acts\` (h1), \`Page one.\` (p), \`Act two\` (h2), \`Page two.\` (p)
- paper \`A4\` with a margin of \`24mm\`, letters (body) \`12pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Play in three acts\` (h1), \`Page one.\` (p), \`Act two\` (h2), \`Page two.\` (p)
- kaagaz \`A4\`, margin \`24mm\`, akshar (body) \`12pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: `<style>
  .page { size: A4; margin: 24mm; }
  body { font-size: 12pt; }
  h2 { break-before: page; }
  @media paper {
    nav { display: hidden; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Play in three acts</h1>
<p>Page one.</p>
<h2>Act two</h2>
<p>Page two.</p>`, test: 'return ck(["h1=Play in three acts","h2=Act two","nav a[href=\\"#home\\"]=Back to the page","@page{size: A4; margin: 24mm}","rule:body{font-size: 12pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A4; margin: 24mm; }
  body { font-size: 12pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Play in three acts</h1>
<p>Page one.</p>
<h2>Act two</h2>
<p>Page two.</p>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Cards to cut\` (h1), \`Page one.\` (p), \`Answers\` (h2), \`Page two.\` (p)
- paper \`148mm 105mm\` with a margin of \`5mm\`, letters (body) \`11pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Page khaali hai. Ye banao:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Cards to cut\` (h1), \`Page one.\` (p), \`Answers\` (h2), \`Page two.\` (p)
- kaagaz \`148mm 105mm\`, margin \`5mm\`, akshar (body) \`11pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: '', test: 'return ck(["h1=Cards to cut","h2=Answers","nav a[href=\\"#home\\"]=Back to the page","@page{size: 148mm 105mm; margin: 5mm}","rule:body{font-size: 11pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: 148mm 105mm; margin: 5mm; }
  body { font-size: 11pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Cards to cut</h1>
<p>Page one.</p>
<h2>Answers</h2>
<p>Page two.</p>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Travel plan\` (h1), \`Page one.\` (p), \`Day two\` (h2), \`Page two.\` (p)
- paper \`A5\` with a margin of \`11mm\`, letters (body) \`10pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Page khaali hai. Ye banao:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Travel plan\` (h1), \`Page one.\` (p), \`Day two\` (h2), \`Page two.\` (p)
- kaagaz \`A5\`, margin \`11mm\`, akshar (body) \`10pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: '', test: 'return ck(["h1=Travel plan","h2=Day two","nav a[href=\\"#home\\"]=Back to the page","@page{size: A5; margin: 11mm}","rule:body{font-size: 10pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A5; margin: 11mm; }
  body { font-size: 10pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Travel plan</h1>
<p>Page one.</p>
<h2>Day two</h2>
<p>Page two.</p>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Big timetable\` (h1), \`Page one.\` (p), \`Next week\` (h2), \`Page two.\` (p)
- paper \`A3 landscape\` with a margin of \`12mm\`, letters (body) \`18pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Page khaali hai. Ye banao:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Big timetable\` (h1), \`Page one.\` (p), \`Next week\` (h2), \`Page two.\` (p)
- kaagaz \`A3 landscape\`, margin \`12mm\`, akshar (body) \`18pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: '', test: 'return ck(["h1=Big timetable","h2=Next week","nav a[href=\\"#home\\"]=Back to the page","@page{size: A3 landscape; margin: 12mm}","rule:body{font-size: 18pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A3 landscape; margin: 12mm; }
  body { font-size: 18pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Big timetable</h1>
<p>Page one.</p>
<h2>Next week</h2>
<p>Page two.</p>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`nav\` with the link \`Back to the page\` to \`#home\`, then \`Thesis\` (h1), \`Page one.\` (p), \`Sources\` (h2), \`Page two.\` (p)
- paper \`A4\` with a margin of \`30mm\`, letters (body) \`12pt\`
- every \`h2\` starts a new sheet; the \`nav\` is not printed`, hi: `Page khaali hai. Ye banao:

- \`nav\` mein link \`Back to the page\`, \`#home\` par, phir \`Thesis\` (h1), \`Page one.\` (p), \`Sources\` (h2), \`Page two.\` (p)
- kaagaz \`A4\`, margin \`30mm\`, akshar (body) \`12pt\`
- har \`h2\` nayi sheet shuru kare; \`nav\` print na ho` }, starter: '', test: 'return ck(["h1=Thesis","h2=Sources","nav a[href=\\"#home\\"]=Back to the page","@page{size: A4; margin: 30mm}","rule:body{font-size: 12pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A4; margin: 30mm; }
  body { font-size: 12pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Thesis</h1>
<p>Page one.</p>
<h2>Sources</h2>
<p>Page two.</p>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Farida, football coach):** `Label for a crate` (h1) should go on paper: `100mm 150mm`, margin `4mm`, letters `14pt`. `Page one.` (p), then the chapter `Side two` (h2) on a new sheet with `Page two.` (p). On top there is a `nav` with a link `Back to the page` (to `#home`), but not on paper!', hi: '**Message (Farida, football coach):** `Label for a crate` (h1) kaagaz par: `100mm 150mm`, margin `4mm`, akshar `14pt`. `Page one.` (p), phir chapter `Side two` (h2) nayi sheet par, `Page two.` (p) ke saath. Upar `nav` mein link `Back to the page` (`#home` par), par kaagaz par nahi!' }, starter: '', test: 'return ck(["h1=Label for a crate","h2=Side two","nav a[href=\\"#home\\"]=Back to the page","@page{size: 100mm 150mm; margin: 4mm}","rule:body{font-size: 14pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: 100mm 150mm; margin: 4mm; }
  body { font-size: 14pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Label for a crate</h1>
<p>Page one.</p>
<h2>Side two</h2>
<p>Page two.</p>` } },
    { exercise: { task: { en: '**Message (from your little brother):** `House rules` (h1) should go on paper: `letter`, margin `19mm`, letters `11pt`. `Page one.` (p), then the chapter `After ten` (h2) on a new sheet with `Page two.` (p). On top there is a `nav` with a link `Back to the page` (to `#home`), but not on paper!', hi: '**Message (Tumhara chhota bhai):** `House rules` (h1) kaagaz par: `letter`, margin `19mm`, akshar `11pt`. `Page one.` (p), phir chapter `After ten` (h2) nayi sheet par, `Page two.` (p) ke saath. Upar `nav` mein link `Back to the page` (`#home` par), par kaagaz par nahi!' }, starter: '', test: 'return ck(["h1=House rules","h2=After ten","nav a[href=\\"#home\\"]=Back to the page","@page{size: letter; margin: 19mm}","rule:body{font-size: 11pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: letter; margin: 19mm; }
  body { font-size: 11pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>House rules</h1>
<p>Page one.</p>
<h2>After ten</h2>
<p>Page two.</p>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** `Ticket block` (h1) should go on paper: `150mm 60mm`, margin `3mm`, letters `9pt`. `Page one.` (p), then the chapter `Back` (h2) on a new sheet with `Page two.` (p). On top there is a `nav` with a link `Back to the page` (to `#home`), but not on paper!', hi: '**Message (raat ki naav ka captain):** `Ticket block` (h1) kaagaz par: `150mm 60mm`, margin `3mm`, akshar `9pt`. `Page one.` (p), phir chapter `Back` (h2) nayi sheet par, `Page two.` (p) ke saath. Upar `nav` mein link `Back to the page` (`#home` par), par kaagaz par nahi!' }, starter: '', test: 'return ck(["h1=Ticket block","h2=Back","nav a[href=\\"#home\\"]=Back to the page","@page{size: 150mm 60mm; margin: 3mm}","rule:body{font-size: 9pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: 150mm 60mm; margin: 3mm; }
  body { font-size: 9pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Ticket block</h1>
<p>Page one.</p>
<h2>Back</h2>
<p>Page two.</p>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** `Poems of a plumber` (h1) should go on paper: `A5`, margin `17mm`, letters `11pt`. `Page one.` (p), then the chapter `Pipes` (h2) on a new sheet with `Page two.` (p). On top there is a `nav` with a link `Back to the page` (to `#home`), but not on paper!', hi: '**Message (dukaan jo kal khul rahi hai):** `Poems of a plumber` (h1) kaagaz par: `A5`, margin `17mm`, akshar `11pt`. `Page one.` (p), phir chapter `Pipes` (h2) nayi sheet par, `Page two.` (p) ke saath. Upar `nav` mein link `Back to the page` (`#home` par), par kaagaz par nahi!' }, starter: '', test: 'return ck(["h1=Poems of a plumber","h2=Pipes","nav a[href=\\"#home\\"]=Back to the page","@page{size: A5; margin: 17mm}","rule:body{font-size: 11pt}","h2{break-before: page}","@print|nav{display: none}"]);', solution: `<style>
  @page { size: A5; margin: 17mm; }
  body { font-size: 11pt; }
  h2 { break-before: page; }
  @media print {
    nav { display: none; }
  }
</style>
<nav><a href="#home">Back to the page</a></nav>
<h1>Poems of a plumber</h1>
<p>Page one.</p>
<h2>Pipes</h2>
<p>Page two.</p>` } },
  ],
};
