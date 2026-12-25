export default {
  id: 'fast-pages',
  title: { en: 'Fast pages', hi: 'Tez pages' },
  blocks: [
    { en: `Half of all visitors leave if a page needs more than three seconds. What helps most:

1. **Pictures**: right size, WebP or AVIF, \`width\` and \`height\`, \`loading="lazy"\` for those further down, \`fetchpriority="high"\` for the big one at the top.
2. **Scripts**: \`defer\` or \`async\`, and as few as possible.
3. **Fonts**: two at most, \`font-display: swap\`, \`preconnect\`.
4. **Hints** in the head: \`preload\` for what is needed at once, \`preconnect\` for other servers, \`prefetch\` for the next page.
5. **Less**: one background film can weigh more than the whole rest.

Google measures three values, the Core Web Vitals: **LCP** (when is the biggest thing visible? under 2.5 s), **INP** (how fast does the page react? under 200 ms), **CLS** (how much does it jump? under 0.1). Lighthouse in the developer tools shows them.`, hi: `Page ko teen second se zyada lage toh aadhe visitors chale jaate hain. Sabse zyada madad:

1. **Pictures**: sahi size, WebP ya AVIF, \`width\` aur \`height\`, neeche wali ke liye \`loading="lazy"\`, upar ki badi ke liye \`fetchpriority="high"\`.
2. **Scripts**: \`defer\` ya \`async\`, aur jitne kam utna achha.
3. **Fonts**: zyada se zyada do, \`font-display: swap\`, \`preconnect\`.
4. Head mein **hints**: turant chahiye toh \`preload\`, doosre server ke liye \`preconnect\`, agle page ke liye \`prefetch\`.
5. **Kam**: ek background film baaki sab se bhaari ho sakti hai.

Google teen values maapta hai, Core Web Vitals: **LCP** (sabse badi cheez kab dikhti hai? 2.5 s se kam), **INP** (page kitni jaldi react karta hai? 200 ms se kam), **CLS** (kitna kood-ta hai? 0.1 se kam). Developer tools ka Lighthouse dikhata hai.` },
    { title: { en: 'A fast head and a fast picture', hi: 'Tez head aur tez picture' }, code: `<head>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" href="hero.avif" as="image" type="image/avif">
  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
  <link rel="prefetch" href="/shop.html">
</head>
<body>
  <img src="hero.avif" alt="Sea at sunrise" width="1200" height="600" fetchpriority="high">
  …
  <img src="gallery-7.webp" alt="Boat" width="400" height="300" loading="lazy" decoding="async">
</body>`, run: false },
    { how: { en: `1. \`defer\`: load the script in parallel, run it after the page is read, in the right order. \`async\`: run it as soon as it is there, in any order, good for statistics.
2. Never write \`loading="lazy"\` on the first big picture: it would come later.
3. With \`width\` and \`height\` the browser reserves the place: nothing jumps.`, hi: `1. \`defer\`: script saath mein load, page padhne ke baad chale, sahi order mein. \`async\`: aate hi chale, kisi bhi order mein, statistics ke liye achha.
2. Pehli badi picture par \`loading="lazy"\` kabhi nahi: woh der se aayegi.
3. \`width\` aur \`height\` se browser jagah rakhta hai: kuch nahi kood-ta.` } },
    { title: { en: 'Long pages: skip what nobody sees', hi: 'Lambe pages: jo dikhta nahi use chhodo' }, code: `<style>
  article { content-visibility: auto; contain-intrinsic-size: auto 300px; border-bottom: 1px solid #ccc; }
</style>
<div id="list"></div>
<script>
  list.innerHTML = Array.from({ length: 500 }, (_, i) => \`<article><h2>News \${i + 1}</h2><p>Text of the article</p></article>\`).join('');
</script>` },
    { how: { en: '`content-visibility: auto` tells the browser not to paint articles far below the screen. With 500 of them the page still opens at once.', hi: '`content-visibility: auto` browser ko kehta hai screen se bahut neeche ke articles mat banao. 500 ho toh bhi page turant khulta hai.' } },
    { quiz: [{ q: { en: '? Which picture should get `loading="lazy"`?', hi: '`loading="lazy"` kis picture ko?' }, options: [{ en: 'The big one at the top', hi: 'Upar ki badi' }, { en: 'The ones further down', hi: 'Neeche wali' }, { en: 'All', hi: 'Sab' }, { en: 'None', hi: 'Koi nahi' }], answer: 1, why: { en: 'They load when the visitor comes near.', hi: 'Visitor paas aaye tab load hoti hain.' } }, { q: { en: '? What makes a page jump while loading?', hi: 'Load hote waqt page kyun kood-ta hai?' }, options: [{ en: 'Pictures without `width` and `height`', hi: 'Bina `width` aur `height` ki pictures' }, { en: 'Too many links', hi: 'Zyada links' }, '`defer`', { en: 'A long title', hi: 'Lamba title' }], answer: 0, why: { en: 'The browser learns the size only when the file arrives.', hi: 'Size file aane par hi pata chalta hai.' } }, { q: { en: '? Two scripts depend on each other. Which attribute?', hi: 'Do scripts ek-doosre par depend karti hain. Kaunsa attribute?' }, options: ['`async`', '`defer`', '`lazy`', '`fast`'], answer: 1, why: { en: '`defer` keeps the order.', hi: '`defer` order rakhta hai.' } }] },
    { exercise: { task: { en: 'The script blocks the page. Let it load in parallel and run after the page has been read.', hi: 'Script page ko rokti hai. Saath mein load ho aur page padhne ke baad chale.' }, starter: '<script src="menu.js"></script>', test: 'return same("\\u003cscript src=\\"menu.js\\" defer>\\u003c/script>");', solution: '<script src="menu.js" defer></script>' } },
    { exercise: { task: { en: 'Make the top picture important, and the lower one lazy.', hi: 'Upar ki picture ko zaroori, neeche wali ko lazy banao.' }, starter: `<img src="photos/villa.jpg" alt="Villa" width="600" height="400">
<p>Long text …</p>
<img src="photos/room.jpg" alt="Room" width="600" height="400">`, test: 'return same("\\u003cimg src=\\"photos/villa.jpg\\" alt=\\"Villa\\" width=\\"600\\" height=\\"400\\" fetchpriority=\\"high\\">\\n\\u003cp>Long text …\\u003c/p>\\n\\u003cimg src=\\"photos/room.jpg\\" alt=\\"Room\\" width=\\"600\\" height=\\"400\\" loading=\\"lazy\\">");', solution: `<img src="photos/villa.jpg" alt="Villa" width="600" height="400" fetchpriority="high">
<p>Long text …</p>
<img src="photos/room.jpg" alt="Room" width="600" height="400" loading="lazy">` } },
    { exercise: { task: { en: 'Load the font file `title.woff2` early: a `preload` link, `as="font"`, `type="font/woff2"`, `crossorigin`.', hi: 'Font file `title.woff2` jaldi laao: `preload` link, `as="font"`, `type="font/woff2"`, `crossorigin`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["link[rel=\\"preload\\"][href=\\"title.woff2\\"][as=\\"font\\"][type=\\"font/woff2\\"][crossorigin]"]);', solution: '<link rel="preload" href="title.woff2" as="font" type="font/woff2" crossorigin>' } },
    { exercise: { task: { en: 'Statistics may run at any time: load `https://example.com/count.js` without waiting and without order.', hi: 'Statistics kabhi bhi chal sakta hai: `https://example.com/count.js` bina ruke aur bina order load karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["script[src=\\"https://example.com/count.js\\"][async]","!script[defer]"]);', solution: '<script src="https://example.com/count.js" async></script>' } },
    { exercise: { task: { en: 'Prepare the connection to `https://cdn.example.com` in advance.', hi: '`https://cdn.example.com` se connection pehle se taiyaar karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["link[rel=\\"preconnect\\"][href=\\"https://cdn.example.com\\"]"]);', solution: '<link rel="preconnect" href="https://cdn.example.com">' } },
    { exercise: { task: { en: 'The page jumps. Reserve the place: the picture is 640 × 360.', hi: 'Page kood-ta hai. Jagah rakho: picture 640 × 360 hai.' }, starter: '<img src="photos/larch.jpg" alt="Autumn trees">', test: 'return same("\\u003cimg src=\\"photos/larch.jpg\\" alt=\\"Autumn trees\\" width=\\"640\\" height=\\"360\\">");', solution: '<img src="photos/larch.jpg" alt="Autumn trees" width="640" height="360">' } },
  ],
};
