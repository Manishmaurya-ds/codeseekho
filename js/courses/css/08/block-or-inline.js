export default {
  id: 'block-or-inline',
  title: { en: 'Block, inline, and everything between', hi: 'Block, inline, aur beech ka sab' },
  blocks: [
    { en: `\`display\` decides how a box behaves among the others:

| Value | Behaviour |
|---|---|
| \`block\` | a line of its own, takes width and height |
| \`inline\` | flows with the text, width and height do nothing |
| \`inline-block\` | flows with the text, but takes width and height |
| \`none\` | is not there at all, as if it were deleted |
| \`contents\` | only the box disappears, its children stay |
| \`flow-root\` | a block that keeps margins and floats inside |
| \`flex\`, \`grid\` | the children are arranged (own chapters) |
| \`list-item\`, \`table\`, \`table-cell\` | behaves like a list entry or a table |`, hi: `\`display\` tay karta hai box doosron ke beech kaise rahe:

| Value | Bartaav |
|---|---|
| \`block\` | apni line, width aur height chalti hai |
| \`inline\` | text ke saath behta hai, width-height kuch nahi karti |
| \`inline-block\` | text ke saath, par width-height chalti hai |
| \`none\` | hai hi nahi, jaise delete kiya |
| \`contents\` | sirf box gayab, bachche rehte hain |
| \`flow-root\` | block jo margin aur float andar rakhta hai |
| \`flex\`, \`grid\` | bachche sajaye jaate hain (apne chapter) |
| \`list-item\`, \`table\`, \`table-cell\` | list entry ya table jaisa |` },
    { exercise: { task: { en: 'Each link in the menu stands in its own line.', hi: 'Menu ka har link apni line mein.' }, html: `<style data-cs>
@layer base {
  .menu a, .word { background: #ffe08a; padding: 8px 14px; }
  .wrap { border: 2px solid gray; }
}
</style>
<nav class="menu"><a href="#a">Rooms</a><a href="#b">Food</a><a href="#c">Way</a></nav>
<p>Text with a <b class="word">word</b> in it.</p>
<div class="wrap"><i>One</i><i>Two</i></div>`, starter: '', test: 'return sheet(".menu a {\\n  display: block;\\n}");', solution: `.menu a {
  display: block;
}` } },
    { exercise: { task: { en: 'The links stay next to each other, but each is `90px` wide: that needs `inline-block`.', hi: 'Links saath-saath, par har ek `90px` chauda: iske liye `inline-block`.' }, html: `<style data-cs>
@layer base {
  .menu a, .word { background: #ffe08a; padding: 8px 14px; }
  .wrap { border: 2px solid gray; }
}
</style>
<nav class="menu"><a href="#a">Rooms</a><a href="#b">Food</a><a href="#c">Way</a></nav>
<p>Text with a <b class="word">word</b> in it.</p>
<div class="wrap"><i>One</i><i>Two</i></div>`, starter: '', test: 'return sheet(".menu a {\\n  display: inline-block;\\n  width: 90px;\\n}");', solution: `.menu a {
  display: inline-block;
  width: 90px;
}` } },
    { exercise: { task: { en: 'The second link is not there at all: no gap, nothing.', hi: 'Doosra link hai hi nahi: na jagah, na kuch.' }, html: `<style data-cs>
@layer base {
  .menu a, .word { background: #ffe08a; padding: 8px 14px; }
  .wrap { border: 2px solid gray; }
}
</style>
<nav class="menu"><a href="#a">Rooms</a><a href="#b">Food</a><a href="#c">Way</a></nav>
<p>Text with a <b class="word">word</b> in it.</p>
<div class="wrap"><i>One</i><i>Two</i></div>`, starter: '', test: 'return sheet(".menu a:nth-child(2) {\\n  display: none;\\n}");', solution: `.menu a:nth-child(2) {
  display: none;
}` } },
    { exercise: { task: { en: 'The box `.wrap` disappears, its children stay: `contents`.', hi: '`.wrap` ka box gayab, bachche rahen: `contents`.' }, html: `<style data-cs>
@layer base {
  .menu a, .word { background: #ffe08a; padding: 8px 14px; }
  .wrap { border: 2px solid gray; }
}
</style>
<nav class="menu"><a href="#a">Rooms</a><a href="#b">Food</a><a href="#c">Way</a></nav>
<p>Text with a <b class="word">word</b> in it.</p>
<div class="wrap"><i>One</i><i>Two</i></div>`, starter: '', test: 'return sheet(".wrap {\\n  display: contents;\\n}");', solution: `.wrap {
  display: contents;
}` } },
    { exercise: { task: { en: '`.word` becomes a small table cell: `table-cell`.', hi: '`.word` chhota table cell bane: `table-cell`.' }, html: `<style data-cs>
@layer base {
  .menu a, .word { background: #ffe08a; padding: 8px 14px; }
  .wrap { border: 2px solid gray; }
}
</style>
<nav class="menu"><a href="#a">Rooms</a><a href="#b">Food</a><a href="#c">Way</a></nav>
<p>Text with a <b class="word">word</b> in it.</p>
<div class="wrap"><i>One</i><i>Two</i></div>`, starter: '', test: 'return sheet(".word {\\n  display: table-cell;\\n}");', solution: `.word {
  display: table-cell;
}` } },
    { exercise: { task: { en: 'The links look like entries of a list with points: `list-item`, with `margin-left: 24px`.', hi: 'Links point wali list ki entry jaise: `list-item`, `margin-left: 24px`.' }, html: `<style data-cs>
@layer base {
  .menu a, .word { background: #ffe08a; padding: 8px 14px; }
  .wrap { border: 2px solid gray; }
}
</style>
<nav class="menu"><a href="#a">Rooms</a><a href="#b">Food</a><a href="#c">Way</a></nav>
<p>Text with a <b class="word">word</b> in it.</p>
<div class="wrap"><i>One</i><i>Two</i></div>`, starter: '', test: 'return sheet(".menu a {\\n  display: list-item;\\n  margin-left: 24px;\\n}");', solution: `.menu a {
  display: list-item;
  margin-left: 24px;
}` } },
    { quiz: [{ q: { en: 'You give a `<span>` `width: 200px`, nothing happens. Why?', hi: '`<span>` par `width: 200px`, kuch nahi hua. Kyun?' }, options: [{ en: 'It is `inline`: width has no effect', hi: 'Ye `inline` hai: width ka asar nahi' }, { en: 'Spans must be bold', hi: 'Span bold hona chahiye' }, { en: '200 pixels are too much', hi: '200 pixel zyada hai' }], answer: 0, why: { en: 'Make it `inline-block`.', hi: 'Use `inline-block` karo.' } }] },
  ],
};
