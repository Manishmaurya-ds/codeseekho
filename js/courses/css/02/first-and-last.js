export default {
  id: 'first-and-last',
  title: { en: 'The first, the last, the only one', hi: 'Pehla, aakhri, akela' },
  blocks: [
    { en: 'Often you want the first or the last thing in a row to look different: no line below the last entry, a bigger first paragraph. You do not need a class for that.', hi: 'Aksar line ki pehli ya aakhri cheez alag dikhni chahiye: aakhri entry ke neeche line nahi, pehla paragraph bada. Iske liye class nahi chahiye.' },
    { title: { en: 'Four selectors, four colours', hi: 'Chaar selector, chaar rang' }, code: `p:first-of-type {
  color: crimson;
}
p:last-of-type {
  background: gold;
}
h2:first-child {
  outline: 3px solid teal;
}
li:only-child {
  letter-spacing: 3px;
}`, html: `<article>
  <h2>Lost and found</h2>
  <p>One red umbrella.</p>
  <p>Two left shoes.</p>
  <p>A small brave cactus.</p>
  <ul><li>Only on Mondays</li></ul>
  <em></em>
</article>` },
    { en: `| Selector | It chooses |
|---|---|
| \`p:first-of-type\` | the first paragraph among its brothers and sisters |
| \`p:last-of-type\` | the last paragraph among them |
| \`h2:first-child\` | the \`h2\`, if it is the very first child of its parent |
| \`li:only-child\` | a list entry that is alone in its list |
| \`article > :last-child\` | the last child of the \`article\`, whatever it is |
| \`ul:only-of-type\` | the list, if there is no second list next to it |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`p:first-of-type\` | apne bhai-behnon mein pehla paragraph |
| \`p:last-of-type\` | unme aakhri paragraph |
| \`h2:first-child\` | \`h2\`, agar wo parent ka sabse pehla bachcha hai |
| \`li:only-child\` | list entry jo apni list mein akeli hai |
| \`article > :last-child\` | \`article\` ka aakhri bachcha, jo bhi ho |
| \`ul:only-of-type\` | list, agar saath mein doosri list nahi |` },
    { quiz: [{ q: { en: 'Whom does `p:first-of-type` choose?', hi: '`p:first-of-type` kise chunta hai?' }, options: [{ en: 'A list entry that is alone in its list', hi: 'List entry jo apni list mein akeli hai' }, { en: 'The first paragraph among its brothers and sisters', hi: 'Apne bhai-behnon mein pehla paragraph' }, { en: 'The last paragraph among them', hi: 'Unme aakhri paragraph' }, { en: 'The `h2`, if it is the very first child of its parent', hi: '`h2`, agar wo parent ka sabse pehla bachcha hai' }], answer: 1, why: { en: '`p:first-of-type`: the first paragraph among its brothers and sisters.', hi: '`p:first-of-type`: apne bhai-behnon mein pehla paragraph.' } }, { q: { en: 'Which selector chooses this: the last paragraph among them?', hi: 'Kaunsa selector ye chunta hai: unme aakhri paragraph?' }, options: ['article > :last-child', 'p:last-of-type', 'h2:first-child', 'li:only-child'], answer: 1, why: { en: '`p:last-of-type` is the one. The last paragraph among them.', hi: '`p:last-of-type` sahi hai. Unme aakhri paragraph.' } }] },
    { exercise: { task: { en: 'Give `background: palegreen` to **the first paragraph among its brothers and sisters**. All others stay as they are.', hi: '**Apne bhai-behnon mein pehla paragraph**: sirf inhe `background: palegreen` do. Baaki jaise hain waise rahen.' }, html: `<article>
  <h2>Lost and found</h2>
  <p>One red umbrella.</p>
  <p>Two left shoes.</p>
  <p>A small brave cactus.</p>
  <ul><li>Only on Mondays</li></ul>
  <em></em>
</article>`, starter: '', test: 'return sheet("p:first-of-type {\\n  background: palegreen;\\n}") && ck(["loose",["src:/:first-of-type/","This time use :first-of-type","Is baar :first-of-type use karo"]]);', solution: `p:first-of-type {
  background: palegreen;
}` } },
    { exercise: { task: { en: 'Give `outline: 2px dashed crimson` to **the last paragraph among them**. All others stay as they are.', hi: '**Unme aakhri paragraph**: sirf inhe `outline: 2px dashed crimson` do. Baaki jaise hain waise rahen.' }, html: `<article>
  <h2>Lost and found</h2>
  <p>One red umbrella.</p>
  <p>Two left shoes.</p>
  <p>A small brave cactus.</p>
  <ul><li>Only on Mondays</li></ul>
  <em></em>
</article>`, starter: '', test: 'return sheet("p:last-of-type {\\n  outline: 2px dashed crimson;\\n}") && ck(["loose",["src:/:last-of-type/","This time use :last-of-type","Is baar :last-of-type use karo"]]);', solution: `p:last-of-type {
  outline: 2px dashed crimson;
}` } },
    { exercise: { task: { en: 'Give `color: seagreen` to **the `h2`, if it is the very first child of its parent**. All others stay as they are.', hi: '**`h2`, agar wo parent ka sabse pehla bachcha hai**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: `<article>
  <h2>Lost and found</h2>
  <p>One red umbrella.</p>
  <p>Two left shoes.</p>
  <p>A small brave cactus.</p>
  <ul><li>Only on Mondays</li></ul>
  <em></em>
</article>`, starter: '', test: 'return sheet("h2:first-child {\\n  color: seagreen;\\n}") && ck(["loose",["src:/:first-child/","This time use :first-child","Is baar :first-child use karo"]]);', solution: `h2:first-child {
  color: seagreen;
}` } },
    { exercise: { task: { en: 'Give `background: pink` to **a list entry that is alone in its list**. All others stay as they are.', hi: '**List entry jo apni list mein akeli hai**: sirf inhe `background: pink` do. Baaki jaise hain waise rahen.' }, html: `<article>
  <h2>Lost and found</h2>
  <p>One red umbrella.</p>
  <p>Two left shoes.</p>
  <p>A small brave cactus.</p>
  <ul><li>Only on Mondays</li></ul>
  <em></em>
</article>`, starter: '', test: 'return sheet("li:only-child {\\n  background: pink;\\n}") && ck(["loose",["src:/:only-child/","This time use :only-child","Is baar :only-child use karo"]]);', solution: `li:only-child {
  background: pink;
}`, hint: { en: 'The pattern is `li:only-…`', hi: 'Pattern: `li:only-…`' } } },
    { exercise: { task: { en: 'Give `letter-spacing: 3px` to **the last child of the `article`, whatever it is**. All others stay as they are.', hi: '**`article` ka aakhri bachcha, jo bhi ho**: sirf inhe `letter-spacing: 3px` do. Baaki jaise hain waise rahen.' }, html: `<article>
  <h2>Lost and found</h2>
  <p>One red umbrella.</p>
  <p>Two left shoes.</p>
  <p>A small brave cactus.</p>
  <ul><li>Only on Mondays</li></ul>
  <em></em>
</article>`, starter: '', test: 'return sheet("article > :last-child {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/:last-child/","This time use :last-child","Is baar :last-child use karo"],["src:/>/","This time use >","Is baar > use karo"]]);', solution: `article > :last-child {
  letter-spacing: 3px;
}`, hint: { en: 'The pattern is `article > :last-…`', hi: 'Pattern: `article > :last-…`' } } },
    { exercise: { task: { en: 'Give `background: lavender` to **the list, if there is no second list next to it**. All others stay as they are.', hi: '**List, agar saath mein doosri list nahi**: sirf inhe `background: lavender` do. Baaki jaise hain waise rahen.' }, html: `<article>
  <h2>Lost and found</h2>
  <p>One red umbrella.</p>
  <p>Two left shoes.</p>
  <p>A small brave cactus.</p>
  <ul><li>Only on Mondays</li></ul>
  <em></em>
</article>`, starter: '', test: 'return sheet("ul:only-of-type {\\n  background: lavender;\\n}") && ck(["loose",["src:/:only-of-type/","This time use :only-of-type","Is baar :only-of-type use karo"]]);', solution: `ul:only-of-type {
  background: lavender;
}`, hint: { en: 'The pattern is `ul:only-of-…`', hi: 'Pattern: `ul:only-of-…`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `color: crimson` to **the last child of the `article`, whatever it is**. All others stay as they are.', hi: '**Khaali jagah bharo.** **`article` ka aakhri bachcha, jo bhi ho**: sirf inhe `color: crimson` do. Baaki jaise hain waise rahen.' }, html: `<article>
  <h2>Lost and found</h2>
  <p>One red umbrella.</p>
  <p>Two left shoes.</p>
  <p>A small brave cactus.</p>
  <ul><li>Only on Mondays</li></ul>
  <em></em>
</article>`, starter: `article ___ :last-child {
  color: crimson;
}`, test: 'return sheet("article > :last-child {\\n  color: crimson;\\n}") && ck(["loose",["src:/:last-child/","This time use :last-child","Is baar :last-child use karo"],["src:/>/","This time use >","Is baar > use karo"]]);', solution: `article > :last-child {
  color: crimson;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`background: gold\` for the list, if there is no second list next to it
- \`outline: 3px solid teal\` for the last paragraph among them`, hi: `**Do rules.**

- List, agar saath mein doosri list nahi: \`background: gold\`
- Unme aakhri paragraph: \`outline: 3px solid teal\`` }, html: `<article>
  <h2>Lost and found</h2>
  <p>One red umbrella.</p>
  <p>Two left shoes.</p>
  <p>A small brave cactus.</p>
  <ul><li>Only on Mondays</li></ul>
  <em></em>
</article>`, starter: '', test: 'return sheet("ul:only-of-type {\\n  background: gold;\\n}\\np:last-of-type {\\n  outline: 3px solid teal;\\n}") && ck(["loose",["src:/:only-of-type/","This time use :only-of-type","Is baar :only-of-type use karo"],["src:/:last-of-type/","This time use :last-of-type","Is baar :last-of-type use karo"]]);', solution: `ul:only-of-type {
  background: gold;
}
p:last-of-type {
  outline: 3px solid teal;
}` } },
    { warn: { en: '`p:first-child` does **not** mean "the first paragraph". It means "a paragraph that is the first child". Here the first child is the `h2`, so nothing is found. Use `p:first-of-type`.', hi: '`p:first-child` ka matlab "pehla paragraph" **nahi**. Matlab "paragraph jo pehla bachcha hai". Yahan pehla bachcha `h2` hai, isliye kuch nahi milta. `p:first-of-type` lo.' } },
    { exercise: { task: { en: 'The last line of the menu has no border below: `border-bottom: 0`.', hi: 'Menu ki aakhri line ke neeche border nahi: `border-bottom: 0`.' }, html: `<style data-cs>
@layer base {
  .menu { list-style: none; padding: 0; max-width: 260px; }
  .menu li { padding: 12px 0; border-bottom: 1px solid #c8b8a0; }
}
</style>
<ul class="menu"><li>Filter coffee</li><li>Cold brew</li><li>Banana bread</li></ul>`, starter: '', test: 'return sheet(".menu li:last-child {\\n  border-bottom: 0;\\n}");', solution: `.menu li:last-child {
  border-bottom: 0;
}` } },
  ],
};
