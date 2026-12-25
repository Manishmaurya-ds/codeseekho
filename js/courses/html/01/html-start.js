export default {
  id: 'html-start',
  title: { en: 'What is HTML?', hi: 'HTML kya hai?' },
  blocks: [
    { en: `**HTML** is the language that tells a browser what is on a page: this is a heading, this is a paragraph, this is a picture. Every website you have ever opened, from a news site to an online shop, is made of HTML.

HTML stands for **HyperText Markup Language**.

- **HyperText**: text with links, so you can jump from page to page.
- **Markup**: you mark each piece of text to say what it is.
- **Language**: it has fixed words and rules, but it is much easier than a programming language. There are no loops and no conditions here.`, hi: `**HTML** woh bhasha hai jo browser ko batati hai ki page par kya hai: ye heading hai, ye paragraph hai, ye picture hai. Jitni bhi websites tumne kholi hain, news site ho ya online shop, sab HTML se bani hain.

HTML ka poora naam **HyperText Markup Language** hai.

- **HyperText**: links wala text, jisse tum ek page se doosre page par ja sakte ho.
- **Markup**: tum text ke har hisse par nishaan lagate ho ki woh kya hai.
- **Language**: iske fixed shabd aur niyam hain, par ye programming language se bahut aasaan hai. Yahan na loop hai na condition.` },
    { h: { en: 'Three languages build a website', hi: 'Website teen bhashaon se banti hai' } },
    { en: `| Language | Its job | Think of a house |
|---|---|---|
| **HTML** | What is there: text, pictures, buttons | Walls, doors and rooms |
| **CSS** | How it looks: colours, sizes, layout | Paint and furniture |
| **JavaScript** | What it does when you click | Electricity and switches |

You learn HTML first, because CSS and JavaScript need something to work on.`, hi: `| Bhasha | Kaam | Ghar se samjho |
|---|---|---|
| **HTML** | Kya hai: text, pictures, buttons | Deewar, darwaze aur kamre |
| **CSS** | Kaisa dikhta hai: rang, size, layout | Paint aur furniture |
| **JavaScript** | Click karne par kya hota hai | Bijli aur switch |

HTML pehle seekhte hain, kyunki CSS aur JavaScript ko kaam karne ke liye kuch chahiye.` },
    { h: { en: 'Tags', hi: 'Tags' } },
    { en: 'You mark text with **tags**. A tag is a short word between `<` and `>`. Most tags come in pairs: an **opening tag** `<p>` and a **closing tag** `</p>` with a slash. What stands between them is the **content**.', hi: 'Text par nishaan **tags** se lagate hain. Tag ek chhota shabd hota hai `<` aur `>` ke beech. Zyadatar tags jodi mein aate hain: **opening tag** `<p>` aur slash wala **closing tag** `</p>`. Unke beech jo hai woh **content** hai.' },
    { title: { en: 'A heading and two paragraphs', hi: 'Ek heading aur do paragraph' }, code: `<h1>Good morning</h1>
<p>This is my first web page.</p>
<p>I am learning HTML.</p>` },
    { how: { en: `1. \`<h1>\` starts a big heading. \`Good morning\` is its content. \`</h1>\` ends the heading.
2. \`<p>\` starts a paragraph and \`</p>\` ends it.
3. The next \`<p>\` starts a new paragraph, so the browser begins a new line with a gap.`, hi: `1. \`<h1>\` se badi heading shuru hoti hai. \`Good morning\` uska content hai. \`</h1>\` par heading khatam.
2. \`<p>\` se paragraph shuru aur \`</p>\` par khatam.
3. Agla \`<p>\` naya paragraph shuru karta hai, isliye browser thodi jagah chhodkar nayi line se likhta hai.` } },
    { tip: { en: 'The tags themselves never appear on the page. If you can see `<p>` on the page, a `<` or `>` is missing or wrong.', hi: 'Tags khud page par kabhi nahi dikhte. Agar page par `<p>` dikh raha hai, toh koi `<` ya `>` galat ya gayab hai.' } },
    { title: { en: 'The same text without tags and with tags', hi: 'Wahi text bina tags ke aur tags ke saath' }, code: `Tea shop
Open from 7 to 9
Ginger tea 15 rupees

<h2>Tea shop</h2>
<p>Open from 7 to 9</p>
<p>Ginger tea 15 rupees</p>` },
    { how: { en: `1. The first three lines have no tags. The browser puts them all in one row, because it does not care about your line breaks.
2. In the second part every piece says what it is, so every piece gets its own place.`, hi: `1. Pehli teen lines mein tags nahi hain. Browser unhe ek hi line mein rakh deta hai, kyunki use tumhare Enter se matlab nahi.
2. Doosre hisse mein har tukda batata hai ki woh kya hai, isliye har ek ko apni jagah milti hai.` } },
    { h: { en: 'What the browser does', hi: 'Browser kya karta hai' } },
    { en: `1. You write HTML in a file that ends in \`.html\`.
2. You open the file in a browser such as Chrome, Firefox, Edge or Safari.
3. The browser reads the file from top to bottom, uses the tags and paints the page.

The browser never shows an error message for wrong HTML. It guesses what you meant. That is friendly, but it hides mistakes, so on this site the checker tells you exactly what is wrong.`, hi: `1. Tum \`.html\` par khatam hone wali file mein HTML likhte ho.
2. File ko Chrome, Firefox, Edge ya Safari jaise browser mein kholte ho.
3. Browser file ko upar se neeche padhta hai, tags ka use karta hai aur page bana deta hai.

Galat HTML par browser kabhi error nahi dikhata. Woh andaza lagata hai ki tum kya chahte the. Ye achha hai, par galtiyan chhup jaati hain. Isliye is site par checker batata hai ki exactly kya galat hai.` },
    { quiz: [{ q: { en: '? What does HTML describe?', hi: 'HTML kya batata hai?' }, options: [{ en: 'The speed of a website', hi: 'Website ki speed' }, { en: 'What is on a page', hi: 'Page par kya hai' }, { en: 'What happens in a database', hi: 'Database mein kya hota hai' }, { en: 'The price of a website', hi: 'Website ka daam' }], answer: 1, why: { en: 'HTML names the parts of a page: headings, paragraphs, pictures and so on.', hi: 'HTML page ke hisson ko naam deta hai: heading, paragraph, picture waghera.' } }, { q: { en: '? Which one is a closing tag?', hi: 'Closing tag kaunsa hai?' }, options: ['`<p>`', '`</p>`', '`<p/`', '`(p)`'], answer: 1, why: { en: 'A closing tag has a slash right after `<`.', hi: 'Closing tag mein `<` ke turant baad slash hota hai.' } }, { q: { en: '? Which language changes colours and sizes?', hi: 'Rang aur size kaunsi bhasha badalti hai?' }, options: ['HTML', 'CSS', 'SQL', 'Python'], answer: 1, why: { en: 'CSS is for looks. HTML only says what is there.', hi: 'CSS dikhawat ke liye hai. HTML sirf batata hai ki kya hai.' } }, { q: { en: '? You press Enter five times between two words in HTML, without tags. What do you see?', hi: 'HTML mein do shabdon ke beech paanch baar Enter dabaya, bina tags ke. Kya dikhega?' }, options: [{ en: 'Five empty lines', hi: 'Paanch khaali lines' }, { en: 'An error', hi: 'Error' }, { en: 'The two words with one space between them', hi: 'Dono shabd, beech mein ek space' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 2, why: { en: 'The browser turns any number of spaces and line breaks into one space.', hi: 'Browser kitne bhi space aur Enter ho, unhe ek space bana deta hai.' } }] },
    { exercise: { task: { en: 'Write a big heading with the text `Hello India`. Use the tag `h1`.', hi: '`Hello India` text ki ek badi heading likho. `h1` tag use karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>Hello India\\u003c/h1>");', solution: '<h1>Hello India</h1>', hint: { en: 'Opening tag, then the text, then the closing tag with a slash.', hi: 'Pehle opening tag, phir text, phir slash wala closing tag.' } } },
    { exercise: { task: { en: 'Write one paragraph with the text `I drink tea every morning.`', hi: '`I drink tea every morning.` text ka ek paragraph likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>I drink tea every morning.\\u003c/p>");', solution: '<p>I drink tea every morning.</p>' } },
    { exercise: { task: { en: 'Write a heading `My city` (`h1`) and below it a paragraph `I live in Jaipur.`', hi: '`My city` heading (`h1`) likho aur uske neeche `I live in Jaipur.` ka paragraph.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>My city\\u003c/h1>\\n\\u003cp>I live in Jaipur.\\u003c/p>");', solution: `<h1>My city</h1>
<p>I live in Jaipur.</p>` } },
    { exercise: { task: { en: 'Write three paragraphs: `Breakfast`, `Lunch` and `Dinner`.', hi: 'Teen paragraph likho: `Breakfast`, `Lunch` aur `Dinner`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Breakfast\\u003c/p>\\n\\u003cp>Lunch\\u003c/p>\\n\\u003cp>Dinner\\u003c/p>");', solution: `<p>Breakfast</p>
<p>Lunch</p>
<p>Dinner</p>` } },
    { exercise: { task: { en: 'These two lines appear in one row on the page. Put each line in its own paragraph.', hi: 'Ye do lines page par ek hi line mein dikhti hain. Har line ko apne paragraph mein daalo.' }, starter: `The bus leaves at 8.
Please come on time.`, test: 'return same("\\u003cp>The bus leaves at 8.\\u003c/p>\\n\\u003cp>Please come on time.\\u003c/p>");', solution: `<p>The bus leaves at 8.</p>
<p>Please come on time.</p>` } },
    { exercise: { task: { en: 'The closing tag of the heading is missing. Repair the code.', hi: 'Heading ka closing tag nahi hai. Code theek karo.' }, starter: `<h1>Notice board
<p>School is closed on Monday.</p>`, test: 'return same("\\u003ch1>Notice board\\u003c/h1>\\n\\u003cp>School is closed on Monday.\\u003c/p>");', solution: `<h1>Notice board</h1>
<p>School is closed on Monday.</p>` } },
    { exercise: { task: { en: 'Both closing tags are wrong: the slash is missing. Repair them.', hi: 'Dono closing tags galat hain: slash nahi hai. Theek karo.' }, starter: `<h1>Cricket<h1>
<p>India won the match.<p>`, test: 'return same("\\u003ch1>Cricket\\u003c/h1>\\n\\u003cp>India won the match.\\u003c/p>");', solution: `<h1>Cricket</h1>
<p>India won the match.</p>` } },
    { exercise: { task: { en: 'Change the heading to `Samosa Corner` and the paragraph to `Hot samosas, 20 rupees a plate.`', hi: 'Heading ko `Samosa Corner` aur paragraph ko `Hot samosas, 20 rupees a plate.` karo.' }, starter: `<h1>Old shop</h1>
<p>Nothing here.</p>`, test: 'return same("\\u003ch1>Samosa Corner\\u003c/h1>\\n\\u003cp>Hot samosas, 20 rupees a plate.\\u003c/p>");', solution: `<h1>Samosa Corner</h1>
<p>Hot samosas, 20 rupees a plate.</p>` } },
    { exercise: { task: { en: 'Write a page about a friend: a heading `h1` with any name, and at least two paragraphs with anything you like.', hi: 'Ek dost ke baare mein page likho: `h1` heading mein koi bhi naam, aur kam se kam do paragraph, jo mann kare likho.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["h1*1","p*2+",["js:[doc.querySelector('h1'), ...doc.querySelectorAll('p')].every((e) => e.textContent.trim().length > 1)","Write a text in the heading and in every paragraph.","Heading aur har paragraph mein text likho."]]);`, solution: `<h1>Kabir</h1>
<p>Kabir lives next door.</p>
<p>He plays the tabla.</p>` } },
    { exercise: { task: { en: 'A smaller heading uses the tag `h2`. Write `h1` `Library`, then `h2` `Timings`, then a paragraph `Open 9 to 6.`', hi: 'Chhoti heading `h2` tag se banti hai. `h1` `Library` likho, phir `h2` `Timings`, phir paragraph `Open 9 to 6.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>Library\\u003c/h1>\\n\\u003ch2>Timings\\u003c/h2>\\n\\u003cp>Open 9 to 6.\\u003c/p>");', solution: `<h1>Library</h1>
<h2>Timings</h2>
<p>Open 9 to 6.</p>` } },
    { exercise: { task: { en: 'This text should be a page: `Train news` is the main heading, `Delays` is a smaller heading (`h2`), the last line is a paragraph. Add the tags.', hi: 'Is text ko page banao: `Train news` main heading hai, `Delays` chhoti heading (`h2`) hai, aakhri line paragraph hai. Tags lagao.' }, starter: `Train news
Delays
The Mumbai train is 20 minutes late.`, test: 'return same("\\u003ch1>Train news\\u003c/h1>\\n\\u003ch2>Delays\\u003c/h2>\\n\\u003cp>The Mumbai train is 20 minutes late.\\u003c/p>");', solution: `<h1>Train news</h1>
<h2>Delays</h2>
<p>The Mumbai train is 20 minutes late.</p>` } },
  ],
};
