export default {
  id: 'paragraphs',
  title: { en: 'Paragraphs, lines and spaces', hi: 'Paragraph, lines aur spaces' },
  blocks: [
    { en: `A paragraph \`<p>\` always starts on a new line, and the browser leaves a gap before and after it. Use one paragraph for one thought.

The browser **ignores extra spaces and line breaks** in your code. Ten spaces look like one. So you can break long lines in your code wherever you like.`, hi: `Paragraph \`<p>\` hamesha nayi line se shuru hota hai, aur browser uske pehle aur baad mein jagah chhodta hai. Ek baat ke liye ek paragraph.

Browser code ke **extra spaces aur Enter ko nahi maanta**. Das space ek jaise dikhte hain. Isliye code mein lambi line kahin bhi tod sakte ho.` },
    { title: { en: 'Spaces and line breaks disappear', hi: 'Spaces aur Enter gayab ho jaate hain' }, code: `<p>
  This     text has
  many spaces      and
  line breaks.
</p>
<p>This text has none.</p>` },
    { how: { en: `1. The first paragraph looks normal: every group of spaces and line breaks became one space.
2. Both paragraphs are shown the same way.`, hi: `1. Pehla paragraph normal dikhta hai: spaces aur Enter ka har group ek space ban gaya.
2. Dono paragraph ek jaise dikhte hain.` } },
    { h: { en: 'A new line: br', hi: 'Nayi line: br' } },
    { en: '`<br>` breaks the line inside a paragraph. Use it only where the line break belongs to the content: in an address or a poem. For a new thought start a new `<p>`.', hi: '`<br>` paragraph ke andar line todta hai. Ise wahin use karo jahan line todna content ka hissa ho: address ya kavita mein. Nayi baat ke liye naya `<p>` shuru karo.' },
    { warn: { en: '`<br><br><br>` to get more space is a bad habit. Space is the job of CSS (`margin`).', hi: 'Zyada jagah ke liye `<br><br><br>` lagana galat aadat hai. Jagah CSS (`margin`) ka kaam hai.' } },
    { h: { en: 'A dividing line: hr', hi: 'Baantne wali line: hr' } },
    { en: '`<hr>` shows a line across the page. It means: here the topic changes.', hi: '`<hr>` page par ek line dikhata hai. Matlab: yahan topic badalta hai.' },
    { h: { en: 'Text exactly as you typed it: pre', hi: 'Jaisa likha waisa hi: pre' } },
    { en: '`<pre>` (preformatted) keeps every space and every line break. It uses a font in which all letters have the same width. It is good for small drawings made of letters, bills and code.', hi: '`<pre>` (preformatted) har space aur har Enter ko waise hi rakhta hai. Isme aisa font hota hai jisme saare akshar barabar chaude hote hain. Ye aksharon se bani drawing, bill aur code ke liye achha hai.' },
    { title: { en: 'A small bill in pre', hi: 'pre mein chhota bill' }, code: `<pre>
Item         Price
Tea             15
Samosa          20
------------------
Total           35
</pre>` },
    { how: { en: `1. The spaces between the words stay, so the numbers stand below each other.
2. In a \`<p>\` all of this would become one long line. Change \`pre\` to \`p\` and see.`, hi: `1. Shabdon ke beech ke space waise hi rehte hain, isliye numbers ek-doosre ke neeche aate hain.
2. \`<p>\` mein ye sab ek lambi line ban jaata. \`pre\` ko \`p\` karke dekho.` } },
    { title: { en: 'A poem two ways', hi: 'Kavita do tareeke se' }, code: `<h2>With br</h2>
<p>The lamp is small,<br>the night is wide,<br>still there is light.</p>
<h2>With pre</h2>
<pre>
The lamp is small,
   the night is wide,
      still there is light.
</pre>` },
    { how: { en: '`br` is enough for simple lines. With `pre` you can also move lines to the right with spaces.', hi: 'Simple lines ke liye `br` kaafi hai. `pre` mein spaces se lines ko right bhi khiska sakte ho.' } },
    { quiz: [{ q: { en: '? How many spaces do you see for `<p>A          B</p>`?', hi: '`<p>A          B</p>` mein kitne space dikhte hain?' }, options: [{ en: 'Ten', hi: 'Das' }, { en: 'One', hi: 'Ek' }, { en: 'None', hi: 'Ek bhi nahi' }, { en: 'It depends on the browser', hi: 'Browser par depend karta hai' }], answer: 1, why: { en: 'Spaces in a row become one.', hi: 'Lagataar spaces ek ban jaate hain.' } }, { q: { en: '? Which tag keeps spaces and line breaks?', hi: 'Kaunsa tag spaces aur line breaks ko rakhta hai?' }, options: ['`<p>`', '`<br>`', '`<pre>`', '`<hr>`'], answer: 2, why: { en: '`pre` shows the text as you typed it.', hi: '`pre` text ko waisa hi dikhata hai jaisa likha hai.' } }, { q: { en: '? When is `<br>` the right choice?', hi: '`<br>` kab sahi hai?' }, options: [{ en: 'To make a big gap between two sections', hi: 'Do hisson ke beech badi jagah ke liye' }, { en: 'In an address', hi: 'Address mein' }, { en: 'Before every heading', hi: 'Har heading se pehle' }, { en: 'Instead of `<p>`', hi: '`<p>` ki jagah' }], answer: 1, why: { en: 'In an address the lines are part of the content.', hi: 'Address mein lines content ka hissa hoti hain.' } }] },
    { exercise: { task: { en: 'Write two paragraphs: `The monsoon starts in June.` and `Farmers wait for it.`', hi: 'Do paragraph likho: `The monsoon starts in June.` aur `Farmers wait for it.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The monsoon starts in June.\\u003c/p>\\n\\u003cp>Farmers wait for it.\\u003c/p>");', solution: `<p>The monsoon starts in June.</p>
<p>Farmers wait for it.</p>` } },
    { exercise: { task: { en: 'This is one long paragraph with two thoughts. Split it: the second paragraph starts with `The new`.', hi: 'Ye do baaton wala ek lamba paragraph hai. Ise do mein baanto: doosra paragraph `The new` se shuru ho.' }, starter: '<p>The old station was built in 1920. The new station opens next year.</p>', test: 'return same("\\u003cp>The old station was built in 1920.\\u003c/p>\\n\\u003cp>The new station opens next year.\\u003c/p>");', solution: `<p>The old station was built in 1920.</p>
<p>The new station opens next year.</p>` } },
    { exercise: { task: { en: 'Write an address in one paragraph with four lines: `Sunrise Bakery`, `Shop 4, MG Road`, `Pune 411001`, `Maharashtra`.', hi: 'Ek paragraph mein chaar lines ka address likho: `Sunrise Bakery`, `Shop 4, MG Road`, `Pune 411001`, `Maharashtra`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Sunrise Bakery\\u003cbr>Shop 4, MG Road\\u003cbr>Pune 411001\\u003cbr>Maharashtra\\u003c/p>");', solution: '<p>Sunrise Bakery<br>Shop 4, MG Road<br>Pune 411001<br>Maharashtra</p>' } },
    { exercise: { task: { en: 'Somebody made space with many `br`. Use two paragraphs instead.', hi: 'Kisi ne kai `br` se jagah banayi. Uski jagah do paragraph use karo.' }, starter: '<p>Our office moved.<br><br><br>Find us in Sector 9.</p>', test: 'return same("\\u003cp>Our office moved.\\u003c/p>\\n\\u003cp>Find us in Sector 9.\\u003c/p>");', solution: `<p>Our office moved.</p>
<p>Find us in Sector 9.</p>` } },
    { exercise: { task: { en: `Write this star triangle in \`pre\`, exactly like this:
one star, then two stars, then three stars, one row below the other.`, hi: `Ye taaron ka triangle \`pre\` mein likho, bilkul aise:
ek taara, phir do taare, phir teen taare, ek ke neeche ek.` }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpre>\\n*\\n**\\n***\\n\\u003c/pre>");', solution: `<pre>
*
**
***
</pre>` } },
    { exercise: { task: { en: 'The timetable lost its columns. Change one tag (opening and closing) so that the spaces stay.', hi: 'Timetable ke columns bigad gaye. Ek tag (opening aur closing) badlo taaki spaces rahein.' }, starter: `<p>
Mon   Maths
Tue   Hindi
Wed   Science
</p>`, test: 'return same("\\u003cpre>\\nMon   Maths\\nTue   Hindi\\nWed   Science\\n\\u003c/pre>");', solution: `<pre>
Mon   Maths
Tue   Hindi
Wed   Science
</pre>` } },
    { exercise: { task: { en: 'Put a dividing line between the two parts, and give each part an `h2`: `Morning` and `Evening`.', hi: 'Dono hisson ke beech baantne wali line lagao, aur har hisse ko `h2` do: `Morning` aur `Evening`.' }, starter: `<p>Yoga at six.</p>
<p>Dance at seven.</p>`, test: 'return same("\\u003ch2>Morning\\u003c/h2>\\n\\u003cp>Yoga at six.\\u003c/p>\\n\\u003chr>\\n\\u003ch2>Evening\\u003c/h2>\\n\\u003cp>Dance at seven.\\u003c/p>");', solution: `<h2>Morning</h2>
<p>Yoga at six.</p>
<hr>
<h2>Evening</h2>
<p>Dance at seven.</p>` } },
    { exercise: { task: { en: 'Write a letter: the paragraph `Dear Nani,`, the paragraph `I will come on Sunday.`, and a last paragraph with two lines `Yours,` and `Tara`.', hi: 'Ek chitthi likho: paragraph `Dear Nani,`, paragraph `I will come on Sunday.`, aur aakhri paragraph do lines ka: `Yours,` aur `Tara`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Dear Nani,\\u003c/p>\\n\\u003cp>I will come on Sunday.\\u003c/p>\\n\\u003cp>Yours,\\u003cbr>Tara\\u003c/p>");', solution: `<p>Dear Nani,</p>
<p>I will come on Sunday.</p>
<p>Yours,<br>Tara</p>` } },
    { exercise: { task: { en: 'Draw any picture with letters and signs in a `pre` with at least four lines.', hi: '`pre` mein aksharon aur nishaanon se koi bhi picture banao, kam se kam chaar lines.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["pre",["js:Math.max(...[...doc.querySelectorAll('pre')].map((e) => e.textContent.trim().split('\\\\n').length)) >= 4","The drawing needs at least four lines.","Drawing mein kam se kam chaar lines chahiye."],"loose"]);`, solution: `<pre>
  /\\_/\\
 ( o.o )
  > ^ <
 /     \\
</pre>` } },
    { exercise: { task: { en: 'Write a train ticket in `pre` with these three lines, each value starting at the same place: `From:  Delhi`, `To:    Goa` and `Seat:  B2` (two, four and two spaces).', hi: '`pre` mein train ticket likho, teen lines, har value ek hi jagah se shuru: `From:  Delhi`, `To:    Goa` aur `Seat:  B2` (do, chaar aur do space).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpre>\\nFrom:  Delhi\\nTo:    Goa\\nSeat:  B2\\n\\u003c/pre>");', solution: `<pre>
From:  Delhi
To:    Goa
Seat:  B2
</pre>` } },
  ],
};
