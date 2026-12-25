export default {
  id: 'entities',
  title: { en: 'Entities: signs with a name', hi: 'Entities: naam wale nishaan' },
  blocks: [
    { en: `Some characters have a job in HTML, and some are missing on your keyboard. For both there are **entities**. An entity starts with \`&\` and ends with \`;\`.

| Sign | Name | Number | |
|---|---|---|---|
| \`<\` | \`&lt;\` | \`&#60;\` | less than |
| \`>\` | \`&gt;\` | \`&#62;\` | greater than |
| \`&\` | \`&amp;\` | \`&#38;\` | and |
| \`"\` | \`&quot;\` | \`&#34;\` | double quote |
| (space) | \`&nbsp;\` | \`&#160;\` | space that never breaks |
| © | \`&copy;\` | \`&#169;\` | copyright |
| ® | \`&reg;\` | \`&#174;\` | registered |
| ™ | \`&trade;\` | \`&#8482;\` | trademark |
| € | \`&euro;\` | \`&#8364;\` | euro |
| ₹ | | \`&#8377;\` | rupee |

\`&lt;\` and \`&amp;\` you really need. All others you can also type or paste directly, if the page has \`charset="utf-8"\`.`, hi: `Kuch characters ka HTML mein kaam hai, aur kuch keyboard par nahi hote. Dono ke liye **entities** hain. Entity \`&\` se shuru aur \`;\` par khatam hoti hai.

| Nishaan | Naam | Number | |
|---|---|---|---|
| \`<\` | \`&lt;\` | \`&#60;\` | less than |
| \`>\` | \`&gt;\` | \`&#62;\` | greater than |
| \`&\` | \`&amp;\` | \`&#38;\` | aur |
| \`"\` | \`&quot;\` | \`&#34;\` | double quote |
| (space) | \`&nbsp;\` | \`&#160;\` | space jo kabhi nahi tootta |
| © | \`&copy;\` | \`&#169;\` | copyright |
| ® | \`&reg;\` | \`&#174;\` | registered |
| ™ | \`&trade;\` | \`&#8482;\` | trademark |
| € | \`&euro;\` | \`&#8364;\` | euro |
| ₹ | | \`&#8377;\` | rupaya |

\`&lt;\` aur \`&amp;\` sach mein zaroori hain. Baaki sab seedha likh ya paste bhi kar sakte ho, agar page mein \`charset="utf-8"\` ho.` },
    { title: { en: 'Entities on a page', hi: 'Page par entities' }, code: `<p>Tom &amp; Jerry's Bakery</p>
<p>&copy; 2026 Kala Studio</p>
<p>Mango shake &#8377;60</p>
<p>7 &times; 8 = 56, 9 &divide; 3 = 3</p>
<p>Room&nbsp;12, 5&nbsp;km from here</p>` },
    { how: { en: `1. \`&amp;\` is the sign \`&\` itself.
2. \`&#8377;\` uses the number of the rupee sign.
3. \`&times;\` and \`&divide;\` are the maths signs.
4. \`&nbsp;\` keeps \`Room\` and \`12\` on the same line, even on a small phone.`, hi: `1. \`&amp;\` khud \`&\` nishaan hai.
2. \`&#8377;\` rupaye ke nishaan ka number use karta hai.
3. \`&times;\` aur \`&divide;\` maths ke nishaan hain.
4. \`&nbsp;\` \`Room\` aur \`12\` ko ek hi line par rakhta hai, chhote phone par bhi.` } },
    { warn: { en: `Names are case-sensitive: \`&Copy;\` does not work, and don't forget the \`;\`. Also don't build big gaps from many \`&nbsp;\`: that is a job for CSS.`, hi: 'Naamon mein chhote-bade akshar ka farq hai: `&Copy;` nahi chalega, aur `;` mat bhoolo. Bahut saare `&nbsp;` se badi jagah mat banao: ye CSS ka kaam hai.' } },
    { en: 'Every character has a number in **Unicode**. You can write it in decimal (`&#8377;`) or, with an `x`, in hexadecimal (`&#x20B9;`). Both show ₹.', hi: 'Har character ka **Unicode** mein number hota hai. Ise decimal (`&#8377;`) mein ya `x` ke saath hexadecimal (`&#x20B9;`) mein likh sakte ho. Dono ₹ dikhate hain.' },
    { quiz: [{ q: { en: '? What does `&amp;` show?', hi: '`&amp;` kya dikhata hai?' }, options: ['`&`', '`@`', '`and`', '`+`'], answer: 0, why: { en: '`amp` stands for ampersand, the name of the sign.', hi: '`amp` ampersand se aaya hai, is nishaan ka naam.' } }, { q: { en: '? What is special about `&nbsp;`?', hi: '`&nbsp;` mein khaas kya hai?' }, options: [{ en: 'It is invisible', hi: 'Woh dikhta nahi' }, { en: 'The line never breaks there', hi: 'Wahan line kabhi nahi tootti' }, { en: 'It is wider', hi: 'Woh chauda hai' }, { en: 'It starts a new line', hi: 'Nayi line shuru karta hai' }], answer: 1, why: { en: 'nbsp = non-breaking space.', hi: 'nbsp = non-breaking space.' } }, { q: { en: '? Which one is written correctly?', hi: 'Kaunsa sahi likha hai?' }, options: ['`&copy`', '`&COPY;;`', '`&copy;`', '`copy;`'], answer: 2, why: { en: '`&`, the name in small letters, `;`.', hi: '`&`, chhote aksharon mein naam, `;`.' } }] },
    { exercise: { task: { en: 'Write the paragraph `Salt & Pepper` with an entity for the sign.', hi: 'Paragraph `Salt & Pepper` likho, nishaan ke liye entity.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Salt &amp; Pepper\\u003c/p>") && ck([["src:/&amp;/","Write &amp; for the sign.","Nishaan ke liye &amp; likho."]]);', solution: '<p>Salt &amp; Pepper</p>' } },
    { exercise: { task: { en: 'Write the paragraph `© 2026 Ragini Arts` with the entity name for the copyright sign.', hi: 'Paragraph `© 2026 Ragini Arts` likho, copyright ke liye entity ka naam.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>&copy; 2026 Ragini Arts\\u003c/p>") && ck([["src:/&copy;/","Use the name &copy;","&copy; naam use karo"]]);', solution: '<p>&copy; 2026 Ragini Arts</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Notebook ₹45` with the entity number `8377` for the rupee sign.', hi: 'Paragraph `Notebook ₹45` likho, rupaye ke liye entity number `8377`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Notebook &#8377;45\\u003c/p>") && ck([["src:/&#(8377|x20b9);/i","Write &#8377;","&#8377; likho"]]);', solution: '<p>Notebook &#8377;45</p>' } },
    { exercise: { task: { en: 'Write the paragraph `If a < b, then b > a.` with entities.', hi: 'Paragraph `If a < b, then b > a.` entities se likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>If a &lt; b, then b &gt; a.\\u003c/p>") && ck([["src:/&lt;/","Write &lt; for the first sign.","Pehle nishaan ke liye &lt; likho."],["src:/&gt;/","Write &gt; for the second sign.","Doosre nishaan ke liye &gt; likho."]]);', solution: '<p>If a &lt; b, then b &gt; a.</p>' } },
    { exercise: { task: { en: 'Keep `Platform` and `9` together with a non-breaking space in the paragraph `Go to Platform 9 now.`', hi: 'Paragraph `Go to Platform 9 now.` mein `Platform` aur `9` ko non-breaking space se saath rakho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Go to Platform&nbsp;9 now.\\u003c/p>") && ck([["src:/Platform&(nbsp|#160|#xa0);9/i","Write Platform&nbsp;9","Platform&nbsp;9 likho"]]);', solution: '<p>Go to Platform&nbsp;9 now.</p>' } },
    { exercise: { task: { en: 'The semicolons are missing or the names are wrong. Repair the three entities: copyright, and, euro.', hi: 'Semicolon nahi hain ya naam galat hain. Teeno entities theek karo: copyright, and, euro.' }, starter: '<p>&Copy; 2026 Cloth &AMp Co, from &Euro;5</p>', test: 'return same("\\u003cp>&copy; 2026 Cloth &amp; Co, from &euro;5\\u003c/p>") && ck([["src:/&copy;[\\\\s\\\\S]*&amp;[\\\\s\\\\S]*&euro;/","The names are &copy; &amp; and &euro;","Naam hain &copy; &amp; aur &euro;"]]);', solution: '<p>&copy; 2026 Cloth &amp; Co, from &euro;5</p>' } },
    { exercise: { task: { en: 'Write the paragraph `12 × 4 = 48` with an entity for the sign.', hi: 'Paragraph `12 × 4 = 48` likho, nishaan ke liye entity.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>12 &times; 4 = 48\\u003c/p>") && ck([["src:/&(times|#215|#xd7);/i","Write &times;","&times; likho"]]);', solution: '<p>12 &times; 4 = 48</p>' } },
    { exercise: { task: { en: 'Somebody made a gap with `&nbsp;`. Make a normal sentence with one normal space.', hi: 'Kisi ne `&nbsp;` se jagah banayi. Ek normal space wala vaakya banao.' }, starter: '<p>Buy&nbsp;&nbsp;&nbsp;&nbsp;now</p>', test: 'return same("\\u003cp>Buy now\\u003c/p>") && ck([["!src:/&nbsp;/","There is still a &nbsp;","Abhi bhi &nbsp; hai"]]);', solution: '<p>Buy now</p>' } },
    { exercise: { task: { en: 'Show the entity itself on the page: the paragraph should read `Write &copy; for ©`.', hi: 'Entity ko hi page par dikhao: paragraph mein `Write &copy; for ©` dikhna chahiye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Write &amp;copy; for &copy;\\u003c/p>");', solution: '<p>Write &amp;copy; for &copy;</p>', hint: { en: 'To show the sign `&`, write `&amp;`.', hi: '`&` dikhane ke liye `&amp;` likho.' } } },
    { exercise: { task: { en: 'Write the title attribute with double quotes in it, using entities: the paragraph `Virat` has the title `The "King"`.', hi: 'Title attribute mein entities se double quotes likho: paragraph `Virat` ka title `The "King"` hai.' }, starter: `<!-- Write your HTML here -->
`, test: `return same("\\u003cp title=\\"The &quot;King&quot;\\">Virat\\u003c/p>") && ck([["src:/title=[\\"'][^>]*&quot;/","Use &quot; inside title=\\"…\\"","title=\\"…\\" ke andar &quot; use karo"]]);`, solution: '<p title="The &quot;King&quot;">Virat</p>' } },
  ],
};
