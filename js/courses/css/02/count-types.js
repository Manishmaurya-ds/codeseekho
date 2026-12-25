export default {
  id: 'count-types',
  title: { en: 'Count only one kind: nth-of-type', hi: 'Sirf ek tarah ke gino: nth-of-type' },
  blocks: [
    { en: '`:nth-child` counts **all** children, `:nth-of-type` counts only those with the same name. That matters as soon as headings and paragraphs are mixed.', hi: '`:nth-child` **saare** bachche ginta hai, `:nth-of-type` sirf same naam wale. Jaise hi headings aur paragraph mile hon, fark padta hai.' },
    { title: { en: 'Four selectors, four colours', hi: 'Chaar selector, chaar rang' }, code: `p:nth-of-type(2) {
  color: crimson;
}
p:nth-of-type(odd) {
  background: gold;
}
h2:nth-of-type(2) {
  outline: 3px solid teal;
}
p:nth-last-of-type(1) {
  letter-spacing: 3px;
}`, html: `<section>
  <h2>Rooms</h2>
  <p>Lotus, with sea</p>
  <p>Rose, with garden</p>
  <h2>Food</h2>
  <p>Breakfast at seven</p>
  <p>Soup at noon</p>
  <p>Nothing at night</p>
</section>` },
    { en: `| Selector | It chooses |
|---|---|
| \`p:nth-of-type(2)\` | the second paragraph (headings are not counted) |
| \`p:nth-of-type(odd)\` | the paragraphs 1, 3 and 5 |
| \`h2:nth-of-type(2)\` | the second heading |
| \`p:nth-last-of-type(1)\` | the last paragraph |
| \`p:nth-last-of-type(2)\` | the last paragraph but one |
| \`p:nth-child(2)\` | a paragraph that is the second child of its parent |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`p:nth-of-type(2)\` | doosra paragraph (headings nahi ginte) |
| \`p:nth-of-type(odd)\` | paragraph 1, 3 aur 5 |
| \`h2:nth-of-type(2)\` | doosri heading |
| \`p:nth-last-of-type(1)\` | aakhri paragraph |
| \`p:nth-last-of-type(2)\` | aakhri se pehla paragraph |
| \`p:nth-child(2)\` | paragraph jo parent ka doosra bachcha hai |` },
    { quiz: [{ q: { en: 'Whom does `h2:nth-of-type(2)` choose?', hi: '`h2:nth-of-type(2)` kise chunta hai?' }, options: [{ en: 'A paragraph that is the second child of its parent', hi: 'Paragraph jo parent ka doosra bachcha hai' }, { en: 'The second heading', hi: 'Doosri heading' }, { en: 'The last paragraph', hi: 'Aakhri paragraph' }, { en: 'The last paragraph but one', hi: 'Aakhri se pehla paragraph' }], answer: 1, why: { en: '`h2:nth-of-type(2)`: the second heading.', hi: '`h2:nth-of-type(2)`: doosri heading.' } }, { q: { en: 'Which selector chooses this: the last paragraph?', hi: 'Kaunsa selector ye chunta hai: aakhri paragraph?' }, options: ['p:nth-of-type(2)', 'p:nth-last-of-type(1)', 'p:nth-last-of-type(2)', 'p:nth-child(2)'], answer: 1, why: { en: '`p:nth-last-of-type(1)` is the one. The last paragraph.', hi: '`p:nth-last-of-type(1)` sahi hai. Aakhri paragraph.' } }] },
    { exercise: { task: { en: 'Give `color: seagreen` to **the second paragraph (headings are not counted)**. All others stay as they are.', hi: '**Doosra paragraph (headings nahi ginte)**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: `<section>
  <h2>Rooms</h2>
  <p>Lotus, with sea</p>
  <p>Rose, with garden</p>
  <h2>Food</h2>
  <p>Breakfast at seven</p>
  <p>Soup at noon</p>
  <p>Nothing at night</p>
</section>`, starter: '', test: 'return sheet("p:nth-of-type(2) {\\n  color: seagreen;\\n}") && ck(["loose",["src:/:nth-of-type/","This time use :nth-of-type","Is baar :nth-of-type use karo"]]);', solution: `p:nth-of-type(2) {
  color: seagreen;
}` } },
    { exercise: { task: { en: 'Give `background: pink` to **the paragraphs 1, 3 and 5**. All others stay as they are.', hi: '**Paragraph 1, 3 aur 5**: sirf inhe `background: pink` do. Baaki jaise hain waise rahen.' }, html: `<section>
  <h2>Rooms</h2>
  <p>Lotus, with sea</p>
  <p>Rose, with garden</p>
  <h2>Food</h2>
  <p>Breakfast at seven</p>
  <p>Soup at noon</p>
  <p>Nothing at night</p>
</section>`, starter: '', test: 'return sheet("p:nth-of-type(odd) {\\n  background: pink;\\n}") && ck(["loose",["src:/:nth-of-type/","This time use :nth-of-type","Is baar :nth-of-type use karo"]]);', solution: `p:nth-of-type(odd) {
  background: pink;
}` } },
    { exercise: { task: { en: 'Give `letter-spacing: 3px` to **the second heading**. All others stay as they are.', hi: '**Doosri heading**: sirf inhe `letter-spacing: 3px` do. Baaki jaise hain waise rahen.' }, html: `<section>
  <h2>Rooms</h2>
  <p>Lotus, with sea</p>
  <p>Rose, with garden</p>
  <h2>Food</h2>
  <p>Breakfast at seven</p>
  <p>Soup at noon</p>
  <p>Nothing at night</p>
</section>`, starter: '', test: 'return sheet("h2:nth-of-type(2) {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/:nth-of-type/","This time use :nth-of-type","Is baar :nth-of-type use karo"]]);', solution: `h2:nth-of-type(2) {
  letter-spacing: 3px;
}` } },
    { exercise: { task: { en: 'Give `background: lavender` to **the last paragraph**. All others stay as they are.', hi: '**Aakhri paragraph**: sirf inhe `background: lavender` do. Baaki jaise hain waise rahen.' }, html: `<section>
  <h2>Rooms</h2>
  <p>Lotus, with sea</p>
  <p>Rose, with garden</p>
  <h2>Food</h2>
  <p>Breakfast at seven</p>
  <p>Soup at noon</p>
  <p>Nothing at night</p>
</section>`, starter: '', test: 'return sheet("p:nth-last-of-type(1) {\\n  background: lavender;\\n}") && ck(["loose",["src:/:nth-last-of-type/","This time use :nth-last-of-type","Is baar :nth-last-of-type use karo"]]);', solution: `p:nth-last-of-type(1) {
  background: lavender;
}`, hint: { en: 'The pattern is `p:nth-last-of-type(…)`', hi: 'Pattern: `p:nth-last-of-type(…)`' } } },
    { exercise: { task: { en: 'Give `color: crimson` to **the last paragraph but one**. All others stay as they are.', hi: '**Aakhri se pehla paragraph**: sirf inhe `color: crimson` do. Baaki jaise hain waise rahen.' }, html: `<section>
  <h2>Rooms</h2>
  <p>Lotus, with sea</p>
  <p>Rose, with garden</p>
  <h2>Food</h2>
  <p>Breakfast at seven</p>
  <p>Soup at noon</p>
  <p>Nothing at night</p>
</section>`, starter: '', test: 'return sheet("p:nth-last-of-type(2) {\\n  color: crimson;\\n}") && ck(["loose",["src:/:nth-last-of-type/","This time use :nth-last-of-type","Is baar :nth-last-of-type use karo"]]);', solution: `p:nth-last-of-type(2) {
  color: crimson;
}`, hint: { en: 'The pattern is `p:nth-last-of-type(…)`', hi: 'Pattern: `p:nth-last-of-type(…)`' } } },
    { exercise: { task: { en: 'Give `background: gold` to **a paragraph that is the second child of its parent**. All others stay as they are.', hi: '**Paragraph jo parent ka doosra bachcha hai**: sirf inhe `background: gold` do. Baaki jaise hain waise rahen.' }, html: `<section>
  <h2>Rooms</h2>
  <p>Lotus, with sea</p>
  <p>Rose, with garden</p>
  <h2>Food</h2>
  <p>Breakfast at seven</p>
  <p>Soup at noon</p>
  <p>Nothing at night</p>
</section>`, starter: '', test: 'return sheet("p:nth-child(2) {\\n  background: gold;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"]]);', solution: `p:nth-child(2) {
  background: gold;
}`, hint: { en: 'The pattern is `p:nth-child(…)`', hi: 'Pattern: `p:nth-child(…)`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `outline: 3px solid teal` to **a paragraph that is the second child of its parent**. All others stay as they are.', hi: '**Khaali jagah bharo.** **Paragraph jo parent ka doosra bachcha hai**: sirf inhe `outline: 3px solid teal` do. Baaki jaise hain waise rahen.' }, html: `<section>
  <h2>Rooms</h2>
  <p>Lotus, with sea</p>
  <p>Rose, with garden</p>
  <h2>Food</h2>
  <p>Breakfast at seven</p>
  <p>Soup at noon</p>
  <p>Nothing at night</p>
</section>`, starter: `p:___(2) {
  outline: 3px solid teal;
}`, test: 'return sheet("p:nth-child(2) {\\n  outline: 3px solid teal;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"]]);', solution: `p:nth-child(2) {
  outline: 3px solid teal;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`background: lightblue\` for a paragraph that is the second child of its parent
- \`color: royalblue\` for the last paragraph`, hi: `**Do rules.**

- Paragraph jo parent ka doosra bachcha hai: \`background: lightblue\`
- Aakhri paragraph: \`color: royalblue\`` }, html: `<section>
  <h2>Rooms</h2>
  <p>Lotus, with sea</p>
  <p>Rose, with garden</p>
  <h2>Food</h2>
  <p>Breakfast at seven</p>
  <p>Soup at noon</p>
  <p>Nothing at night</p>
</section>`, starter: '', test: 'return sheet("p:nth-child(2) {\\n  background: lightblue;\\n}\\np:nth-last-of-type(1) {\\n  color: royalblue;\\n}") && ck(["loose",["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"],["src:/:nth-last-of-type/","This time use :nth-last-of-type","Is baar :nth-last-of-type use karo"]]);', solution: `p:nth-child(2) {
  background: lightblue;
}
p:nth-last-of-type(1) {
  color: royalblue;
}` } },
  ],
};
