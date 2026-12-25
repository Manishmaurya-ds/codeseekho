export default {
  id: 'head-style-guide',
  title: { en: 'The head, clean code and validation', hi: 'Head, saaf code aur validation' },
  blocks: [
    { en: `What may stand in the head:

| Element | Job |
|---|---|
| \`<title>\` | name of the page (needed) |
| \`<meta charset>\` | character set, first line |
| \`<meta name="viewport">\` | phones |
| \`<meta name="description">\` | short text for search results |
| \`<meta name="theme-color">\` | colour of the browser bar on phones |
| \`<link rel="icon">\` | favicon |
| \`<link rel="stylesheet">\` | CSS file |
| \`<style>\` | CSS |
| \`<script src defer>\` | JavaScript |
| \`<base href>\` | base address for all links |
| \`<meta http-equiv="refresh">\` | load again or go on after some seconds |`, hi: `Head mein kya aa sakta hai:

| Element | Kaam |
|---|---|
| \`<title>\` | page ka naam (zaroori) |
| \`<meta charset>\` | character set, pehli line |
| \`<meta name="viewport">\` | phones |
| \`<meta name="description">\` | search results ke liye chhota text |
| \`<meta name="theme-color">\` | phone par browser bar ka rang |
| \`<link rel="icon">\` | favicon |
| \`<link rel="stylesheet">\` | CSS file |
| \`<style>\` | CSS |
| \`<script src defer>\` | JavaScript |
| \`<base href>\` | saare links ka base address |
| \`<meta http-equiv="refresh">\` | kuch second baad reload ya aage jao |` },
    { title: { en: 'A professional head', hi: 'Professional head' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Handmade lamps | Diya Studio</title>
  <meta name="description" content="Brass and paper lamps, made by hand in Moradabad. Delivery in five days.">
  <meta name="theme-color" content="#1c1917">
  <link rel="icon" href="pics/logo.svg" type="image/svg+xml">
  <style>
    body { font-family: Georgia, serif; }
  </style>
</head>
<body>
  <h1>Handmade lamps</h1>
</body>
</html>` },
    { how: { en: `1. The charset comes first, so that the title already shows the right letters.
2. The description is the grey text below the blue link in a search result: one or two good sentences.`, hi: `1. Charset pehle, taaki title ke akshar bhi sahi dikhein.
2. Description search result mein neele link ke neeche ka grey text hai: ek-do achhe vaakya.` } },
    { h: { en: 'House rules for clean code', hi: 'Saaf code ke niyam' } },
    { en: `1. Small letters for tags, attributes and file names.
2. Quotes around every value, no spaces around \`=\`.
3. Two spaces of indentation for each level.
4. Close every element.
5. \`alt\`, \`width\` and \`height\` for every picture.
6. No empty lines without reason, no lines of 200 characters.
7. One way of writing in the whole project.

Check your page at **validator.w3.org**: it finds forgotten tags, double ids and forbidden nesting. The developer tools (F12) show what the browser made of your code.`, hi: `1. Tags, attributes aur file naam chhote aksharon mein.
2. Har value quotes mein, \`=\` ke aas-paas space nahi.
3. Har level ke liye do space indentation.
4. Har element band karo.
5. Har picture ko \`alt\`, \`width\` aur \`height\`.
6. Bina wajah khaali lines nahi, 200 akshar ki lines nahi.
7. Poore project mein ek hi tareeka.

Page ko **validator.w3.org** par check karo: ye bhoole tags, double id aur galat nesting dhoondhta hai. Developer tools (F12) dikhata hai browser ne tumhare code ka kya banaya.` },
    { quiz: [{ q: { en: '? Where does the text of the description appear?', hi: 'Description ka text kahan dikhta hai?' }, options: [{ en: 'On the page', hi: 'Page par' }, { en: 'In search results', hi: 'Search results mein' }, { en: 'In the tab', hi: 'Tab mein' }, { en: 'In the footer', hi: 'Footer mein' }], answer: 1, why: { en: 'The page itself does not show it.', hi: 'Page khud ise nahi dikhata.' } }, { q: { en: '? What does `defer` on a script do?', hi: 'Script par `defer` kya karta hai?' }, options: [{ en: 'Deletes it', hi: 'Hatata hai' }, { en: 'Runs it after the page has been read', hi: 'Page padh lene ke baad chalata hai' }, { en: 'Makes it faster', hi: 'Tez karta hai' }, { en: 'Hides errors', hi: 'Errors chhupata hai' }], answer: 1, why: { en: 'So the script finds all elements.', hi: 'Isliye script ko saare elements milte hain.' } }] },
    { exercise: { task: { en: 'Add a description to the head, below the title: `Fresh juice in Surat, open until midnight.`', hi: 'Head mein title ke neeche description jodo: `Fresh juice in Surat, open until midnight.`' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Juice Point</title>
</head>
<body><h1>Juice Point</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Juice Point\\u003c/title>\\n  \\u003cmeta name=\\"description\\" content=\\"Fresh juice in Surat, open until midnight.\\">\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Juice Point\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Juice Point</title>
  <meta name="description" content="Fresh juice in Surat, open until midnight.">
</head>
<body><h1>Juice Point</h1></body>
</html>` } },
    { exercise: { task: { en: 'Load the script `js/game.js` with `defer` as the last line of the head.', hi: 'Head ki aakhri line mein script `js/game.js` `defer` ke saath laao.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Game</title>
</head>
<body><h1>Game</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Game\\u003c/title>\\n  \\u003cscript src=\\"js/game.js\\" defer>\\u003c/script>\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Game\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Game</title>
  <script src="js/game.js" defer></script>
</head>
<body><h1>Game</h1></body>
</html>` } },
    { exercise: { task: { en: 'This code works but looks terrible. Clean it: small letters, quotes, closed tags.', hi: 'Ye code chalta hai par bura dikhta hai. Saaf karo: chhote akshar, quotes, band tags.' }, starter: `<H1>Pets</h1>
<P Class=intro>We have <B>cats</B>
<IMG SRC=pics/cat.svg ALT=Cat WIDTH=100>`, test: `return same("\\u003ch1>Pets\\u003c/h1>\\n\\u003cp class=\\"intro\\">We have \\u003cb>cats\\u003c/b>\\u003c/p>\\n\\u003cimg src=\\"pics/cat.svg\\" alt=\\"Cat\\" width=\\"100\\">") && ck([["!src:/\\u003c\\\\/?[A-Z]|\\\\s[A-Z][A-Za-z]*=/","There are still capital letters in tags or attributes.","Abhi bhi tags ya attributes mein bade akshar hain."],["!src:/=[^\\"'\\\\s>]/","Put every value in quotes.","Har value quotes mein rakho."]]);`, solution: `<h1>Pets</h1>
<p class="intro">We have <b>cats</b></p>
<img src="pics/cat.svg" alt="Cat" width="100">` } },
    { exercise: { task: { en: 'A validator would find three mistakes: a double id, a heading inside a paragraph, a list item outside a list. Repair: ids `rice` and `dal`, `h2` before the paragraph, a `ul` around the item.', hi: 'Validator teen galtiyan dhoondhega: double id, paragraph mein heading, list ke bahar list item. Theek karo: ids `rice` aur `dal`, `h2` paragraph se pehle, item ke bahar `ul`.' }, starter: `<p id="rice">Rice</p>
<p id="rice">Dal</p>
<p><h2>Tips</h2>Soak the dal.</p>
<li>Use a heavy pot</li>`, test: 'return same("\\u003cp id=\\"rice\\">Rice\\u003c/p>\\n\\u003cp id=\\"dal\\">Dal\\u003c/p>\\n\\u003ch2>Tips\\u003c/h2>\\n\\u003cp>Soak the dal.\\u003c/p>\\n\\u003cul>\\u003cli>Use a heavy pot\\u003c/li>\\u003c/ul>");', solution: `<p id="rice">Rice</p>
<p id="dal">Dal</p>
<h2>Tips</h2>
<p>Soak the dal.</p>
<ul><li>Use a heavy pot</li></ul>` } },
    { exercise: { task: { en: 'Send visitors from this old page to `new.html` after 5 seconds: a `meta` with `http-equiv="refresh"` and the content `5; url=new.html`, below the title.', hi: 'Visitors ko is purane page se 5 second baad `new.html` par bhejo: title ke neeche `http-equiv="refresh"` aur content `5; url=new.html` wala `meta`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>We moved</title>
</head>
<body><p>This page has a new address.</p></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>We moved\\u003c/title>\\n  \\u003cmeta http-equiv=\\"refresh\\" content=\\"5; url=new.html\\">\\n\\u003c/head>\\n\\u003cbody>\\u003cp>This page has a new address.\\u003c/p>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>We moved</title>
  <meta http-equiv="refresh" content="5; url=new.html">
</head>
<body><p>This page has a new address.</p></body>
</html>` } },
    { exercise: { task: { en: 'Set the colour of the browser bar on phones to `#0b1f3a` (`theme-color`), below the title.', hi: 'Phone par browser bar ka rang `#0b1f3a` karo (`theme-color`), title ke neeche.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Hotel Sagar</title>
</head>
<body><h1>Hotel Sagar</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Hotel Sagar\\u003c/title>\\n  \\u003cmeta name=\\"theme-color\\" content=\\"#0b1f3a\\">\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Hotel Sagar\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Hotel Sagar</title>
  <meta name="theme-color" content="#0b1f3a">
</head>
<body><h1>Hotel Sagar</h1></body>
</html>` } },
  ],
};
