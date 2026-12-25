export default {
  id: 'selector-gym',
  title: { en: 'Mixed practice: which selector?', hi: 'Mili-juli practice: kaunsa selector?' },
  blocks: [
    { en: 'One page, twelve orders. There is always more than one good answer, only the result counts.', hi: 'Ek page, baarah order. Hamesha ek se zyada achhe jawab hain, sirf nateeja ginta hai.' },
    { exercise: { task: { en: '`background: gold` for every book that is **not** sold.', hi: 'Har book jo **biki nahi**: `background: gold`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet(".book:not(.sold) {\\n  background: gold;\\n}");', solution: `.book:not(.sold) {
  background: gold;
}` } },
    { exercise: { task: { en: '`color: crimson` for the price in the new book.', hi: 'Nayi book ka daam: `color: crimson`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet(".new .price {\\n  color: crimson;\\n}");', solution: `.new .price {
  color: crimson;
}` } },
    { exercise: { task: { en: '`text-decoration: line-through` for the title of the sold book.', hi: 'Biki book ka title: `text-decoration: line-through`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet(".sold h2 {\\n  text-decoration: line-through;\\n}");', solution: `.sold h2 {
  text-decoration: line-through;
}` } },
    { exercise: { task: { en: '`font-weight: bold` for the link that leaves the site (its address begins with `https`).', hi: 'Jo link site se bahar jaata hai (address `https` se shuru): `font-weight: bold`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet("a[href^=\\"https\\"] {\\n  font-weight: bold;\\n}");', solution: `a[href^="https"] {
  font-weight: bold;
}` } },
    { exercise: { task: { en: '`outline: 3px solid crimson` for the book that has a `.left` inside.', hi: 'Jis book ke andar `.left` hai: `outline: 3px solid crimson`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet(".book:has(.left) {\\n  outline: 3px solid crimson;\\n}");', solution: `.book:has(.left) {
  outline: 3px solid crimson;
}` } },
    { exercise: { task: { en: '`font-style: italic` for the first paragraph of **each** book (the author).', hi: '**Har** book ka pehla paragraph (author): `font-style: italic`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet(".book p:first-of-type {\\n  font-style: italic;\\n}");', solution: `.book p:first-of-type {
  font-style: italic;
}` } },
    { exercise: { task: { en: '`background: lavender` for the second book.', hi: 'Doosri book: `background: lavender`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet(".book:nth-child(2) {\\n  background: lavender;\\n}");', solution: `.book:nth-child(2) {
  background: lavender;
}` } },
    { exercise: { task: { en: '`color: teal` for all headings, `h1` and `h2`, with one selector `:is`.', hi: 'Saari headings, `h1` aur `h2`: `color: teal`, ek `:is` se.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet(":is(h1, h2) {\\n  color: teal;\\n}");', solution: `:is(h1, h2) {
  color: teal;
}` } },
    { exercise: { task: { en: '`letter-spacing: 2px` for paragraphs that are **direct** children of the `footer`.', hi: '`footer` ke **seedhe** bachche paragraph: `letter-spacing: 2px`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet("footer > p {\\n  letter-spacing: 2px;\\n}");', solution: `footer > p {
  letter-spacing: 2px;
}` } },
    { exercise: { task: { en: '`background: mistyrose` for fields that must be filled.', hi: 'Jo field bharna zaroori: `background: mistyrose`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet("input:required {\\n  background: mistyrose;\\n}");', solution: `input:required {
  background: mistyrose;
}` } },
    { exercise: { task: { en: '`color: seagreen` for a price that comes directly before a `.left`: use `:has(+ .left)`.', hi: 'Daam jo `.left` ke theek pehle hai: `color: seagreen`, `:has(+ .left)` lagao.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet(".price:has(+ .left) {\\n  color: seagreen;\\n}");', solution: `.price:has(+ .left) {
  color: seagreen;
}` } },
    { exercise: { task: { en: '`text-transform: uppercase` for the last link of the menu.', hi: 'Menu ka aakhri link: `text-transform: uppercase`.' }, html: `<header><h1>Fort Books</h1><nav><a href="#new">New</a><a href="#used">Used</a><a href="https://example.org">Shop</a></nav></header>
<main>
  <article class="book new"><h2>Red Thread</h2><p>By Ilaria</p><p class="price">₹450</p></article>
  <article class="book"><h2>The Lift</h2><p>By Omar</p><p class="price">₹300</p><p class="left">Last one</p></article>
  <article class="book sold"><h2>Slow Boats</h2><p>By Asha</p><p class="price">₹520</p></article>
  <form><label>Mail <input type="email" required></label><button>Tell me</button></form>
</main>
<footer><p>Open until one at night</p></footer>`, starter: '', test: 'return sheet("nav a:last-child {\\n  text-transform: uppercase;\\n}");', solution: `nav a:last-child {
  text-transform: uppercase;
}` } },
  ],
};
