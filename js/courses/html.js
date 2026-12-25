// HTML course. Exercises are checked inside the preview with a small JavaScript test.
import { htmlSections } from './html/index.js';
import { htmlDeep } from './html-pro-1.js';
import { htmlMedia, htmlPro } from './html-pro-2.js';

const course = {
  id: 'html',
  name: 'HTML',
  icon: 'brand-html5',
  color: '#E4572E',
  color2: '#C8401C',
  runner: 'html',
  blurb: { en: 'From your first tag to a professional level: 514 projects (premium websites, PDFs of 82 kinds, apps, calculators), 560 master tasks, HTML alone and with CSS, JavaScript, Python and SQL. 3,038 coding problems.', hi: 'Pehle tag se professional level tak: 514 projects (premium websites, 82 tarah ke PDF, apps, calculators), 560 master tasks, HTML akela aur CSS, JavaScript, Python, SQL ke saath. 3,038 coding problems.' },
  sections: [
    {
      title: { en: 'HTML basics', hi: 'HTML ki basics' },
      lessons: [
        {
          id: 'intro',
          title: { en: 'What is HTML?', hi: 'HTML kya hai?' },
          blocks: [
            { en: `**HTML** (HyperText Markup Language) describes what is on a web page. You wrap content in **tags**: an opening tag like \`<p>\` and a closing tag like \`</p>\`. Together they make an **element**.

The browser reads the tags and decides how to show each part. Press Run to see the page this code makes:`,
              hi: `**HTML** (HyperText Markup Language) batata hai ki web page par kya hai. Content ko **tags** mein lapete hain: khulne wala tag jaise \`<p>\` aur band hone wala \`</p>\`. Dono milke ek **element** banate hain.

Browser tags padh ke tay karta hai ki har hissa kaise dikhe. Run dabao aur dekho ye code kaisa page banata hai:` },
            { code: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>My first page</title>\n  </head>\n  <body>\n    <h1>Hello, web!</h1>\n    <p>This is my first web page.</p>\n  </body>\n</html>' },
            { en: `Every full page has the same skeleton:

- \`<!DOCTYPE html>\` says "this is modern HTML".
- \`<html>\` wraps everything. \`lang="en"\` is an **attribute**: extra information written inside the opening tag.
- \`<head>\` holds information *about* the page, like its \`<title>\` (shown on the browser tab).
- \`<body>\` holds everything you see.

In the rest of this course, the examples show only what goes inside \`<body>\`, to keep them short.`,
              hi: `Har poore page ka dhaancha ek jaisa hota hai:

- \`<!DOCTYPE html>\` batata hai "ye modern HTML hai".
- \`<html>\` sab kuch lapetta hai. \`lang="en"\` ek **attribute** hai: opening tag ke andar likhi extra jaankari.
- \`<head>\` mein page *ke baare mein* jaankari hoti hai, jaise \`<title>\` (browser tab par dikhta hai).
- \`<body>\` mein wo sab hota hai jo dikhta hai.

Is course ke aage ke examples mein sirf \`<body>\` ke andar wala hissa dikhaya gaya hai, taaki wo chhote rahein.` },
            { tip: { en: 'Some elements have no closing tag because they hold no content, like `<br>` (line break) and `<img>` (image).', hi: 'Kuch elements ka closing tag nahi hota kyunki unme content nahi hota, jaise `<br>` (nayi line) aur `<img>` (image).' } },
            {
              exercise: {
                task: { en: 'Make a heading `<h1>` with the text **About me** and a paragraph `<p>` that says anything about you.', hi: 'Ek heading `<h1>` banao jisme **About me** likha ho, aur ek paragraph `<p>` jisme apne baare mein kuch bhi likho.' },
                starter: '<!-- Write your HTML here -->\n',
                test: "const h = document.querySelector('h1'); const p = document.querySelector('p'); return !!h && h.textContent.trim() === 'About me' && !!p && p.textContent.trim().length > 0;",
                hint: { en: '`<h1>About me</h1>` on one line, then `<p>I like cricket.</p>`', hi: 'Ek line mein `<h1>About me</h1>`, phir `<p>Mujhe cricket pasand hai.</p>`' },
                solution: '<h1>About me</h1>\n<p>I am learning to code on CodeSeekho.</p>',
              },
            },
          ],
        },
        {
          id: 'text',
          title: { en: 'Headings, paragraphs and formatting', hi: 'Headings, paragraphs aur formatting' },
          blocks: [
            { en: `There are six heading levels, \`<h1>\` (most important) to \`<h6>\`. Use them like chapter titles, in order, not just to make text big.

\`<p>\` makes a paragraph. Inside text you can mark words with meaning:`,
              hi: `Headings ke chhe level hain, \`<h1>\` (sabse zaroori) se \`<h6>\` tak. Inhe chapter titles ki tarah order mein use karo, sirf text bada karne ke liye nahi.

\`<p>\` paragraph banata hai. Text ke andar shabdon ko matlab ke hisaab se mark kar sakte ho:` },
            { code: '<h1>Indian Railways</h1>\n<h2>Fastest trains</h2>\n<p>The <strong>Vande Bharat</strong> runs at up to <em>180 km/h</em> in trials.</p>\n<p>Book tickets on <mark>IRCTC</mark>. H<sub>2</sub>O and E = mc<sup>2</sup>.</p>\n<p>First line<br>Second line, same paragraph</p>\n<hr>\n<blockquote>“Be the change you wish to see.”</blockquote>\n<p>Use <code>print()</code> in Python. <small>Small print.</small> <del>₹500</del> ₹399</p>' },
            { en: `| Tag | Meaning |
|---|---|
| \`<strong>\` | important (bold) |
| \`<em>\` | emphasis (italic) |
| \`<mark>\` | highlighted |
| \`<sub>\` / \`<sup>\` | below / above the line |
| \`<br>\` | line break |
| \`<hr>\` | a divider line |
| \`<code>\` | computer code |
| \`<del>\` | removed text |

You can also leave notes for yourself with comments: \`<!-- like this -->\`.`,
              hi: `| Tag | Matlab |
|---|---|
| \`<strong>\` | zaroori (bold) |
| \`<em>\` | zor dena (italic) |
| \`<mark>\` | highlight |
| \`<sub>\` / \`<sup>\` | line ke neeche / upar |
| \`<br>\` | nayi line |
| \`<hr>\` | divider line |
| \`<code>\` | computer code |
| \`<del>\` | kata hua text |

Apne liye notes comments mein likh sakte ho: \`<!-- aise -->\`.` },
            {
              exercise: {
                task: { en: 'Write a paragraph that says **Price: 999** where the number 999 is inside `<strong>`.', hi: 'Ek paragraph likho jisme **Price: 999** ho, aur 999 `<strong>` ke andar ho.' },
                starter: '<p>Price: </p>\n',
                test: "const s = document.querySelector('p strong'); return !!s && s.textContent.trim() === '999';",
                solution: '<p>Price: <strong>999</strong></p>',
              },
            },
          ],
        },
        {
          id: 'links-images',
          title: { en: 'Links and images', hi: 'Links aur images' },
          blocks: [
            { en: `A **link** uses the \`<a>\` tag. The \`href\` attribute says where it goes. \`target="_blank"\` opens it in a new tab.

An **image** uses \`<img>\` with \`src\` (where the picture is) and \`alt\` (a description for people who can’t see it, and shown if the image fails to load).`,
              hi: `**Link** \`<a>\` tag se banta hai. \`href\` attribute batata hai link kahan jayega. \`target="_blank"\` nayi tab mein kholta hai.

**Image** \`<img>\` se lagti hai: \`src\` (photo kahan hai) aur \`alt\` (photo ka description, un logon ke liye jo dekh nahi sakte, aur photo load na ho to bhi dikhta hai).` },
            { code: '<p>Learn more on <a href="https://www.wikipedia.org" target="_blank">Wikipedia</a>.</p>\n<p><a href="mailto:hello@example.com">Email us</a> or <a href="tel:+911234567890">call us</a>.</p>\n\n<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Taj-Mahal.jpg/320px-Taj-Mahal.jpg"\n     alt="The Taj Mahal in Agra on a clear day" width="280">\n\n<figure>\n  <img src="does-not-exist.jpg" alt="A picture that failed to load" width="200">\n  <figcaption>If an image can’t load, its alt text shows instead.</figcaption>\n</figure>' },
            { tip: { en: 'Always write a useful `alt`. Screen readers read it aloud for blind users, and search engines use it too.', hi: 'Hamesha kaam ka `alt` likho. Screen readers use blind users ke liye bolte hain, aur search engines bhi use karte hain.' } },
            {
              exercise: {
                task: { en: 'Make a link with the text **CodeSeekho** that points to `https://example.com` and opens in a new tab.', hi: '**CodeSeekho** text wala link banao jo `https://example.com` par jaaye aur nayi tab mein khule.' },
                starter: '',
                test: "const a = document.querySelector('a'); return !!a && a.textContent.trim() === 'CodeSeekho' && a.getAttribute('href') === 'https://example.com' && a.getAttribute('target') === '_blank';",
                hint: { en: '`<a href="..." target="_blank">CodeSeekho</a>`', hi: '`<a href="..." target="_blank">CodeSeekho</a>`' },
                solution: '<a href="https://example.com" target="_blank">CodeSeekho</a>',
              },
            },
          ],
        },
        {
          id: 'lists-tables',
          title: { en: 'Lists and tables', hi: 'Lists aur tables' },
          blocks: [
            { en: `\`<ul>\` is a bulleted (unordered) list, \`<ol>\` a numbered (ordered) list. Each item is an \`<li>\`. Lists can be nested.`, hi: `\`<ul>\` bullets wali (unordered) list hai, \`<ol>\` numbers wali (ordered). Har item \`<li>\` hota hai. List ke andar list bhi ho sakti hai.` },
            { code: '<h3>Shopping list</h3>\n<ul>\n  <li>Rice</li>\n  <li>Dal</li>\n  <li>Vegetables\n    <ul><li>Onion</li><li>Tomato</li></ul>\n  </li>\n</ul>\n\n<h3>Make chai</h3>\n<ol>\n  <li>Boil water</li>\n  <li>Add tea leaves and ginger</li>\n  <li>Add milk and sugar</li>\n</ol>' },
            { en: `A **table** shows data in rows and columns: \`<table>\`, rows \`<tr>\`, header cells \`<th>\`, data cells \`<td>\`. \`colspan\` and \`rowspan\` make a cell stretch.`, hi: `**Table** data ko rows aur columns mein dikhati hai: \`<table>\`, rows \`<tr>\`, header cells \`<th>\`, data cells \`<td>\`. \`colspan\` aur \`rowspan\` se cell phailta hai.` },
            { code: '<table border="1" cellpadding="8">\n  <caption>Class 10 results</caption>\n  <thead>\n    <tr><th>Name</th><th>Maths</th><th>Science</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Asha</td><td>92</td><td>88</td></tr>\n    <tr><td>Ravi</td><td>76</td><td>81</td></tr>\n    <tr><td colspan="3">Average: 84.25</td></tr>\n  </tbody>\n</table>' },
            {
              exercise: {
                task: { en: 'Make a **numbered** list of your top 3 favourite foods.', hi: 'Apne 3 favourite khaano ki **numbered** list banao.' },
                starter: '',
                test: "const ol = document.querySelector('ol'); return !!ol && ol.querySelectorAll('li').length === 3;",
                solution: '<ol>\n  <li>Biryani</li>\n  <li>Dosa</li>\n  <li>Rajma chawal</li>\n</ol>',
              },
            },
          ],
        },
        {
          id: 'forms',
          title: { en: 'Forms and inputs', hi: 'Forms aur inputs' },
          blocks: [
            { en: `**Forms** collect information from users. Each field is an \`<input>\` (or \`<select>\`, \`<textarea>\`), and a \`<label>\` tells users what to type. Connect a label to its field with \`for\` and \`id\`.

The \`type\` attribute changes the field: \`text\`, \`email\`, \`password\`, \`number\`, \`date\`, \`checkbox\`, \`radio\`, \`range\`, \`color\`, \`file\`. On phones, \`email\` and \`number\` even show a matching keyboard.`,
              hi: `**Forms** users se jaankari lete hain. Har field ek \`<input>\` (ya \`<select>\`, \`<textarea>\`) hota hai, aur \`<label>\` batata hai kya likhna hai. Label ko field se \`for\` aur \`id\` se jodte hain.

\`type\` attribute field badal deta hai: \`text\`, \`email\`, \`password\`, \`number\`, \`date\`, \`checkbox\`, \`radio\`, \`range\`, \`color\`, \`file\`. Phone par \`email\` aur \`number\` sahi keyboard bhi dikhate hain.` },
            { code: '<form onsubmit="event.preventDefault(); alert(\'Registered: \' + this.name.value)">\n  <p><label for="name">Full name</label><br>\n     <input id="name" name="name" required placeholder="Riya Sharma"></p>\n  <p><label for="email">Email</label><br>\n     <input id="email" type="email" required></p>\n  <p><label for="course">Course</label><br>\n     <select id="course">\n       <option>Python</option><option>Web Development</option><option>SQL</option>\n     </select></p>\n  <p>Level:\n     <label><input type="radio" name="level" checked> Beginner</label>\n     <label><input type="radio" name="level"> Advanced</label></p>\n  <p><label><input type="checkbox" required> I agree to the rules</label></p>\n  <button>Register</button>\n</form>' },
            { tip: { en: '`required`, `min`, `max`, `minlength` and `pattern` make the browser check the answers before the form is sent.', hi: '`required`, `min`, `max`, `minlength` aur `pattern` se browser form bhejne se pehle jawab check karta hai.' } },
            {
              exercise: {
                task: { en: 'Make a form with a **required** email field (`type="email"`) that has a label, and a submit button.', hi: 'Ek form banao jisme label ke saath ek **required** email field (`type="email"`) ho, aur ek submit button.' },
                starter: '<form>\n\n</form>\n',
                test: "const i = document.querySelector('form input[type=email]'); return !!i && i.required && !!document.querySelector('form label') && !!document.querySelector('form button, form input[type=submit]');",
                solution: '<form>\n  <label for="mail">Email</label>\n  <input id="mail" type="email" required>\n  <button>Send</button>\n</form>',
              },
            },
          ],
        },
        {
          id: 'semantic',
          title: { en: 'Page layout with semantic tags', hi: 'Semantic tags se page layout' },
          blocks: [
            { en: `**Semantic** tags say what a part of the page *is*, not just how it looks. They help screen readers, search engines and other developers.

- \`<header>\` top of the page or a section
- \`<nav>\` main links
- \`<main>\` the main content (one per page)
- \`<article>\` a complete piece, like a blog post
- \`<section>\` a group of related content
- \`<aside>\` side content
- \`<footer>\` bottom of the page

\`<div>\` and \`<span>\` are plain boxes with no meaning, for styling only.`,
              hi: `**Semantic** tags batate hain ki page ka hissa *kya hai*, sirf kaisa dikhta hai ye nahi. Ye screen readers, search engines aur doosre developers ki madad karte hain.

- \`<header>\` page ya section ka upar wala hissa
- \`<nav>\` main links
- \`<main>\` asli content (page mein ek baar)
- \`<article>\` poora ek hissa, jaise blog post
- \`<section>\` mile-jule content ka group
- \`<aside>\` side wala content
- \`<footer>\` page ka neeche wala hissa

\`<div>\` aur \`<span>\` bina matlab ke saade dabbe hain, sirf styling ke liye.` },
            { code: '<header>\n  <h1>Desi Recipes</h1>\n  <nav><a href="#">Home</a> | <a href="#">Snacks</a> | <a href="#">Sweets</a></nav>\n</header>\n<main>\n  <article>\n    <h2>Poha in 15 minutes</h2>\n    <p>Rinse the poha, temper mustard seeds and curry leaves, then mix.</p>\n    <details>\n      <summary>Show ingredients</summary>\n      <p>Poha, onion, peanuts, turmeric, lemon</p>\n    </details>\n  </article>\n  <aside>Tip: add pomegranate on top!</aside>\n</main>\n<footer><small>© 2026 Desi Recipes</small></footer>' },
            { en: `Bonus: \`<details>\` and \`<summary>\` make a box that opens and closes without any JavaScript. Tap "Show ingredients" in the result.`, hi: `Bonus: \`<details>\` aur \`<summary>\` bina JavaScript ke khulne-band hone wala box banate hain. Result mein "Show ingredients" dabao.` },
            {
              exercise: {
                task: { en: 'Build a page skeleton with a `<header>` containing an `<h1>`, a `<main>` with at least one paragraph, and a `<footer>`.', hi: 'Ek page dhaancha banao: `<header>` jisme `<h1>` ho, `<main>` jisme kam se kam ek paragraph ho, aur ek `<footer>`.' },
                starter: '',
                test: "return !!document.querySelector('header h1') && !!document.querySelector('main p') && !!document.querySelector('footer');",
                solution: '<header><h1>My Blog</h1></header>\n<main><p>Welcome to my blog.</p></main>\n<footer>Made by me</footer>',
              },
            },
          ],
        },
      ],
    },
  ],
};

// The full course, then the short first version of it as revision.
const [basics] = course.sections;
const again = (s, en, hi) => ({ ...s, title: { en, hi } });
course.sections = [...htmlSections, again(basics, 'Revision: the basics', 'Revision: basics'), again(htmlDeep, 'Revision: HTML in depth', 'Revision: HTML gehraai se'), again(htmlMedia, 'Revision: media and graphics', 'Revision: media aur graphics'), again(htmlPro, 'Revision: professional HTML', 'Revision: professional HTML')];

export default course;
