export default {
  id: 'has-selector',
  title: { en: 'The parent selector: has', hi: 'Parent ko chunna: has' },
  blocks: [
    { en: 'For twenty years people wished for a selector that looks **into** an element. `:has()` can: `article:has(img)` is an article **that contains** a picture. In the brackets stands what must be inside, or what must follow.', hi: 'Bees saal tak log aisa selector chahte the jo element ke **andar** dekhe. `:has()` dekhta hai: `article:has(img)` wo article **jisme** picture hai. Bracket mein wo jo andar ho, ya baad mein aaye.' },
    { title: { en: 'Four selectors, four colours', hi: 'Chaar selector, chaar rang' }, code: `article:has(img) {
  color: crimson;
}
article:not(:has(img)) {
  background: gold;
}
h3:has(+ ul) {
  outline: 3px solid teal;
}
label:has(:checked) {
  letter-spacing: 3px;
}`, html: `<article><h3>With photo</h3><img src="photos/cup.jpg" alt="Cup" width="90"></article>
<article><h3>Only text</h3><p>Nothing to see.</p></article>
<article><h3>With a list</h3><ul><li>Tea</li><li>Milk</li></ul></article>
<label><input type="checkbox" checked> Paper bag</label>
<label><input type="checkbox"> Ribbon</label>` },
    { en: `| Selector | It chooses |
|---|---|
| \`article:has(img)\` | articles that contain a picture |
| \`article:not(:has(img))\` | articles **without** a picture |
| \`h3:has(+ ul)\` | a heading that is directly followed by a list |
| \`label:has(:checked)\` | a label whose box is ticked |
| \`article:has(li:nth-child(2))\` | articles with a list of at least two entries |
| \`article:has(> p)\` | articles with a paragraph as a direct child |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`article:has(img)\` | articles jinme picture hai |
| \`article:not(:has(img))\` | articles jinme picture **nahi** |
| \`h3:has(+ ul)\` | heading jiske theek baad list hai |
| \`label:has(:checked)\` | label jiska box tick hai |
| \`article:has(li:nth-child(2))\` | articles jinki list mein kam se kam do entries |
| \`article:has(> p)\` | articles jinka seedha bachcha paragraph hai |` },
    { quiz: [{ q: { en: 'Whom does `label:has(:checked)` choose?', hi: '`label:has(:checked)` kise chunta hai?' }, options: [{ en: 'Articles that contain a picture', hi: 'Articles jinme picture hai' }, { en: 'A label whose box is ticked', hi: 'Label jiska box tick hai' }, { en: 'Articles with a paragraph as a direct child', hi: 'Articles jinka seedha bachcha paragraph hai' }, { en: 'Articles without a picture', hi: 'Articles jinme picture nahi' }], answer: 1, why: { en: '`label:has(:checked)`: a label whose box is ticked.', hi: '`label:has(:checked)`: label jiska box tick hai.' } }, { q: { en: 'Which selector chooses this: articles with a list of at least two entries?', hi: 'Kaunsa selector ye chunta hai: articles jinki list mein kam se kam do entries?' }, options: ['article:not(:has(img))', 'article:has(li:nth-child(2))', 'article:has(img)', 'h3:has(+ ul)'], answer: 1, why: { en: '`article:has(li:nth-child(2))` is the one. Articles with a list of at least two entries.', hi: '`article:has(li:nth-child(2))` sahi hai. Articles jinki list mein kam se kam do entries.' } }] },
    { exercise: { task: { en: 'Give `background: pink` to **articles that contain a picture**. All others stay as they are.', hi: '**Articles jinme picture hai**: sirf inhe `background: pink` do. Baaki jaise hain waise rahen.' }, html: `<article><h3>With photo</h3><img src="photos/cup.jpg" alt="Cup" width="90"></article>
<article><h3>Only text</h3><p>Nothing to see.</p></article>
<article><h3>With a list</h3><ul><li>Tea</li><li>Milk</li></ul></article>
<label><input type="checkbox" checked> Paper bag</label>
<label><input type="checkbox"> Ribbon</label>`, starter: '', test: 'return sheet("article:has(img) {\\n  background: pink;\\n}") && ck(["loose",["src:/:has/","This time use :has","Is baar :has use karo"]]);', solution: `article:has(img) {
  background: pink;
}` } },
    { exercise: { task: { en: 'Give `letter-spacing: 3px` to **articles without a picture**. All others stay as they are.', hi: '**Articles jinme picture nahi**: sirf inhe `letter-spacing: 3px` do. Baaki jaise hain waise rahen.' }, html: `<article><h3>With photo</h3><img src="photos/cup.jpg" alt="Cup" width="90"></article>
<article><h3>Only text</h3><p>Nothing to see.</p></article>
<article><h3>With a list</h3><ul><li>Tea</li><li>Milk</li></ul></article>
<label><input type="checkbox" checked> Paper bag</label>
<label><input type="checkbox"> Ribbon</label>`, starter: '', test: 'return sheet("article:not(:has(img)) {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/:not/","This time use :not","Is baar :not use karo"],["src:/:has/","This time use :has","Is baar :has use karo"]]);', solution: `article:not(:has(img)) {
  letter-spacing: 3px;
}` } },
    { exercise: { task: { en: 'Give `background: lavender` to **a heading that is directly followed by a list**. All others stay as they are.', hi: '**Heading jiske theek baad list hai**: sirf inhe `background: lavender` do. Baaki jaise hain waise rahen.' }, html: `<article><h3>With photo</h3><img src="photos/cup.jpg" alt="Cup" width="90"></article>
<article><h3>Only text</h3><p>Nothing to see.</p></article>
<article><h3>With a list</h3><ul><li>Tea</li><li>Milk</li></ul></article>
<label><input type="checkbox" checked> Paper bag</label>
<label><input type="checkbox"> Ribbon</label>`, starter: '', test: 'return sheet("h3:has(+ ul) {\\n  background: lavender;\\n}") && ck(["loose",["src:/:has/","This time use :has","Is baar :has use karo"]]);', solution: `h3:has(+ ul) {
  background: lavender;
}` } },
    { exercise: { task: { en: 'Give `color: crimson` to **a label whose box is ticked**. All others stay as they are.', hi: '**Label jiska box tick hai**: sirf inhe `color: crimson` do. Baaki jaise hain waise rahen.' }, html: `<article><h3>With photo</h3><img src="photos/cup.jpg" alt="Cup" width="90"></article>
<article><h3>Only text</h3><p>Nothing to see.</p></article>
<article><h3>With a list</h3><ul><li>Tea</li><li>Milk</li></ul></article>
<label><input type="checkbox" checked> Paper bag</label>
<label><input type="checkbox"> Ribbon</label>`, starter: '', test: 'return sheet("label:has(:checked) {\\n  color: crimson;\\n}") && ck(["loose",["src:/:has/","This time use :has","Is baar :has use karo"],["src:/:checked/","This time use :checked","Is baar :checked use karo"]]);', solution: `label:has(:checked) {
  color: crimson;
}`, hint: { en: 'The pattern is `label:has(:…)`', hi: 'Pattern: `label:has(:…)`' } } },
    { exercise: { task: { en: 'Give `background: gold` to **articles with a list of at least two entries**. All others stay as they are.', hi: '**Articles jinki list mein kam se kam do entries**: sirf inhe `background: gold` do. Baaki jaise hain waise rahen.' }, html: `<article><h3>With photo</h3><img src="photos/cup.jpg" alt="Cup" width="90"></article>
<article><h3>Only text</h3><p>Nothing to see.</p></article>
<article><h3>With a list</h3><ul><li>Tea</li><li>Milk</li></ul></article>
<label><input type="checkbox" checked> Paper bag</label>
<label><input type="checkbox"> Ribbon</label>`, starter: '', test: 'return sheet("article:has(li:nth-child(2)) {\\n  background: gold;\\n}") && ck(["loose",["src:/:has/","This time use :has","Is baar :has use karo"],["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"]]);', solution: `article:has(li:nth-child(2)) {
  background: gold;
}`, hint: { en: 'The pattern is `article:has(li:nth-child(…))`', hi: 'Pattern: `article:has(li:nth-child(…))`' } } },
    { exercise: { task: { en: 'Give `outline: 3px solid teal` to **articles with a paragraph as a direct child**. All others stay as they are.', hi: '**Articles jinka seedha bachcha paragraph hai**: sirf inhe `outline: 3px solid teal` do. Baaki jaise hain waise rahen.' }, html: `<article><h3>With photo</h3><img src="photos/cup.jpg" alt="Cup" width="90"></article>
<article><h3>Only text</h3><p>Nothing to see.</p></article>
<article><h3>With a list</h3><ul><li>Tea</li><li>Milk</li></ul></article>
<label><input type="checkbox" checked> Paper bag</label>
<label><input type="checkbox"> Ribbon</label>`, starter: '', test: 'return sheet("article:has(> p) {\\n  outline: 3px solid teal;\\n}") && ck(["loose",["src:/:has/","This time use :has","Is baar :has use karo"]]);', solution: `article:has(> p) {
  outline: 3px solid teal;
}`, hint: { en: 'The pattern is `article:has(> …)`', hi: 'Pattern: `article:has(> …)`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `background: lightblue` to **a heading that is directly followed by a list**. All others stay as they are.', hi: '**Khaali jagah bharo.** **Heading jiske theek baad list hai**: sirf inhe `background: lightblue` do. Baaki jaise hain waise rahen.' }, html: `<article><h3>With photo</h3><img src="photos/cup.jpg" alt="Cup" width="90"></article>
<article><h3>Only text</h3><p>Nothing to see.</p></article>
<article><h3>With a list</h3><ul><li>Tea</li><li>Milk</li></ul></article>
<label><input type="checkbox" checked> Paper bag</label>
<label><input type="checkbox"> Ribbon</label>`, starter: `h3:___(+ ul) {
  background: lightblue;
}`, test: 'return sheet("h3:has(+ ul) {\\n  background: lightblue;\\n}") && ck(["loose",["src:/:has/","This time use :has","Is baar :has use karo"]]);', solution: `h3:has(+ ul) {
  background: lightblue;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`color: royalblue\` for a label whose box is ticked
- \`text-decoration: underline\` for articles with a list of at least two entries`, hi: `**Do rules.**

- Label jiska box tick hai: \`color: royalblue\`
- Articles jinki list mein kam se kam do entries: \`text-decoration: underline\`` }, html: `<article><h3>With photo</h3><img src="photos/cup.jpg" alt="Cup" width="90"></article>
<article><h3>Only text</h3><p>Nothing to see.</p></article>
<article><h3>With a list</h3><ul><li>Tea</li><li>Milk</li></ul></article>
<label><input type="checkbox" checked> Paper bag</label>
<label><input type="checkbox"> Ribbon</label>`, starter: '', test: 'return sheet("label:has(:checked) {\\n  color: royalblue;\\n}\\narticle:has(li:nth-child(2)) {\\n  text-decoration: underline;\\n}") && ck(["loose",["src:/:has/","This time use :has","Is baar :has use karo"],["src:/:checked/","This time use :checked","Is baar :checked use karo"],["src:/:has/","This time use :has","Is baar :has use karo"],["src:/:nth-child/","This time use :nth-child","Is baar :nth-child use karo"]]);', solution: `label:has(:checked) {
  color: royalblue;
}
article:has(li:nth-child(2)) {
  text-decoration: underline;
}` } },
    { exercise: { task: { en: 'Show how strong this is: if the page contains an **empty** list (`ul:empty`), the button in `main` is grey: `background: lightgray`. Start with `main:has(ul:empty)`.', hi: 'Dekho ye kitna takatwar hai: agar page mein **khaali** list hai (`ul:empty`), to `main` ka button grey: `background: lightgray`. `main:has(ul:empty)` se shuru karo.' }, html: `<main>
  <h1>Your basket</h1>
  <ul class="basket"></ul>
  <p class="empty">There is nothing in it yet.</p>
  <button>Pay</button>
</main>`, starter: '', test: 'return sheet("main:has(ul:empty) button {\\n  background: lightgray;\\n}");', solution: `main:has(ul:empty) button {
  background: lightgray;
}` } },
    { quiz: [{ q: { en: 'What does `figure:has(figcaption)` choose?', hi: '`figure:has(figcaption)` kise chunta hai?' }, options: [{ en: 'The `figcaption`', hi: '`figcaption` ko' }, { en: 'The `figure` that has a caption', hi: 'Us `figure` ko jisme caption hai' }, { en: 'All figures', hi: 'Saare figure' }], answer: 1, why: { en: 'What stands **before** `:has` is chosen. The brackets are only the condition.', hi: '`:has` se **pehle** wala chuna jaata hai. Bracket sirf shart hai.' } }] },
  ],
};
