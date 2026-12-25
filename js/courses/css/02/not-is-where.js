export default {
  id: 'not-is-where',
  title: { en: 'Not this one; one of these', hi: 'Ye nahi; inme se koi' },
  blocks: [
    { en: `Three helpers that take a list:

- \`:not(.old)\` everything **except** \`.old\`.
- \`:is(h1, h2, h3)\` **one of** these. It saves you from writing long lists again and again.
- \`:where(h1, h2)\` the same as \`:is\`, but it has no weight at all: every other rule can overrule it. Perfect for basic styles.`, hi: `Teen madadgaar jo list lete hain:

- \`:not(.old)\` \`.old\` ke **alawa** sab.
- \`:is(h1, h2, h3)\` inme se **koi ek**. Lambi list baar-baar likhne se bachata hai.
- \`:where(h1, h2)\` \`:is\` jaisa, par iska koi wazan nahi: koi bhi rule ise badal sakta hai. Base styles ke liye perfect.` },
    { title: { en: 'Four selectors, four colours', hi: 'Chaar selector, chaar rang' }, code: `p:not(.old) {
  color: crimson;
}
button:not([disabled]) {
  background: gold;
}
:is(h1, h2) {
  outline: 3px solid teal;
}
:is(header, main) h2 {
  letter-spacing: 3px;
}`, html: `<header><h1>Kiln Street</h1><a href="#x">Way</a></header>
<main>
  <h2>Courses</h2>
  <p>Saturday <a href="#y">Book</a></p>
  <p class="old">Sunday <a href="#z">Full</a></p>
  <button>Call</button> <button disabled>Sold out</button>
</main>` },
    { en: `| Selector | It chooses |
|---|---|
| \`p:not(.old)\` | paragraphs without the class \`old\` |
| \`button:not([disabled])\` | buttons that can be pressed (no \`disabled\`) |
| \`:is(h1, h2)\` | the headings \`h1\` and \`h2\` |
| \`:is(header, main) h2\` | an \`h2\` that is inside of \`header\` or \`main\` |
| \`:where(header, .old) a\` | links inside of \`header\` or \`.old\`, with a selector without weight |
| \`main > :not(p, h2)\` | children of \`main\` that are neither \`p\` nor \`h2\` |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`p:not(.old)\` | bina class \`old\` wale paragraph |
| \`button:not([disabled])\` | button jo dab sakte hain (\`disabled\` nahi) |
| \`:is(h1, h2)\` | headings \`h1\` aur \`h2\` |
| \`:is(header, main) h2\` | \`h2\` jo \`header\` ya \`main\` ke andar hai |
| \`:where(header, .old) a\` | \`header\` ya \`.old\` ke andar ke links, bina wazan wale selector se |
| \`main > :not(p, h2)\` | \`main\` ke bachche jo na \`p\` hain na \`h2\` |` },
    { quiz: [{ q: { en: 'Whom does `:where(header, .old) a` choose?', hi: '`:where(header, .old) a` kise chunta hai?' }, options: [{ en: 'Buttons that can be pressed (no `disabled`)', hi: 'Button jo dab sakte hain (`disabled` nahi)' }, { en: 'Links inside of `header` or `.old`, with a selector without weight', hi: '`header` ya `.old` ke andar ke links, bina wazan wale selector se' }, { en: 'Children of `main` that are neither `p` nor `h2`', hi: '`main` ke bachche jo na `p` hain na `h2`' }, { en: 'Paragraphs without the class `old`', hi: 'Bina class `old` wale paragraph' }], answer: 1, why: { en: '`:where(header, .old) a`: links inside of `header` or `.old`, with a selector without weight.', hi: '`:where(header, .old) a`: `header` ya `.old` ke andar ke links, bina wazan wale selector se.' } }, { q: { en: 'Which selector chooses this: the headings `h1` and `h2`?', hi: 'Kaunsa selector ye chunta hai: headings `h1` aur `h2`?' }, options: ['main > :not(p, h2)', ':is(h1, h2)', ':is(header, main) h2', ':where(header, .old) a'], answer: 1, why: { en: '`:is(h1, h2)` is the one. The headings `h1` and `h2`.', hi: '`:is(h1, h2)` sahi hai. Headings `h1` aur `h2`.' } }] },
    { exercise: { task: { en: 'Give `color: royalblue` to **paragraphs without the class `old`**. All others stay as they are.', hi: '**Bina class `old` wale paragraph**: sirf inhe `color: royalblue` do. Baaki jaise hain waise rahen.' }, html: `<header><h1>Kiln Street</h1><a href="#x">Way</a></header>
<main>
  <h2>Courses</h2>
  <p>Saturday <a href="#y">Book</a></p>
  <p class="old">Sunday <a href="#z">Full</a></p>
  <button>Call</button> <button disabled>Sold out</button>
</main>`, starter: '', test: 'return sheet("p:not(.old) {\\n  color: royalblue;\\n}") && ck(["loose",["src:/:not/","This time use :not","Is baar :not use karo"]]);', solution: `p:not(.old) {
  color: royalblue;
}` } },
    { exercise: { task: { en: 'Give `text-decoration: underline` to **buttons that can be pressed (no `disabled`)**. All others stay as they are.', hi: '**Button jo dab sakte hain (`disabled` nahi)**: sirf inhe `text-decoration: underline` do. Baaki jaise hain waise rahen.' }, html: `<header><h1>Kiln Street</h1><a href="#x">Way</a></header>
<main>
  <h2>Courses</h2>
  <p>Saturday <a href="#y">Book</a></p>
  <p class="old">Sunday <a href="#z">Full</a></p>
  <button>Call</button> <button disabled>Sold out</button>
</main>`, starter: '', test: 'return sheet("button:not([disabled]) {\\n  text-decoration: underline;\\n}") && ck(["loose",["src:/:not/","This time use :not","Is baar :not use karo"]]);', solution: `button:not([disabled]) {
  text-decoration: underline;
}` } },
    { exercise: { task: { en: 'Give `background: palegreen` to **the headings `h1` and `h2`**. All others stay as they are.', hi: '**Headings `h1` aur `h2`**: sirf inhe `background: palegreen` do. Baaki jaise hain waise rahen.' }, html: `<header><h1>Kiln Street</h1><a href="#x">Way</a></header>
<main>
  <h2>Courses</h2>
  <p>Saturday <a href="#y">Book</a></p>
  <p class="old">Sunday <a href="#z">Full</a></p>
  <button>Call</button> <button disabled>Sold out</button>
</main>`, starter: '', test: 'return sheet(":is(h1, h2) {\\n  background: palegreen;\\n}") && ck(["loose",["src:/:is/","This time use :is","Is baar :is use karo"]]);', solution: `:is(h1, h2) {
  background: palegreen;
}` } },
    { exercise: { task: { en: 'Give `outline: 2px dashed crimson` to **an `h2` that is inside of `header` or `main`**. All others stay as they are.', hi: '**`h2` jo `header` ya `main` ke andar hai**: sirf inhe `outline: 2px dashed crimson` do. Baaki jaise hain waise rahen.' }, html: `<header><h1>Kiln Street</h1><a href="#x">Way</a></header>
<main>
  <h2>Courses</h2>
  <p>Saturday <a href="#y">Book</a></p>
  <p class="old">Sunday <a href="#z">Full</a></p>
  <button>Call</button> <button disabled>Sold out</button>
</main>`, starter: '', test: 'return sheet(":is(header, main) h2 {\\n  outline: 2px dashed crimson;\\n}") && ck(["loose",["src:/:is/","This time use :is","Is baar :is use karo"]]);', solution: `:is(header, main) h2 {
  outline: 2px dashed crimson;
}`, hint: { en: 'The pattern is `:is(header, …) h2`', hi: 'Pattern: `:is(header, …) h2`' } } },
    { exercise: { task: { en: 'Give `color: seagreen` to **links inside of `header` or `.old`, with a selector without weight**. All others stay as they are.', hi: '**`header` ya `.old` ke andar ke links, bina wazan wale selector se**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: `<header><h1>Kiln Street</h1><a href="#x">Way</a></header>
<main>
  <h2>Courses</h2>
  <p>Saturday <a href="#y">Book</a></p>
  <p class="old">Sunday <a href="#z">Full</a></p>
  <button>Call</button> <button disabled>Sold out</button>
</main>`, starter: '', test: 'return sheet(":where(header, .old) a {\\n  color: seagreen;\\n}") && ck(["loose",["src:/:where/","This time use :where","Is baar :where use karo"]]);', solution: `:where(header, .old) a {
  color: seagreen;
}`, hint: { en: 'The pattern is `:where(header, .…) a`', hi: 'Pattern: `:where(header, .…) a`' } } },
    { exercise: { task: { en: 'Give `background: pink` to **children of `main` that are neither `p` nor `h2`**. All others stay as they are.', hi: '**`main` ke bachche jo na `p` hain na `h2`**: sirf inhe `background: pink` do. Baaki jaise hain waise rahen.' }, html: `<header><h1>Kiln Street</h1><a href="#x">Way</a></header>
<main>
  <h2>Courses</h2>
  <p>Saturday <a href="#y">Book</a></p>
  <p class="old">Sunday <a href="#z">Full</a></p>
  <button>Call</button> <button disabled>Sold out</button>
</main>`, starter: '', test: 'return sheet("main > :not(p, h2) {\\n  background: pink;\\n}") && ck(["loose",["src:/:not/","This time use :not","Is baar :not use karo"],["src:/>/","This time use >","Is baar > use karo"]]);', solution: `main > :not(p, h2) {
  background: pink;
}`, hint: { en: 'The pattern is `main > :not(p, …)`', hi: 'Pattern: `main > :not(p, …)`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `letter-spacing: 3px` to **links inside of `header` or `.old`, with a selector without weight**. All others stay as they are.', hi: '**Khaali jagah bharo.** **`header` ya `.old` ke andar ke links, bina wazan wale selector se**: sirf inhe `letter-spacing: 3px` do. Baaki jaise hain waise rahen.' }, html: `<header><h1>Kiln Street</h1><a href="#x">Way</a></header>
<main>
  <h2>Courses</h2>
  <p>Saturday <a href="#y">Book</a></p>
  <p class="old">Sunday <a href="#z">Full</a></p>
  <button>Call</button> <button disabled>Sold out</button>
</main>`, starter: `:___(header, .old) a {
  letter-spacing: 3px;
}`, test: 'return sheet(":where(header, .old) a {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/:where/","This time use :where","Is baar :where use karo"]]);', solution: `:where(header, .old) a {
  letter-spacing: 3px;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`background: lavender\` for children of \`main\` that are neither \`p\` nor \`h2\`
- \`color: crimson\` for paragraphs without the class \`old\``, hi: `**Do rules.**

- \`main\` ke bachche jo na \`p\` hain na \`h2\`: \`background: lavender\`
- Bina class \`old\` wale paragraph: \`color: crimson\`` }, html: `<header><h1>Kiln Street</h1><a href="#x">Way</a></header>
<main>
  <h2>Courses</h2>
  <p>Saturday <a href="#y">Book</a></p>
  <p class="old">Sunday <a href="#z">Full</a></p>
  <button>Call</button> <button disabled>Sold out</button>
</main>`, starter: '', test: 'return sheet("main > :not(p, h2) {\\n  background: lavender;\\n}\\np:not(.old) {\\n  color: crimson;\\n}") && ck(["loose",["src:/:not/","This time use :not","Is baar :not use karo"],["src:/>/","This time use >","Is baar > use karo"],["src:/:not/","This time use :not","Is baar :not use karo"]]);', solution: `main > :not(p, h2) {
  background: lavender;
}
p:not(.old) {
  color: crimson;
}` } },
    { quiz: [{ q: { en: 'What is the difference between `:is()` and `:where()`?', hi: '`:is()` aur `:where()` mein fark?' }, options: [{ en: '`:where()` finds fewer elements', hi: '`:where()` kam elements dhoondhta hai' }, { en: '`:where()` counts as nothing when rules fight', hi: 'Rules ladte hain to `:where()` ka wazan zero hai' }, { en: 'There is none', hi: 'Koi nahi' }], answer: 1, why: { en: 'Both find the same elements. `:is()` weighs as much as its strongest entry, `:where()` weighs nothing.', hi: 'Dono same elements dhoondhte hain. `:is()` ka wazan sabse takatwar entry jitna, `:where()` ka zero.' } }] },
  ],
};
