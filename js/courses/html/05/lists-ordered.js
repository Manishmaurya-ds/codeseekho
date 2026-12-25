export default {
  id: 'lists-ordered',
  title: { en: 'Numbered lists', hi: 'Number wali lists' },
  blocks: [
    { en: `If the order matters, use \`<ol>\` (ordered list): recipes, instructions, rankings. The browser counts by itself, so never type the numbers.

| Attribute | Effect |
|---|---|
| \`start="5"\` | begin at 5 |
| \`reversed\` | count down |
| \`type="A"\` | A, B, C. Also \`a\`, \`I\`, \`i\`, \`1\` |
| \`value="10"\` on \`<li>\` | this item is number 10 |`, hi: `Order zaroori ho toh \`<ol>\` (ordered list): recipe, nirdesh, ranking. Browser khud ginta hai, numbers kabhi mat likho.

| Attribute | Asar |
|---|---|
| \`start="5"\` | 5 se shuru |
| \`reversed\` | ulti ginti |
| \`type="A"\` | A, B, C. \`a\`, \`I\`, \`i\`, \`1\` bhi |
| \`value="10"\` \`<li>\` par | ye item number 10 |` },
    { title: { en: 'Counting in different ways', hi: 'Alag tareeke se ginna' }, code: `<h3>How to make tea</h3>
<ol>
  <li>Boil water and milk.</li>
  <li>Add tea, sugar and ginger.</li>
  <li>Wait three minutes.</li>
</ol>
<h3>Top 3 songs</h3>
<ol reversed>
  <li>Barish</li>
  <li>Chaand</li>
  <li>Safar</li>
</ol>
<h3>Questions</h3>
<ol type="a" start="3">
  <li>This is question c</li>
  <li>This is question d</li>
</ol>` },
    { how: { en: `1. The first list counts 1, 2, 3.
2. \`reversed\` gives 3, 2, 1. The order of the items in the code does not change.
3. \`type="a"\` uses small letters, \`start="3"\` begins with the third letter.`, hi: `1. Pehli list 1, 2, 3 ginti hai.
2. \`reversed\` se 3, 2, 1. Code mein items ka order nahi badalta.
3. \`type="a"\` chhote akshar, \`start="3"\` teesre akshar se shuru.` } },
    { quiz: [{ q: { en: '? Which list fits a recipe?', hi: 'Recipe ke liye kaunsi list?' }, options: ['`<ul>`', '`<ol>`', '`<dl>`', '`<list>`'], answer: 1, why: { en: 'The steps have an order.', hi: 'Steps ka order hota hai.' } }, { q: { en: '? What does `<ol start="4">` with two items show?', hi: 'Do items wali `<ol start="4">` kya dikhati hai?' }, options: ['1, 2', '4, 4', '4, 5', '0, 4'], answer: 2, why: { en: 'It begins at 4 and goes on.', hi: '4 se shuru karke aage ginta hai.' } }] },
    { exercise: { task: { en: 'Write the steps `Wash the rice`, `Add water`, `Cook for 15 minutes` as a numbered list.', hi: 'Steps `Wash the rice`, `Add water`, `Cook for 15 minutes` number wali list mein likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col>\\n  \\u003cli>Wash the rice\\u003c/li>\\n  \\u003cli>Add water\\u003c/li>\\n  \\u003cli>Cook for 15 minutes\\u003c/li>\\n\\u003c/ol>");', solution: `<ol>
  <li>Wash the rice</li>
  <li>Add water</li>
  <li>Cook for 15 minutes</li>
</ol>` } },
    { exercise: { task: { en: 'Somebody typed the numbers. Use a real numbered list.', hi: 'Kisi ne numbers khud likhe. Asli number wali list use karo.' }, starter: '<p>1. Open the app<br>2. Scan the code<br>3. Pay</p>', test: 'return same("\\u003col>\\n  \\u003cli>Open the app\\u003c/li>\\n  \\u003cli>Scan the code\\u003c/li>\\n  \\u003cli>Pay\\u003c/li>\\n\\u003c/ol>");', solution: `<ol>
  <li>Open the app</li>
  <li>Scan the code</li>
  <li>Pay</li>
</ol>` } },
    { exercise: { task: { en: 'The list goes on from page one: begin at 11.', hi: 'List page ek se aage chalti hai: 11 se shuru karo.' }, starter: `<ol>
  <li>Kerala</li>
  <li>Goa</li>
</ol>`, test: 'return same("\\u003col start=\\"11\\">\\n  \\u003cli>Kerala\\u003c/li>\\n  \\u003cli>Goa\\u003c/li>\\n\\u003c/ol>");', solution: `<ol start="11">
  <li>Kerala</li>
  <li>Goa</li>
</ol>` } },
    { exercise: { task: { en: 'Count down: write the list `Ready`, `Steady`, `Go` with the numbers 3, 2, 1.', hi: 'Ulti ginti: `Ready`, `Steady`, `Go` ki list numbers 3, 2, 1 ke saath likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col reversed>\\n  \\u003cli>Ready\\u003c/li>\\n  \\u003cli>Steady\\u003c/li>\\n  \\u003cli>Go\\u003c/li>\\n\\u003c/ol>");', solution: `<ol reversed>
  <li>Ready</li>
  <li>Steady</li>
  <li>Go</li>
</ol>` } },
    { exercise: { task: { en: 'Write a list with big Roman numbers (I, II, III): `Birth`, `Youth`, `Fame`.', hi: 'Bade Roman numbers (I, II, III) wali list likho: `Birth`, `Youth`, `Fame`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col type=\\"I\\">\\n  \\u003cli>Birth\\u003c/li>\\n  \\u003cli>Youth\\u003c/li>\\n  \\u003cli>Fame\\u003c/li>\\n\\u003c/ol>");', solution: `<ol type="I">
  <li>Birth</li>
  <li>Youth</li>
  <li>Fame</li>
</ol>` } },
    { exercise: { task: { en: 'Two runners share place 2. Give the third item the number 2 and the fourth the number 4.', hi: 'Do runner doosre number par hain. Teesre item ko number 2 aur chauthe ko 4 do.' }, starter: `<ol>
  <li>Anil</li>
  <li>Bela</li>
  <li>Chetan</li>
  <li>Divya</li>
</ol>`, test: 'return same("\\u003col>\\n  \\u003cli>Anil\\u003c/li>\\n  \\u003cli>Bela\\u003c/li>\\n  \\u003cli value=\\"2\\">Chetan\\u003c/li>\\n  \\u003cli value=\\"4\\">Divya\\u003c/li>\\n\\u003c/ol>");', solution: `<ol>
  <li>Anil</li>
  <li>Bela</li>
  <li value="2">Chetan</li>
  <li value="4">Divya</li>
</ol>` } },
    { exercise: { task: { en: 'Write a quiz question: the paragraph `What is the capital of Assam?` and the answers `Dispur`, `Shillong`, `Agartala` with A, B, C.', hi: 'Quiz question likho: paragraph `What is the capital of Assam?` aur answers `Dispur`, `Shillong`, `Agartala` A, B, C ke saath.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>What is the capital of Assam?\\u003c/p>\\n\\u003col type=\\"A\\">\\n  \\u003cli>Dispur\\u003c/li>\\n  \\u003cli>Shillong\\u003c/li>\\n  \\u003cli>Agartala\\u003c/li>\\n\\u003c/ol>");', solution: `<p>What is the capital of Assam?</p>
<ol type="A">
  <li>Dispur</li>
  <li>Shillong</li>
  <li>Agartala</li>
</ol>` } },
    { exercise: { task: { en: 'Set the numbers in Hindi with CSS: `list-style-type: devanagari`.', hi: 'CSS se numbers Hindi mein karo: `list-style-type: devanagari`.' }, starter: `<style>

</style>
<ol>
  <li>सोमवार</li>
  <li>मंगलवार</li>
  <li>बुधवार</li>
</ol>`, test: 'return same("\\u003cstyle>\\n  ol { list-style-type: devanagari; }\\n\\u003c/style>\\n\\u003col>\\n  \\u003cli>सोमवार\\u003c/li>\\n  \\u003cli>मंगलवार\\u003c/li>\\n  \\u003cli>बुधवार\\u003c/li>\\n\\u003c/ol>");', solution: `<style>
  ol { list-style-type: devanagari; }
</style>
<ol>
  <li>सोमवार</li>
  <li>मंगलवार</li>
  <li>बुधवार</li>
</ol>` } },
  ],
};
