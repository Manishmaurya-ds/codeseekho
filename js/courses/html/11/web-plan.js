export default {
  id: 'web-plan',
  title: { en: 'How professionals build a website', hi: 'Professional website kaise banate hain' },
  blocks: [
    { en: `Good websites are planned before the first tag:

1. **Goal**: what should the visitor do? Book, buy, call, read?
2. **Content first**: write the real texts and choose the real photos. Never design with "Lorem ipsum".
3. **Sketch**: boxes on paper, first for the phone.
4. **HTML**: the whole content with semantic elements, without any style. It must already make sense.
5. **CSS**: first fonts, colours and spaces as variables, then layout, then details.
6. **JavaScript** only where it is needed.
7. **Test**: phone, keyboard, slow internet, a friend who has never seen it.`, hi: `Achhi websites pehle tag se pehle plan hoti hain:

1. **Maqsad**: visitor kya kare? Book, kharid, call, padhe?
2. **Pehle content**: asli text likho, asli photos chuno. "Lorem ipsum" se design kabhi nahi.
3. **Sketch**: kaagaz par dabbe, pehle phone ke liye.
4. **HTML**: poora content semantic elements mein, bina style. Tab bhi samajh aana chahiye.
5. **CSS**: pehle fonts, rang aur jagah variables mein, phir layout, phir details.
6. **JavaScript** sirf jahan zaroori.
7. **Test**: phone, keyboard, slow internet, dost jisne kabhi dekha nahi.` },
    { title: { en: 'A small design system', hi: 'Chhota design system' }, code: `<style>
  :root {
    --ink: #1c1917; --paper: #faf7f2; --accent: #b08d57; --soft: #ebe4d8;
    --s1: 8px; --s2: 16px; --s3: 32px; --s4: 64px;
    --title: "Cormorant Garamond", Didot, Georgia, serif; --text: system-ui, sans-serif;
  }
  body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.65 var(--text); }
  h1, h2 { font-family: var(--title); font-weight: 400; line-height: 1.08; margin: 0 0 var(--s2); }
  h1 { font-size: clamp(40px, 10vw, 84px); } h2 { font-size: clamp(28px, 6vw, 46px); }
  .wrap { max-width: 1100px; margin: 0 auto; padding: var(--s4) var(--s2); }
  .btn { display: inline-block; padding: var(--s2) var(--s3); background: var(--ink); color: white; text-decoration: none; }
  .note { background: var(--soft); padding: var(--s3); border-left: 3px solid var(--accent); }
</style>
<div class="wrap">
  <h1>House of clay</h1>
  <p>Bowls and cups, turned by hand in Khurja.</p>
  <a class="btn" href="#x">See the collection</a>
  <p class="note">Every piece is a little different. That is the point.</p>
</div>` },
    { how: { en: `1. Four colours, four spaces, two fonts. Nothing else is allowed. That is why everything fits together.
2. Spaces double: 8, 16, 32, 64.
3. To change the whole mood you change only the lines in \`:root\`. Try \`--ink: #0b1f3a\` and \`--accent: #e8743b\`.`, hi: `1. Chaar rang, chaar jagah, do fonts. Aur kuch nahi. Isliye sab saath jachta hai.
2. Jagah dugni hoti hai: 8, 16, 32, 64.
3. Poora mood badalne ke liye sirf \`:root\` ki lines badlo. \`--ink: #0b1f3a\` aur \`--accent: #e8743b\` try karo.` } },
    { title: { en: 'The files of a website with several pages', hi: 'Kai pages wali website ki files' }, code: `my-shop/
  index.html        start page
  products.html
  about.html
  contact.html
  404.html
  css/style.css     one style file for all pages
  js/main.js
  img/hero.webp …
  img/logo.svg`, run: false, lang: 'text' },
    { how: { en: 'Every page has the same `header` and `footer`, and links to the same `style.css`. In the menu the current page gets `aria-current="page"`.', hi: 'Har page ka same `header` aur `footer`, aur same `style.css`. Menu mein abhi wale page ko `aria-current="page"`.' } },
    { quiz: [{ q: { en: '? What comes first?', hi: 'Sabse pehle kya?' }, options: [{ en: 'The colours', hi: 'Rang' }, { en: 'The goal and the content', hi: 'Maqsad aur content' }, { en: 'The animation', hi: 'Animation' }, { en: 'The logo', hi: 'Logo' }], answer: 1, why: { en: 'Design makes content easy to use. Without content there is nothing to design.', hi: 'Design content ko aasaan banata hai. Content nahi toh design kiska?' } }, { q: { en: '? Why spaces such as 8, 16, 32, 64 and not any number?', hi: '8, 16, 32, 64 kyun, koi bhi number kyun nahi?' }, options: [{ en: 'The browser needs it', hi: 'Browser ko chahiye' }, { en: 'A few fixed steps make the page calm and regular', hi: 'Kuch fixed steps se page shaant aur regular lagta hai' }, { en: 'It is faster', hi: 'Tez hai' }, { en: 'For printing', hi: 'Print ke liye' }], answer: 1, why: { en: 'The eye sees order, even if nobody can say why.', hi: 'Aankh ko order dikhta hai, chahe koi bata na sake kyun.' } }] },
    { exercise: { task: { en: 'Set up a design system: in `:root` the variables `--ink: #0b1f3a`, `--paper: #ffffff`, `--accent: #e8743b`, `--gap: 24px`. `body` uses paper and ink, `h1` uses the accent, `.box` has the padding `var(--gap)`.', hi: 'Design system banao: `:root` mein `--ink: #0b1f3a`, `--paper: #ffffff`, `--accent: #e8743b`, `--gap: 24px`. `body` paper aur ink use kare, `h1` accent, `.box` ki padding `var(--gap)`.' }, starter: `<style>

</style>
<h1>Sail school</h1>
<div class="box">Courses from May</div>`, test: 'return same("\\u003cstyle>\\n  :root { --ink: #0b1f3a; --paper: #ffffff; --accent: #e8743b; --gap: 24px; }\\n  body { background: var(--paper); color: var(--ink); }\\n  h1 { color: var(--accent); }\\n  .box { padding: var(--gap); }\\n\\u003c/style>\\n\\u003ch1>Sail school\\u003c/h1>\\n\\u003cdiv class=\\"box\\">Courses from May\\u003c/div>") && ck([["src:/var\\\\(--gap\\\\)/","Use var(--gap).","var(--gap) use karo."],["src:/var\\\\(--accent\\\\)/","Use var(--accent).","var(--accent) use karo."]]);', solution: `<style>
  :root { --ink: #0b1f3a; --paper: #ffffff; --accent: #e8743b; --gap: 24px; }
  body { background: var(--paper); color: var(--ink); }
  h1 { color: var(--accent); }
  .box { padding: var(--gap); }
</style>
<h1>Sail school</h1>
<div class="box">Courses from May</div>` } },
    { exercise: { task: { en: 'The page `about.html` of a small shop: a `nav` with `Home` (`index.html`), `Products` (`products.html`), `About` (`about.html`). Mark the current page.', hi: 'Chhoti shop ka page `about.html`: `nav` mein `Home` (`index.html`), `Products` (`products.html`), `About` (`about.html`). Abhi wala page mark karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cnav>\\n  \\u003ca href=\\"index.html\\">Home\\u003c/a>\\n  \\u003ca href=\\"products.html\\">Products\\u003c/a>\\n  \\u003ca href=\\"about.html\\" aria-current=\\"page\\">About\\u003c/a>\\n\\u003c/nav>");', solution: `<nav>
  <a href="index.html">Home</a>
  <a href="products.html">Products</a>
  <a href="about.html" aria-current="page">About</a>
</nav>` } },
    { exercise: { task: { en: 'Style the current page in the menu: `[aria-current="page"]` gets `border-bottom: 2px solid #b08d57`.', hi: 'Menu mein abhi wale page ko style do: `[aria-current="page"]` ko `border-bottom: 2px solid #b08d57`.' }, starter: `<style>
  nav a { text-decoration: none; color: black; padding: 8px; }
</style>
<nav><a href="a.html">Home</a><a href="b.html" aria-current="page">Shop</a></nav>`, test: 'return same("\\u003cstyle>\\n  nav a { text-decoration: none; color: black; padding: 8px; }\\n  [aria-current=\\"page\\"] { border-bottom: 2px solid #b08d57; }\\n\\u003c/style>\\n\\u003cnav>\\u003ca href=\\"a.html\\">Home\\u003c/a>\\u003ca href=\\"b.html\\" aria-current=\\"page\\">Shop\\u003c/a>\\u003c/nav>");', solution: `<style>
  nav a { text-decoration: none; color: black; padding: 8px; }
  [aria-current="page"] { border-bottom: 2px solid #b08d57; }
</style>
<nav><a href="a.html">Home</a><a href="b.html" aria-current="page">Shop</a></nav>` } },
  ],
};
