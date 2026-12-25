export default {
  id: 'block-inline-div',
  title: { en: 'Block, inline, div and span', hi: 'Block, inline, div aur span' },
  blocks: [
    { en: `Every element has a normal way to stand on the page:

- **Block** elements start on a new line and take the full width: \`h1\`–\`h6\`, \`p\`, \`div\`, \`ul\`, \`table\`, \`section\`.
- **Inline** elements stay in the line and are only as wide as their content: \`a\`, \`strong\`, \`em\`, \`span\`, \`img\`, \`code\`.

Two elements have no meaning at all. They are just boxes for CSS: \`<div>\` (block) and \`<span>\` (inline).`, hi: `Har element ka page par rehne ka apna tareeka hota hai:

- **Block** elements nayi line se shuru hote hain aur poori chaudai lete hain: \`h1\`–\`h6\`, \`p\`, \`div\`, \`ul\`, \`table\`, \`section\`.
- **Inline** elements line mein rehte hain aur content jitne chaude: \`a\`, \`strong\`, \`em\`, \`span\`, \`img\`, \`code\`.

Do elements ka koi matlab nahi. Woh sirf CSS ke dabbe hain: \`<div>\` (block) aur \`<span>\` (inline).` },
    { title: { en: 'See the boxes', hi: 'Dabbe dekho' }, code: `<style>
  div { background: #dcebff; padding: 10px; margin-bottom: 8px; }
  span { background: #ffd8a8; padding: 4px; }
</style>
<div>I am a block. I take the whole line.</div>
<div>So I start below.</div>
We are <span>inline</span> and <span>stay</span> in the text.` },
    { how: { en: `1. The blue boxes reach from the left to the right edge.
2. The orange ones are only as wide as their word.`, hi: `1. Neele dabbe left se right kinaare tak.
2. Orange dabbe sirf shabd jitne chaude.` } },
    { en: 'With `display` you change it: `display: inline` for a list item, `display: block` for a link, `display: inline-block` for something that stays in the line but accepts width, height and padding on all sides, `display: none` to hide it.', hi: '`display` se badlo: list item ke liye `display: inline`, link ke liye `display: block`, `display: inline-block` jo line mein rahe par width, height aur har side padding maane, `display: none` chhupane ke liye.' },
    { warn: { en: `A \`<p>\` can't hold block elements. If you write a \`<div>\` or \`<ul>\` inside a \`<p>\`, the browser closes the paragraph before it. A \`<div>\` can hold everything.`, hi: '`<p>` ke andar block elements nahi aa sakte. `<p>` ke andar `<div>` ya `<ul>` likhoge toh browser usse pehle paragraph band kar dega. `<div>` mein sab aa sakta hai.' } },
    { quiz: [{ q: { en: '? Which elements are inline? Choose all.', hi: 'Kaunse elements inline hain? Sab chuno.' }, options: ['`<a>`', '`<p>`', '`<span>`', '`<div>`', '`<strong>`'], answer: [0, 2, 4], why: { en: '`p` and `div` are blocks.', hi: '`p` aur `div` block hain.' } }, { q: { en: '? What does a `<div>` mean?', hi: '`<div>` ka matlab kya hai?' }, options: [{ en: 'A paragraph', hi: 'Paragraph' }, { en: 'A dividing line', hi: 'Baantne wali line' }, { en: 'Nothing, it is a neutral box', hi: 'Kuch nahi, saada dabba' }, { en: 'A picture', hi: 'Picture' }], answer: 2, why: { en: 'Use it only if no other element fits.', hi: 'Tabhi use karo jab koi aur element fit na ho.' } }] },
    { exercise: { task: { en: 'Put the heading and the paragraph into one `div` with the class `card`.', hi: 'Heading aur paragraph ko class `card` wale ek `div` mein daalo.' }, starter: `<h2>Pottery class</h2>
<p>Every Friday at five</p>`, test: 'return same("\\u003cdiv class=\\"card\\">\\n  \\u003ch2>Pottery class\\u003c/h2>\\n  \\u003cp>Every Friday at five\\u003c/p>\\n\\u003c/div>");', solution: `<div class="card">
  <h2>Pottery class</h2>
  <p>Every Friday at five</p>
</div>` } },
    { exercise: { task: { en: 'Mark only the word `fresh` with a `span` of the class `hot`.', hi: 'Sirf `fresh` shabd par class `hot` wala `span` lagao.' }, starter: '<p>We bake fresh bread at six.</p>', test: 'return same("\\u003cp>We bake \\u003cspan class=\\"hot\\">fresh\\u003c/span> bread at six.\\u003c/p>");', solution: '<p>We bake <span class="hot">fresh</span> bread at six.</p>' } },
    { exercise: { task: { en: 'The links should stand below each other, each as a block, with 10 pixels of padding.', hi: 'Links ek-doosre ke neeche, har ek block, 10 pixel padding ke saath.' }, starter: `<style>

</style>
<a href="#1">Sofas</a>
<a href="#2">Lamps</a>
<a href="#3">Rugs</a>`, test: 'return same("\\u003cstyle>\\n  a { display: block; padding: 10px; }\\n\\u003c/style>\\n\\u003ca href=\\"#1\\">Sofas\\u003c/a>\\n\\u003ca href=\\"#2\\">Lamps\\u003c/a>\\n\\u003ca href=\\"#3\\">Rugs\\u003c/a>");', solution: `<style>
  a { display: block; padding: 10px; }
</style>
<a href="#1">Sofas</a>
<a href="#2">Lamps</a>
<a href="#3">Rugs</a>` } },
    { exercise: { task: { en: 'The list stands inside a paragraph, which is not allowed. Put it after the paragraph.', hi: 'List paragraph ke andar hai, jo allowed nahi. Use paragraph ke baad rakho.' }, starter: `<p>We offer:
  <ul>
    <li>Repair</li>
    <li>Cleaning</li>
  </ul>
</p>`, test: 'return same("\\u003cp>We offer:\\u003c/p>\\n\\u003cul>\\n  \\u003cli>Repair\\u003c/li>\\n  \\u003cli>Cleaning\\u003c/li>\\n\\u003c/ul>");', solution: `<p>We offer:</p>
<ul>
  <li>Repair</li>
  <li>Cleaning</li>
</ul>` } },
    { exercise: { task: { en: 'Turn the three words into badges: `.tag` is `inline-block`, 6 and 14 pixels of padding, background `#eee3ff`, corners 999 pixels.', hi: 'Teen shabdon ko badge banao: `.tag` `inline-block`, padding 6 aur 14 pixel, background `#eee3ff`, kone 999 pixel.' }, starter: `<style>

</style>
<span class="tag">New</span> <span class="tag">Hand-made</span> <span class="tag">Cotton</span>`, test: 'return same("\\u003cstyle>\\n  .tag { display: inline-block; padding: 6px 14px; background: #eee3ff; border-radius: 999px; }\\n\\u003c/style>\\n\\u003cspan class=\\"tag\\">New\\u003c/span> \\u003cspan class=\\"tag\\">Hand-made\\u003c/span> \\u003cspan class=\\"tag\\">Cotton\\u003c/span>");', solution: `<style>
  .tag { display: inline-block; padding: 6px 14px; background: #eee3ff; border-radius: 999px; }
</style>
<span class="tag">New</span> <span class="tag">Hand-made</span> <span class="tag">Cotton</span>` } },
    { exercise: { task: { en: 'Hide everything with the class `draft`.', hi: 'Class `draft` wali har cheez chhupao.' }, starter: `<style>

</style>
<p>Final text</p>
<p class="draft">Do not show this yet</p>`, test: 'return same("\\u003cstyle>\\n  .draft { display: none; }\\n\\u003c/style>\\n\\u003cp>Final text\\u003c/p>\\n\\u003cp class=\\"draft\\">Do not show this yet\\u003c/p>");', solution: `<style>
  .draft { display: none; }
</style>
<p>Final text</p>
<p class="draft">Do not show this yet</p>` } },
  ],
};
