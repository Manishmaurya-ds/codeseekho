export default {
  id: 'modern-small',
  title: { en: 'Small new things you use every day', hi: 'Chhoti nayi cheezein, roz ke kaam ki' },
  blocks: [
    { en: `Each of these is one line and saves an hour:

| One line | Effect |
|---|---|
| \`text-wrap: balance\` | headings break into equally long lines |
| \`text-wrap: pretty\` | no single word alone in the last line |
| \`field-sizing: content\` | a text field grows with the text |
| \`scrollbar-gutter: stable\` | the page does not jump when the scroll bar comes |
| \`inset: 0\` | top, right, bottom and left at once |
| \`margin-inline: auto\` | centres sideways, in every writing direction |
| \`aspect-ratio: 16 / 9\` | keeps the shape |
| \`min(100%, 600px)\` | width without an extra \`max-width\` |
| \`100dvh\` | height of the screen without the bar of the phone browser |
| \`overscroll-behavior: contain\` | the page behind a window does not scroll along |
| \`scroll-margin-top: 80px\` | a jump to a heading does not end under the fixed bar |
| \`line-clamp\` | cut a text after three lines with … |
| \`user-select: none\` | text that cannot be marked by accident |
| \`font-variant-numeric: tabular-nums\` | digits that stand exactly under each other |`, hi: `Har ek sirf ek line hai aur ek ghanta bachati hai:

| Ek line | Asar |
|---|---|
| \`text-wrap: balance\` | headings barabar lambi lines mein tootti hain |
| \`text-wrap: pretty\` | aakhri line mein akela shabd nahi |
| \`field-sizing: content\` | text field text ke saath badhta hai |
| \`scrollbar-gutter: stable\` | scroll bar aane par page nahi uchhalta |
| \`inset: 0\` | top, right, bottom, left ek saath |
| \`margin-inline: auto\` | side mein beech, har likhne ki disha mein |
| \`aspect-ratio: 16 / 9\` | aakaar bana rehta hai |
| \`min(100%, 600px)\` | bina alag \`max-width\` ke chaudai |
| \`100dvh\` | phone browser ki patti hata ke screen ki height |
| \`overscroll-behavior: contain\` | window ke peeche ka page saath scroll nahi hota |
| \`scroll-margin-top: 80px\` | heading par jump fixed bar ke neeche nahi chhupta |
| \`line-clamp\` | teen line ke baad … se kaato |
| \`user-select: none\` | text galti se select nahi hota |
| \`font-variant-numeric: tabular-nums\` | digit theek ek ke neeche ek |` },
    { title: { en: 'See the difference', hi: 'Farak dekho' }, code: `<style>
  body { font-family: system-ui, sans-serif; padding: 16px; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  h2 { font-size: 24px; line-height: 1.15; }
  .good h2 { text-wrap: balance; }
  textarea { width: 100%; box-sizing: border-box; font: inherit; padding: 12px; }
  .good textarea { field-sizing: content; min-height: 3lh; }
  .cut { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
</style>
<div class="two">
  <div><h2>The little bakery at the end of our street</h2><textarea aria-label="Old">Type many lines here</textarea></div>
  <div class="good"><h2>The little bakery at the end of our street</h2><textarea aria-label="New">Type many lines here</textarea></div>
</div>
<p class="cut">This text is cut after two lines, whatever its length. That keeps cards in a row equally high, even when somebody writes a whole novel into the description of a single chocolate cake.</p>` },
    { how: { en: `1. Left the old way, right the new one. \`balance\` spreads the words evenly over the lines.
2. Type some lines into both fields: the right one grows, the left one scrolls.
3. Cutting after two lines still needs the three old lines with \`-webkit-\`. All browsers understand them.`, hi: `1. Left purana, right naya. \`balance\` shabdon ko lines mein barabar baant-ta hai.
2. Dono fields mein kuch lines likho: right wala badhta hai, left wala scroll hota hai.
3. Do line ke baad kaatne ke liye abhi bhi \`-webkit-\` wali teen purani lines chahiye. Saare browser samajhte hain.` } },
    { exercise: { task: { en: 'Balanced headings and pretty paragraphs: `h1`, `h2` get `text-wrap: balance`, `p` gets `text-wrap: pretty`.', hi: 'Barabar headings, sundar paragraph: `h1`, `h2` ko `text-wrap: balance`, `p` ko `text-wrap: pretty`.' }, starter: `<h1>A long heading that needs two lines</h1>
<p>Text</p>`, test: 'return same("\\u003cstyle>\\n  h1, h2 { text-wrap: balance; }\\n  p { text-wrap: pretty; }\\n\\u003c/style>\\n\\u003ch1>A long heading that needs two lines\\u003c/h1>\\n\\u003cp>Text\\u003c/p>");', solution: `<style>
  h1, h2 { text-wrap: balance; }
  p { text-wrap: pretty; }
</style>
<h1>A long heading that needs two lines</h1>
<p>Text</p>` } },
    { exercise: { task: { en: 'A page in the middle without `max-width`: `main` has the width `min(100% - 32px, 700px)` and `margin-inline: auto`.', hi: 'Bina `max-width` beech ka page: `main` width `min(100% - 32px, 700px)`, `margin-inline: auto`.' }, starter: '<main>Text</main>', test: 'return same("\\u003cstyle>\\n  main { width: min(100% - 32px, 700px); margin-inline: auto; }\\n\\u003c/style>\\n\\u003cmain>Text\\u003c/main>");', solution: `<style>
  main { width: min(100% - 32px, 700px); margin-inline: auto; }
</style>
<main>Text</main>` } },
    { exercise: { task: { en: 'Headings that do not hide under a fixed bar: every element with an id (`[id]`) gets `scroll-margin-top: 90px`, and `html` scrolls softly.', hi: 'Fixed bar ke neeche na chhupne wali headings: id wale har element (`[id]`) ko `scroll-margin-top: 90px`, aur `html` naram scroll kare.' }, starter: '<h2 id="team">Team</h2>', test: 'return same("\\u003cstyle>\\n  html { scroll-behavior: smooth; }\\n  [id] { scroll-margin-top: 90px; }\\n\\u003c/style>\\n\\u003ch2 id=\\"team\\">Team\\u003c/h2>");', solution: `<style>
  html { scroll-behavior: smooth; }
  [id] { scroll-margin-top: 90px; }
</style>
<h2 id="team">Team</h2>` } },
    { exercise: { task: { en: 'Cut after three lines: `.cut` gets the three lines with `-webkit-` (box, vertical, 3) and hides the rest.', hi: 'Teen line ke baad kaato: `.cut` ko `-webkit-` wali teen lines (box, vertical, 3), baaki chhupa.' }, starter: '<p class="cut">A very long description of a cake, with nuts, dates, figs, orange peel, a little pepper, dark chocolate from the hills, honey from the neighbour, and a pinch of salt on top of everything.</p>', test: 'return same("\\u003cstyle>\\n  .cut { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }\\n\\u003c/style>\\n\\u003cp class=\\"cut\\">A very long description of a cake, with nuts, dates, figs, orange peel, a little pepper, dark chocolate from the hills, honey from the neighbour, and a pinch of salt on top of everything.\\u003c/p>");', solution: `<style>
  .cut { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
</style>
<p class="cut">A very long description of a cake, with nuts, dates, figs, orange peel, a little pepper, dark chocolate from the hills, honey from the neighbour, and a pinch of salt on top of everything.</p>` } },
    { exercise: { task: { en: 'A full screen page on phones: `.full` is at least `100dvh` high. Before it stands `100vh` for old browsers, both as `min-height`.', hi: 'Phone par poori screen: `.full` kam se kam `100dvh`. Usse pehle purane browsers ke liye `100vh`, dono `min-height`.' }, starter: '<div class="full">Hello</div>', test: 'return css("\\u003cstyle>\\n  .full { min-height: 100vh; min-height: 100dvh; }\\n\\u003c/style>\\n\\u003cdiv class=\\"full\\">Hello\\u003c/div>") && ck([["src:/min-height:\\\\s*100vh\\\\s*;\\\\s*min-height:\\\\s*100dvh/","First min-height: 100vh, then min-height: 100dvh.","Pehle min-height: 100vh, phir min-height: 100dvh."]]);', solution: `<style>
  .full { min-height: 100vh; min-height: 100dvh; }
</style>
<div class="full">Hello</div>` } },
    { exercise: { task: { en: 'Prices that stand under each other: `td` is on the right with `font-variant-numeric: tabular-nums`.', hi: 'Ek ke neeche ek daam: `td` right mein, `font-variant-numeric: tabular-nums`.' }, starter: '<table><tr><td>₹1,111</td></tr><tr><td>₹8,888</td></tr></table>', test: 'return same("\\u003cstyle>\\n  td { text-align: right; font-variant-numeric: tabular-nums; }\\n\\u003c/style>\\n\\u003ctable>\\u003ctr>\\u003ctd>₹1,111\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>₹8,888\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: `<style>
  td { text-align: right; font-variant-numeric: tabular-nums; }
</style>
<table><tr><td>₹1,111</td></tr><tr><td>₹8,888</td></tr></table>` } },
  ],
};
