export default {
  id: 'url-http',
  title: { en: 'Addresses, HTTP and useful tables', hi: 'Address, HTTP aur kaam ki tables' },
  blocks: [
    { en: `An address (URL) has parts:

\`https://www.example.com:443/shop/shoes.html?size=8&colour=red#reviews\`

- \`https\` the protocol
- \`www.example.com\` the domain
- \`443\` the port (normally left out)
- \`/shop/shoes.html\` the path
- \`?size=8&colour=red\` the query: names and values
- \`#reviews\` a place on the page

Only plain letters, numbers and \`- _ . ~\` are safe in an address. All others are written as \`%\` and a number: a space is \`%20\`, \`&\` is \`%26\`, \`ñ\` is \`%C3%B1\`. In JavaScript: \`encodeURIComponent('Tom & Jerry')\`.`, hi: `Address (URL) ke hisse:

\`https://www.example.com:443/shop/shoes.html?size=8&colour=red#reviews\`

- \`https\` protocol
- \`www.example.com\` domain
- \`443\` port (aksar nahi likhte)
- \`/shop/shoes.html\` path
- \`?size=8&colour=red\` query: naam aur values
- \`#reviews\` page par jagah

Address mein sirf saade akshar, number aur \`- _ . ~\` surakshit hain. Baaki \`%\` aur number se: space \`%20\`, \`&\` \`%26\`, \`ñ\` \`%C3%B1\`. JavaScript mein: \`encodeURIComponent('Tom & Jerry')\`.` },
    { title: { en: 'Take an address apart', hi: 'Address ke tukde' }, code: `<input id="u" style="width: 100%" value="https://www.example.com/shop/shoes.html?size=8&colour=red#reviews" aria-label="Address">
<pre id="parts"></pre>
<script>
  function show() {
    try {
      const x = new URL(u.value);
      parts.textContent = \`protocol  \${x.protocol}\\nhost      \${x.host}\\npath      \${x.pathname}\\nhash      \${x.hash}\\n\` +
        [...x.searchParams].map(([k, v]) => \`query     \${k} = \${v}\`).join('\\n');
    } catch (e) { parts.textContent = 'This is no complete address.'; }
  }
  u.oninput = show;
  show();
</script>` },
    { how: { en: '`new URL(…)` knows all parts. `searchParams` holds the pairs of the query, already decoded.', hi: '`new URL(…)` saare hisse jaanta hai. `searchParams` mein query ki jodiyan, pehle se decode.' } },
    { h: { en: 'HTTP: the talk between browser and server', hi: 'HTTP: browser aur server ki baat' } },
    { en: `| Method | For |
|---|---|
| GET | fetch something |
| POST | send something new |
| PUT, PATCH | replace, change |
| DELETE | delete |
| HEAD, OPTIONS | only information |

| Status | Meaning |
|---|---|
| 200 OK | everything fine |
| 201 Created | something new was stored |
| 301, 302, 304 | moved for ever, moved for now, not changed |
| 400 Bad Request | the request was wrong |
| 401, 403 | log in first, forbidden |
| 404 Not Found | does not exist |
| 429 | too many requests |
| 500, 503 | the server has a problem, the server is overloaded |

2xx good, 3xx go elsewhere, 4xx your mistake, 5xx the server's mistake.`, hi: `| Method | Kis liye |
|---|---|
| GET | kuch laao |
| POST | kuch naya bhejo |
| PUT, PATCH | badal do, thoda badlo |
| DELETE | hatao |
| HEAD, OPTIONS | sirf jaankari |

| Status | Matlab |
|---|---|
| 200 OK | sab theek |
| 201 Created | naya store hua |
| 301, 302, 304 | hamesha ke liye gaya, abhi ke liye gaya, nahi badla |
| 400 Bad Request | request galat thi |
| 401, 403 | pehle login, mana hai |
| 404 Not Found | hai hi nahi |
| 429 | bahut zyada requests |
| 500, 503 | server mein dikkat, server par bojh |

2xx achha, 3xx kahin aur jao, 4xx tumhari galti, 5xx server ki galti.` },
    { h: { en: 'Keyboard shortcuts you need every day', hi: 'Roz ke keyboard shortcuts' } },
    { en: `| Keys | Does |
|---|---|
| Ctrl + S | save |
| Ctrl + Z, Ctrl + Y | undo, redo |
| Ctrl + F | search |
| Ctrl + U | source of the page |
| F12 or Ctrl + Shift + I | developer tools |
| Ctrl + Shift + M | phone view in the tools |
| Ctrl + Shift + R | load again without old files |
| Ctrl + / | comment in VS Code |
| \`!\` and Tab | the whole page frame in VS Code (Emmet) |
| \`ul>li*3\` and Tab | a list with three items (Emmet) |

On a Mac use Cmd instead of Ctrl. Pixels to \`rem\`: divide by 16 (12 = 0.75, 16 = 1, 20 = 1.25, 24 = 1.5, 32 = 2, 48 = 3).`, hi: `| Keys | Kaam |
|---|---|
| Ctrl + S | save |
| Ctrl + Z, Ctrl + Y | undo, redo |
| Ctrl + F | search |
| Ctrl + U | page ka source |
| F12 ya Ctrl + Shift + I | developer tools |
| Ctrl + Shift + M | tools mein phone view |
| Ctrl + Shift + R | purani files ke bina reload |
| Ctrl + / | VS Code mein comment |
| \`!\` aur Tab | VS Code mein poora page dhaancha (Emmet) |
| \`ul>li*3\` aur Tab | teen items ki list (Emmet) |

Mac par Ctrl ki jagah Cmd. Pixel se \`rem\`: 16 se bhaag (12 = 0.75, 16 = 1, 20 = 1.25, 24 = 1.5, 32 = 2, 48 = 3).` },
    { quiz: [{ q: { en: '? What does the status 404 mean?', hi: 'Status 404 ka matlab?' }, options: [{ en: 'The server is down', hi: 'Server band' }, { en: 'The page does not exist', hi: 'Page hai hi nahi' }, { en: 'You must log in', hi: 'Login karna hoga' }, { en: 'Everything is fine', hi: 'Sab theek' }], answer: 1, why: { en: '4xx: the address was wrong.', hi: '4xx: address galat tha.' } }, { q: { en: '? How is a space written in an address?', hi: 'Address mein space kaise likhte hain?' }, options: ['`_`', '`%20`', '`&nbsp;`', '`#`'], answer: 1, why: { en: 'In a query you also see `+`.', hi: 'Query mein `+` bhi dikhta hai.' } }, { q: { en: '? Which part of the address is never sent to the server?', hi: 'Address ka kaunsa hissa server ko nahi jaata?' }, options: [{ en: 'The path', hi: 'Path' }, { en: 'The query', hi: 'Query' }, { en: 'The part after `#`', hi: '`#` ke baad ka hissa' }, { en: 'The domain', hi: 'Domain' }], answer: 2, why: { en: 'Only the browser uses it.', hi: 'Sirf browser use karta hai.' } }] },
    { exercise: { task: { en: 'Write a link `Search shoes` to `/search` with the query `q` = `red shoes` (a space!) .', hi: 'Link `Search shoes` likho jo `/search` par jaaye, query `q` = `red shoes` (space!).' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["js:/^\\\\/search\\\\?q=red(%20|\\\\+)shoes$/.test(doc.querySelector('a')?.getAttribute('href') || '')","The address should be /search?q=red%20shoes","Address /search?q=red%20shoes ho"],"a=Search shoes"]);`, solution: '<a href="/search?q=red%20shoes">Search shoes</a>' } },
    { exercise: { task: { en: 'Two values: link `Page 2` to `list.html` with `page` = `2` and `sort` = `price`. In HTML the `&` between them is written `&amp;`.', hi: 'Do values: link `Page 2` jo `list.html` par `page` = `2` aur `sort` = `price` ke saath jaaye. HTML mein beech ka `&` `&amp;` likha jaata hai.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"list.html?page=2&amp;sort=price\\">Page 2\\u003c/a>") && ck([["src:/page=2&amp;sort=price/","Write &amp; between the two values.","Dono values ke beech &amp; likho."]]);', solution: '<a href="list.html?page=2&amp;sort=price">Page 2</a>' } },
    { exercise: { task: { en: 'Write a WhatsApp share link `Share` with the text `Look at this: 50% off` encoded. The address is `https://wa.me/?text=` plus the text.', hi: 'WhatsApp share link `Share` likho, text `Look at this: 50% off` encode karke. Address `https://wa.me/?text=` aur text.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["a=Share",["js:(() => { const h = doc.querySelector('a').getAttribute('href'); try { return h.startsWith('https://wa.me/?text=') && !/\\\\s/.test(h) && decodeURIComponent(h.slice(20).replace(/\\\\+/g, ' ')) === 'Look at this: 50% off'; } catch (e) { return false; } })()","Encode the text: space %20, percent %25.","Text encode karo: space %20, percent %25."]]);`, solution: '<a href="https://wa.me/?text=Look%20at%20this%3A%2050%25%20off">Share</a>' } },
    { exercise: { task: { en: 'Finish the script: write the encoded form of the field `t` into `out`, on every input.', hi: 'Script poora karo: field `t` ka encoded roop har input par `out` mein likho.' }, starter: `<input id="t" value="a b">
<p id="out"></p>
<script>

</script>`, test: `return ck([["js:($('#t').value = 'Tom & Jerry', $('#t').dispatchEvent(new Event('input')), $('#out').textContent === 'Tom%20%26%20Jerry')","Tom & Jerry should become Tom%20%26%20Jerry","Tom & Jerry ka Tom%20%26%20Jerry ho"]]);`, solution: `<input id="t" value="a b">
<p id="out"></p>
<script>
  t.oninput = () => { out.textContent = encodeURIComponent(t.value); };
</script>` } },
    { exercise: { task: { en: 'Write a helpful 404 page: a complete page with the title `Page not found`, an `h1` with the same words, a paragraph `The page may have moved.` and a link `Go to the start page` to `/`.', hi: 'Kaam ka 404 page: poora page, title `Page not found`, `h1` mein wahi shabd, paragraph `The page may have moved.` aur `/` ka link `Go to the start page`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck([["src:/^\\\\s*\\u003c!doctype html>/i","The first line should be \\u003c!DOCTYPE html>","Pehli line \\u003c!DOCTYPE html> honi chahiye"],"html[lang]","head title=Page not found","h1=Page not found","p=The page may have moved.","a[href=\\"/\\"]=Go to the start page"]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found</title>
</head>
<body>
  <h1>Page not found</h1>
  <p>The page may have moved.</p>
  <a href="/">Go to the start page</a>
</body>
</html>` } },
  ],
};
