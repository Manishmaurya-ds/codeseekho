export default {
  id: 'family-selectors',
  title: { en: 'Children, brothers and sisters', hi: 'Bachche, bhai aur behen' },
  blocks: [
    { en: `HTML is a family tree. Four signs describe the relation between two elements:

| You write | It means |
|---|---|
| \`nav a\` (space) | an \`a\` anywhere **inside of** \`nav\` |
| \`nav > a\` | an \`a\` that is a direct **child** of \`nav\` |
| \`h2 + p\` | the \`p\` that comes **directly after** an \`h2\` |
| \`h2 ~ p\` | all \`p\` that come **somewhere after** an \`h2\`, with the same parent |`, hi: `HTML ek parivaar ka ped hai. Chaar nishaan do elements ka rishta batate hain:

| Tum likhte ho | Matlab |
|---|---|
| \`nav a\` (space) | \`nav\` ke **andar** kahin bhi \`a\` |
| \`nav > a\` | \`a\` jo \`nav\` ka seedha **bachcha** hai |
| \`h2 + p\` | \`p\` jo \`h2\` ke **theek baad** aata hai |
| \`h2 ~ p\` | saare \`p\` jo \`h2\` ke **baad kahin** hain, same parent ke saath |` },
    { title: { en: 'Four selectors, four colours', hi: 'Chaar selector, chaar rang' }, code: `main p {
  color: crimson;
}
main > p {
  background: gold;
}
h2 + p {
  outline: 3px solid teal;
}
h2 ~ p {
  letter-spacing: 3px;
}`, html: `<main>
  <p>Open every day.</p>
  <h2>Food</h2>
  <p>Hot until ten.</p>
  <p>Cold until two.</p>
  <div>
    <p>Dogs eat outside.</p>
    <ul><li>Water is free</li></ul>
  </div>
</main>` },
    { en: `| Selector | It chooses |
|---|---|
| \`main p\` | every paragraph inside of \`main\`, however deep |
| \`main > p\` | paragraphs that are direct children of \`main\` |
| \`h2 + p\` | the paragraph directly after the \`h2\` |
| \`h2 ~ p\` | all paragraphs after the \`h2\` that have the same parent |
| \`div > p + ul\` | the list that comes directly after a paragraph, right inside of the \`div\` |
| \`main div li\` | the \`li\` inside of the \`div\` inside of \`main\` |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`main p\` | \`main\` ke andar har paragraph, kitna bhi gehra |
| \`main > p\` | paragraph jo \`main\` ke seedhe bachche hain |
| \`h2 + p\` | \`h2\` ke theek baad wala paragraph |
| \`h2 ~ p\` | \`h2\` ke baad ke saare paragraph jinka parent same hai |
| \`div > p + ul\` | list jo paragraph ke theek baad, seedhe \`div\` ke andar |
| \`main div li\` | \`main\` ke andar \`div\` ke andar ka \`li\` |` },
    { quiz: [{ q: { en: 'Whom does `h2 + p` choose?', hi: '`h2 + p` kise chunta hai?' }, options: [{ en: 'The list that comes directly after a paragraph, right inside of the `div`', hi: 'List jo paragraph ke theek baad, seedhe `div` ke andar' }, { en: 'The `li` inside of the `div` inside of `main`', hi: '`main` ke andar `div` ke andar ka `li`' }, { en: 'The paragraph directly after the `h2`', hi: '`h2` ke theek baad wala paragraph' }, { en: 'All paragraphs after the `h2` that have the same parent', hi: '`h2` ke baad ke saare paragraph jinka parent same hai' }], answer: 2, why: { en: '`h2 + p`: the paragraph directly after the `h2`.', hi: '`h2 + p`: `h2` ke theek baad wala paragraph.' } }, { q: { en: 'Which selector chooses this: every paragraph inside of `main`, however deep?', hi: 'Kaunsa selector ye chunta hai: `main` ke andar har paragraph, kitna bhi gehra?' }, options: ['h2 + p', 'h2 ~ p', 'main p', 'main > p'], answer: 2, why: { en: '`main p` is the one. Every paragraph inside of `main`, however deep.', hi: '`main p` sahi hai. `main` ke andar har paragraph, kitna bhi gehra.' } }] },
    { exercise: { task: { en: 'Give `outline: 3px solid teal` to **every paragraph inside of `main`, however deep**. All others stay as they are.', hi: '**`main` ke andar har paragraph, kitna bhi gehra**: sirf inhe `outline: 3px solid teal` do. Baaki jaise hain waise rahen.' }, html: `<main>
  <p>Open every day.</p>
  <h2>Food</h2>
  <p>Hot until ten.</p>
  <p>Cold until two.</p>
  <div>
    <p>Dogs eat outside.</p>
    <ul><li>Water is free</li></ul>
  </div>
</main>`, starter: '', test: 'return sheet("main p {\\n  outline: 3px solid teal;\\n}");', solution: `main p {
  outline: 3px solid teal;
}` } },
    { exercise: { task: { en: 'Give `background: lightblue` to **paragraphs that are direct children of `main`**. All others stay as they are.', hi: '**Paragraph jo `main` ke seedhe bachche hain**: sirf inhe `background: lightblue` do. Baaki jaise hain waise rahen.' }, html: `<main>
  <p>Open every day.</p>
  <h2>Food</h2>
  <p>Hot until ten.</p>
  <p>Cold until two.</p>
  <div>
    <p>Dogs eat outside.</p>
    <ul><li>Water is free</li></ul>
  </div>
</main>`, starter: '', test: 'return sheet("main > p {\\n  background: lightblue;\\n}") && ck(["loose",["src:/>/","This time use >","Is baar > use karo"]]);', solution: `main > p {
  background: lightblue;
}` } },
    { exercise: { task: { en: 'Give `color: royalblue` to **the paragraph directly after the `h2`**. All others stay as they are.', hi: '**`h2` ke theek baad wala paragraph**: sirf inhe `color: royalblue` do. Baaki jaise hain waise rahen.' }, html: `<main>
  <p>Open every day.</p>
  <h2>Food</h2>
  <p>Hot until ten.</p>
  <p>Cold until two.</p>
  <div>
    <p>Dogs eat outside.</p>
    <ul><li>Water is free</li></ul>
  </div>
</main>`, starter: '', test: 'return sheet("h2 + p {\\n  color: royalblue;\\n}") && ck(["loose",["src:/\\\\+/","This time use +","Is baar + use karo"]]);', solution: `h2 + p {
  color: royalblue;
}` } },
    { exercise: { task: { en: 'Give `text-decoration: underline` to **all paragraphs after the `h2` that have the same parent**. All others stay as they are.', hi: '**`h2` ke baad ke saare paragraph jinka parent same hai**: sirf inhe `text-decoration: underline` do. Baaki jaise hain waise rahen.' }, html: `<main>
  <p>Open every day.</p>
  <h2>Food</h2>
  <p>Hot until ten.</p>
  <p>Cold until two.</p>
  <div>
    <p>Dogs eat outside.</p>
    <ul><li>Water is free</li></ul>
  </div>
</main>`, starter: '', test: 'return sheet("h2 ~ p {\\n  text-decoration: underline;\\n}") && ck(["loose",["src:/~/","This time use ~","Is baar ~ use karo"]]);', solution: `h2 ~ p {
  text-decoration: underline;
}`, hint: { en: 'The pattern is `h2 ~ …`', hi: 'Pattern: `h2 ~ …`' } } },
    { exercise: { task: { en: 'Give `background: palegreen` to **the list that comes directly after a paragraph, right inside of the `div`**. All others stay as they are.', hi: '**List jo paragraph ke theek baad, seedhe `div` ke andar**: sirf inhe `background: palegreen` do. Baaki jaise hain waise rahen.' }, html: `<main>
  <p>Open every day.</p>
  <h2>Food</h2>
  <p>Hot until ten.</p>
  <p>Cold until two.</p>
  <div>
    <p>Dogs eat outside.</p>
    <ul><li>Water is free</li></ul>
  </div>
</main>`, starter: '', test: 'return sheet("div > p + ul {\\n  background: palegreen;\\n}") && ck(["loose",["src:/>/","This time use >","Is baar > use karo"],["src:/\\\\+/","This time use +","Is baar + use karo"]]);', solution: `div > p + ul {
  background: palegreen;
}`, hint: { en: 'The pattern is `div > p + …`', hi: 'Pattern: `div > p + …`' } } },
    { exercise: { task: { en: 'Give `outline: 2px dashed crimson` to **the `li` inside of the `div` inside of `main`**. All others stay as they are.', hi: '**`main` ke andar `div` ke andar ka `li`**: sirf inhe `outline: 2px dashed crimson` do. Baaki jaise hain waise rahen.' }, html: `<main>
  <p>Open every day.</p>
  <h2>Food</h2>
  <p>Hot until ten.</p>
  <p>Cold until two.</p>
  <div>
    <p>Dogs eat outside.</p>
    <ul><li>Water is free</li></ul>
  </div>
</main>`, starter: '', test: 'return sheet("main div li {\\n  outline: 2px dashed crimson;\\n}");', solution: `main div li {
  outline: 2px dashed crimson;
}`, hint: { en: 'The pattern is `main div …`', hi: 'Pattern: `main div …`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `color: seagreen` to **every paragraph inside of `main`, however deep**. All others stay as they are.', hi: '**Khaali jagah bharo.** **`main` ke andar har paragraph, kitna bhi gehra**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: `<main>
  <p>Open every day.</p>
  <h2>Food</h2>
  <p>Hot until ten.</p>
  <p>Cold until two.</p>
  <div>
    <p>Dogs eat outside.</p>
    <ul><li>Water is free</li></ul>
  </div>
</main>`, starter: `main ___ {
  color: seagreen;
}`, test: 'return sheet("main p {\\n  color: seagreen;\\n}");', solution: `main p {
  color: seagreen;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`background: pink\` for all paragraphs after the \`h2\` that have the same parent
- \`letter-spacing: 3px\` for the paragraph directly after the \`h2\``, hi: `**Do rules.**

- \`h2\` ke baad ke saare paragraph jinka parent same hai: \`background: pink\`
- \`h2\` ke theek baad wala paragraph: \`letter-spacing: 3px\`` }, html: `<main>
  <p>Open every day.</p>
  <h2>Food</h2>
  <p>Hot until ten.</p>
  <p>Cold until two.</p>
  <div>
    <p>Dogs eat outside.</p>
    <ul><li>Water is free</li></ul>
  </div>
</main>`, starter: '', test: 'return sheet("h2 ~ p {\\n  background: pink;\\n}\\nh2 + p {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/~/","This time use ~","Is baar ~ use karo"],["src:/\\\\+/","This time use +","Is baar + use karo"]]);', solution: `h2 ~ p {
  background: pink;
}
h2 + p {
  letter-spacing: 3px;
}` } },
    { quiz: [{ q: { en: '`h2 + p`: which paragraph is meant?', hi: '`h2 + p`: kaunsa paragraph?' }, options: [{ en: 'The one before the `h2`', hi: '`h2` se pehle wala' }, { en: 'The one directly after the `h2`', hi: '`h2` ke theek baad wala' }, { en: 'All paragraphs in the page', hi: 'Page ke saare paragraph' }], answer: 1, why: { en: '`+` looks at the next neighbour only.', hi: '`+` sirf agla padosi dekhta hai.' } }] },
  ],
};
