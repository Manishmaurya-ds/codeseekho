export default {
  id: 'css-in-html',
  title: { en: 'Three ways to add CSS', hi: 'CSS lagane ke teen tareeke' },
  blocks: [
    { en: `| Way | Where | Good for |
|---|---|---|
| **Inline** | \`style="…"\` on one element | a quick test, HTML mails |
| **Internal** | \`<style>\` in the head | one single page |
| **External** | a file \`style.css\`, linked in the head | a whole website |

In a \`<style>\` element you write **rules**. A rule has a **selector** (who?) and declarations in braces (what?):

\`h1 { color: teal; }\` means: all \`h1\` on this page are teal.`, hi: `| Tareeka | Kahan | Kab achha |
|---|---|---|
| **Inline** | ek element par \`style="…"\` | jaldi test, HTML mail |
| **Internal** | head mein \`<style>\` | sirf ek page |
| **External** | file \`style.css\`, head mein link | poori website |

\`<style>\` mein **rules** likhte hain. Rule mein **selector** (kaun?) aur braces mein declarations (kya?) hote hain:

\`h1 { color: teal; }\` ka matlab: is page ke saare \`h1\` teal.` },
    { title: { en: 'One rule for many elements', hi: 'Kai elements ke liye ek rule' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Spice market</title>
  <style>
    body { background-color: #fff8ec; font-family: Georgia, serif; }
    h1 { color: brown; }
    p { font-size: 18px; }
    .hot { color: red; }
    #total { background-color: gold; }
  </style>
</head>
<body>
  <h1>Spice market</h1>
  <p>Turmeric 40</p>
  <p class="hot">Red chilli 60</p>
  <p class="hot">Black pepper 90</p>
  <p id="total">Total 190</p>
</body>
</html>` },
    { how: { en: `1. \`body\`, \`h1\` and \`p\` are selectors for elements: they mean all elements with this name.
2. \`.hot\` with a dot means: all elements with \`class="hot"\`. Many elements may share a class.
3. \`#total\` with a hash means: the one element with \`id="total"\`.
4. The HTML stays clean. To change all prices you change one line.`, hi: `1. \`body\`, \`h1\` aur \`p\` elements ke selector hain: is naam ke saare elements.
2. Dot wala \`.hot\`: \`class="hot"\` wale saare elements. Kai elements ek class baant sakte hain.
3. Hash wala \`#total\`: \`id="total"\` wala ek element.
4. HTML saaf rehta hai. Saare daam badalne ke liye ek line badlo.` } },
    { title: { en: 'The external way: two files', hi: 'External tareeka: do files' }, code: `<!-- index.html -->
<head>
  <link rel="stylesheet" href="style.css">
</head>

/* style.css: only CSS, no tags */
h1 { color: brown; }
p { font-size: 18px; }`, run: false },
    { how: { en: `1. \`<link>\` in the head loads the file. \`rel="stylesheet"\` says what it is, \`href\` where it is.
2. The CSS file holds only rules, no \`<style>\` tag.
3. Ten pages can link to the same file: change it once, and all ten pages change.`, hi: `1. Head ka \`<link>\` file laata hai. \`rel="stylesheet"\` batata hai ye kya hai, \`href\` kahan hai.
2. CSS file mein sirf rules hote hain, \`<style>\` tag nahi.
3. Das pages ek hi file link kar sakte hain: ek baar badlo, das pages badal jaayenge.` } },
    { tip: { en: 'If several rules want the same thing, the stronger one wins: inline beats `#id`, `#id` beats `.class`, `.class` beats an element name. With equal strength the last rule wins.', hi: 'Agar kai rules ek hi cheez chahte hain toh taakatwar jeetta hai: inline `#id` ko harata hai, `#id` `.class` ko, `.class` element naam ko. Barabar taakat mein aakhri rule jeetta hai.' } },
    { quiz: [{ q: { en: '? Which selector finds all elements with `class="card"`?', hi: '`class="card"` wale saare elements kaunsa selector dhoondhta hai?' }, options: ['`card`', '`#card`', '`.card`', '`<card>`'], answer: 2, why: { en: 'Dot for class, hash for id.', hi: 'Class ke liye dot, id ke liye hash.' } }, { q: { en: '? Twenty pages should look the same. Which way is best?', hi: 'Bees pages ek jaise dikhne chahiye. Kaunsa tareeka best?' }, options: ['Inline', { en: 'A `<style>` in every page', hi: 'Har page mein `<style>`' }, { en: 'One external file', hi: 'Ek external file' }, { en: 'No CSS', hi: 'CSS nahi' }], answer: 2, why: { en: 'One file, one change, all pages.', hi: 'Ek file, ek badlaav, saare pages.' } }, { q: { en: '? `p { color: blue; }` and `<p style="color: red">`: which colour?', hi: '`p { color: blue; }` aur `<p style="color: red">`: kaunsa rang?' }, options: [{ en: 'Blue', hi: 'Neela' }, { en: 'Red', hi: 'Laal' }, { en: 'Purple', hi: 'Baingani' }, { en: 'Black', hi: 'Kaala' }], answer: 1, why: { en: 'Inline is stronger.', hi: 'Inline zyada taakatwar hai.' } }] },
    { exercise: { task: { en: 'Add a `<style>` element at the start that makes all paragraphs `navy`.', hi: 'Shuru mein `<style>` element jodo jo saare paragraph `navy` kare.' }, starter: `<p>One</p>
<p>Two</p>`, test: 'return same("\\u003cstyle>\\n  p { color: navy; }\\n\\u003c/style>\\n\\u003cp>One\\u003c/p>\\n\\u003cp>Two\\u003c/p>");', solution: `<style>
  p { color: navy; }
</style>
<p>One</p>
<p>Two</p>` } },
    { exercise: { task: { en: 'Write a rule for `h2`: colour `darkorange`, letters 30 pixels big.', hi: '`h2` ka rule likho: rang `darkorange`, akshar 30 pixel.' }, starter: `<style>

</style>
<h2>Morning show</h2>
<h2>Evening show</h2>`, test: 'return same("\\u003cstyle>\\n  h2 { color: darkorange; font-size: 30px; }\\n\\u003c/style>\\n\\u003ch2>Morning show\\u003c/h2>\\n\\u003ch2>Evening show\\u003c/h2>");', solution: `<style>
  h2 { color: darkorange; font-size: 30px; }
</style>
<h2>Morning show</h2>
<h2>Evening show</h2>` } },
    { exercise: { task: { en: 'Write a rule for the class `new` with a `lightgreen` background.', hi: 'Class `new` ka rule likho, background `lightgreen`.' }, starter: `<style>

</style>
<p>Mango pickle</p>
<p class="new">Lemon pickle</p>`, test: 'return same("\\u003cstyle>\\n  .new { background-color: lightgreen; }\\n\\u003c/style>\\n\\u003cp>Mango pickle\\u003c/p>\\n\\u003cp class=\\"new\\">Lemon pickle\\u003c/p>");', solution: `<style>
  .new { background-color: lightgreen; }
</style>
<p>Mango pickle</p>
<p class="new">Lemon pickle</p>` } },
    { exercise: { task: { en: 'The rule for `.sale` is ready. Give the class to the second and third paragraph.', hi: '`.sale` ka rule taiyaar hai. Doosre aur teesre paragraph ko ye class do.' }, starter: `<style>
  .sale { color: crimson; }
</style>
<p>Jeans 999</p>
<p>Shirt 499</p>
<p>Cap 199</p>`, test: 'return same("\\u003cstyle>\\n  .sale { color: crimson; }\\n\\u003c/style>\\n\\u003cp>Jeans 999\\u003c/p>\\n\\u003cp class=\\"sale\\">Shirt 499\\u003c/p>\\n\\u003cp class=\\"sale\\">Cap 199\\u003c/p>");', solution: `<style>
  .sale { color: crimson; }
</style>
<p>Jeans 999</p>
<p class="sale">Shirt 499</p>
<p class="sale">Cap 199</p>` } },
    { exercise: { task: { en: 'Write a rule for the element with the id `winner`: background `gold`, text in the centre.', hi: '`winner` id wale element ka rule likho: background `gold`, text beech mein.' }, starter: `<style>

</style>
<p>Second: Omar</p>
<p id="winner">First: Diya</p>`, test: 'return same("\\u003cstyle>\\n  #winner { background-color: gold; text-align: center; }\\n\\u003c/style>\\n\\u003cp>Second: Omar\\u003c/p>\\n\\u003cp id=\\"winner\\">First: Diya\\u003c/p>");', solution: `<style>
  #winner { background-color: gold; text-align: center; }
</style>
<p>Second: Omar</p>
<p id="winner">First: Diya</p>` } },
    { exercise: { task: { en: 'The braces are broken. Repair the CSS: all `h1` are `purple`, all `p` have 20 pixel letters.', hi: 'Braces toote hain. CSS theek karo: saare `h1` `purple`, saare `p` 20 pixel ke.' }, starter: `<style>
  h1 { color: purple;
  p ( font-size: 20px; )
</style>
<h1>Quiz night</h1>
<p>Starts at eight.</p>`, test: 'return same("\\u003cstyle>\\n  h1 { color: purple; }\\n  p { font-size: 20px; }\\n\\u003c/style>\\n\\u003ch1>Quiz night\\u003c/h1>\\n\\u003cp>Starts at eight.\\u003c/p>");', solution: `<style>
  h1 { color: purple; }
  p { font-size: 20px; }
</style>
<h1>Quiz night</h1>
<p>Starts at eight.</p>` } },
    { exercise: { task: { en: 'Move the inline styles into one rule for `p`. The paragraphs lose their `style` attribute and look the same as before.', hi: 'Inline styles ko `p` ke ek rule mein le jao. Paragraphs ka `style` attribute hat jaaye aur woh pehle jaise dikhein.' }, starter: `<p style="color: teal; font-size: 18px">Tea</p>
<p style="color: teal; font-size: 18px">Coffee</p>
<p style="color: teal; font-size: 18px">Juice</p>`, test: 'return same("\\u003cstyle>\\n  p { color: teal; font-size: 18px; }\\n\\u003c/style>\\n\\u003cp>Tea\\u003c/p>\\n\\u003cp>Coffee\\u003c/p>\\n\\u003cp>Juice\\u003c/p>");', solution: `<style>
  p { color: teal; font-size: 18px; }
</style>
<p>Tea</p>
<p>Coffee</p>
<p>Juice</p>` } },
    { exercise: { task: { en: 'Link the external file `css/shop.css` in the head of this page, below the title.', hi: 'Is page ke head mein title ke neeche external file `css/shop.css` link karo.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shop</title>
</head>
<body>
  <h1>Shop</h1>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Shop\\u003c/title>\\n  \\u003clink rel=\\"stylesheet\\" href=\\"css/shop.css\\">\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>Shop\\u003c/h1>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shop</title>
  <link rel="stylesheet" href="css/shop.css">
</head>
<body>
  <h1>Shop</h1>
</body>
</html>` } },
    { exercise: { task: { en: 'Style `h1` and `h2` with one rule: write both selectors with a comma between them, colour `seagreen`.', hi: '`h1` aur `h2` ko ek hi rule se style do: dono selector comma ke saath, rang `seagreen`.' }, starter: `<style>

</style>
<h1>Farm</h1>
<h2>Animals</h2>`, test: 'return same("\\u003cstyle>\\n  h1, h2 { color: seagreen; }\\n\\u003c/style>\\n\\u003ch1>Farm\\u003c/h1>\\n\\u003ch2>Animals\\u003c/h2>");', solution: `<style>
  h1, h2 { color: seagreen; }
</style>
<h1>Farm</h1>
<h2>Animals</h2>` } },
    { exercise: { task: { en: 'Only links inside `nav` should be `white`. Write the selector `nav a`.', hi: 'Sirf `nav` ke andar ke links `white` hon. Selector `nav a` likho.' }, starter: `<style>
  nav { background-color: black; }
</style>
<nav><a href="#">Home</a> <a href="#">Songs</a></nav>
<p><a href="#">A normal link</a></p>`, test: 'return same("\\u003cstyle>\\n  nav { background-color: black; }\\n  nav a { color: white; }\\n\\u003c/style>\\n\\u003cnav>\\u003ca href=\\"#\\">Home\\u003c/a> \\u003ca href=\\"#\\">Songs\\u003c/a>\\u003c/nav>\\n\\u003cp>\\u003ca href=\\"#\\">A normal link\\u003c/a>\\u003c/p>");', solution: `<style>
  nav { background-color: black; }
  nav a { color: white; }
</style>
<nav><a href="#">Home</a> <a href="#">Songs</a></nav>
<p><a href="#">A normal link</a></p>` } },
  ],
};
