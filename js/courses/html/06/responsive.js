export default {
  id: 'responsive',
  title: { en: 'Responsive pages', hi: 'Responsive pages' },
  blocks: [
    { en: `A **responsive** page looks good on a phone, a tablet and a big screen. You need four things:

1. The viewport line in the head. Without it a phone shows a tiny desktop page.
2. Flexible sizes: \`%\`, \`max-width\`, \`fr\`, \`rem\`, \`vw\`.
3. Flexible pictures: \`max-width: 100%; height: auto\`.
4. **Media queries** for the rest: \`@media (min-width: 700px) { … }\` applies only on screens of 700 pixels and more.

Start with the phone version and add rules for bigger screens. This is called **mobile first**.`, hi: `**Responsive** page phone, tablet aur badi screen par achha dikhta hai. Chaar cheezein chahiye:

1. Head mein viewport line. Uske bina phone chhota desktop page dikhata hai.
2. Lacheele size: \`%\`, \`max-width\`, \`fr\`, \`rem\`, \`vw\`.
3. Lacheeli pictures: \`max-width: 100%; height: auto\`.
4. Baaki ke liye **media queries**: \`@media (min-width: 700px) { … }\` sirf 700 pixel aur usse badi screen par lagta hai.

Phone version se shuru karo aur badi screen ke rules jodo. Ise **mobile first** kehte hain.` },
    { title: { en: 'One column on a phone, three on a computer', hi: 'Phone par ek column, computer par teen' }, code: `<style>
  * { box-sizing: border-box; }
  .cards { display: grid; gap: 14px; }
  .cards article { background: #f3eee6; padding: 20px; border-radius: 14px; }
  h1 { font-size: clamp(28px, 7vw, 64px); }
  @media (min-width: 700px) {
    .cards { grid-template-columns: repeat(3, 1fr); }
  }
</style>
<h1>Fresh every morning</h1>
<div class="cards">
  <article>Bread</article><article>Cake</article><article>Buns</article>
</div>` },
    { how: { en: `1. Without a media query there is one column: good for phones.
2. From 700 pixels on there are three.
3. \`clamp(28px, 7vw, 64px)\`: never smaller than 28, never bigger than 64, in between 7% of the screen width.
4. Turn your phone sideways or use the full page button to see the change.`, hi: `1. Media query ke bina ek column: phone ke liye achha.
2. 700 pixel se teen columns.
3. \`clamp(28px, 7vw, 64px)\`: 28 se chhota nahi, 64 se bada nahi, beech mein screen ka 7%.
4. Phone tedha karo ya full page button dabao, badlaav dikhega.` } },
    { en: `| Unit | Meaning |
|---|---|
| \`%\` | part of the parent |
| \`vw\`, \`vh\` | 1% of the width or height of the screen |
| \`rem\` | letter size of the page (normally 16 pixels) |
| \`em\` | letter size of this element |
| \`ch\` | width of one character |

\`rem\` = pixels ÷ 16, so 24 pixels are \`1.5rem\`.`, hi: `| Unit | Matlab |
|---|---|
| \`%\` | parent ka hissa |
| \`vw\`, \`vh\` | screen ki chaudai ya lambai ka 1% |
| \`rem\` | page ka akshar size (normally 16 pixel) |
| \`em\` | is element ka akshar size |
| \`ch\` | ek akshar ki chaudai |

\`rem\` = pixel ÷ 16, toh 24 pixel \`1.5rem\` hai.` },
    { quiz: [{ q: { en: '? Which line is needed so that a phone uses its real width?', hi: 'Phone asli chaudai use kare, iske liye kaunsi line chahiye?' }, options: ['`<meta charset="utf-8">`', '`<meta name="viewport" content="width=device-width, initial-scale=1">`', '`<style>`', '`<title>`'], answer: 1, why: { en: `Media queries don't work properly without it.`, hi: 'Iske bina media queries sahi nahi chalti.' } }, { q: { en: '? When does `@media (max-width: 600px)` apply?', hi: '`@media (max-width: 600px)` kab lagta hai?' }, options: [{ en: 'On screens up to 600 pixels', hi: '600 pixel tak ki screen par' }, { en: 'From 600 pixels on', hi: '600 pixel se upar' }, { en: 'Only at exactly 600', hi: 'Sirf exactly 600 par' }, { en: 'Always', hi: 'Hamesha' }], answer: 0, why: { en: 'max = at most, min = at least.', hi: 'max = zyada se zyada, min = kam se kam.' } }, { q: { en: '? How many pixels are `2rem` normally?', hi: '`2rem` normally kitne pixel?' }, options: ['2', '20', '32', '200'], answer: 2, why: { en: '2 × 16.', hi: '2 × 16.' } }] },
    { exercise: { task: { en: 'Add the viewport line to the head, below the charset.', hi: 'Head mein charset ke neeche viewport line jodo.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Menu</title>
</head>
<body><h1>Menu</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Menu\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Menu\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Menu</title>
</head>
<body><h1>Menu</h1></body>
</html>` } },
    { exercise: { task: { en: 'From 800 pixels on, `.cards` should have two equal columns.', hi: '800 pixel se `.cards` mein do barabar columns hon.' }, starter: `<style>
  .cards { display: grid; gap: 10px; }
</style>
<div class="cards"><div>A</div><div>B</div></div>`, test: 'return same("\\u003cstyle>\\n  .cards { display: grid; gap: 10px; }\\n  @media (min-width: 800px) {\\n    .cards { grid-template-columns: 1fr 1fr; }\\n  }\\n\\u003c/style>\\n\\u003cdiv class=\\"cards\\">\\u003cdiv>A\\u003c/div>\\u003cdiv>B\\u003c/div>\\u003c/div>");', solution: `<style>
  .cards { display: grid; gap: 10px; }
  @media (min-width: 800px) {
    .cards { grid-template-columns: 1fr 1fr; }
  }
</style>
<div class="cards"><div>A</div><div>B</div></div>` } },
    { exercise: { task: { en: 'Hide the element `.map` on screens up to 500 pixels.', hi: '500 pixel tak ki screen par `.map` chhupao.' }, starter: `<style>
  .map { background: #cde7cd; padding: 60px; }
</style>
<div class="map">Big map</div>`, test: 'return same("\\u003cstyle>\\n  .map { background: #cde7cd; padding: 60px; }\\n  @media (max-width: 500px) {\\n    .map { display: none; }\\n  }\\n\\u003c/style>\\n\\u003cdiv class=\\"map\\">Big map\\u003c/div>");', solution: `<style>
  .map { background: #cde7cd; padding: 60px; }
  @media (max-width: 500px) {
    .map { display: none; }
  }
</style>
<div class="map">Big map</div>` } },
    { exercise: { task: { en: 'This box is 900 pixels wide and runs out of the phone. Make it at most 900 pixels wide instead, and centre it.', hi: 'Ye dabba 900 pixel chauda hai aur phone se bahar jaata hai. Ise zyada se zyada 900 pixel karo, aur beech mein laao.' }, starter: `<style>
  .wrap { width: 900px; }
</style>
<div class="wrap">Welcome to our school</div>`, test: 'return same("\\u003cstyle>\\n  .wrap { max-width: 900px; margin: 0 auto; }\\n\\u003c/style>\\n\\u003cdiv class=\\"wrap\\">Welcome to our school\\u003c/div>") && ck([["!src:/[^-]width:\\\\s*900px/","Take the fixed width: 900px away.","Fixed width: 900px hatao."]]);', solution: `<style>
  .wrap { max-width: 900px; margin: 0 auto; }
</style>
<div class="wrap">Welcome to our school</div>` } },
    { exercise: { task: { en: 'Let the heading grow with the screen: `clamp(30px, 8vw, 72px)`.', hi: 'Heading screen ke saath badhe: `clamp(30px, 8vw, 72px)`.' }, starter: `<style>
  h1 { font-size: 72px; }
</style>
<h1>Hello world</h1>`, test: 'return same("\\u003cstyle>\\n  h1 { font-size: clamp(30px, 8vw, 72px); }\\n\\u003c/style>\\n\\u003ch1>Hello world\\u003c/h1>") && ck([["src:/clamp\\\\(\\\\s*30px\\\\s*,\\\\s*8vw\\\\s*,\\\\s*72px\\\\s*\\\\)/","Use clamp(30px, 8vw, 72px)","clamp(30px, 8vw, 72px) use karo"]]);', solution: `<style>
  h1 { font-size: clamp(30px, 8vw, 72px); }
</style>
<h1>Hello world</h1>` } },
    { exercise: { task: { en: 'Change the sizes to `rem`: 32 pixels and 24 pixels. The look stays the same.', hi: 'Sizes ko `rem` mein badlo: 32 pixel aur 24 pixel. Dikhawat wahi rahe.' }, starter: `<style>
  h2 { font-size: 32px; margin: 24px; }
</style>
<h2>Opening soon</h2>`, test: 'return same("\\u003cstyle>\\n  h2 { font-size: 2rem; margin: 1.5rem; }\\n\\u003c/style>\\n\\u003ch2>Opening soon\\u003c/h2>") && ck([["src:/2rem/","32 ÷ 16 = 2rem","32 ÷ 16 = 2rem"],["src:/1\\\\.5rem/","24 ÷ 16 = 1.5rem","24 ÷ 16 = 1.5rem"]]);', solution: `<style>
  h2 { font-size: 2rem; margin: 1.5rem; }
</style>
<h2>Opening soon</h2>` } },
    { exercise: { task: { en: 'Menu: on phones the links stand below each other (`.menu` is a flex column). From 600 pixels on they stand in a row.', hi: 'Menu: phone par links neeche-neeche (`.menu` flex column). 600 pixel se ek row mein.' }, starter: `<style>

</style>
<nav class="menu"><a href="#1">Home</a><a href="#2">Team</a><a href="#3">Jobs</a></nav>`, test: 'return same("\\u003cstyle>\\n  .menu { display: flex; flex-direction: column; }\\n  @media (min-width: 600px) {\\n    .menu { flex-direction: row; }\\n  }\\n\\u003c/style>\\n\\u003cnav class=\\"menu\\">\\u003ca href=\\"#1\\">Home\\u003c/a>\\u003ca href=\\"#2\\">Team\\u003c/a>\\u003ca href=\\"#3\\">Jobs\\u003c/a>\\u003c/nav>");', solution: `<style>
  .menu { display: flex; flex-direction: column; }
  @media (min-width: 600px) {
    .menu { flex-direction: row; }
  }
</style>
<nav class="menu"><a href="#1">Home</a><a href="#2">Team</a><a href="#3">Jobs</a></nav>` } },
  ],
};
