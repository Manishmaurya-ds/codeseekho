export default {
  id: 'class-id',
  title: { en: 'Class and id', hi: 'Class aur id' },
  blocks: [
    { en: `Names for your elements:

- **class**: a group name. Many elements can share it, and one element can have several, with spaces: \`class="card new"\`.
- **id**: a name for exactly one element on the page.

Use classes for styles. Use ids for bookmarks (\`#prices\`), for labels in forms and for JavaScript. Names are case-sensitive, have no spaces and should say what it is: \`price-tag\`, not \`red2\`.`, hi: `Elements ke naam:

- **class**: group ka naam. Kai elements baant sakte hain, aur ek element ke kai ho sakte hain, space ke saath: \`class="card new"\`.
- **id**: page par bilkul ek element ka naam.

Styles ke liye class. Bookmark (\`#prices\`), form ke label aur JavaScript ke liye id. Naamon mein chhote-bade akshar ka farq hai, space nahi, aur naam bataye ki kya hai: \`price-tag\`, \`red2\` nahi.` },
    { title: { en: 'Several classes at once', hi: 'Ek saath kai classes' }, code: `<style>
  .card { padding: 16px; border: 1px solid #ccc; border-radius: 12px; margin-bottom: 10px; }
  .new { border-color: seagreen; }
  .big { font-size: 24px; }
  p.new { background: honeydew; }
  #cart { background: gold; }
</style>
<div class="card">Plain card</div>
<div class="card new">New card</div>
<p class="card new big">New and big paragraph</p>
<div class="card" id="cart">Your cart</div>` },
    { how: { en: `1. The second box gets the rules of \`.card\` and \`.new\`.
2. \`p.new\` means: only paragraphs with the class \`new\`.
3. \`#cart\` may exist only once.`, hi: `1. Doosre dabbe ko \`.card\` aur \`.new\` dono ke rules milte hain.
2. \`p.new\` matlab: sirf class \`new\` wale paragraph.
3. \`#cart\` ek hi baar ho sakta hai.` } },
    { en: `Common ways to combine selectors:

| Selector | Finds |
|---|---|
| \`.card h2\` | every \`h2\` somewhere inside \`.card\` |
| \`.card > h2\` | only direct children |
| \`h2 + p\` | the \`p\` right after an \`h2\` |
| \`.card.new\` | elements with both classes |
| \`.card, .box\` | both groups |
| \`[href^="https"]\` | attribute begins with … |
| \`li:first-child\` | the first item |`, hi: `Selectors jodne ke aam tareeke:

| Selector | Kya dhoondhta hai |
|---|---|
| \`.card h2\` | \`.card\` ke andar kahin bhi \`h2\` |
| \`.card > h2\` | sirf seedhe bachche |
| \`h2 + p\` | \`h2\` ke turant baad wala \`p\` |
| \`.card.new\` | dono class wale |
| \`.card, .box\` | dono group |
| \`[href^="https"]\` | attribute … se shuru |
| \`li:first-child\` | pehla item |` },
    { quiz: [{ q: { en: '? How often may the same id appear on a page?', hi: 'Ek id page par kitni baar aa sakti hai?' }, options: [{ en: 'Once', hi: 'Ek baar' }, { en: 'Twice', hi: 'Do baar' }, { en: 'As often as you like', hi: 'Jitni baar chaaho' }, { en: 'Once in each `div`', hi: 'Har `div` mein ek baar' }], answer: 0, why: { en: 'Links and scripts would find only the first one.', hi: 'Links aur scripts ko sirf pehla milega.' } }, { q: { en: '? What does `class="box red"` mean?', hi: '`class="box red"` ka matlab?' }, options: [{ en: 'One class with the name `box red`', hi: '`box red` naam ki ek class' }, { en: 'Two classes', hi: 'Do classes' }, { en: 'A mistake', hi: 'Galti' }, { en: 'A red box', hi: 'Laal box' }], answer: 1, why: { en: 'A space separates class names.', hi: 'Space class naamon ko alag karta hai.' } }, { q: { en: '? Which selector finds only links directly inside `nav`?', hi: 'Sirf `nav` ke seedhe andar ke links kaunsa selector dhoondhta hai?' }, options: ['`nav a`', '`nav > a`', '`nav.a`', '`nav, a`'], answer: 1, why: { en: '`>` means child, a space means anywhere inside.', hi: '`>` matlab bachcha, space matlab andar kahin bhi.' } }] },
    { exercise: { task: { en: 'Give both classes `alert` and `big` to the paragraph `Exam tomorrow`.', hi: 'Paragraph `Exam tomorrow` ko dono classes `alert` aur `big` do.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp class=\\"alert big\\">Exam tomorrow\\u003c/p>");', solution: '<p class="alert big">Exam tomorrow</p>' } },
    { exercise: { task: { en: 'The same id is used twice. Make `note` a class for both paragraphs.', hi: 'Ek hi id do baar hai. `note` ko dono paragraph ki class banao.' }, starter: `<p id="note">Bring water</p>
<p id="note">Bring a hat</p>`, test: 'return same("\\u003cp class=\\"note\\">Bring water\\u003c/p>\\n\\u003cp class=\\"note\\">Bring a hat\\u003c/p>");', solution: `<p class="note">Bring water</p>
<p class="note">Bring a hat</p>` } },
    { exercise: { task: { en: 'Colour only the `h2` inside `.offer`: `crimson`. The other `h2` stays black.', hi: 'Sirf `.offer` ke andar ka `h2` `crimson` karo. Doosra `h2` kaala rahe.' }, starter: `<style>

</style>
<div class="offer"><h2>50% off</h2></div>
<h2>About us</h2>`, test: `return same("\\u003cstyle>\\n  .offer h2 { color: crimson; }\\n\\u003c/style>\\n\\u003cdiv class=\\"offer\\">\\u003ch2>50% off\\u003c/h2>\\u003c/div>\\n\\u003ch2>About us\\u003c/h2>") && ck([["js:getComputedStyle($$('h2')[1]).color !== getComputedStyle($$('h2')[0]).color","Only the heading inside .offer may be red.","Sirf .offer ke andar ki heading laal ho."]]);`, solution: `<style>
  .offer h2 { color: crimson; }
</style>
<div class="offer"><h2>50% off</h2></div>
<h2>About us</h2>` } },
    { exercise: { task: { en: 'Write a rule for elements that have both classes `seat` and `taken`: background `lightgray`.', hi: 'Un elements ka rule likho jinme `seat` aur `taken` dono class hon: background `lightgray`.' }, starter: `<style>
  .seat { display: inline-block; padding: 12px; background: lightgreen; }
</style>
<span class="seat">A1</span> <span class="seat taken">A2</span> <span class="seat">A3</span>`, test: 'return same("\\u003cstyle>\\n  .seat { display: inline-block; padding: 12px; background: lightgreen; }\\n  .seat.taken { background: lightgray; }\\n\\u003c/style>\\n\\u003cspan class=\\"seat\\">A1\\u003c/span> \\u003cspan class=\\"seat taken\\">A2\\u003c/span> \\u003cspan class=\\"seat\\">A3\\u003c/span>");', solution: `<style>
  .seat { display: inline-block; padding: 12px; background: lightgreen; }
  .seat.taken { background: lightgray; }
</style>
<span class="seat">A1</span> <span class="seat taken">A2</span> <span class="seat">A3</span>` } },
    { exercise: { task: { en: 'Make only the first item of the list bold (`font-weight: 700`) with `li:first-child`.', hi: '`li:first-child` se sirf pehla item bold (`font-weight: 700`) karo.' }, starter: `<style>

</style>
<ul>
  <li>Winner</li>
  <li>Second</li>
  <li>Third</li>
</ul>`, test: `return same("\\u003cstyle>\\n  li:first-child { font-weight: 700; }\\n\\u003c/style>\\n\\u003cul>\\n  \\u003cli>Winner\\u003c/li>\\n  \\u003cli>Second\\u003c/li>\\n  \\u003cli>Third\\u003c/li>\\n\\u003c/ul>") && ck([["js:getComputedStyle($$('li')[1]).fontWeight === '400'","Only the first item should be bold.","Sirf pehla item bold ho."]]);`, solution: `<style>
  li:first-child { font-weight: 700; }
</style>
<ul>
  <li>Winner</li>
  <li>Second</li>
  <li>Third</li>
</ul>` } },
    { exercise: { task: { en: 'Colour links to other websites `darkorange` with the selector `a[href^="https"]`.', hi: 'Doosri websites ke links selector `a[href^="https"]` se `darkorange` karo.' }, starter: `<style>

</style>
<a href="about.html">About</a>
<a href="https://example.com">Partner</a>`, test: `return same("\\u003cstyle>\\n  a[href^=\\"https\\"] { color: darkorange; }\\n\\u003c/style>\\n\\u003ca href=\\"about.html\\">About\\u003c/a>\\n\\u003ca href=\\"https://example.com\\">Partner\\u003c/a>") && ck([["js:getComputedStyle($$('a')[0]).color !== getComputedStyle($$('a')[1]).color","The link inside the site keeps its colour.","Site ke andar ka link apna rang rakhe."]]);`, solution: `<style>
  a[href^="https"] { color: darkorange; }
</style>
<a href="about.html">About</a>
<a href="https://example.com">Partner</a>` } },
    { exercise: { task: { en: `The class names have spaces, so they don't work. Use hyphens in both places: \`price-tag\`.`, hi: 'Class naam mein space hai, isliye kaam nahi karta. Dono jagah hyphen use karo: `price-tag`.' }, starter: `<style>
  .price tag { color: green; }
</style>
<p class="price tag">₹50</p>`, test: 'return same("\\u003cstyle>\\n  .price-tag { color: green; }\\n\\u003c/style>\\n\\u003cp class=\\"price-tag\\">₹50\\u003c/p>");', solution: `<style>
  .price-tag { color: green; }
</style>
<p class="price-tag">₹50</p>` } },
  ],
};
