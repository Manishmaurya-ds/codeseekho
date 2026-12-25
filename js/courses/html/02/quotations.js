export default {
  id: 'quotations',
  title: { en: 'Quotations, names of works, short forms', hi: 'Quotes, kaam ke naam, short forms' },
  blocks: [
    { en: `When you use other people's words, say so in the HTML.

- \`<q>\` is a short quotation inside a sentence. The browser adds the quotation marks.
- \`<blockquote>\` is a long quotation in a block of its own. Its \`cite\` attribute can hold the address of the source.
- \`<cite>\` is the name of a work: a book, a film, a song.
- \`<abbr>\` is a short form. Its \`title\` holds the long form.
- \`<address>\` holds contact information for the page or the article.
- \`<dfn>\` marks the word you are explaining right now.`, hi: `Jab doosron ke shabd use karo, toh HTML mein batao.

- \`<q>\` vaakya ke andar chhota quote. Browser quote ke nishaan khud lagata hai.
- \`<blockquote>\` lamba quote apne alag block mein. Uske \`cite\` attribute mein source ka address aa sakta hai.
- \`<cite>\` kisi kaam ka naam: kitaab, film, gaana.
- \`<abbr>\` short form. Uske \`title\` mein poora naam.
- \`<address>\` page ya article ki contact jaankari.
- \`<dfn>\` woh shabd jise tum abhi samjha rahe ho.` },
    { title: { en: 'Quotations', hi: 'Quotes' }, code: `<p>My teacher always says <q>practice first, theory later</q>.</p>

<blockquote cite="https://example.com/speech">
  <p>A small lamp is enough to start the evening.</p>
</blockquote>
<p>From the story <cite>Village Lights</cite></p>` },
    { how: { en: `1. \`q\` adds the quotation marks by itself. Don't type them, or you get two pairs.
2. \`blockquote\` moves the text a little to the right.
3. \`cite\` as an attribute is an address nobody sees. \`<cite>\` as an element is the visible name of the work.`, hi: `1. \`q\` nishaan khud lagata hai. Khud mat likho, warna do jodi ban jaayegi.
2. \`blockquote\` text ko thoda right khiskata hai.
3. Attribute \`cite\` ek address hai jo dikhta nahi. Element \`<cite>\` kaam ka dikhne wala naam hai.` } },
    { title: { en: 'Short forms and contact', hi: 'Short forms aur contact' }, code: `<p><abbr title="Indian Space Research Organisation">ISRO</abbr> launched the rocket at 9.</p>
<p>A <dfn>glacier</dfn> is a slow river of ice.</p>
<address>
  Written by Farhan Ali<br>
  <a href="mailto:farhan@example.com">farhan@example.com</a><br>
  Lucknow
</address>` },
    { how: { en: `1. Rest the mouse on \`ISRO\`: the long form appears. On a phone nobody sees it, so write the long form in the text at least once.
2. \`dfn\` marks the word that the sentence explains.
3. \`address\` is for contact data. Browsers show it in italics.`, hi: `1. Mouse \`ISRO\` par roko: poora naam dikhega. Phone par ye nahi dikhta, isliye poora naam text mein kam se kam ek baar likho.
2. \`dfn\` us shabd par nishaan hai jise vaakya samjhata hai.
3. \`address\` contact data ke liye hai. Browser ise tirchha dikhata hai.` } },
    { quiz: [{ q: { en: '? Which element adds quotation marks by itself?', hi: 'Kaunsa element quote ke nishaan khud lagata hai?' }, options: ['`<blockquote>`', '`<q>`', '`<cite>`', '`<em>`'], answer: 1, why: { en: '`q` is for short quotations inside a sentence.', hi: '`q` vaakya ke andar chhote quote ke liye hai.' } }, { q: { en: '? What belongs into `<cite>`?', hi: '`<cite>` mein kya aata hai?' }, options: [{ en: 'The name of a person', hi: 'Insaan ka naam' }, { en: 'The name of a book, film or song', hi: 'Kitaab, film ya gaane ka naam' }, { en: 'The quotation', hi: 'Quote' }, { en: 'The web address', hi: 'Web address' }], answer: 1, why: { en: '`cite` names the work.', hi: '`cite` kaam ka naam batata hai.' } }, { q: { en: '? Where does the long form of an abbreviation go?', hi: 'Short form ka poora naam kahan jaata hai?' }, options: [{ en: 'Into `cite`', hi: '`cite` mein' }, { en: 'Into `alt`', hi: '`alt` mein' }, { en: 'Into `title`', hi: '`title` mein' }, { en: 'Into `href`', hi: '`href` mein' }], answer: 2, why: { en: '`<abbr title="…">`', hi: '`<abbr title="…">`' } }] },
    { exercise: { task: { en: 'Write the paragraph `She said see you soon and left.` with `see you soon` as a short quotation.', hi: 'Paragraph `She said see you soon and left.` likho, `see you soon` chhota quote ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>She said \\u003cq>see you soon\\u003c/q> and left.\\u003c/p>");', solution: '<p>She said <q>see you soon</q> and left.</p>' } },
    { exercise: { task: { en: 'The page shows two pairs of quotation marks. Repair it.', hi: 'Page par quote ke do jodi nishaan dikhte hain. Theek karo.' }, starter: '<p>He shouted <q>"Stop!"</q></p>', test: 'return same("\\u003cp>He shouted \\u003cq>Stop!\\u003c/q>\\u003c/p>");', solution: '<p>He shouted <q>Stop!</q></p>' } },
    { exercise: { task: { en: 'Write a block quotation with one paragraph inside: `Water is the first medicine.` The source address is `https://example.com/water`.', hi: 'Block quote likho jisme ek paragraph ho: `Water is the first medicine.` Source ka address `https://example.com/water`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cblockquote cite=\\"https://example.com/water\\">\\n  \\u003cp>Water is the first medicine.\\u003c/p>\\n\\u003c/blockquote>");', solution: `<blockquote cite="https://example.com/water">
  <p>Water is the first medicine.</p>
</blockquote>` } },
    { exercise: { task: { en: 'Write the paragraph `We watched Night Train to Goa twice.` with the film name marked as a work.', hi: 'Paragraph `We watched Night Train to Goa twice.` likho, film ke naam par kaam wala nishaan ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>We watched \\u003ccite>Night Train to Goa\\u003c/cite> twice.\\u003c/p>");', solution: '<p>We watched <cite>Night Train to Goa</cite> twice.</p>' } },
    { exercise: { task: { en: '`GST` stands for `Goods and Services Tax`. Write the paragraph `All prices include GST.` with this explanation.', hi: '`GST` ka poora naam `Goods and Services Tax` hai. Paragraph `All prices include GST.` is explanation ke saath likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>All prices include \\u003cabbr title=\\"Goods and Services Tax\\">GST\\u003c/abbr>.\\u003c/p>");', solution: '<p>All prices include <abbr title="Goods and Services Tax">GST</abbr>.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `A byte is a group of eight bits.` and mark `byte` as the word being explained.', hi: 'Paragraph `A byte is a group of eight bits.` likho aur `byte` ko samjhaya jaane wala shabd banao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>A \\u003cdfn>byte\\u003c/dfn> is a group of eight bits.\\u003c/p>");', solution: '<p>A <dfn>byte</dfn> is a group of eight bits.</p>' } },
    { exercise: { task: { en: 'Write contact data with the right element: `Hotel Anand`, new line, `Station Road, Nashik`.', hi: 'Sahi element mein contact data likho: `Hotel Anand`, nayi line, `Station Road, Nashik`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caddress>Hotel Anand\\u003cbr>Station Road, Nashik\\u003c/address>");', solution: '<address>Hotel Anand<br>Station Road, Nashik</address>' } },
    { exercise: { task: { en: 'Give both short forms their long form: `HTML` is `HyperText Markup Language`, `CSS` is `Cascading Style Sheets`.', hi: 'Dono short forms ko poora naam do: `HTML` `HyperText Markup Language`, `CSS` `Cascading Style Sheets`.' }, starter: '<p>I learn HTML and CSS.</p>', test: 'return same("\\u003cp>I learn \\u003cabbr title=\\"HyperText Markup Language\\">HTML\\u003c/abbr> and \\u003cabbr title=\\"Cascading Style Sheets\\">CSS\\u003c/abbr>.\\u003c/p>");', solution: '<p>I learn <abbr title="HyperText Markup Language">HTML</abbr> and <abbr title="Cascading Style Sheets">CSS</abbr>.</p>' } },
    { exercise: { task: { en: 'This long text is a quotation. Use the element for a block, keep the paragraph inside it.', hi: 'Ye lamba text quote hai. Block wala element lagao, paragraph uske andar rakho.' }, starter: '<p>We came with nothing but a drum, and we left with a hundred friends.</p>', test: 'return same("\\u003cblockquote>\\n  \\u003cp>We came with nothing but a drum, and we left with a hundred friends.\\u003c/p>\\n\\u003c/blockquote>");', solution: `<blockquote>
  <p>We came with nothing but a drum, and we left with a hundred friends.</p>
</blockquote>` } },
    { exercise: { task: { en: 'Write a book tip: `h2` `Book of the month`, a block quotation with the paragraph `Every road begins at a door.`, and the paragraph `From The Open Door by R. Sen` with the title of the book (`The Open Door`) marked.', hi: 'Book tip likho: `h2` `Book of the month`, block quote mein paragraph `Every road begins at a door.`, aur paragraph `From The Open Door by R. Sen` jisme kitaab ka naam (`The Open Door`) marked ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2>Book of the month\\u003c/h2>\\n\\u003cblockquote>\\n  \\u003cp>Every road begins at a door.\\u003c/p>\\n\\u003c/blockquote>\\n\\u003cp>From \\u003ccite>The Open Door\\u003c/cite> by R. Sen\\u003c/p>");', solution: `<h2>Book of the month</h2>
<blockquote>
  <p>Every road begins at a door.</p>
</blockquote>
<p>From <cite>The Open Door</cite> by R. Sen</p>` } },
    { exercise: { task: { en: '`cite` was used for a person. In this sentence only the song `Monsoon Drum` is a work. Repair it.', hi: '`cite` insaan ke naam par lag gaya. Is vaakya mein sirf gaana `Monsoon Drum` kaam hai. Theek karo.' }, starter: '<p><cite>Leela Rao</cite> sings Monsoon Drum.</p>', test: 'return same("\\u003cp>Leela Rao sings \\u003ccite>Monsoon Drum\\u003c/cite>.\\u003c/p>");', solution: '<p>Leela Rao sings <cite>Monsoon Drum</cite>.</p>' } },
    { exercise: { task: { en: 'Write the footer of an article with `address`: `Written by Neha`, a new line, and a mail link `neha@example.com` that opens a mail to this address.', hi: '`address` se article ka footer likho: `Written by Neha`, nayi line, aur mail link `neha@example.com` jo isi address par mail khole.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caddress>\\n  Written by Neha\\u003cbr>\\n  \\u003ca href=\\"mailto:neha@example.com\\">neha@example.com\\u003c/a>\\n\\u003c/address>");', solution: `<address>
  Written by Neha<br>
  <a href="mailto:neha@example.com">neha@example.com</a>
</address>` } },
  ],
};
