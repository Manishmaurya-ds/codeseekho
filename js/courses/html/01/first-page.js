export default {
  id: 'first-page',
  title: { en: 'Your first complete page', hi: 'Tumhara pehla poora page' },
  blocks: [
    { en: 'A real HTML file has a fixed frame around the content. You write this frame in every page, so learn it once and then copy it.', hi: 'Asli HTML file mein content ke aas-paas ek fixed dhaancha hota hai. Ye dhaancha har page mein likhte hain, isliye ek baar seekho aur phir copy karo.' },
    { title: { en: 'The frame of every page', hi: 'Har page ka dhaancha' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My first page</title>
</head>
<body>
  <h1>Welcome</h1>
  <p>Everything you see on the page stands in the body.</p>
</body>
</html>` },
    { how: { en: `1. \`<!DOCTYPE html>\` tells the browser: this is modern HTML. It is always the first line.
2. \`<html lang="en">\` holds the whole page. \`lang\` says the language of the text: \`en\` for English, \`hi\` for Hindi.
3. \`<head>\` holds information **about** the page. Visitors don't see it on the page.
4. \`<meta charset="utf-8">\` makes all letters and signs work: अ, ₹, é, 😀.
5. \`<meta name="viewport" …>\` makes the page fit a phone screen.
6. \`<title>\` is the name in the browser tab. Look at the tab above the result.
7. \`<body>\` holds everything that visitors see.
8. \`</body>\` and \`</html>\` close the two big boxes.`, hi: `1. \`<!DOCTYPE html>\` browser ko batata hai: ye modern HTML hai. Ye hamesha pehli line hoti hai.
2. \`<html lang="en">\` mein poora page hota hai. \`lang\` text ki bhasha batata hai: English ke liye \`en\`, Hindi ke liye \`hi\`.
3. \`<head>\` mein page **ke baare mein** jaankari hoti hai. Visitors ko ye page par nahi dikhti.
4. \`<meta charset="utf-8">\` se saare akshar aur nishaan sahi dikhte hain: अ, ₹, é, 😀.
5. \`<meta name="viewport" …>\` page ko phone ki screen par fit karta hai.
6. \`<title>\` browser tab ka naam hai. Result ke upar wala tab dekho.
7. \`<body>\` mein woh sab hai jo visitors dekhte hain.
8. \`</body>\` aur \`</html>\` dono bade dabbe band karte hain.` } },
    { en: `A picture of the boxes:

- \`html\`
  - \`head\`: title, charset, viewport
  - \`body\`: headings, paragraphs, pictures and everything else you see

Lines inside a box start with two spaces. This is called **indentation**. The browser does not need it, but people read the code much faster.`, hi: `Dabbon ko aise samjho:

- \`html\`
  - \`head\`: title, charset, viewport
  - \`body\`: headings, paragraphs, pictures aur baaki sab jo dikhta hai

Dabbe ke andar ki lines do space se shuru hoti hain. Ise **indentation** kehte hain. Browser ko iski zaroorat nahi, par insaan code jaldi padh paata hai.` },
    { h: { en: 'Make a page on your own computer', hi: 'Apne computer par page banao' } },
    { en: `You can write HTML in any text editor. Beginners can start with Notepad (Windows) or TextEdit (Mac). Most developers use **Visual Studio Code**, which is free and colours the tags.

1. Make a folder, for example \`my-site\`.
2. Open your editor, type the page above and save it in the folder as \`index.html\`.
3. Double-click the file. It opens in your browser.
4. Change something, save, and press **F5** in the browser to load the page again.

On a phone you can practise right here: every example on this site has an editor.`, hi: `HTML kisi bhi text editor mein likh sakte ho. Shuruaat Notepad (Windows) ya TextEdit (Mac) se kar sakte ho. Zyadatar developers **Visual Studio Code** use karte hain, jo free hai aur tags ko rang deta hai.

1. Ek folder banao, jaise \`my-site\`.
2. Editor kholo, upar wala page likho aur folder mein \`index.html\` naam se save karo.
3. File par double-click karo. Woh browser mein khulegi.
4. Kuch badlo, save karo aur browser mein **F5** dabao, page phir se load hoga.

Phone par yahin practice kar sakte ho: is site ke har example mein editor hai.` },
    { warn: { en: 'Save as `index.html`, not `index.html.txt`. Notepad likes to add `.txt`: choose "All files" as the file type when you save. TextEdit needs Format → Make Plain Text first.', hi: '`index.html` naam se save karo, `index.html.txt` nahi. Notepad `.txt` jod deta hai: save karte waqt file type mein "All files" chuno. TextEdit mein pehle Format → Make Plain Text karo.' } },
    { en: `Good names for files: small letters, no spaces, a hyphen between words: \`about-us.html\`. The start page of a website is always called \`index.html\`, because servers look for exactly this name.

To see the HTML of any website, right-click on the page and choose **View page source** (Ctrl + U). To look at one element, choose **Inspect**.`, hi: `File ke achhe naam: chhote akshar, space nahi, shabdon ke beech hyphen: \`about-us.html\`. Website ka pehla page hamesha \`index.html\` kehlata hai, kyunki server isi naam ko dhoondhta hai.

Kisi bhi website ka HTML dekhne ke liye page par right-click karo aur **View page source** (Ctrl + U) chuno. Ek element dekhne ke liye **Inspect** chuno.` },
    { title: { en: 'A page in Hindi', hi: 'Hindi mein page' }, code: `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>मेरा गाँव</title>
</head>
<body>
  <h1>मेरा गाँव</h1>
  <p>हमारे गाँव में एक नदी है।</p>
</body>
</html>` },
    { how: { en: `1. \`lang="hi"\`: a screen reader now reads the text with a Hindi voice, and translation tools know the language.
2. \`charset="utf-8"\` is why the Hindi letters look right. Without it you may see strange signs like \`à¤®\`.`, hi: `1. \`lang="hi"\`: ab screen reader text ko Hindi awaaz mein padhega, aur translate karne wale tools ko bhasha pata hogi.
2. \`charset="utf-8"\` ki wajah se Hindi akshar sahi dikhte hain. Iske bina \`à¤®\` jaise ajeeb nishaan dikh sakte hain.` } },
    { quiz: [{ q: { en: '? What stands in the first line of an HTML file?', hi: 'HTML file ki pehli line mein kya hota hai?' }, options: ['`<html>`', '`<title>`', '`<!DOCTYPE html>`', '`<body>`'], answer: 2, why: { en: 'It tells the browser to use the modern rules.', hi: 'Ye browser ko modern niyam use karne ko kehta hai.' } }, { q: { en: '? Where does the text of `<title>` appear?', hi: '`<title>` ka text kahan dikhta hai?' }, options: [{ en: 'At the top of the page in big letters', hi: 'Page ke upar bade aksharon mein' }, { en: 'In the browser tab and in search results', hi: 'Browser tab aur search results mein' }, { en: 'Nowhere', hi: 'Kahin nahi' }, { en: 'At the bottom of the page', hi: 'Page ke neeche' }], answer: 1, why: { en: 'The big text on the page is a heading, `<h1>`. The title is the name of the page.', hi: 'Page par bada text heading `<h1>` hota hai. Title page ka naam hai.' } }, { q: { en: '? Which part do visitors see on the page?', hi: 'Visitors page par kaunsa hissa dekhte hain?' }, options: ['`<head>`', '`<body>`', '`<meta>`', '`<!DOCTYPE html>`'], answer: 1, why: { en: 'Everything visible belongs into the body.', hi: 'Jo bhi dikhna chahiye woh body mein jaata hai.' } }, { q: { en: '? What should the start page of a website be called?', hi: 'Website ke pehle page ka naam kya hona chahiye?' }, options: ['`home page.html`', '`Start.HTML`', '`index.html`', '`1.html`'], answer: 2, why: { en: 'Servers open `index.html` by themselves when somebody visits the address.', hi: 'Address kholne par server apne aap `index.html` kholta hai.' } }] },
    { exercise: { task: { en: 'Write the title `Rose Garden` into the title element. Leave the rest as it is.', hi: 'Title element mein `Rose Garden` likho. Baaki waise hi rehne do.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title></title>
</head>
<body>
  <h1>Roses</h1>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Rose Garden\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>Roses\\u003c/h1>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Rose Garden</title>
</head>
<body>
  <h1>Roses</h1>
</body>
</html>` } },
    { exercise: { task: { en: 'The first line is missing. Add it.', hi: 'Pehli line nahi hai. Use jodo.' }, starter: `<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Clock</title>
</head>
<body>
  <p>It is ten o'clock.</p>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Clock\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cp>It is ten o'clock.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Clock</title>
</head>
<body>
  <p>It is ten o'clock.</p>
</body>
</html>` } },
    { exercise: { task: { en: 'Write a complete page: doctype, `html` with `lang="en"`, a `head` with charset `utf-8` and the title `Mango`, and a `body` with the `h1` `The king of fruits`.', hi: 'Poora page likho: doctype, `lang="en"` wala `html`, `head` mein charset `utf-8` aur title `Mango`, aur `body` mein `h1` `The king of fruits`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Mango\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The king of fruits\\u003c/h1>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Mango</title>
</head>
<body>
  <h1>The king of fruits</h1>
</body>
</html>` } },
    { exercise: { task: { en: 'This page is in Hindi, but `lang` says English. Correct it.', hi: 'Ye page Hindi mein hai, par `lang` English bata raha hai. Theek karo.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>नमस्ते</title>
</head>
<body>
  <h1>नमस्ते दुनिया</h1>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"hi\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>नमस्ते\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>नमस्ते दुनिया\\u003c/h1>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8">
  <title>नमस्ते</title>
</head>
<body>
  <h1>नमस्ते दुनिया</h1>
</body>
</html>` } },
    { exercise: { task: { en: 'The page does not fit on phones. Add the viewport line below the charset line: `name` is `viewport`, `content` is `width=device-width, initial-scale=1`.', hi: 'Page phone par fit nahi hota. Charset wali line ke neeche viewport wali line jodo: `name` hai `viewport`, `content` hai `width=device-width, initial-scale=1`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Phone page</title>
</head>
<body>
  <p>Read me on a phone.</p>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Phone page\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cp>Read me on a phone.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Phone page</title>
</head>
<body>
  <p>Read me on a phone.</p>
</body>
</html>` } },
    { exercise: { task: { en: 'The title stands in the body by mistake. Move it to the right place.', hi: 'Title galti se body mein hai. Use sahi jagah le jao.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
</head>
<body>
  <title>Bakery</title>
  <h1>Fresh bread</h1>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Bakery\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>Fresh bread\\u003c/h1>\\n\\u003c/body>\\n\\u003c/html>") && ck([["src:/\\u003chead>[\\\\s\\\\S]*\\u003ctitle>[\\\\s\\\\S]*\\u003c\\\\/head>/i","The title must stand between \\u003chead> and \\u003c/head>.","Title \\u003chead> aur \\u003c/head> ke beech hona chahiye."],["!src:/\\u003cbody>[\\\\s\\\\S]*\\u003ctitle>/i","Take the title out of the body.","Title ko body se hatao."]]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Bakery</title>
</head>
<body>
  <h1>Fresh bread</h1>
</body>
</html>` } },
    { exercise: { task: { en: 'Put the visible part of this page into the body: the heading and the paragraph stand after `</body>`.', hi: 'Is page ka dikhne wala hissa body mein daalo: heading aur paragraph `</body>` ke baad hain.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>River</title>
</head>
<body>
</body>
<h1>The Ganga</h1>
<p>It starts in the Himalayas.</p>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>River\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>The Ganga\\u003c/h1>\\n  \\u003cp>It starts in the Himalayas.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>") && ck([["src:/\\u003cbody>[\\\\s\\\\S]*\\u003ch1>[\\\\s\\\\S]*\\u003cp>[\\\\s\\\\S]*\\u003c\\\\/body>/i","The heading and the paragraph must stand between \\u003cbody> and \\u003c/body>.","Heading aur paragraph \\u003cbody> aur \\u003c/body> ke beech hone chahiye."]]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>River</title>
</head>
<body>
  <h1>The Ganga</h1>
  <p>It starts in the Himalayas.</p>
</body>
</html>` } },
    { exercise: { task: { en: 'Write a complete page about any sport: doctype, `lang`, charset, viewport, a title, one `h1` and at least two paragraphs. The text is up to you.', hi: 'Kisi bhi khel par poora page likho: doctype, `lang`, charset, viewport, title, ek `h1` aur kam se kam do paragraph. Text tumhari marzi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck([["src:/^\\\\s*\\u003c!doctype html>/i","The first line should be \\u003c!DOCTYPE html>","Pehli line \\u003c!DOCTYPE html> honi chahiye"],"html[lang]","head meta[charset]","head meta[name=\\"viewport\\"][content*=\\"width=device-width\\"]",["js:doc.title.trim().length > 1","Write a text in \\u003ctitle>.","\\u003ctitle> mein text likho."],"body h1*1","body p*2+"]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kabaddi</title>
</head>
<body>
  <h1>Kabaddi</h1>
  <p>Two teams of seven play against each other.</p>
  <p>The raider must hold the breath.</p>
</body>
</html>` } },
    { exercise: { task: { en: 'Turn this into a complete page. The title is `Clean India`, the language is English, the charset is `utf-8`. Both lines go into the body.', hi: 'Ise poora page banao. Title `Clean India` hai, bhasha English, charset `utf-8`. Dono lines body mein jaayengi.' }, starter: `<h1>Clean India</h1>
<p>Use the dustbin.</p>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Clean India\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>Clean India\\u003c/h1>\\n  \\u003cp>Use the dustbin.\\u003c/p>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Clean India</title>
</head>
<body>
  <h1>Clean India</h1>
  <p>Use the dustbin.</p>
</body>
</html>` } },
  ],
};
