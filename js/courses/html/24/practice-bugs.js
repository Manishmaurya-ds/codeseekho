export default {
  id: 'practice-bugs',
  title: { en: 'Practice: find the mistake', hi: 'Practice: galti dhoondho' },
  blocks: [
    { en: `Reading broken code is half of a developer's work. Go through these questions in this order:

1. Is every tag closed, in the right order?
2. Is every quote there?
3. Is every name spelled right?
4. Does this element belong here?
5. Does the address or the id really exist?

**Example:** \`<p>Call <a href="tel:100>100</a></p>\`. Tags fine. Quotes: after \`100\` one is missing. The right code is \`<a href="tel:100">100</a>\`.`, hi: `Toota code padhna developer ka aadha kaam hai. Is order mein dekho:

1. Har tag band hai, sahi order mein?
2. Har quote hai?
3. Har naam ki spelling sahi hai?
4. Ye element yahan ka hai?
5. Address ya id sach mein hai?

**Example:** \`<p>Call <a href="tel:100>100</a></p>\`. Tags theek. Quotes: \`100\` ke baad ek nahi. Sahi code \`<a href="tel:100">100</a>\`.` },
    { title: { en: 'The repaired line', hi: 'Theek ki gayi line' }, code: '<p>Call <a href="tel:100">100</a></p>' },
    { h: { en: 'One mistake', hi: 'Ek galti' } },
    { exercise: { task: { en: 'The heading eats the paragraph.', hi: 'Heading paragraph ko kha jaati hai.' }, starter: `<h2>Swimming pool
<p>Closed for cleaning</p>`, test: 'return same("\\u003ch2>Swimming pool\\u003c/h2>\\n\\u003cp>Closed for cleaning\\u003c/p>");', solution: `<h2>Swimming pool</h2>
<p>Closed for cleaning</p>` } },
    { exercise: { task: { en: 'The link is not clickable.', hi: 'Link click nahi hota.' }, starter: '<a hreff="gallery.html">Gallery</a>', test: 'return same("\\u003ca href=\\"gallery.html\\">Gallery\\u003c/a>");', solution: '<a href="gallery.html">Gallery</a>' } },
    { exercise: { task: { en: 'No picture appears.', hi: 'Picture nahi dikhti.' }, starter: '<img scr="pics/cat.svg" alt="Cat" width="120">', test: 'return same("\\u003cimg src=\\"pics/cat.svg\\" alt=\\"Cat\\" width=\\"120\\">");', solution: '<img src="pics/cat.svg" alt="Cat" width="120">' } },
    { exercise: { task: { en: 'The picture has the wrong file ending: the drawings are SVG.', hi: 'Picture ki file ending galat: drawings SVG hain.' }, starter: '<img src="pics/books.jpg" alt="Pile of books" width="200">', test: 'return same("\\u003cimg src=\\"pics/books.svg\\" alt=\\"Pile of books\\" width=\\"200\\">");', solution: '<img src="pics/books.svg" alt="Pile of books" width="200">' } },
    { exercise: { task: { en: 'The words stick together: `HelloWorld` should be `Hello World`.', hi: 'Shabd chipke hain: `HelloWorld` ki jagah `Hello World`.' }, starter: '<p><b>Hello</b><i>World</i></p>', test: `return same("\\u003cp>\\u003cb>Hello\\u003c/b> \\u003ci>World\\u003c/i>\\u003c/p>") && ck([["js:/^Hello\\\\s+World$/.test($('p').textContent.trim())","There should be a space between the two words.","Dono shabdon ke beech space chahiye."]]);`, solution: '<p><b>Hello</b> <i>World</i></p>' } },
    { exercise: { task: { en: 'The whole rest of the page is a link.', hi: 'Baaki poora page link ban gaya.' }, starter: `<p><a href="a.html">Read this<a></p>
<p>Not a link</p>`, test: 'return same("\\u003cp>\\u003ca href=\\"a.html\\">Read this\\u003c/a>\\u003c/p>\\n\\u003cp>Not a link\\u003c/p>");', solution: `<p><a href="a.html">Read this</a></p>
<p>Not a link</p>` } },
    { exercise: { task: { en: 'The list shows no bullets, because the items are not in a list.', hi: 'List mein bullets nahi, kyunki items list mein nahi.' }, starter: '<div><li>Sun</li><li>Moon</li></div>', test: 'return same("\\u003cul>\\u003cli>Sun\\u003c/li>\\u003cli>Moon\\u003c/li>\\u003c/ul>");', solution: '<ul><li>Sun</li><li>Moon</li></ul>' } },
    { exercise: { task: { en: 'The line break has a wrong form.', hi: 'Line break galat roop mein hai.' }, starter: '<p>One</br>Two</p>', test: 'return same("\\u003cp>One\\u003cbr>Two\\u003c/p>");', solution: '<p>One<br>Two</p>' } },
    { exercise: { task: { en: 'A heading inside a paragraph is not allowed. Make two elements.', hi: 'Paragraph ke andar heading allowed nahi. Do elements banao.' }, starter: '<p><h2>Offer</h2>Two for one</p>', test: 'return same("\\u003ch2>Offer\\u003c/h2>\\n\\u003cp>Two for one\\u003c/p>");', solution: `<h2>Offer</h2>
<p>Two for one</p>` } },
    { exercise: { task: { en: 'A link inside a link is not allowed. Only `the menu` should be a link to `menu.html`.', hi: 'Link ke andar link allowed nahi. Sirf `the menu` `menu.html` ka link ho.' }, starter: '<p><a href="x.html">Look at <a href="menu.html">the menu</a></a></p>', test: 'return same("\\u003cp>Look at \\u003ca href=\\"menu.html\\">the menu\\u003c/a>\\u003c/p>");', solution: '<p>Look at <a href="menu.html">the menu</a></p>' } },
    { exercise: { task: { en: 'The style has no effect.', hi: 'Style ka asar nahi.' }, starter: '<p style="color; green">Leaf</p>', test: 'return same("\\u003cp style=\\"color: green\\">Leaf\\u003c/p>");', solution: '<p style="color: green">Leaf</p>' } },
    { exercise: { task: { en: 'The size has no unit. It should be 28 pixels.', hi: 'Size mein unit nahi. 28 pixel chahiye.' }, starter: '<p style="font-size: 28">Big</p>', test: 'return same("\\u003cp style=\\"font-size: 28px\\">Big\\u003c/p>");', solution: '<p style="font-size: 28px">Big</p>' } },
    { exercise: { task: { en: 'The class is never found.', hi: 'Class kabhi nahi milti.' }, starter: `<style>
  #hot { color: red; }
</style>
<p class="hot">Soup</p>`, test: 'return same("\\u003cstyle>\\n  .hot { color: red; }\\n\\u003c/style>\\n\\u003cp class=\\"hot\\">Soup\\u003c/p>");', solution: `<style>
  .hot { color: red; }
</style>
<p class="hot">Soup</p>` } },
    { exercise: { task: { en: 'The comment swallows the text.', hi: 'Comment text ko nigal jaata hai.' }, starter: `<!-- start ->
<p>Can you see me?</p>`, test: 'return same("\\u003c!-- start -->\\n\\u003cp>Can you see me?\\u003c/p>");', solution: `<!-- start -->
<p>Can you see me?</p>` } },
    { exercise: { task: { en: 'The option is outside of its list.', hi: 'Option apni list ke bahar hai.' }, starter: '<select name="s"><option>Red</option></select><option>Blue</option>', test: 'return same("\\u003cselect name=\\"s\\">\\u003coption>Red\\u003c/option>\\u003coption>Blue\\u003c/option>\\u003c/select>");', solution: '<select name="s"><option>Red</option><option>Blue</option></select>' } },
    { exercise: { task: { en: 'A click on the text does not tick the box.', hi: 'Text par click se box tick nahi hota.' }, starter: '<input type="checkbox" id="ok" name="ok"> <label>Agree</label>', test: 'return same("\\u003cinput type=\\"checkbox\\" id=\\"ok\\" name=\\"ok\\"> \\u003clabel for=\\"ok\\">Agree\\u003c/label>");', solution: '<input type="checkbox" id="ok" name="ok"> <label for="ok">Agree</label>' } },
    { exercise: { task: { en: 'The audio player is invisible.', hi: 'Audio player dikhta nahi.' }, starter: '<audio src="media/bell.mp3" loop control></audio>', test: 'return same("\\u003caudio src=\\"media/bell.mp3\\" loop controls>\\u003c/audio>");', solution: '<audio src="media/bell.mp3" loop controls></audio>' } },
    { exercise: { task: { en: 'The video starts with an error, because the type is wrong.', hi: 'Video error deta hai, kyunki type galat hai.' }, starter: '<video controls><source src="media/walk.mp4" type="mp4/video"></video>', test: 'return same("\\u003cvideo controls>\\u003csource src=\\"media/walk.mp4\\" type=\\"video/mp4\\">\\u003c/video>");', solution: '<video controls><source src="media/walk.mp4" type="video/mp4"></video>' } },
    { exercise: { task: { en: 'The caption stands in the wrong place.', hi: 'Caption galat jagah hai.' }, starter: `<table>
  <tr><td>1</td></tr>
  <caption>Numbers</caption>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ccaption>Numbers\\u003c/caption>\\n  \\u003ctr>\\u003ctd>1\\u003c/td>\\u003c/tr>\\n\\u003c/table>") && ck([["src:/\\u003ctable>\\\\s*\\u003ccaption>/i","The caption is the first thing in the table.","Caption table mein sabse pehle."]]);', solution: `<table>
  <caption>Numbers</caption>
  <tr><td>1</td></tr>
</table>` } },
    { exercise: { task: { en: 'The table row lost its cell tags.', hi: 'Table row ke cell tags gum hain.' }, starter: '<table><tr>Delhi</tr><tr>Agra</tr></table>', test: 'return same("\\u003ctable>\\u003ctr>\\u003ctd>Delhi\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Agra\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><td>Delhi</td></tr><tr><td>Agra</td></tr></table>' } },
    { h: { en: 'Several mistakes', hi: 'Kai galtiyan' } },
    { exercise: { task: { en: 'Three mistakes. The page should show a heading, a list with two items and a link.', hi: 'Teen galtiyan. Page mein heading, do items ki list aur link ho.' }, starter: `<h1>Camp</h2>
<ul>
  <li>Tent
  <li>Torch</li>
</ul>
<a href="camp.html'>More</a>`, test: 'return same("\\u003ch1>Camp\\u003c/h1>\\n\\u003cul>\\n  \\u003cli>Tent\\u003c/li>\\n  \\u003cli>Torch\\u003c/li>\\n\\u003c/ul>\\n\\u003ca href=\\"camp.html\\">More\\u003c/a>");', solution: `<h1>Camp</h1>
<ul>
  <li>Tent</li>
  <li>Torch</li>
</ul>
<a href="camp.html">More</a>` } },
    { exercise: { task: { en: 'Four mistakes in a head. Doctype, charset, the closing title and the language `en`.', hi: 'Head mein chaar galtiyan. Doctype, charset, title ka closing aur bhasha `en`.' }, starter: `<html>
<head>
  <meta charset="utf8-">
  <title>Moon<title>
</head>
<body>
  <h1>Moon</h1>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Moon\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>Moon\\u003c/h1>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Moon</title>
</head>
<body>
  <h1>Moon</h1>
</body>
</html>` } },
    { exercise: { task: { en: 'A form with three mistakes: wrong nesting, missing name (`mail`), wrong type for a mail.', hi: 'Form mein teen galtiyan: galat nesting, name nahi (`mail`), mail ka galat type.' }, starter: `<form action="/go" method="post">
  <label>Mail <input type="mail"></form></label>
  <button>Go</button>`, test: 'return same("\\u003cform action=\\"/go\\" method=\\"post\\">\\n  \\u003clabel>Mail \\u003cinput type=\\"email\\" name=\\"mail\\">\\u003c/label>\\n  \\u003cbutton>Go\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/go" method="post">
  <label>Mail <input type="email" name="mail"></label>
  <button>Go</button>
</form>` } },
    { exercise: { task: { en: 'The table is one cell too wide, and a tag is not closed.', hi: 'Table ek cell zyada chaudi hai, aur ek tag band nahi.' }, starter: `<table>
  <tr><th>Day</th><th>Work</th></tr>
  <tr><td colspan="2">Monday</td><td>Garden</td></tr>
  <tr><td>Tuesday</td><td>Kitchen</tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Day\\u003c/th>\\u003cth>Work\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Monday\\u003c/td>\\u003ctd>Garden\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Tuesday\\u003c/td>\\u003ctd>Kitchen\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Day</th><th>Work</th></tr>
  <tr><td>Monday</td><td>Garden</td></tr>
  <tr><td>Tuesday</td><td>Kitchen</td></tr>
</table>` } },
    { exercise: { task: { en: 'CSS with three mistakes: a missing brace, a missing semicolon, a misspelled property. `h1` is `navy` and centred, `p` 18 pixels.', hi: 'CSS mein teen galtiyan: brace nahi, semicolon nahi, property ki spelling. `h1` `navy` aur beech, `p` 18 pixel.' }, starter: `<style>
  h1 { color: navy text-aling: center;
  p { font-size: 18px; }
</style>
<h1>Fleet</h1>
<p>Nine boats</p>`, test: 'return same("\\u003cstyle>\\n  h1 { color: navy; text-align: center; }\\n  p { font-size: 18px; }\\n\\u003c/style>\\n\\u003ch1>Fleet\\u003c/h1>\\n\\u003cp>Nine boats\\u003c/p>");', solution: `<style>
  h1 { color: navy; text-align: center; }
  p { font-size: 18px; }
</style>
<h1>Fleet</h1>
<p>Nine boats</p>` } },
    { exercise: { task: { en: 'The script looks for the wrong id and the event is misspelled. A click should write `Done`.', hi: 'Script galat id dhoondhta hai aur event ki spelling galat. Click par `Done` likhe.' }, starter: `<button id="start">Start</button>
<p id="msg"></p>
<script>
  document.querySelector('start').onClick = () => {
    document.querySelector('#message').textContent = 'Done';
  };
</script>`, test: `return ck([["js:($('#start').click(), $('#msg').textContent === 'Done')","A click should write Done into the paragraph.","Click se paragraph mein Done aaye."]]);`, solution: `<button id="start">Start</button>
<p id="msg"></p>
<script>
  document.querySelector('#start').onclick = () => {
    document.querySelector('#msg').textContent = 'Done';
  };
</script>` } },
    { exercise: { task: { en: 'The gallery repeats an id. Make classes of them and repair the CSS too.', hi: 'Gallery mein id dohrayi gayi. Class banao aur CSS bhi theek karo.' }, starter: `<style>
  #photo { border: 3px solid white; }
</style>
<img id="photo" src="photos/sea.jpg" alt="Sea" width="100">
<img id="photo" src="photos/city.jpg" alt="City" width="100">`, test: 'return same("\\u003cstyle>\\n  .photo { border: 3px solid white; }\\n\\u003c/style>\\n\\u003cimg class=\\"photo\\" src=\\"photos/sea.jpg\\" alt=\\"Sea\\" width=\\"100\\">\\n\\u003cimg class=\\"photo\\" src=\\"photos/city.jpg\\" alt=\\"City\\" width=\\"100\\">");', solution: `<style>
  .photo { border: 3px solid white; }
</style>
<img class="photo" src="photos/sea.jpg" alt="Sea" width="100">
<img class="photo" src="photos/city.jpg" alt="City" width="100">` } },
    { exercise: { task: { en: 'Everything is a `div`. Use the right elements: header, main heading, navigation, list of links, footer.', hi: 'Sab kuch `div` hai. Sahi elements lagao: header, main heading, navigation, links ki list, footer.' }, starter: `<div><div>Book club</div></div>
<div>
  <div><a href="#a">Books</a></div>
  <div><a href="#b">Dates</a></div>
</div>
<div>We meet on Fridays</div>`, test: 'return same("\\u003cheader>\\u003ch1>Book club\\u003c/h1>\\u003c/header>\\n\\u003cnav>\\n  \\u003cul>\\n    \\u003cli>\\u003ca href=\\"#a\\">Books\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#b\\">Dates\\u003c/a>\\u003c/li>\\n  \\u003c/ul>\\n\\u003c/nav>\\n\\u003cfooter>We meet on Fridays\\u003c/footer>");', solution: `<header><h1>Book club</h1></header>
<nav>
  <ul>
    <li><a href="#a">Books</a></li>
    <li><a href="#b">Dates</a></li>
  </ul>
</nav>
<footer>We meet on Fridays</footer>` } },
    { exercise: { task: { en: 'Old HTML from 1998: replace `center`, `font` and `bgcolor` by CSS in `style`. The page is `lightyellow`, the heading centred and `green`.', hi: '1998 ka HTML: `center`, `font` aur `bgcolor` ko `style` ke CSS se badlo. Page `lightyellow`, heading beech mein aur `green`.' }, starter: `<body bgcolor="lightyellow">
  <center><h1><font color="green">My homepage</font></h1></center>
</body>`, test: 'return same("\\u003cbody style=\\"background-color: lightyellow\\">\\n  \\u003ch1 style=\\"text-align: center; color: green\\">My homepage\\u003c/h1>\\n\\u003c/body>");', solution: `<body style="background-color: lightyellow">
  <h1 style="text-align: center; color: green">My homepage</h1>
</body>` } },
  ],
};
