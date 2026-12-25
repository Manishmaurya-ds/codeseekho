export default {
  id: 'web-school-site',
  title: { en: 'Site 11: a website with several pages', hi: 'Site 11: kai pages ki website' },
  blocks: [
    { en: 'Real websites have several pages that share the same head and foot. Here you write four pages of a coaching centre. Copy each finished page into its own file, put them into one folder, and you have a complete website.', hi: 'Asli websites mein kai pages hote hain jinka head aur foot same hota hai. Yahan coaching centre ke chaar pages likhoge. Har taiyaar page apni file mein copy karo, ek folder mein rakho, poori website taiyaar.' },
    { title: { en: 'The file css/style.css for all pages', hi: 'Saare pages ki file css/style.css' }, code: `:root { --main: #14532d; --light: #f0f7f1; --accent: #f59e0b; }
* { box-sizing: border-box; }
body { margin: 0; font: 17px/1.6 system-ui, sans-serif; color: #1d2a21; }
header { background: var(--main); color: white; padding: 16px 20px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; }
header a { color: white; margin-left: 14px; }
[aria-current="page"] { color: var(--accent); text-decoration: none; }
main { max-width: 900px; margin: 0 auto; padding: 32px 20px; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
.cards article { background: var(--light); border-radius: 14px; padding: 20px; }
input, select, textarea { width: 100%; padding: 12px; font: inherit; border: 1px solid #b9cdbf; border-radius: 10px; }
label { display: block; margin: 14px 0; }
button { background: var(--accent); border: 0; padding: 14px 28px; font: inherit; border-radius: 10px; }
footer { background: var(--light); padding: 24px 20px; text-align: center; }`, run: false, lang: 'css' },
    { how: { en: 'One file for the whole website. When you change `--main` here, all four pages change.', hi: 'Poori website ke liye ek file. Yahan `--main` badlo, chaaron pages badal jaate hain.' } },
    { exercise: { task: { en: '`index.html`: a complete page. Title `Pragati Classes, Kota`, `css/style.css` linked, viewport. `header` with `strong` `Pragati Classes` and a `nav` with `Home` (`index.html`, current page), `Courses` (`courses.html`), `Timetable` (`timetable.html`), `Contact` (`contact.html`). `main` with the `h1` `Learn with a plan` and a link `See the courses` to `courses.html`. `footer` with `© 2026 Pragati Classes`.', hi: '`index.html`: poora page. Title `Pragati Classes, Kota`, `css/style.css` linked, viewport. `header` mein `strong` `Pragati Classes` aur `nav`: `Home` (`index.html`, abhi ka page), `Courses` (`courses.html`), `Timetable` (`timetable.html`), `Contact` (`contact.html`). `main` mein `h1` `Learn with a plan` aur `courses.html` ka link `See the courses`. `footer` mein `© 2026 Pragati Classes`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck([["src:/^\\\\s*\\u003c!doctype html>/i","The first line should be \\u003c!DOCTYPE html>","Pehli line \\u003c!DOCTYPE html> honi chahiye"],"html[lang]","head meta[charset]","head meta[name=\\"viewport\\"]","head title=Pragati Classes, Kota","head link[rel=\\"stylesheet\\"][href=\\"css/style.css\\"]","header strong=Pragati Classes","header nav a[href=\\"index.html\\"][aria-current=\\"page\\"]=Home","nav a[href=\\"courses.html\\"]=Courses","nav a[href=\\"timetable.html\\"]=Timetable","nav a[href=\\"contact.html\\"]=Contact","nav [aria-current]*1","main h1=Learn with a plan","main a[href=\\"courses.html\\"]=See the courses","footer=© 2026 Pragati Classes"]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pragati Classes, Kota</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header>
    <strong>Pragati Classes</strong>
    <nav>
      <a href="index.html" aria-current="page">Home</a>
      <a href="courses.html">Courses</a>
      <a href="timetable.html">Timetable</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>
  <main>
    <h1>Learn with a plan</h1>
    <a href="courses.html">See the courses</a>
  </main>
  <footer>© 2026 Pragati Classes</footer>
</body>
</html>` } },
    { exercise: { task: { en: '`courses.html`: the same frame with the title `Courses, Pragati Classes` and `Courses` as the current page. `main` has the `h1` `Courses` and a `div` with the class `cards` and three `article`, each with an `h2` and a paragraph: `Maths` / `Class 9 to 12`, `Physics` / `Class 11 and 12`, `English` / `All classes`.', hi: '`courses.html`: same dhaancha, title `Courses, Pragati Classes`, abhi ka page `Courses`. `main` mein `h1` `Courses` aur class `cards` wala `div`, teen `article`, har ek mein `h2` aur paragraph: `Maths` / `Class 9 to 12`, `Physics` / `Class 11 and 12`, `English` / `All classes`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pragati Classes, Kota</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header>
    <strong>Pragati Classes</strong>
    <nav>
      <a href="index.html" aria-current="page">Home</a>
      <a href="courses.html">Courses</a>
      <a href="timetable.html">Timetable</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>
  <main>
  </main>
  <footer>© 2026 Pragati Classes</footer>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Courses, Pragati Classes\\u003c/title>\\n  \\u003clink rel=\\"stylesheet\\" href=\\"css/style.css\\">\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cstrong>Pragati Classes\\u003c/strong>\\n    \\u003cnav>\\n      \\u003ca href=\\"index.html\\">Home\\u003c/a>\\n      \\u003ca href=\\"courses.html\\" aria-current=\\"page\\">Courses\\u003c/a>\\n      \\u003ca href=\\"timetable.html\\">Timetable\\u003c/a>\\n      \\u003ca href=\\"contact.html\\">Contact\\u003c/a>\\n    \\u003c/nav>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003ch1>Courses\\u003c/h1>\\n    \\u003cdiv class=\\"cards\\">\\n      \\u003carticle>\\u003ch2>Maths\\u003c/h2>\\u003cp>Class 9 to 12\\u003c/p>\\u003c/article>\\n      \\u003carticle>\\u003ch2>Physics\\u003c/h2>\\u003cp>Class 11 and 12\\u003c/p>\\u003c/article>\\n      \\u003carticle>\\u003ch2>English\\u003c/h2>\\u003cp>All classes\\u003c/p>\\u003c/article>\\n    \\u003c/div>\\n  \\u003c/main>\\n  \\u003cfooter>© 2026 Pragati Classes\\u003c/footer>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Courses, Pragati Classes</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header>
    <strong>Pragati Classes</strong>
    <nav>
      <a href="index.html">Home</a>
      <a href="courses.html" aria-current="page">Courses</a>
      <a href="timetable.html">Timetable</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>
  <main>
    <h1>Courses</h1>
    <div class="cards">
      <article><h2>Maths</h2><p>Class 9 to 12</p></article>
      <article><h2>Physics</h2><p>Class 11 and 12</p></article>
      <article><h2>English</h2><p>All classes</p></article>
    </div>
  </main>
  <footer>© 2026 Pragati Classes</footer>
</body>
</html>` } },
    { exercise: { task: { en: '`timetable.html`: write only the `main`: the `h1` `Timetable` and a table with the caption `Evening batches`, a `thead` with `Day`, `5 pm`, `6 pm` and a `tbody` with three rows whose first cell is a `th`: `Mon` `Maths` `Physics`; `Wed` `English` over both columns; `Fri` `Physics` `Maths`.', hi: '`timetable.html`: sirf `main` likho: `h1` `Timetable` aur table: caption `Evening batches`, `thead` mein `Day`, `5 pm`, `6 pm`, `tbody` mein teen rows, pehla cell `th`: `Mon` `Maths` `Physics`; `Wed` `English` dono columns par; `Fri` `Physics` `Maths`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmain>\\n  \\u003ch1>Timetable\\u003c/h1>\\n  \\u003ctable>\\n    \\u003ccaption>Evening batches\\u003c/caption>\\n    \\u003cthead>\\n      \\u003ctr>\\u003cth>Day\\u003c/th>\\u003cth>5 pm\\u003c/th>\\u003cth>6 pm\\u003c/th>\\u003c/tr>\\n    \\u003c/thead>\\n    \\u003ctbody>\\n      \\u003ctr>\\u003cth>Mon\\u003c/th>\\u003ctd>Maths\\u003c/td>\\u003ctd>Physics\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth>Wed\\u003c/th>\\u003ctd colspan=\\"2\\">English\\u003c/td>\\u003c/tr>\\n      \\u003ctr>\\u003cth>Fri\\u003c/th>\\u003ctd>Physics\\u003c/td>\\u003ctd>Maths\\u003c/td>\\u003c/tr>\\n    \\u003c/tbody>\\n  \\u003c/table>\\n\\u003c/main>");', solution: `<main>
  <h1>Timetable</h1>
  <table>
    <caption>Evening batches</caption>
    <thead>
      <tr><th>Day</th><th>5 pm</th><th>6 pm</th></tr>
    </thead>
    <tbody>
      <tr><th>Mon</th><td>Maths</td><td>Physics</td></tr>
      <tr><th>Wed</th><td colspan="2">English</td></tr>
      <tr><th>Fri</th><td>Physics</td><td>Maths</td></tr>
    </tbody>
  </table>
</main>` } },
    { exercise: { task: { en: '`contact.html`: write the `main`: the `h1` `Contact`, a form (`action` `/contact`, `post`) with three labels around fields: `Name ` (`name`, needed), `Phone ` (type `tel`, `phone`, needed), `Question ` (a `textarea` `question`), the button `Send`, and below the form an `address` with `12 Station Road, Kota`.', hi: '`contact.html`: `main` likho: `h1` `Contact`, form (`action` `/contact`, `post`), teen labels: `Name ` (`name`, zaroori), `Phone ` (type `tel`, `phone`, zaroori), `Question ` (`textarea` `question`), button `Send`, form ke neeche `address` mein `12 Station Road, Kota`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmain>\\n  \\u003ch1>Contact\\u003c/h1>\\n  \\u003cform action=\\"/contact\\" method=\\"post\\">\\n    \\u003clabel>Name \\u003cinput name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Phone \\u003cinput type=\\"tel\\" name=\\"phone\\" required>\\u003c/label>\\n    \\u003clabel>Question \\u003ctextarea name=\\"question\\">\\u003c/textarea>\\u003c/label>\\n    \\u003cbutton>Send\\u003c/button>\\n  \\u003c/form>\\n  \\u003caddress>12 Station Road, Kota\\u003c/address>\\n\\u003c/main>");', solution: `<main>
  <h1>Contact</h1>
  <form action="/contact" method="post">
    <label>Name <input name="name" required></label>
    <label>Phone <input type="tel" name="phone" required></label>
    <label>Question <textarea name="question"></textarea></label>
    <button>Send</button>
  </form>
  <address>12 Station Road, Kota</address>
</main>` } },
    { exercise: { task: { en: 'Marking the current page by script: compare the end of each link address with `here` and set `aria-current="page"` on the right one. Then one `header` fits all pages.', hi: 'Script se abhi ka page mark karo: har link ka address `here` se compare karo aur sahi par `aria-current="page"` lagao. Phir ek hi `header` saare pages par.' }, starter: `<nav><a href="index.html">Home</a> <a href="courses.html">Courses</a> <a href="contact.html">Contact</a></nav>
<script>
  const here = 'courses.html'; // on a real site: location.pathname.split('/').pop() || 'index.html'

</script>`, test: `return ck([["js:$$('nav [aria-current=\\"page\\"]').length === 1 && $('nav [aria-current=\\"page\\"]').textContent === 'Courses'","Only Courses should be marked.","Sirf Courses mark ho."]]);`, solution: `<nav><a href="index.html">Home</a> <a href="courses.html">Courses</a> <a href="contact.html">Contact</a></nav>
<script>
  const here = 'courses.html'; // on a real site: location.pathname.split('/').pop() || 'index.html'
  document.querySelectorAll('nav a').forEach((a) => {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });
</script>` } },
  ],
};
