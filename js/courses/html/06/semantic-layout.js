export default {
  id: 'semantic-layout',
  title: { en: 'Semantic elements', hi: 'Semantic elements' },
  blocks: [
    { en: `A page built only from \`<div>\` works, but says nothing. **Semantic** elements name the parts:

| Element | For |
|---|---|
| \`<header>\` | top of the page or of an article |
| \`<nav>\` | the main links |
| \`<main>\` | the real content, once per page |
| \`<section>\` | a part with its own heading |
| \`<article>\` | something complete: a post, a product, a comment |
| \`<aside>\` | side matter: tips, ads, related links |
| \`<footer>\` | end: contact, copyright |
| \`<search>\` | a search form |
| \`<hgroup>\` | a heading with its subtitle |

Search engines understand the page better, screen readers can jump to each part, and your code is easier to read.`, hi: `Sirf \`<div>\` se bana page chalta hai, par kuch kehta nahi. **Semantic** elements hisson ko naam dete hain:

| Element | Kis liye |
|---|---|
| \`<header>\` | page ya article ka upar |
| \`<nav>\` | main links |
| \`<main>\` | asli content, page mein ek baar |
| \`<section>\` | apni heading wala hissa |
| \`<article>\` | poori cheez: post, product, comment |
| \`<aside>\` | side ki baat: tips, ads, related links |
| \`<footer>\` | ant: contact, copyright |
| \`<search>\` | search form |
| \`<hgroup>\` | subtitle wali heading |

Search engine page ko behtar samajhte hain, screen reader har hisse par ja sakta hai, aur code padhna aasaan.` },
    { title: { en: 'A complete page skeleton', hi: 'Poore page ka dhaancha' }, code: `<style>
  body { margin: 0; font-family: system-ui; }
  header, nav, main, aside, footer { padding: 14px 18px; }
  header { background: #1c1917; color: white; }
  nav { background: #efe7da; }
  article { border: 1px solid #ddd; border-radius: 12px; padding: 14px; margin-bottom: 12px; }
  aside { background: #fff7e0; }
  footer { background: #eee; }
</style>
<header><h1>Rooftop Garden</h1></header>
<nav><a href="#a">Plants</a> <a href="#b">Soil</a></nav>
<main>
  <article>
    <header><h2>Tomatoes in pots</h2><p>By Uma, <time datetime="2026-06-02">2 June</time></p></header>
    <p>One plant needs a pot of twelve litres.</p>
    <footer>3 comments</footer>
  </article>
  <article>
    <h2>Mint grows anywhere</h2>
    <p>Even in an old tin.</p>
  </article>
</main>
<aside>Tip: water in the evening.</aside>
<footer>© 2026 Rooftop Garden</footer>` },
    { how: { en: `1. The outer \`header\` and \`footer\` belong to the page, the inner ones to the article.
2. \`article\` test: could this part stand alone in a newspaper? Then it is an article.
3. \`aside\` can be left out without losing the story.
4. The look is the same with \`div\`. The meaning is not.`, hi: `1. Bahar ke \`header\` aur \`footer\` page ke hain, andar wale article ke.
2. \`article\` ka test: kya ye hissa akela akhbaar mein chhap sakta hai? Toh article hai.
3. \`aside\` hata do toh bhi kahani poori rehti hai.
4. \`div\` se dikhawat wahi hogi. Matlab nahi.` } },
    { quiz: [{ q: { en: '? How many visible `<main>` may a page have?', hi: 'Page par kitne dikhne wale `<main>` ho sakte hain?' }, options: [{ en: 'One', hi: 'Ek' }, { en: 'Two', hi: 'Do' }, { en: 'One per section', hi: 'Har section mein ek' }, { en: 'Any number', hi: 'Kitne bhi' }], answer: 0, why: { en: '`main` is the one real content of the page.', hi: '`main` page ka ek asli content hai.' } }, { q: { en: '? A blog post in a list of posts: which element?', hi: 'Posts ki list mein ek blog post: kaunsa element?' }, options: ['`<section>`', '`<article>`', '`<aside>`', '`<nav>`'], answer: 1, why: { en: 'It makes sense on its own.', hi: 'Woh akela bhi samajh aata hai.' } }, { q: { en: '? What is wrong with `<section>` around everything just for a background colour?', hi: 'Sirf background rang ke liye `<section>` lagana kyun galat hai?' }, options: [{ en: 'It is slower', hi: 'Dheema hai' }, { en: 'It says "a part with a topic", but there is none. Use `<div>`', hi: 'Woh "topic wala hissa" kehta hai, jo hai nahi. `<div>` lo' }, { en: `It can't have a colour`, hi: 'Uska rang nahi ho sakta' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 1, why: { en: '`div` is right when a box is only for the look.', hi: 'Sirf dikhawat ka dabba ho toh `div` sahi hai.' } }] },
    { exercise: { task: { en: 'Replace the `div` with elements that have a meaning: header, nav, main, footer. The classes go away.', hi: '`div` ko matlab wale elements se badlo: header, nav, main, footer. Classes hat jaayein.' }, starter: `<div class="header"><h1>Chess club</h1></div>
<div class="nav"><a href="#dates">Dates</a></div>
<div class="main"><p>We play every Tuesday.</p></div>
<div class="footer">© Chess club</div>`, test: 'return same("\\u003cheader>\\u003ch1>Chess club\\u003c/h1>\\u003c/header>\\n\\u003cnav>\\u003ca href=\\"#dates\\">Dates\\u003c/a>\\u003c/nav>\\n\\u003cmain>\\u003cp>We play every Tuesday.\\u003c/p>\\u003c/main>\\n\\u003cfooter>© Chess club\\u003c/footer>");', solution: `<header><h1>Chess club</h1></header>
<nav><a href="#dates">Dates</a></nav>
<main><p>We play every Tuesday.</p></main>
<footer>© Chess club</footer>` } },
    { exercise: { task: { en: 'Write a `main` with two `article`: `h2` `Rain in Kerala` with the paragraph `Schools stay open.`, and `h2` `New bridge` with the paragraph `Cars may use it from Monday.`', hi: '`main` mein do `article` likho: `h2` `Rain in Kerala` aur paragraph `Schools stay open.`, `h2` `New bridge` aur paragraph `Cars may use it from Monday.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmain>\\n  \\u003carticle>\\n    \\u003ch2>Rain in Kerala\\u003c/h2>\\n    \\u003cp>Schools stay open.\\u003c/p>\\n  \\u003c/article>\\n  \\u003carticle>\\n    \\u003ch2>New bridge\\u003c/h2>\\n    \\u003cp>Cars may use it from Monday.\\u003c/p>\\n  \\u003c/article>\\n\\u003c/main>");', solution: `<main>
  <article>
    <h2>Rain in Kerala</h2>
    <p>Schools stay open.</p>
  </article>
  <article>
    <h2>New bridge</h2>
    <p>Cars may use it from Monday.</p>
  </article>
</main>` } },
    { exercise: { task: { en: 'Give the article a `header` with the `h2` and the date paragraph, and a `footer` with the paragraph `Tags: food`.', hi: 'Article ko `header` do jisme `h2` aur date wala paragraph ho, aur `footer` jisme paragraph `Tags: food`.' }, starter: `<article>
  <h2>Best jalebi in town</h2>
  <p>4 May 2026</p>
  <p>We tested nine shops.</p>
  <p>Tags: food</p>
</article>`, test: 'return same("\\u003carticle>\\n  \\u003cheader>\\n    \\u003ch2>Best jalebi in town\\u003c/h2>\\n    \\u003cp>4 May 2026\\u003c/p>\\n  \\u003c/header>\\n  \\u003cp>We tested nine shops.\\u003c/p>\\n  \\u003cfooter>\\n    \\u003cp>Tags: food\\u003c/p>\\n  \\u003c/footer>\\n\\u003c/article>");', solution: `<article>
  <header>
    <h2>Best jalebi in town</h2>
    <p>4 May 2026</p>
  </header>
  <p>We tested nine shops.</p>
  <footer>
    <p>Tags: food</p>
  </footer>
</article>` } },
    { exercise: { task: { en: 'The tip is not part of the story. Put it into the right element.', hi: 'Tip kahani ka hissa nahi. Sahi element mein daalo.' }, starter: `<main>
  <h1>How to grow basil</h1>
  <p>Basil loves sun.</p>
  <div>Tip: snails love basil too.</div>
</main>`, test: 'return same("\\u003cmain>\\n  \\u003ch1>How to grow basil\\u003c/h1>\\n  \\u003cp>Basil loves sun.\\u003c/p>\\n  \\u003caside>Tip: snails love basil too.\\u003c/aside>\\n\\u003c/main>");', solution: `<main>
  <h1>How to grow basil</h1>
  <p>Basil loves sun.</p>
  <aside>Tip: snails love basil too.</aside>
</main>` } },
    { exercise: { task: { en: 'Put a heading and its subtitle into an `hgroup`: `h1` `Moon Night` and the paragraph `An evening of ghazals`.', hi: 'Heading aur subtitle ko `hgroup` mein daalo: `h1` `Moon Night` aur paragraph `An evening of ghazals`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003chgroup>\\n  \\u003ch1>Moon Night\\u003c/h1>\\n  \\u003cp>An evening of ghazals\\u003c/p>\\n\\u003c/hgroup>");', solution: `<hgroup>
  <h1>Moon Night</h1>
  <p>An evening of ghazals</p>
</hgroup>` } },
    { exercise: { task: { en: 'Two navigations on one page need names. Give the first `nav` the `aria-label` `Main menu`, the second `Page contents`.', hi: 'Ek page par do navigation ko naam chahiye. Pehle `nav` ko `aria-label` `Main menu`, doosre ko `Page contents` do.' }, starter: `<nav><a href="index.html">Home</a></nav>
<nav><a href="#part1">Part 1</a></nav>`, test: 'return same("\\u003cnav aria-label=\\"Main menu\\">\\u003ca href=\\"index.html\\">Home\\u003c/a>\\u003c/nav>\\n\\u003cnav aria-label=\\"Page contents\\">\\u003ca href=\\"#part1\\">Part 1\\u003c/a>\\u003c/nav>");', solution: `<nav aria-label="Main menu"><a href="index.html">Home</a></nav>
<nav aria-label="Page contents"><a href="#part1">Part 1</a></nav>` } },
    { exercise: { task: { en: 'Two sections without headings help nobody. Give the first section the `h2` `Opening hours`, the second `Address`.', hi: 'Bina heading ke do sections kisi kaam ke nahi. Pehle section ko `h2` `Opening hours`, doosre ko `Address` do.' }, starter: `<section>
  <p>9 to 6</p>
</section>
<section>
  <p>14 Park Street</p>
</section>`, test: 'return same("\\u003csection>\\n  \\u003ch2>Opening hours\\u003c/h2>\\n  \\u003cp>9 to 6\\u003c/p>\\n\\u003c/section>\\n\\u003csection>\\n  \\u003ch2>Address\\u003c/h2>\\n  \\u003cp>14 Park Street\\u003c/p>\\n\\u003c/section>");', solution: `<section>
  <h2>Opening hours</h2>
  <p>9 to 6</p>
</section>
<section>
  <h2>Address</h2>
  <p>14 Park Street</p>
</section>` } },
    { exercise: { task: { en: 'Build the skeleton of a shop from nothing: `header` with `h1`, `nav` with at least three links, one `main` with at least two `article` (each with an `h2`), an `aside` and a `footer`.', hi: 'Shop ka dhaancha shuru se banao: `h1` wala `header`, kam se kam teen links wala `nav`, ek `main` jisme kam se kam do `article` (har ek mein `h2`), ek `aside` aur ek `footer`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["header h1","nav a[href]*3+","main*1","main article*2+",["js:[...doc.querySelectorAll('article')].every((a) => a.querySelector('h2'))","Every article needs an h2.","Har article mein h2 chahiye."],"aside","footer"]);`, solution: `<header><h1>Tara Textiles</h1></header>
<nav><a href="#1">Saris</a> <a href="#2">Kurtas</a> <a href="#3">Shawls</a></nav>
<main>
  <article><h2>Silk sari</h2><p>₹4,200</p></article>
  <article><h2>Wool shawl</h2><p>₹1,900</p></article>
</main>
<aside>Free gift box this week</aside>
<footer>© 2026 Tara Textiles</footer>` } },
  ],
};
