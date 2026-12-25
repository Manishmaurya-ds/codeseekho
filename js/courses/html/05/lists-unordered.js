export default {
  id: 'lists-unordered',
  title: { en: 'Bullet lists', hi: 'Bullet lists' },
  blocks: [
    { en: 'A list of things in any order is `<ul>` (unordered list). Every item stands in its own `<li>` (list item). Only `<li>` may stand directly inside `<ul>`.', hi: 'Jis list mein order zaroori nahi woh `<ul>` (unordered list) hai. Har cheez apne `<li>` (list item) mein. `<ul>` ke andar seedha sirf `<li>` aa sakta hai.' },
    { title: { en: 'A shopping list', hi: 'Shopping list' }, code: `<h2>Buy today</h2>
<ul>
  <li>Milk</li>
  <li>Onions</li>
  <li>Bread</li>
</ul>` },
    { how: { en: `1. \`<ul>\` opens the list, three \`<li>\` are the items, \`</ul>\` closes it.
2. The browser adds the bullets and moves the list to the right.`, hi: `1. \`<ul>\` list kholta hai, teen \`<li>\` items hain, \`</ul>\` band karta hai.
2. Browser bullets lagata hai aur list ko right khiskata hai.` } },
    { en: 'With `list-style-type` you change the sign: `disc` (normal), `circle`, `square`, `none`, or even your own text such as an emoji.', hi: '`list-style-type` se nishaan badlo: `disc` (normal), `circle`, `square`, `none`, ya apna text jaise emoji.' },
    { title: { en: 'Other bullets, and a menu', hi: 'Alag bullets, aur menu' }, code: `<style>
  .ticks { list-style-type: "✅ "; }
  .menu { list-style: none; margin: 0; padding: 0; display: flex; gap: 20px; background: #1c1917; }
  .menu a { display: block; padding: 14px; color: white; text-decoration: none; }
  .menu a:hover { background: #9a6b16; }
</style>
<ul class="ticks">
  <li>Book tickets</li>
  <li>Pack the bag</li>
</ul>
<ul class="menu">
  <li><a href="#1">Home</a></li>
  <li><a href="#2">Rooms</a></li>
  <li><a href="#3">Food</a></li>
</ul>` },
    { how: { en: `1. The first list has an emoji as bullet.
2. Almost every menu on the web is a list: \`list-style: none\` removes the bullets, \`padding: 0\` the space, \`display: flex\` puts the items in a row.`, hi: `1. Pehli list mein emoji bullet hai.
2. Web ka lagbhag har menu ek list hai: \`list-style: none\` bullets hatata hai, \`padding: 0\` jagah, \`display: flex\` items ko ek line mein laata hai.` } },
    { quiz: [{ q: { en: '? What may stand directly inside `<ul>`?', hi: '`<ul>` ke andar seedha kya aa sakta hai?' }, options: ['`<p>`', '`<li>`', '`<h2>`', 'Text'], answer: 1, why: { en: 'Everything else goes inside an `<li>`.', hi: 'Baaki sab `<li>` ke andar jaata hai.' } }, { q: { en: '? How do you remove bullets?', hi: 'Bullets kaise hatate hain?' }, options: ['`bullet: off`', '`list-style: none`', '`<ul none>`', '`text-decoration: none`'], answer: 1, why: { en: '`list-style: none`. For a menu also set `padding: 0`.', hi: '`list-style: none`. Menu ke liye `padding: 0` bhi.' } }] },
    { exercise: { task: { en: 'Write a bullet list with `Pen`, `Ruler`, `Eraser`.', hi: '`Pen`, `Ruler`, `Eraser` ki bullet list likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\n  \\u003cli>Pen\\u003c/li>\\n  \\u003cli>Ruler\\u003c/li>\\n  \\u003cli>Eraser\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>Pen</li>
  <li>Ruler</li>
  <li>Eraser</li>
</ul>` } },
    { exercise: { task: { en: 'These lines should be a list. Add the tags.', hi: 'Ye lines list honi chahiye. Tags lagao.' }, starter: `Tiger
Elephant
Peacock
Cobra`, test: 'return same("\\u003cul>\\n  \\u003cli>Tiger\\u003c/li>\\n  \\u003cli>Elephant\\u003c/li>\\n  \\u003cli>Peacock\\u003c/li>\\n  \\u003cli>Cobra\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>Tiger</li>
  <li>Elephant</li>
  <li>Peacock</li>
  <li>Cobra</li>
</ul>` } },
    { exercise: { task: { en: 'Two items are not closed, and a paragraph stands directly in the list. Make three proper items.', hi: 'Do items band nahi hain, aur ek paragraph seedha list mein hai. Teen sahi items banao.' }, starter: `<ul>
  <li>Cricket
  <li>Football
  <p>Hockey</p>
</ul>`, test: 'return same("\\u003cul>\\n  \\u003cli>Cricket\\u003c/li>\\n  \\u003cli>Football\\u003c/li>\\n  \\u003cli>Hockey\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>Cricket</li>
  <li>Football</li>
  <li>Hockey</li>
</ul>` } },
    { exercise: { task: { en: 'Give the list square bullets.', hi: 'List ko square bullets do.' }, starter: `<style>

</style>
<ul>
  <li>Gold</li>
  <li>Silver</li>
</ul>`, test: 'return same("\\u003cstyle>\\n  ul { list-style-type: square; }\\n\\u003c/style>\\n\\u003cul>\\n  \\u003cli>Gold\\u003c/li>\\n  \\u003cli>Silver\\u003c/li>\\n\\u003c/ul>");', solution: `<style>
  ul { list-style-type: square; }
</style>
<ul>
  <li>Gold</li>
  <li>Silver</li>
</ul>` } },
    { exercise: { task: { en: 'Write a list of three links: `Maths` (`maths.html`), `Physics` (`physics.html`), `History` (`history.html`).', hi: 'Teen links ki list likho: `Maths` (`maths.html`), `Physics` (`physics.html`), `History` (`history.html`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\n  \\u003cli>\\u003ca href=\\"maths.html\\">Maths\\u003c/a>\\u003c/li>\\n  \\u003cli>\\u003ca href=\\"physics.html\\">Physics\\u003c/a>\\u003c/li>\\n  \\u003cli>\\u003ca href=\\"history.html\\">History\\u003c/a>\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li><a href="maths.html">Maths</a></li>
  <li><a href="physics.html">Physics</a></li>
  <li><a href="history.html">History</a></li>
</ul>` } },
    { exercise: { task: { en: 'Turn the list into a row: `.menu` without bullets, margin and padding `0`, `display: flex`, `gap` 24 pixels.', hi: 'List ko ek line banao: `.menu` bina bullets, margin aur padding `0`, `display: flex`, `gap` 24 pixel.' }, starter: `<style>

</style>
<ul class="menu">
  <li>Home</li>
  <li>Songs</li>
  <li>Tickets</li>
</ul>`, test: 'return same("\\u003cstyle>\\n  .menu { list-style: none; margin: 0; padding: 0; display: flex; gap: 24px; }\\n\\u003c/style>\\n\\u003cul class=\\"menu\\">\\n  \\u003cli>Home\\u003c/li>\\n  \\u003cli>Songs\\u003c/li>\\n  \\u003cli>Tickets\\u003c/li>\\n\\u003c/ul>");', solution: `<style>
  .menu { list-style: none; margin: 0; padding: 0; display: flex; gap: 24px; }
</style>
<ul class="menu">
  <li>Home</li>
  <li>Songs</li>
  <li>Tickets</li>
</ul>` } },
    { exercise: { task: { en: 'Write `h2` `Benefits` and a list with three items. In each item the first word is important: `Free delivery`, `Fresh vegetables`, `Fair prices`.', hi: '`h2` `Benefits` aur teen items ki list likho. Har item ka pehla shabd zaroori ho: `Free delivery`, `Fresh vegetables`, `Fair prices`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2>Benefits\\u003c/h2>\\n\\u003cul>\\n  \\u003cli>\\u003cstrong>Free\\u003c/strong> delivery\\u003c/li>\\n  \\u003cli>\\u003cstrong>Fresh\\u003c/strong> vegetables\\u003c/li>\\n  \\u003cli>\\u003cstrong>Fair\\u003c/strong> prices\\u003c/li>\\n\\u003c/ul>");', solution: `<h2>Benefits</h2>
<ul>
  <li><strong>Free</strong> delivery</li>
  <li><strong>Fresh</strong> vegetables</li>
  <li><strong>Fair</strong> prices</li>
</ul>` } },
    { exercise: { task: { en: 'Colour only the bullets: `li::marker` is `tomato`.', hi: 'Sirf bullets rango: `li::marker` `tomato`.' }, starter: `<style>

</style>
<ul>
  <li>Chilli</li>
  <li>Paprika</li>
</ul>`, test: 'return same("\\u003cstyle>\\n  li::marker { color: tomato; }\\n\\u003c/style>\\n\\u003cul>\\n  \\u003cli>Chilli\\u003c/li>\\n  \\u003cli>Paprika\\u003c/li>\\n\\u003c/ul>");', solution: `<style>
  li::marker { color: tomato; }
</style>
<ul>
  <li>Chilli</li>
  <li>Paprika</li>
</ul>` } },
  ],
};
