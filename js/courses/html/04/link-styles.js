export default {
  id: 'link-styles',
  title: { en: 'Link colours and buttons', hi: 'Link ke rang aur buttons' },
  blocks: [
    { en: `A link has four states. Each one can look different:

- \`a:link\` not visited yet (normally blue)
- \`a:visited\` already visited (purple)
- \`a:hover\` the mouse is on it
- \`a:active\` right while you press it

If you write all of them, keep this order: link, visited, hover, active. For keyboard users there is also \`a:focus-visible\`.`, hi: `Link ki chaar haalat hain. Har ek alag dikh sakti hai:

- \`a:link\` abhi nahi dekha (normally neela)
- \`a:visited\` dekha hua (baingani)
- \`a:hover\` mouse us par hai
- \`a:active\` dabate waqt

Sab likho toh yahi order rakho: link, visited, hover, active. Keyboard walon ke liye \`a:focus-visible\` bhi hai.` },
    { title: { en: 'Links with states', hi: 'Haalat wale links' }, code: `<style>
  a:link { color: #0b5d4e; }
  a:visited { color: #6b4e71; }
  a:hover { color: #d1495b; text-decoration: none; }
  a:active { color: black; }
</style>
<p>Read about <a href="#tea">tea</a>, <a href="#rice">rice</a> or <a href="#silk">silk</a>.</p>` },
    { how: { en: 'Move the mouse over a link, or press it for a while on a phone. Tap one: it turns to the visited colour.', hi: 'Mouse link par le jao, ya phone par thodi der dabao. Ek par tap karo: woh visited rang ka ho jaayega.' } },
    { title: { en: 'A link that looks like a button', hi: 'Button jaisa link' }, code: `<style>
  .btn {
    display: inline-block;
    padding: 14px 30px;
    border-radius: 999px;
    background: #1c1917;
    color: white;
    text-decoration: none;
    transition: background .3s;
  }
  .btn:hover { background: #9a6b16; }
  .btn:focus-visible { outline: 3px solid #e0b35a; outline-offset: 3px; }
  .btn.light { background: transparent; color: #1c1917; border: 1px solid #1c1917; }
</style>
<a class="btn" href="#rooms">See the rooms</a>
<a class="btn light" href="#contact">Contact us</a>` },
    { how: { en: `1. \`inline-block\` lets padding work on all sides.
2. \`:focus-visible\` shows a ring for people who use the Tab key. Never remove it without a replacement.
3. \`.btn.light\` (no space) means: an element with both classes. It changes only what differs.
4. Rule: goes to another place → link. Does something on this page → \`<button>\`.`, hi: `1. \`inline-block\` se padding har side kaam karti hai.
2. \`:focus-visible\` Tab key use karne walon ko ring dikhata hai. Bina badle ke ise kabhi mat hatao.
3. \`.btn.light\` (bina space): dono class wala element. Sirf farq badalta hai.
4. Niyam: kahin aur jaata hai → link. Isi page par kuch karta hai → \`<button>\`.` } },
    { quiz: [{ q: { en: '? What is the right order?', hi: 'Sahi order kya hai?' }, options: ['hover, link, active, visited', 'link, visited, hover, active', 'active, hover, visited, link', { en: 'It never matters', hi: 'Farq nahi padta' }], answer: 1, why: { en: 'Later rules win, so the short states come last.', hi: 'Baad ke rules jeette hain, isliye thodi der wali haalat aakhir mein.' } }, { q: { en: '? What should open the shopping page?', hi: 'Shopping page kisse khulna chahiye?' }, options: [{ en: 'A link', hi: 'Link' }, { en: 'A button', hi: 'Button' }, { en: 'A heading', hi: 'Heading' }, 'A `div`'], answer: 0, why: { en: 'It goes to another place.', hi: 'Woh kahin aur jaata hai.' } }] },
    { exercise: { task: { en: 'Make unvisited links `green` and hovered links `orange`.', hi: 'Bina dekhe links `green` aur hover wale `orange` karo.' }, starter: `<style>

</style>
<a href="#a">Garden</a>`, test: 'return same("\\u003cstyle>\\n  a:link { color: green; }\\n  a:hover { color: orange; }\\n\\u003c/style>\\n\\u003ca href=\\"#a\\">Garden\\u003c/a>");', solution: `<style>
  a:link { color: green; }
  a:hover { color: orange; }
</style>
<a href="#a">Garden</a>` } },
    { exercise: { task: { en: 'Take the underline away from all links, and bring it back on hover.', hi: 'Saare links se underline hatao, aur hover par wapas laao.' }, starter: `<style>

</style>
<a href="#x">Read on</a>`, test: 'return same("\\u003cstyle>\\n  a { text-decoration: none; }\\n  a:hover { text-decoration: underline; }\\n\\u003c/style>\\n\\u003ca href=\\"#x\\">Read on\\u003c/a>");', solution: `<style>
  a { text-decoration: none; }
  a:hover { text-decoration: underline; }
</style>
<a href="#x">Read on</a>` } },
    { exercise: { task: { en: 'Turn the link into a button: `.btn` gets `inline-block`, background `crimson`, text `white`, padding 12 and 28 pixels, corners 8 pixels and no underline.', hi: 'Link ko button banao: `.btn` ko `inline-block`, background `crimson`, text `white`, padding 12 aur 28 pixel, kone 8 pixel, underline nahi.' }, starter: `<style>

</style>
<a class="btn" href="#tickets">Get tickets</a>`, test: 'return same("\\u003cstyle>\\n  .btn { display: inline-block; background: crimson; color: white; padding: 12px 28px; border-radius: 8px; text-decoration: none; }\\n\\u003c/style>\\n\\u003ca class=\\"btn\\" href=\\"#tickets\\">Get tickets\\u003c/a>");', solution: `<style>
  .btn { display: inline-block; background: crimson; color: white; padding: 12px 28px; border-radius: 8px; text-decoration: none; }
</style>
<a class="btn" href="#tickets">Get tickets</a>` } },
    { exercise: { task: { en: 'Add a visible ring for keyboard users: `a:focus-visible` with the outline `3px solid gold`.', hi: 'Keyboard walon ke liye ring jodo: `a:focus-visible` par outline `3px solid gold`.' }, starter: `<style>
  a { color: navy; }
</style>
<a href="#n">News</a>`, test: 'return same("\\u003cstyle>\\n  a { color: navy; }\\n  a:focus-visible { outline: 3px solid gold; }\\n\\u003c/style>\\n\\u003ca href=\\"#n\\">News\\u003c/a>");', solution: `<style>
  a { color: navy; }
  a:focus-visible { outline: 3px solid gold; }
</style>
<a href="#n">News</a>` } },
    { exercise: { task: { en: 'The states are in the wrong order, so hover never shows. Put them right: link `blue`, visited `purple`, hover `red`.', hi: 'Haalat galat order mein hain, isliye hover dikhta nahi. Sahi karo: link `blue`, visited `purple`, hover `red`.' }, starter: `<style>
  a:hover { color: red; }
  a:link { color: blue; }
  a:visited { color: purple; }
</style>
<a href="#s">Songs</a>`, test: 'return same("\\u003cstyle>\\n  a:link { color: blue; }\\n  a:visited { color: purple; }\\n  a:hover { color: red; }\\n\\u003c/style>\\n\\u003ca href=\\"#s\\">Songs\\u003c/a>") && ck([["src:/a:link[\\\\s\\\\S]*a:visited[\\\\s\\\\S]*a:hover/","Order: link, visited, hover","Order: link, visited, hover"]]);', solution: `<style>
  a:link { color: blue; }
  a:visited { color: purple; }
  a:hover { color: red; }
</style>
<a href="#s">Songs</a>` } },
    { exercise: { task: { en: 'Style a dark menu: `nav` has the background `#111` and 16 pixels of padding, `nav a` is `white` with 20 pixels of margin on the right, on hover `gold`.', hi: 'Dark menu banao: `nav` background `#111`, padding 16 pixel, `nav a` `white`, right margin 20 pixel, hover par `gold`.' }, starter: `<style>

</style>
<nav><a href="#1">Rooms</a><a href="#2">Spa</a><a href="#3">Food</a></nav>`, test: 'return same("\\u003cstyle>\\n  nav { background: #111; padding: 16px; }\\n  nav a { color: white; margin-right: 20px; }\\n  nav a:hover { color: gold; }\\n\\u003c/style>\\n\\u003cnav>\\u003ca href=\\"#1\\">Rooms\\u003c/a>\\u003ca href=\\"#2\\">Spa\\u003c/a>\\u003ca href=\\"#3\\">Food\\u003c/a>\\u003c/nav>");', solution: `<style>
  nav { background: #111; padding: 16px; }
  nav a { color: white; margin-right: 20px; }
  nav a:hover { color: gold; }
</style>
<nav><a href="#1">Rooms</a><a href="#2">Spa</a><a href="#3">Food</a></nav>` } },
    { exercise: { task: { en: 'A second kind of button: `.btn.light` (both classes) has a `transparent` background, `black` text and a border `1px solid black`.', hi: 'Doosri tarah ka button: `.btn.light` (dono class) `transparent` background, `black` text aur border `1px solid black`.' }, starter: `<style>
  .btn { display: inline-block; padding: 12px 24px; background: black; color: white; text-decoration: none; }
</style>
<a class="btn" href="#1">Buy</a>
<a class="btn light" href="#2">Details</a>`, test: 'return same("\\u003cstyle>\\n  .btn { display: inline-block; padding: 12px 24px; background: black; color: white; text-decoration: none; }\\n  .btn.light { background: transparent; color: black; border: 1px solid black; }\\n\\u003c/style>\\n\\u003ca class=\\"btn\\" href=\\"#1\\">Buy\\u003c/a>\\n\\u003ca class=\\"btn light\\" href=\\"#2\\">Details\\u003c/a>");', solution: `<style>
  .btn { display: inline-block; padding: 12px 24px; background: black; color: white; text-decoration: none; }
  .btn.light { background: transparent; color: black; border: 1px solid black; }
</style>
<a class="btn" href="#1">Buy</a>
<a class="btn light" href="#2">Details</a>` } },
  ],
};
