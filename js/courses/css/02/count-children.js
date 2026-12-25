export default {
  id: 'count-children',
  title: { en: 'Every second, every third: nth-child', hi: 'Har doosra, har teesra: nth-child' },
  blocks: [
    { en: `\`:nth-child(…)\` counts the children of a parent. In the brackets stands a number, a word or a small formula:

- \`3\` is the third.
- \`odd\` is 1, 3, 5 …, \`even\` is 2, 4, 6 …
- \`3n\` is every third: 3, 6, 9 …
- \`3n + 1\` starts at 1 and then takes every third: 1, 4, 7 …
- \`-n + 3\` means: the first three.`, hi: `\`:nth-child(…)\` parent ke bachche ginta hai. Bracket mein number, shabd ya chhota formula:

- \`3\` teesra.
- \`odd\` 1, 3, 5 …, \`even\` 2, 4, 6 …
- \`3n\` har teesra: 3, 6, 9 …
- \`3n + 1\` 1 se shuru, phir har teesra: 1, 4, 7 …
- \`-n + 3\` yaani pehle teen.` },
    { title: { en: 'Four selectors, four colours', hi: 'Chaar selector, chaar rang' }, code: `li:nth-child(3) {
  color: crimson;
}
li:nth-child(even) {
  background: gold;
}
li:nth-child(odd) {
  outline: 3px solid teal;
}
li:nth-child(3n) {
  letter-spacing: 3px;
}`, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>` },
    { en: `| Selector | It chooses |
|---|---|
| \`li:nth-child(3)\` | the third entry |
| \`li:nth-child(even)\` | every second entry: 2, 4, 6 … |
| \`li:nth-child(odd)\` | the entries 1, 3, 5 … |
| \`li:nth-child(3n)\` | every third entry: 3, 6 … |
| \`li:nth-child(3n + 1)\` | the entries 1, 4, 7 |
| \`li:nth-child(-n + 3)\` | the first three entries |
| \`li:nth-child(n + 5)\` | all entries from the fifth on |
| \`li:nth-last-child(2)\` | the last but one |
| \`li:nth-last-child(-n + 2)\` | the last two entries |
| \`li:nth-child(2 of .far)\` | the second one **among those with the class** \`far\` |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`li:nth-child(3)\` | teesri entry |
| \`li:nth-child(even)\` | har doosri entry: 2, 4, 6 … |
| \`li:nth-child(odd)\` | entries 1, 3, 5 … |
| \`li:nth-child(3n)\` | har teesri entry: 3, 6 … |
| \`li:nth-child(3n + 1)\` | entries 1, 4, 7 |
| \`li:nth-child(-n + 3)\` | pehli teen entries |
| \`li:nth-child(n + 5)\` | paanchvi se saari entries |
| \`li:nth-last-child(2)\` | aakhri se pehle wali |
| \`li:nth-last-child(-n + 2)\` | aakhri do entries |
| \`li:nth-child(2 of .far)\` | class \`far\` **walon mein** doosri |` },
    { quiz: [{ q: { en: 'Whom does `li:nth-child(2 of .far)` choose?', hi: '`li:nth-child(2 of .far)` kise chunta hai?' }, options: [{ en: 'Every third entry: 3, 6 …', hi: 'Har teesri entry: 3, 6 …' }, { en: 'The first three entries', hi: 'Pehli teen entries' }, { en: 'The second one among those with the class `far`', hi: 'Class `far` walon mein doosri' }, { en: 'Every second entry: 2, 4, 6 …', hi: 'Har doosri entry: 2, 4, 6 …' }], answer: 2, why: { en: '`li:nth-child(2 of .far)`: the second one **among those with the class** `far`.', hi: '`li:nth-child(2 of .far)`: class `far` **walon mein** doosri.' } }, { q: { en: 'Which selector chooses this: the entries 1, 4, 7?', hi: 'Kaunsa selector ye chunta hai: entries 1, 4, 7?' }, options: ['li:nth-last-child(-n + 2)', 'li:nth-child(3)', 'li:nth-child(3n + 1)', 'li:nth-child(n + 5)'], answer: 2, why: { en: '`li:nth-child(3n + 1)` is the one. The entries 1, 4, 7.', hi: '`li:nth-child(3n + 1)` sahi hai. Entries 1, 4, 7.' } }] },
    { exercise: { task: { en: 'Give `background: lightblue` to **the third entry**. All others stay as they are.', hi: '**Teesri entry**: sirf inhe `background: lightblue` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-child(3) {\\n  background: lightblue;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"]]);', solution: `li:nth-child(3) {
  background: lightblue;
}` } },
    { exercise: { task: { en: 'Give `color: royalblue` to **every second entry: 2, 4, 6 …**. All others stay as they are.', hi: '**Har doosri entry: 2, 4, 6 …**: sirf inhe `color: royalblue` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-child(even) {\\n  color: royalblue;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"]]);', solution: `li:nth-child(even) {
  color: royalblue;
}` } },
    { exercise: { task: { en: 'Give `text-decoration: underline` to **the entries 1, 3, 5 …**. All others stay as they are.', hi: '**Entries 1, 3, 5 …**: sirf inhe `text-decoration: underline` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-child(odd) {\\n  text-decoration: underline;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"]]);', solution: `li:nth-child(odd) {
  text-decoration: underline;
}` } },
    { exercise: { task: { en: 'Give `background: palegreen` to **every third entry: 3, 6 …**. All others stay as they are.', hi: '**Har teesri entry: 3, 6 …**: sirf inhe `background: palegreen` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-child(3n) {\\n  background: palegreen;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"]]);', solution: `li:nth-child(3n) {
  background: palegreen;
}` } },
    { exercise: { task: { en: 'Give `outline: 2px dashed crimson` to **the entries 1, 4, 7**. All others stay as they are.', hi: '**Entries 1, 4, 7**: sirf inhe `outline: 2px dashed crimson` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-child(3n + 1) {\\n  outline: 2px dashed crimson;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"],["src:/\\\\+/","This time use +","Is baar + use karo"]]);', solution: `li:nth-child(3n + 1) {
  outline: 2px dashed crimson;
}` } },
    { exercise: { task: { en: 'Give `color: seagreen` to **the first three entries**. All others stay as they are.', hi: '**Pehli teen entries**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-child(-n + 3) {\\n  color: seagreen;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"],["src:/\\\\+/","This time use +","Is baar + use karo"]]);', solution: `li:nth-child(-n + 3) {
  color: seagreen;
}`, hint: { en: 'The pattern is `li:nth-child(-n + …)`', hi: 'Pattern: `li:nth-child(-n + …)`' } } },
    { exercise: { task: { en: 'Give `background: pink` to **all entries from the fifth on**. All others stay as they are.', hi: '**Paanchvi se saari entries**: sirf inhe `background: pink` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-child(n + 5) {\\n  background: pink;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"],["src:/\\\\+/","This time use +","Is baar + use karo"]]);', solution: `li:nth-child(n + 5) {
  background: pink;
}`, hint: { en: 'The pattern is `li:nth-child(n + …)`', hi: 'Pattern: `li:nth-child(n + …)`' } } },
    { exercise: { task: { en: 'Give `letter-spacing: 3px` to **the last but one**. All others stay as they are.', hi: '**Aakhri se pehle wali**: sirf inhe `letter-spacing: 3px` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-last-child(2) {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/:nth-last-child/","This time use :nth-last-child","Is baar :nth-last-child use karo"]]);', solution: `li:nth-last-child(2) {
  letter-spacing: 3px;
}`, hint: { en: 'The pattern is `li:nth-last-child(…)`', hi: 'Pattern: `li:nth-last-child(…)`' } } },
    { exercise: { task: { en: 'Give `background: lavender` to **the last two entries**. All others stay as they are.', hi: '**Aakhri do entries**: sirf inhe `background: lavender` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-last-child(-n + 2) {\\n  background: lavender;\\n}") && ck(["loose",["src:/:nth-last-child/","This time use :nth-last-child","Is baar :nth-last-child use karo"],["src:/\\\\+/","This time use +","Is baar + use karo"]]);', solution: `li:nth-last-child(-n + 2) {
  background: lavender;
}`, hint: { en: 'The pattern is `li:nth-last-child(-n + …)`', hi: 'Pattern: `li:nth-last-child(-n + …)`' } } },
    { exercise: { task: { en: 'Give `color: crimson` to **the second one among those with the class `far`**. All others stay as they are.', hi: '**Class `far` walon mein doosri**: sirf inhe `color: crimson` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-child(2 of .far) {\\n  color: crimson;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"]]);', solution: `li:nth-child(2 of .far) {
  color: crimson;
}`, hint: { en: 'The pattern is `li:nth-child(2 of .…)`', hi: 'Pattern: `li:nth-child(2 of .…)`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `background: gold` to **the entries 1, 4, 7**. All others stay as they are.', hi: '**Khaali jagah bharo.** **Entries 1, 4, 7**: sirf inhe `background: gold` do. Baaki jaise hain waise rahen.' }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: `li:___(3n + 1) {
  background: gold;
}`, test: 'return sheet("li:nth-child(3n + 1) {\\n  background: gold;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"],["src:/\\\\+/","This time use +","Is baar + use karo"]]);', solution: `li:nth-child(3n + 1) {
  background: gold;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`outline: 3px solid teal\` for every second entry: 2, 4, 6 …
- \`background: lightblue\` for the first three entries`, hi: `**Do rules.**

- Har doosri entry: 2, 4, 6 …: \`outline: 3px solid teal\`
- Pehli teen entries: \`background: lightblue\`` }, html: `<ol>
  <li>Agra</li>
  <li>Bhopal</li>
  <li>Chennai</li>
  <li class="far">Delhi</li>
  <li>Erode</li>
  <li class="far">Goa</li>
  <li>Hampi</li>
  <li class="far">Indore</li>
</ol>`, starter: '', test: 'return sheet("li:nth-child(even) {\\n  outline: 3px solid teal;\\n}\\nli:nth-child(-n + 3) {\\n  background: lightblue;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"],["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"],["src:/\\\\+/","This time use +","Is baar + use karo"]]);', solution: `li:nth-child(even) {
  outline: 3px solid teal;
}
li:nth-child(-n + 3) {
  background: lightblue;
}` } },
    { quiz: [{ q: { en: 'Which entries does `li:nth-child(4n)` choose from ten?', hi: 'Das mein se `li:nth-child(4n)` kaunsi chunta hai?' }, options: ['1, 5, 9', '4, 8', { en: 'the first four', hi: 'pehli chaar' }, { en: 'only the 4th', hi: 'sirf 4th' }], answer: 1, why: { en: '`n` runs through 0, 1, 2 …, so 4n is 0, 4, 8. There is no child number 0.', hi: '`n` 0, 1, 2 … chalta hai, to 4n = 0, 4, 8. Number 0 ka bachcha nahi hota.' } }] },
    { exercise: { task: { en: 'Zebra table: every second row gets the background `#e3ecfa`.', hi: 'Zebra table: har doosri row ka background `#e3ecfa`.' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; }
  th, td { padding: 8px 16px; }
}
</style>
<table>
  <tr><th>Stop</th><th>Time</th><th>Bus</th></tr>
  <tr><td>Market</td><td>7:10</td><td>42</td></tr>
  <tr><td>School</td><td>7:25</td><td>42</td></tr>
  <tr><td>River</td><td>7:40</td><td>17</td></tr>
  <tr><td>Fort</td><td>7:55</td><td>17</td></tr>
</table>`, starter: '', test: 'return sheet("tr:nth-child(even) {\\n  background: #e3ecfa;\\n}");', solution: `tr:nth-child(even) {
  background: #e3ecfa;
}` } },
    { exercise: { task: { en: 'The second column (`Time` and all times) is bold: the second cell of every row.', hi: 'Doosra column (`Time` aur saare samay) bold: har row ka doosra cell.' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; }
  th, td { padding: 8px 16px; }
}
</style>
<table>
  <tr><th>Stop</th><th>Time</th><th>Bus</th></tr>
  <tr><td>Market</td><td>7:10</td><td>42</td></tr>
  <tr><td>School</td><td>7:25</td><td>42</td></tr>
  <tr><td>River</td><td>7:40</td><td>17</td></tr>
  <tr><td>Fort</td><td>7:55</td><td>17</td></tr>
</table>`, starter: '', test: 'return sheet(":is(th, td):nth-child(2) {\\n  font-weight: bold;\\n}");', solution: `:is(th, td):nth-child(2) {
  font-weight: bold;
}` } },
  ],
};
