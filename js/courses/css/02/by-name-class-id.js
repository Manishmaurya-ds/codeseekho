export default {
  id: 'by-name-class-id',
  title: { en: 'By name, by class, by id', hi: 'Naam se, class se, id se' },
  blocks: [
    { en: `Three basic ways to choose:

- \`p\` chooses by the **name** of the element: all \`<p>\`.
- \`.price\` chooses by **class**: everything with \`class="price"\`. A class may be used as often as you like, and one element can have several, with spaces between them.
- \`#menu\` chooses by **id**: the one element with \`id="menu"\`. An id is unique on a page.

And \`*\` chooses everything.`, hi: `Chunne ke teen basic tareeke:

- \`p\` element ke **naam** se: saare \`<p>\`.
- \`.price\` **class** se: jin par \`class="price"\`. Class kitni bhi baar, aur ek element par kai, beech mein space.
- \`#menu\` **id** se: wo ek element jiski \`id="menu"\`. Page par id ek hi hoti hai.

Aur \`*\` sab kuch chunta hai.` },
    { title: { en: 'Four selectors, four colours', hi: 'Chaar selector, chaar rang' }, code: `p {
  color: crimson;
}
.price {
  background: gold;
}
#top {
  outline: 3px solid teal;
}
.new {
  letter-spacing: 3px;
}`, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>` },
    { en: `| Selector | It chooses |
|---|---|
| \`p\` | every paragraph |
| \`.price\` | everything with the class \`price\` |
| \`#top\` | the one element with the id \`top\` |
| \`.new\` | everything with the class \`new\`, whatever element it is |
| \`p.new\` | only paragraphs with the class \`new\` |
| \`.price.new\` | things that have **both** classes, \`price\` and \`new\` |
| \`h1, .new\` | the \`h1\` and everything with the class \`new\` |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`p\` | har paragraph |
| \`.price\` | class \`price\` wali har cheez |
| \`#top\` | wo ek element jiski id \`top\` |
| \`.new\` | class \`new\` wali har cheez, element koi bhi ho |
| \`p.new\` | sirf wo paragraph jinki class \`new\` |
| \`.price.new\` | jinke paas **dono** class hon, \`price\` aur \`new\` |
| \`h1, .new\` | \`h1\` aur class \`new\` wali har cheez |` },
    { quiz: [{ q: { en: 'Whom does `p` choose?', hi: '`p` kise chunta hai?' }, options: [{ en: 'The `h1` and everything with the class `new`', hi: '`h1` aur class `new` wali har cheez' }, { en: 'Every paragraph', hi: 'Har paragraph' }, { en: 'The one element with the id `top`', hi: 'Wo ek element jiski id `top`' }, { en: 'Only paragraphs with the class `new`', hi: 'Sirf wo paragraph jinki class `new`' }], answer: 1, why: { en: '`p`: every paragraph.', hi: '`p`: har paragraph.' } }, { q: { en: 'Which selector chooses this: the `h1` and everything with the class `new`?', hi: 'Kaunsa selector ye chunta hai: `h1` aur class `new` wali har cheez?' }, options: ['.price.new', 'h1, .new', '.price', '.new'], answer: 1, why: { en: '`h1, .new` is the one. The `h1` and everything with the class `new`.', hi: '`h1, .new` sahi hai. `h1` aur class `new` wali har cheez.' } }] },
    { exercise: { task: { en: 'Give `outline: 2px dashed crimson` to **every paragraph**. All others stay as they are.', hi: '**Har paragraph**: sirf inhe `outline: 2px dashed crimson` do. Baaki jaise hain waise rahen.' }, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>`, starter: '', test: 'return sheet("p {\\n  outline: 2px dashed crimson;\\n}");', solution: `p {
  outline: 2px dashed crimson;
}` } },
    { exercise: { task: { en: 'Give `color: seagreen` to **everything with the class `price`**. All others stay as they are.', hi: '**Class `price` wali har cheez**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>`, starter: '', test: 'return sheet(".price {\\n  color: seagreen;\\n}");', solution: `.price {
  color: seagreen;
}` } },
    { exercise: { task: { en: 'Give `background: pink` to **the one element with the id `top`**. All others stay as they are.', hi: '**Wo ek element jiski id `top`**: sirf inhe `background: pink` do. Baaki jaise hain waise rahen.' }, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>`, starter: '', test: 'return sheet("#top {\\n  background: pink;\\n}");', solution: `#top {
  background: pink;
}` } },
    { exercise: { task: { en: 'Give `letter-spacing: 3px` to **everything with the class `new`, whatever element it is**. All others stay as they are.', hi: '**Class `new` wali har cheez, element koi bhi ho**: sirf inhe `letter-spacing: 3px` do. Baaki jaise hain waise rahen.' }, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>`, starter: '', test: 'return sheet(".new {\\n  letter-spacing: 3px;\\n}");', solution: `.new {
  letter-spacing: 3px;
}` } },
    { exercise: { task: { en: 'Give `background: lavender` to **only paragraphs with the class `new`**. All others stay as they are.', hi: '**Sirf wo paragraph jinki class `new`**: sirf inhe `background: lavender` do. Baaki jaise hain waise rahen.' }, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>`, starter: '', test: 'return sheet("p.new {\\n  background: lavender;\\n}");', solution: `p.new {
  background: lavender;
}`, hint: { en: 'The pattern is `p.…`', hi: 'Pattern: `p.…`' } } },
    { exercise: { task: { en: 'Give `color: crimson` to **things that have both classes, `price` and `new`**. All others stay as they are.', hi: '**Jinke paas dono class hon, `price` aur `new`**: sirf inhe `color: crimson` do. Baaki jaise hain waise rahen.' }, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>`, starter: '', test: 'return sheet(".price.new {\\n  color: crimson;\\n}");', solution: `.price.new {
  color: crimson;
}`, hint: { en: 'The pattern is `.price.…`', hi: 'Pattern: `.price.…`' } } },
    { exercise: { task: { en: 'Give `background: gold` to **the `h1` and everything with the class `new`**. All others stay as they are.', hi: '**`h1` aur class `new` wali har cheez**: sirf inhe `background: gold` do. Baaki jaise hain waise rahen.' }, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>`, starter: '', test: 'return sheet("h1, .new {\\n  background: gold;\\n}");', solution: `h1, .new {
  background: gold;
}`, hint: { en: 'The pattern is `h1, .…`', hi: 'Pattern: `h1, .…`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `outline: 3px solid teal` to **everything with the class `price`**. All others stay as they are.', hi: '**Khaali jagah bharo.** **Class `price` wali har cheez**: sirf inhe `outline: 3px solid teal` do. Baaki jaise hain waise rahen.' }, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>`, starter: `___ {
  outline: 3px solid teal;
}`, test: 'return sheet(".price {\\n  outline: 3px solid teal;\\n}");', solution: `.price {
  outline: 3px solid teal;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`background: lightblue\` for things that have **both** classes, \`price\` and \`new\`
- \`color: royalblue\` for every paragraph`, hi: `**Do rules.**

- Jinke paas **dono** class hon, \`price\` aur \`new\`: \`background: lightblue\`
- Har paragraph: \`color: royalblue\`` }, html: `<h1 id="top">Fruit of the week</h1>
<p>Fresh from the hills.</p>
<p class="price">Mango ₹90</p>
<p class="price new">Litchi ₹160</p>
<span class="new">Fig ₹40</span>`, starter: '', test: 'return sheet(".price.new {\\n  background: lightblue;\\n}\\np {\\n  color: royalblue;\\n}");', solution: `.price.new {
  background: lightblue;
}
p {
  color: royalblue;
}` } },
    { warn: { en: '`.price.new` (without a space) means "both at once". `.price .new` (with a space) means "a `.new` **inside of** a `.price`". One space, another meaning.', hi: '`.price.new` (bina space) yaani "dono ek saath". `.price .new` (space ke saath) yaani "`.price` **ke andar** `.new`". Ek space, alag matlab.' } },
    { tip: { en: 'Take classes for the look. Keep ids for links (`#top`) and for JavaScript: an id is so strong that you can hardly overrule it later.', hi: 'Look ke liye class lo. Id links (`#top`) aur JavaScript ke liye: id itni takatwar hai ki baad mein use badalna mushkil.' } },
    { quiz: [{ q: { en: 'What does `.card.big` choose?', hi: '`.card.big` kise chunta hai?' }, options: [{ en: 'Elements that have both classes', hi: 'Jinke paas dono class hon' }, { en: 'A `.big` inside of a `.card`', hi: '`.card` ke andar `.big`' }, { en: 'Everything with one of the two classes', hi: 'Dono mein se koi ek class' }], answer: 0, why: { en: 'No space means "and at the same time". For "one of the two" you need a comma.', hi: 'Space nahi yaani "aur saath mein". "Dono mein se ek" ke liye comma.' } }] },
  ],
};
