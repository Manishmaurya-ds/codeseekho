export default {
  id: 'practice-structure',
  title: { en: 'Practice: page frame, head and structure', hi: 'Practice: page dhaancha, head aur structure' },
  blocks: [
    { en: 'A solved task: "Make a correct page of the text `Hello`." Work from the outside to the inside: doctype, `html` with a language, `head` with charset, viewport and title, `body` with the content. If one of these is missing, a validator complains.', hi: 'Solve kiya task: "`Hello` text ka sahi page banao." Bahar se andar jao: doctype, bhasha wala `html`, `head` mein charset, viewport, title, `body` mein content. Koi ek na ho toh validator shikayat karta hai.' },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hello</title>
</head>
<body>
  <p>Hello</p>
</body>
</html>` },
    { exercise: { task: { en: 'The smallest correct page in German (`de`): charset, title `Brot`, `h1` `Brot`.', hi: 'German (`de`) mein sabse chhota sahi page: charset, title `Brot`, `h1` `Brot`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"de\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Brot\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Brot\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Brot</title>
</head>
<body><h1>Brot</h1></body>
</html>` } },
    { exercise: { task: { en: 'The order in the head is wrong: the charset must be the first line.', hi: 'Head mein order galat: charset pehli line ho.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Café</title>
  <meta charset="utf-8">
</head>
<body><h1>Café</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Café\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Café\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Café</title>
</head>
<body><h1>Café</h1></body>
</html>` } },
    { exercise: { task: { en: 'Add the icon for the home screen of iPhones below the title: `icon-180.png` (`apple-touch-icon`).', hi: 'Title ke neeche iPhone home screen icon jodo: `icon-180.png` (`apple-touch-icon`).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Moon phases</title>
</head>
<body><h1>Moon phases</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Moon phases\\u003c/title>\\n  \\u003clink rel=\\"apple-touch-icon\\" href=\\"icon-180.png\\">\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Moon phases\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Moon phases</title>
  <link rel="apple-touch-icon" href="icon-180.png">
</head>
<body><h1>Moon phases</h1></body>
</html>` } },
    { exercise: { task: { en: 'Colour of the browser bar for light and dark: two `theme-color` lines, `#ffffff` with `media="(prefers-color-scheme: light)"`, `#111111` with `dark`.', hi: 'Browser bar ka rang light aur dark ke liye: do `theme-color` lines, `#ffffff` `media="(prefers-color-scheme: light)"`, `#111111` `dark`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["meta[name=\\"theme-color\\"][content=\\"#ffffff\\"][media=\\"(prefers-color-scheme: light)\\"]","meta[name=\\"theme-color\\"][content=\\"#111111\\"][media=\\"(prefers-color-scheme: dark)\\"]"]);', solution: `<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111111" media="(prefers-color-scheme: dark)">` } },
    { exercise: { task: { en: 'Two `h1` and a skipped level: `Museum` is the topic, `Paintings` and `Coins` are parts, `Roman coins` belongs to `Coins`.', hi: 'Do `h1` aur chhoota level: topic `Museum`, hisse `Paintings` aur `Coins`, `Roman coins` `Coins` ka.' }, starter: `<h1>Museum</h1>
<h1>Paintings</h1>
<h2>Coins</h2>
<h5>Roman coins</h5>`, test: 'return same("\\u003ch1>Museum\\u003c/h1>\\n\\u003ch2>Paintings\\u003c/h2>\\n\\u003ch2>Coins\\u003c/h2>\\n\\u003ch3>Roman coins\\u003c/h3>");', solution: `<h1>Museum</h1>
<h2>Paintings</h2>
<h2>Coins</h2>
<h3>Roman coins</h3>` } },
    { exercise: { task: { en: 'An article with a comment: `article` with the `h2` `Rain`, below it a nested `article` with the paragraph `At last!` and its own `footer` `Tim`.', hi: 'Comment wala article: `article` mein `h2` `Rain`, andar doosra `article`: paragraph `At last!` aur apna `footer` `Tim`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003carticle>\\n  \\u003ch2>Rain\\u003c/h2>\\n  \\u003carticle>\\u003cp>At last!\\u003c/p>\\u003cfooter>Tim\\u003c/footer>\\u003c/article>\\n\\u003c/article>");', solution: `<article>
  <h2>Rain</h2>
  <article><p>At last!</p><footer>Tim</footer></article>
</article>` } },
    { exercise: { task: { en: 'Which `div` should be `main`, which `aside`? The story and the advert.', hi: 'Kaunsa `div` `main`, kaunsa `aside`? Kahani aur ad.' }, starter: `<div><h1>The flood of 1961</h1></div>
<div>Buy umbrellas here</div>`, test: 'return same("\\u003cmain>\\u003ch1>The flood of 1961\\u003c/h1>\\u003c/main>\\n\\u003caside>Buy umbrellas here\\u003c/aside>");', solution: `<main><h1>The flood of 1961</h1></main>
<aside>Buy umbrellas here</aside>` } },
    { exercise: { task: { en: 'A section with a name from its heading: id `team` on the `h2` `Our team`, `section` points to it.', hi: 'Heading se naam wala section: `h2` `Our team` par id `team`, `section` uski taraf ishaara kare.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csection aria-labelledby=\\"team\\">\\u003ch2 id=\\"team\\">Our team\\u003c/h2>\\u003c/section>");', solution: '<section aria-labelledby="team"><h2 id="team">Our team</h2></section>' } },
    { exercise: { task: { en: 'Too many boxes: the `div` around the `div` around the paragraph does nothing. Leave only the paragraph.', hi: 'Zyada dabbe: paragraph ke bahar `div` ke bahar `div` bekaar. Sirf paragraph rakho.' }, starter: '<div><div><p>Simple is good.</p></div></div>', test: 'return same("\\u003cp>Simple is good.\\u003c/p>");', solution: '<p>Simple is good.</p>' } },
    { exercise: { task: { en: '`span` as a block? Repair: `Warning` is a heading of level 2, the text a paragraph.', hi: '`span` block ki tarah? Theek karo: `Warning` level 2 heading, text paragraph.' }, starter: `<span class="title">Warning</span><br>
<span>Wet floor</span>`, test: 'return same("\\u003ch2>Warning\\u003c/h2>\\n\\u003cp>Wet floor\\u003c/p>");', solution: `<h2>Warning</h2>
<p>Wet floor</p>` } },
    { exercise: { task: { en: 'Data for the script: a `ul` with two `li` `Tea` and `Milk` that carry `data-price` 15 and 30.', hi: 'Script ke liye data: `ul` mein do `li` `Tea` aur `Milk`, `data-price` 15 aur 30.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli data-price=\\"15\\">Tea\\u003c/li>\\u003cli data-price=\\"30\\">Milk\\u003c/li>\\u003c/ul>");', solution: '<ul><li data-price="15">Tea</li><li data-price="30">Milk</li></ul>' } },
    { exercise: { task: { en: 'Read them: `sum` shows the sum of all `data-price`.', hi: 'Padho: `sum` saare `data-price` ka jod dikhaye.' }, starter: `<ul><li data-price="15">Tea</li><li data-price="30">Milk</li><li data-price="7">Salt</li></ul>
<b id="sum"></b>`, test: `return ck([["js:$('#sum').textContent.trim() === '52'","15 + 30 + 7 = 52","15 + 30 + 7 = 52"],["src:/dataset|data-price['\\"]?\\\\s*\\\\)/","Read the attributes with dataset.price.","dataset.price se padho."]]);`, solution: `<ul><li data-price="15">Tea</li><li data-price="30">Milk</li><li data-price="7">Salt</li></ul>
<b id="sum"></b>
<script>
  let s = 0;
  document.querySelectorAll('li').forEach((li) => { s += Number(li.dataset.price); });
  sum.textContent = s;
</script>` } },
    { exercise: { task: { en: 'A page that is hidden from the Tab key and the mouse while a message is shown: `inert` on `main`, and an open `dialog` with the text `Please wait` before it.', hi: 'Message ke waqt page Tab aur mouse se band: `main` par `inert`, usse pehle khula `dialog`, text `Please wait`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["dialog[open]=Please wait","main[inert]",["js:doc.querySelector('dialog').compareDocumentPosition(doc.querySelector('main')) & 4","The dialog stands before main.","Dialog main se pehle ho."]]);`, solution: `<dialog open>Please wait</dialog>
<main inert><button>Order</button></main>` } },
    { exercise: { task: { en: 'An editable note without spelling lines: `div`, text `Shopping: ghee, jeera`.', hi: 'Spelling lines ke bina badla ja sakne wala note: `div`, text `Shopping: ghee, jeera`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdiv contenteditable=\\"true\\" spellcheck=\\"false\\">Shopping: ghee, jeera\\u003c/div>");', solution: '<div contenteditable="true" spellcheck="false">Shopping: ghee, jeera</div>' } },
  ],
};
