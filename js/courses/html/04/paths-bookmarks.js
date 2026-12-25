export default {
  id: 'paths-bookmarks',
  title: { en: 'Paths, bookmarks and downloads', hi: 'Paths, bookmarks aur downloads' },
  blocks: [
    { en: `A **path** tells the browser where a file is, seen from the page that uses it.

| Path | Meaning |
|---|---|
| \`menu.html\` | in the same folder |
| \`img/logo.png\` | in the folder \`img\` below this one |
| \`../index.html\` | one folder up |
| \`../../a.css\` | two folders up |
| \`/about.html\` | from the start of the website |
| \`https://example.com/a.jpg\` | on another website |

Paths without \`https://\` are **relative**, with it they are **absolute**. Inside your own site use relative ones: they still work when you move the site.`, hi: `**Path** browser ko batata hai file kahan hai, us page se dekhkar jo use use karta hai.

| Path | Matlab |
|---|---|
| \`menu.html\` | isi folder mein |
| \`img/logo.png\` | iske neeche \`img\` folder mein |
| \`../index.html\` | ek folder upar |
| \`../../a.css\` | do folder upar |
| \`/about.html\` | website ki shuruaat se |
| \`https://example.com/a.jpg\` | doosri website par |

\`https://\` ke bina path **relative** hai, uske saath **absolute**. Apni site ke andar relative use karo: site shift karne par bhi chalte hain.` },
    { title: { en: 'A small site and its paths', hi: 'Chhoti site aur uske paths' }, code: `my-site/
  index.html
  css/style.css
  img/logo.png
  blog/first-post.html

in index.html:            <a href="blog/first-post.html">
in blog/first-post.html:  <a href="../index.html">
in blog/first-post.html:  <img src="../img/logo.png" alt="Logo">`, run: false },
    { how: { en: 'From `blog/first-post.html` you first go up with `../` out of `blog`, then down into `img`.', hi: '`blog/first-post.html` se pehle `../` se `blog` ke bahar upar jao, phir `img` mein neeche.' } },
    { warn: { en: 'Big and small letters matter on servers: `Logo.PNG` and `logo.png` are two files. On Windows it works by chance, online the picture is gone. Use small letters and no spaces.', hi: 'Server par bade-chhote akshar alag hain: `Logo.PNG` aur `logo.png` do files hain. Windows par kismat se chal jaata hai, online picture gayab. Chhote akshar aur bina space rakho.' } },
    { h: { en: 'Jump inside a page', hi: 'Page ke andar jump' } },
    { en: 'Give the target an `id`, and link to it with `#`. `#` alone, or `#top`, goes to the top of the page. `page.html#prices` opens another page at the right place.', hi: 'Jahan jaana hai use `id` do, aur `#` se link karo. Akela `#` ya `#top` page ke upar le jaata hai. `page.html#prices` doosra page sahi jagah kholta hai.' },
    { title: { en: 'A table of contents', hi: 'Contents ki list' }, code: `<style> html { scroll-behavior: smooth; } section { min-height: 260px; } </style>
<p><a href="#intro">Intro</a> <a href="#recipe">Recipe</a></p>
<section id="intro"><h2>Intro</h2><p>Kheer is rice pudding.</p></section>
<section id="recipe"><h2>Recipe</h2><p>Boil milk, add rice.</p><a href="#top">Back to the top</a></section>` },
    { how: { en: `1. \`href="#recipe"\` jumps to the element with \`id="recipe"\`.
2. \`scroll-behavior: smooth\` turns the jump into a glide.`, hi: `1. \`href="#recipe"\` \`id="recipe"\` wale element par jaata hai.
2. \`scroll-behavior: smooth\` jump ko sarakna banata hai.` } },
    { en: 'The `download` attribute saves a file instead of opening it. Its value can be a new name: `<a href="files/t1.pdf" download="Timetable.pdf">Download the timetable (PDF)</a>`. It works only for files on your own site.', hi: '`download` attribute file ko kholne ki jagah save karta hai. Value mein naya naam ho sakta hai: `<a href="files/t1.pdf" download="Timetable.pdf">Download the timetable (PDF)</a>`. Ye sirf apni site ki files par chalta hai.' },
    { quiz: [{ q: { en: '? You are in `shop/cart.html`. How do you reach `index.html` one folder up?', hi: 'Tum `shop/cart.html` mein ho. Ek folder upar `index.html` tak kaise jaoge?' }, options: ['`index.html`', '`../index.html`', '`shop/index.html`', '`./../../index.html`'], answer: 1, why: { en: '`../` means one folder up.', hi: '`../` matlab ek folder upar.' } }, { q: { en: '? What does `<a href="#faq">` do?', hi: '`<a href="#faq">` kya karta hai?' }, options: [{ en: 'Opens `faq.html`', hi: '`faq.html` kholta hai' }, { en: 'Jumps to the element with `id="faq"`', hi: '`id="faq"` wale element par jaata hai' }, { en: 'Searches for faq', hi: 'faq dhoondhta hai' }, { en: 'Colours the link', hi: 'Link rangta hai' }], answer: 1, why: { en: '`#` plus an id is a place on the page.', hi: '`#` aur id page par ek jagah hai.' } }] },
    { exercise: { task: { en: '`index.html` and the folder `photos` are next to each other. Show `goa.jpg` from this folder, alternative text `Beach in Goa`.', hi: '`index.html` aur `photos` folder saath mein hain. Is folder se `goa.jpg` dikhao, alternative text `Beach in Goa`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"photos/goa.jpg\\" alt=\\"Beach in Goa\\">");', solution: '<img src="photos/goa.jpg" alt="Beach in Goa">' } },
    { exercise: { task: { en: 'You write `blog/diwali.html`. Link `Home` to `index.html`, which is one folder up.', hi: 'Tum `blog/diwali.html` likh rahe ho. `Home` ko `index.html` se link karo, jo ek folder upar hai.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"../index.html\\">Home\\u003c/a>");', solution: '<a href="../index.html">Home</a>' } },
    { exercise: { task: { en: 'You write `blog/2026/holi.html`. Load `css/style.css` from the main folder (two up) with a `link`.', hi: 'Tum `blog/2026/holi.html` likh rahe ho. Main folder (do upar) se `css/style.css` `link` se laao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clink rel=\\"stylesheet\\" href=\\"../../css/style.css\\">");', solution: '<link rel="stylesheet" href="../../css/style.css">' } },
    { exercise: { task: { en: 'Link `Prices` to the element with the id `prices` on this page.', hi: '`Prices` ko isi page ke `prices` id wale element se link karo.' }, starter: `
<h2 id="prices">Prices</h2>`, test: 'return same("\\u003ca href=\\"#prices\\">Prices\\u003c/a>\\n\\u003ch2 id=\\"prices\\">Prices\\u003c/h2>");', solution: `<a href="#prices">Prices</a>
<h2 id="prices">Prices</h2>` } },
    { exercise: { task: { en: 'The jump does not work: the target has no id. Repair the second heading.', hi: 'Jump kaam nahi karta: target ki id nahi hai. Doosri heading theek karo.' }, starter: `<a href="#rules">Rules</a>
<h2>Teams</h2>
<h2>Rules</h2>`, test: 'return same("\\u003ca href=\\"#rules\\">Rules\\u003c/a>\\n\\u003ch2>Teams\\u003c/h2>\\n\\u003ch2 id=\\"rules\\">Rules\\u003c/h2>");', solution: `<a href="#rules">Rules</a>
<h2>Teams</h2>
<h2 id="rules">Rules</h2>` } },
    { exercise: { task: { en: 'Link `Opening hours` to the part `hours` of the page `contact.html`.', hi: '`Opening hours` ko `contact.html` page ke `hours` hisse se link karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"contact.html#hours\\">Opening hours\\u003c/a>");', solution: '<a href="contact.html#hours">Opening hours</a>' } },
    { exercise: { task: { en: 'Offer the file `files/notes.pdf` for download with the text `Download the notes (PDF)`. It is saved as `Notes.pdf`.', hi: 'File `files/notes.pdf` download ke liye do, text `Download the notes (PDF)`. Woh `Notes.pdf` naam se save ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"files/notes.pdf\\" download=\\"Notes.pdf\\">Download the notes (PDF)\\u003c/a>");', solution: '<a href="files/notes.pdf" download="Notes.pdf">Download the notes (PDF)</a>' } },
    { exercise: { task: { en: 'Write a `nav` with links `Story`, `Photos`, `Map` to `#story`, `#photos`, `#map`, and below it three `h2` with these texts and ids.', hi: '`nav` mein links `Story`, `Photos`, `Map` (`#story`, `#photos`, `#map`) likho, aur neeche inhi texts aur ids ke teen `h2`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cnav>\\u003ca href=\\"#story\\">Story\\u003c/a> \\u003ca href=\\"#photos\\">Photos\\u003c/a> \\u003ca href=\\"#map\\">Map\\u003c/a>\\u003c/nav>\\n\\u003ch2 id=\\"story\\">Story\\u003c/h2>\\n\\u003ch2 id=\\"photos\\">Photos\\u003c/h2>\\n\\u003ch2 id=\\"map\\">Map\\u003c/h2>");', solution: `<nav><a href="#story">Story</a> <a href="#photos">Photos</a> <a href="#map">Map</a></nav>
<h2 id="story">Story</h2>
<h2 id="photos">Photos</h2>
<h2 id="map">Map</h2>` } },
    { exercise: { task: { en: 'Add a smooth jump for the whole page and a link `Back to the top` to `#top` at the end.', hi: 'Poore page mein smooth jump jodo aur aakhir mein `#top` ka link `Back to the top`.' }, starter: `<h1>Long story</h1>
<p>It was a long day.</p>`, test: 'return same("\\u003cstyle>\\n  html { scroll-behavior: smooth; }\\n\\u003c/style>\\n\\u003ch1>Long story\\u003c/h1>\\n\\u003cp>It was a long day.\\u003c/p>\\n\\u003ca href=\\"#top\\">Back to the top\\u003c/a>");', solution: `<style>
  html { scroll-behavior: smooth; }
</style>
<h1>Long story</h1>
<p>It was a long day.</p>
<a href="#top">Back to the top</a>` } },
  ],
};
