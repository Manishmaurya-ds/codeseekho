export default {
  id: 'symbols-emojis',
  title: { en: 'Symbols, emojis and character sets', hi: 'Symbols, emojis aur character sets' },
  blocks: [
    { en: `Computers store only numbers. A **character set** says which number is which letter. Today there is one set for the whole world: **Unicode**, stored as **UTF-8**. It knows more than 150,000 characters: अ, ñ, 中, ₹, ✓ and 😀.

That is why \`<meta charset="utf-8">\` must stand in the first lines of the head. Before UTF-8 there were many small sets (ASCII with 128 characters, Windows-1252, ISO-8859-1), and pages often showed the wrong signs.`, hi: `Computer sirf numbers rakhta hai. **Character set** batata hai kaunsa number kaunsa akshar hai. Aaj poori duniya ke liye ek hi set hai: **Unicode**, jo **UTF-8** mein rakha jaata hai. Isme 150,000 se zyada characters hain: अ, ñ, 中, ₹, ✓ aur 😀.

Isliye \`<meta charset="utf-8">\` head ki pehli lines mein hona chahiye. UTF-8 se pehle bahut chhote sets the (ASCII mein 128 characters, Windows-1252, ISO-8859-1), aur pages par aksar galat nishaan dikhte the.` },
    { title: { en: 'Useful symbols', hi: 'Kaam ke symbols' }, code: `<p>Arrows: &larr; &uarr; &rarr; &darr; &#10132;</p>
<p>Maths: &radic; &infin; &ne; &le; &ge; &pi; &sum;</p>
<p>Signs: &check; &cross; &star; &hearts; &phone; &#9993;</p>
<p>Greek: &alpha; &beta; &gamma; &Omega;</p>
<p>Punctuation: &ndash; &mdash; &hellip; &ldquo;Hello&rdquo;</p>` },
    { how: { en: 'You can also paste the signs themselves: `<p>→ ✓ ★</p>` gives the same. Names are easier to read in code, numbers work for every character.', hi: 'Nishaan seedha paste bhi kar sakte ho: `<p>→ ✓ ★</p>` wahi dikhata hai. Naam code mein padhna aasaan, number har character ke liye chalta hai.' } },
    { h: { en: 'Emojis', hi: 'Emojis' } },
    { en: 'Emojis are characters too, not pictures. So you can make them big with CSS and put them anywhere where text may stand, even into the title.', hi: 'Emoji bhi characters hain, pictures nahi. Isliye CSS se bada kar sakte ho aur jahan text aata hai wahan rakh sakte ho, title mein bhi.' },
    { title: { en: 'Emojis as text and as numbers', hi: 'Emoji text aur number ki tarah' }, code: `<p>😀 &#128512; &#x1F600;</p>
<p style="font-size: 48px">🪔 🎉 🥭</p>
<p>Weather: <span role="img" aria-label="sunny">☀️</span></p>` },
    { how: { en: `1. The same smiley three times: typed, decimal, hexadecimal.
2. \`font-size\` makes emojis big, exactly like letters.
3. If an emoji carries information, give it a name for people who can't see it: \`role="img"\` and \`aria-label\`.`, hi: `1. Ek hi smiley teen baar: likha hua, decimal, hexadecimal.
2. \`font-size\` emoji ko bada karta hai, bilkul aksharon ki tarah.
3. Agar emoji jaankari deta hai, toh na dekh paane walon ke liye naam do: \`role="img"\` aur \`aria-label\`.` } },
    { tip: { en: 'On Windows press **Win + .** for the emoji list, on a Mac **Ctrl + Cmd + Space**. On a phone just use the emoji keyboard.', hi: 'Windows par emoji list ke liye **Win + .** dabao, Mac par **Ctrl + Cmd + Space**. Phone par emoji keyboard use karo.' } },
    { quiz: [{ q: { en: '? What is UTF-8?', hi: 'UTF-8 kya hai?' }, options: [{ en: 'A font', hi: 'Ek font' }, { en: 'A way to store all characters of the world', hi: 'Duniya ke saare characters rakhne ka tareeka' }, { en: 'A picture format', hi: 'Picture ka format' }, { en: 'A browser', hi: 'Ek browser' }], answer: 1, why: { en: 'It stores the Unicode numbers as bytes.', hi: 'Ye Unicode numbers ko bytes mein rakhta hai.' } }, { q: { en: '? Your Hindi page shows signs like `à¤¨`. What is missing?', hi: 'Hindi page par `à¤¨` jaise nishaan dikhte hain. Kya nahi hai?' }, options: ['`<title>`', '`lang="hi"`', '`<meta charset="utf-8">`', '`alt`'], answer: 2, why: { en: 'The browser guessed the wrong character set.', hi: 'Browser ne galat character set ka andaza lagaya.' } }, { q: { en: '? What is an emoji for the browser?', hi: 'Browser ke liye emoji kya hai?' }, options: [{ en: 'A small picture file', hi: 'Chhoti picture file' }, { en: 'A character like any letter', hi: 'Kisi bhi akshar jaisa character' }, { en: 'A script', hi: 'Script' }, { en: 'An error', hi: 'Error' }], answer: 1, why: { en: 'So it grows with `font-size`.', hi: 'Isliye woh `font-size` se bada hota hai.' } }] },
    { exercise: { task: { en: 'Write the paragraph `Home → Shop → Shoes` with the entity name for the arrow.', hi: 'Paragraph `Home → Shop → Shoes` likho, arrow ke liye entity ka naam.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Home &rarr; Shop &rarr; Shoes\\u003c/p>") && ck([["src:/&(rarr|#8594|#x2192);/i","Write &rarr;","&rarr; likho"]]);', solution: '<p>Home &rarr; Shop &rarr; Shoes</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Homework ✓` with an entity for the tick (`&check;`).', hi: 'Paragraph `Homework ✓` likho, tick ke liye entity (`&check;`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Homework &check;\\u003c/p>") && ck([["src:/&(check|checkmark|#10003|#x2713);/i","Write &check;","&check; likho"]]);', solution: '<p>Homework &check;</p>' } },
    { exercise: { task: { en: 'Show a birthday cake emoji 🎂 in an `h1` with the text `Happy birthday 🎂`. Type or paste it.', hi: '`h1` mein `Happy birthday 🎂` likho. Emoji type ya paste karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>Happy birthday 🎂\\u003c/h1>");', solution: '<h1>Happy birthday 🎂</h1>' } },
    { exercise: { task: { en: 'Show the rocket emoji in a paragraph with its decimal number `128640`.', hi: 'Paragraph mein rocket emoji uske decimal number `128640` se dikhao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>&#128640;\\u003c/p>") && ck([["src:/&#(128640|x1f680);/i","Write &#128640;","&#128640; likho"]]);', solution: '<p>&#128640;</p>' } },
    { exercise: { task: { en: 'Hindi letters look broken. Add the right line to the head.', hi: 'Hindi akshar toote hue dikhte hain. Head mein sahi line jodo.' }, starter: `<!DOCTYPE html>
<html lang="hi">
<head>
  <title>खाना</title>
</head>
<body>
  <h1>दाल और चावल</h1>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"hi\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>खाना\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>दाल और चावल\\u003c/h1>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8">
  <title>खाना</title>
</head>
<body>
  <h1>दाल और चावल</h1>
</body>
</html>` } },
    { exercise: { task: { en: 'Make the emoji line four times bigger: give the paragraph `🌧️ ☔ 🍵` the style `font-size: 64px`.', hi: 'Emoji wali line badi karo: paragraph `🌧️ ☔ 🍵` ko style `font-size: 64px` do.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"font-size: 64px\\">🌧️ ☔ 🍵\\u003c/p>");', solution: '<p style="font-size: 64px">🌧️ ☔ 🍵</p>' } },
    { exercise: { task: { en: 'Write a rating of 4 of 5 stars in a paragraph: four `★` and one `☆`, without spaces.', hi: 'Paragraph mein 5 mein se 4 stars ki rating likho: chaar `★` aur ek `☆`, bina space.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>★★★★☆\\u003c/p>");', solution: '<p>★★★★☆</p>' } },
    { exercise: { task: { en: 'The traffic light tells us something. Give the emoji a name: put `🟢` in a `span` with `role="img"` and `aria-label="open"`, after the text `Shop: ` in a paragraph.', hi: 'Batti kuch batati hai. Emoji ko naam do: paragraph mein `Shop: ` ke baad `🟢` ko `role="img"` aur `aria-label="open"` wale `span` mein daalo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Shop: \\u003cspan role=\\"img\\" aria-label=\\"open\\">🟢\\u003c/span>\\u003c/p>");', solution: '<p>Shop: <span role="img" aria-label="open">🟢</span></p>' } },
    { exercise: { task: { en: 'Write the paragraph `2 ≠ 3, 5 ≥ 5, √49 = 7` with entity names (`&ne;`, `&ge;`, `&radic;`).', hi: 'Paragraph `2 ≠ 3, 5 ≥ 5, √49 = 7` entity naamon se likho (`&ne;`, `&ge;`, `&radic;`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>2 &ne; 3, 5 &ge; 5, &radic;49 = 7\\u003c/p>") && ck([["src:/&ne;[\\\\s\\\\S]*&ge;[\\\\s\\\\S]*&radic;/","Use the names &ne; &ge; &radic;","&ne; &ge; &radic; naam use karo"]]);', solution: '<p>2 &ne; 3, 5 &ge; 5, &radic;49 = 7</p>' } },
    { exercise: { task: { en: 'Write a menu with an emoji in front of each line, three paragraphs: `🥭 Mango`, `🍌 Banana`, `🍇 Grapes`.', hi: 'Har line ke aage emoji wala menu likho, teen paragraph: `🥭 Mango`, `🍌 Banana`, `🍇 Grapes`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>🥭 Mango\\u003c/p>\\n\\u003cp>🍌 Banana\\u003c/p>\\n\\u003cp>🍇 Grapes\\u003c/p>");', solution: `<p>🥭 Mango</p>
<p>🍌 Banana</p>
<p>🍇 Grapes</p>` } },
  ],
};
