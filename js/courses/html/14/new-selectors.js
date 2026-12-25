export default {
  id: 'new-selectors',
  title: { en: ':has(), :is(), nesting: say more with less', hi: ':has(), :is(), nesting: kam mein zyada' },
  blocks: [
    { en: `For twenty years CSS could only look **down**: a rule for a parent could style its children, never the other way round. \`:has()\` changed that. It is the most powerful new selector:

| Written | Means |
|---|---|
| \`article:has(img)\` | an article that has a picture inside |
| \`label:has(:checked)\` | a label whose box is ticked |
| \`form:has(:invalid) button\` | the button of a form with a mistake |
| \`body:has(dialog[open])\` | the page while a window is open |
| \`h2:has(+ p)\` | a heading directly before a paragraph |
| \`:is(h1, h2, h3) a\` | a link in any of the three headings |
| \`:not(.done)\` | everything without this class |
| \`li:nth-child(-n + 3)\` | the first three items |

**Nesting** saves writing: rules inside rules, \`&\` stands for the outer selector.`, hi: `Bees saal tak CSS sirf **neeche** dekh sakta tha: parent ka rule bachchon ko style kar sakta tha, ulta kabhi nahi. \`:has()\` ne ye badal diya. Ye sabse taakatwar naya selector hai:

| Likha | Matlab |
|---|---|
| \`article:has(img)\` | article jiske andar picture hai |
| \`label:has(:checked)\` | label jiska box tick hai |
| \`form:has(:invalid) button\` | galti wale form ka button |
| \`body:has(dialog[open])\` | page jab window khuli hai |
| \`h2:has(+ p)\` | heading jiske theek baad paragraph hai |
| \`:is(h1, h2, h3) a\` | teeno headings mein se kisi ka link |
| \`:not(.done)\` | sab jinpar ye class nahi |
| \`li:nth-child(-n + 3)\` | pehle teen items |

**Nesting** likhna kam karta hai: rule ke andar rule, \`&\` bahar wale selector ke liye.` },
    { title: { en: 'A dark mode without JavaScript', hi: 'Bina JavaScript ka dark mode' }, code: `<style>
  body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #ffffff; color: #1c2430; transition: 0.3s; }
  body:has(#night:checked) { background: #10141c; color: #e8ecf4; }
  .card { padding: 20px; border: 1px solid #ccd3dd; border-radius: 16px;
    h2 { margin: 0; }
    &:hover { border-color: #3a6df0; }
    &:has(img) { padding: 0; overflow: hidden; }
  }
</style>
<label><input type="checkbox" id="night"> Night</label>
<div class="card"><h2>One tick changes the page</h2><p>No script at all.</p></div>` },
    { how: { en: `1. \`body:has(#night:checked)\` is true as soon as the box is ticked. The rule then colours the whole page.
2. Inside \`.card { … }\` stand more rules. \`h2\` there means \`.card h2\`.
3. \`&:hover\` is \`.card:hover\`. Without the \`&\` it would mean something else: \`.card :hover\`, a child under the mouse.`, hi: `1. \`body:has(#night:checked)\` box tick hote hi sach hai. Rule poore page ko rang deta hai.
2. \`.card { … }\` ke andar aur rules hain. Wahan \`h2\` ka matlab \`.card h2\`.
3. \`&:hover\` yaani \`.card:hover\`. Bina \`&\` matlab alag hota: \`.card :hover\`, mouse ke neeche ka bachcha.` } },
    { quiz: [{ q: { en: '? Which selector finds a `figure` that has a caption?', hi: 'Caption wala `figure` kaunsa selector dhoondhta hai?' }, options: ['`figure figcaption`', '`figure:has(figcaption)`', '`figcaption:has(figure)`', '`figure > figcaption`'], answer: 1, why: { en: 'The others find the caption, not the figure.', hi: 'Baaki caption dhoondhte hain, figure nahi.' } }] },
    { exercise: { task: { en: 'An `article` with a picture gets 0 padding, all others keep 20 pixels. Write both rules.', hi: 'Picture wala `article` padding 0, baaki 20 pixel. Dono rules likho.' }, starter: `<article><img src="pics/chai.svg" alt="Tea" width="120"></article>
<article><p>Only text</p></article>`, test: 'return same("\\u003cstyle>\\n  article { padding: 20px; }\\n  article:has(img) { padding: 0; }\\n\\u003c/style>\\n\\u003carticle>\\u003cimg src=\\"pics/chai.svg\\" alt=\\"Tea\\" width=\\"120\\">\\u003c/article>\\n\\u003carticle>\\u003cp>Only text\\u003c/p>\\u003c/article>");', solution: `<style>
  article { padding: 20px; }
  article:has(img) { padding: 0; }
</style>
<article><img src="pics/chai.svg" alt="Tea" width="120"></article>
<article><p>Only text</p></article>` } },
    { exercise: { task: { en: 'The button of a form with a mistake is half transparent: `form:has(:invalid) button` gets `opacity: 0.4`.', hi: 'Galti wale form ka button aadha transparent: `form:has(:invalid) button` ko `opacity: 0.4`.' }, starter: `<form>
  <input type="email" aria-label="Email" required>
  <button>Send</button>
</form>`, test: 'return same("\\u003cstyle>\\n  form:has(:invalid) button { opacity: 0.4; }\\n\\u003c/style>\\n\\u003cform>\\n  \\u003cinput type=\\"email\\" aria-label=\\"Email\\" required>\\n  \\u003cbutton>Send\\u003c/button>\\n\\u003c/form>");', solution: `<style>
  form:has(:invalid) button { opacity: 0.4; }
</style>
<form>
  <input type="email" aria-label="Email" required>
  <button>Send</button>
</form>` } },
    { exercise: { task: { en: 'A grid that counts its children: `.g` has one column. When it has at least four children (`.g:has(> :nth-child(4))`), it has two equal columns.', hi: 'Grid jo apne bachche ginta hai: `.g` ek column (`grid-template-columns: 1fr`). Kam se kam chaar bachche hon (`.g:has(> :nth-child(4))`), to do barabar columns.' }, starter: '<div class="g"><p>1</p><p>2</p><p>3</p><p>4</p></div>', test: 'return same("\\u003cstyle>\\n  .g { display: grid; grid-template-columns: 1fr; }\\n  .g:has(> :nth-child(4)) { grid-template-columns: 1fr 1fr; }\\n\\u003c/style>\\n\\u003cdiv class=\\"g\\">\\u003cp>1\\u003c/p>\\u003cp>2\\u003c/p>\\u003cp>3\\u003c/p>\\u003cp>4\\u003c/p>\\u003c/div>");', solution: `<style>
  .g { display: grid; grid-template-columns: 1fr; }
  .g:has(> :nth-child(4)) { grid-template-columns: 1fr 1fr; }
</style>
<div class="g"><p>1</p><p>2</p><p>3</p><p>4</p></div>` } },
    { exercise: { task: { en: 'The page does not scroll while a dialog is open: `body:has(dialog[open])` gets `overflow: hidden`.', hi: 'Dialog khula ho to page scroll na ho: `body:has(dialog[open])` ko `overflow: hidden`.' }, starter: '<dialog open>Are you sure?</dialog>', test: 'return same("\\u003cstyle>\\n  body:has(dialog[open]) { overflow: hidden; }\\n\\u003c/style>\\n\\u003cdialog open>Are you sure?\\u003c/dialog>");', solution: `<style>
  body:has(dialog[open]) { overflow: hidden; }
</style>
<dialog open>Are you sure?</dialog>` } },
    { exercise: { task: { en: 'One rule for links in `h1`, `h2` and `h3`: no underline, inherited colour. Use `:is()`.', hi: '`h1`, `h2`, `h3` ke links ke liye ek rule: underline nahi, rang inherit. `:is()` lagao.' }, starter: `<h1><a href="#1">One</a></h1>
<h3><a href="#3">Three</a></h3>`, test: 'return css("\\u003cstyle>\\n  :is(h1, h2, h3) a { text-decoration: none; color: inherit; }\\n\\u003c/style>\\n\\u003ch1>\\u003ca href=\\"#1\\">One\\u003c/a>\\u003c/h1>\\n\\u003ch3>\\u003ca href=\\"#3\\">Three\\u003c/a>\\u003c/h3>") && ck([["src:/:is\\\\(/","Write it with :is(h1, h2, h3) a",":is(h1, h2, h3) a se likho"]]);', solution: `<style>
  :is(h1, h2, h3) a { text-decoration: none; color: inherit; }
</style>
<h1><a href="#1">One</a></h1>
<h3><a href="#3">Three</a></h3>` } },
    { exercise: { task: { en: 'Nesting: put the three rules into one: `.menu` is a flex box with a gap of 12 pixels; inside it `a` has the padding 8 pixels and on hover (`&:hover`) the background `#eef3ff`. Write `a` inside `.menu`, and `&:hover` inside `a`.', hi: 'Nesting: teen rules ek mein: `.menu` flex box, gap 12 pixel; andar `a` padding 8 pixel, hover par (`&:hover`) background `#eef3ff`. `a` ko `.menu` ke andar, `&:hover` ko `a` ke andar likho.' }, starter: '<nav class="menu"><a href="#1">Home</a><a href="#2">Shop</a></nav>', test: 'return css("\\u003cstyle>\\n  .menu {\\n    display: flex; gap: 12px;\\n    a {\\n      padding: 8px;\\n      &:hover { background: #eef3ff; }\\n    }\\n  }\\n\\u003c/style>\\n\\u003cnav class=\\"menu\\">\\u003ca href=\\"#1\\">Home\\u003c/a>\\u003ca href=\\"#2\\">Shop\\u003c/a>\\u003c/nav>") && ck([["src:/&:hover/","Use &:hover inside the rule.","Rule ke andar &:hover lagao."]]);', solution: `<style>
  .menu {
    display: flex; gap: 12px;
    a {
      padding: 8px;
      &:hover { background: #eef3ff; }
    }
  }
</style>
<nav class="menu"><a href="#1">Home</a><a href="#2">Shop</a></nav>` } },
    { exercise: { task: { en: 'Stars without a script: five radio buttons after each other, every star up to the chosen one is gold. `label:has(~ label :checked), label:has(:checked)` gets the colour `#e0a800`, all other `label` have `#ccc`.', hi: 'Bina script ke stars: paanch radio button, chune hue tak saare star sunehre. `label:has(~ label :checked), label:has(:checked)` ko rang `#e0a800`, baaki `label` `#ccc`.' }, starter: '<label><input type="radio" name="s">★</label><label><input type="radio" name="s">★</label><label><input type="radio" name="s" checked>★</label><label><input type="radio" name="s">★</label><label><input type="radio" name="s">★</label>', test: 'return same("\\u003cstyle>\\n  label { color: #ccc; }\\n  label:has(~ label :checked), label:has(:checked) { color: #e0a800; }\\n\\u003c/style>\\n\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"s\\">★\\u003c/label>\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"s\\">★\\u003c/label>\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"s\\" checked>★\\u003c/label>\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"s\\">★\\u003c/label>\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"s\\">★\\u003c/label>");', solution: `<style>
  label { color: #ccc; }
  label:has(~ label :checked), label:has(:checked) { color: #e0a800; }
</style>
<label><input type="radio" name="s">★</label><label><input type="radio" name="s">★</label><label><input type="radio" name="s" checked>★</label><label><input type="radio" name="s">★</label><label><input type="radio" name="s">★</label>` } },
    { exercise: { task: { en: 'Only the first three news have pictures: all `li img` are hidden, those in `li:nth-child(-n + 3)` are shown (`inline`).', hi: 'Sirf pehli teen khabron mein picture: saari `li img` chhupi, `li:nth-child(-n + 3)` wali dikhein (`inline`).' }, starter: `<ul>
  <li><img src="pics/cat.svg" alt="" width="40"> Cat</li>
  <li><img src="pics/bike.svg" alt="" width="40"> Bike</li>
  <li><img src="pics/city.svg" alt="" width="40"> City</li>
  <li><img src="pics/train.svg" alt="" width="40"> Train</li>
</ul>`, test: 'return same("\\u003cstyle>\\n  li img { display: none; }\\n  li:nth-child(-n + 3) img { display: inline; }\\n\\u003c/style>\\n\\u003cul>\\n  \\u003cli>\\u003cimg src=\\"pics/cat.svg\\" alt=\\"\\" width=\\"40\\"> Cat\\u003c/li>\\n  \\u003cli>\\u003cimg src=\\"pics/bike.svg\\" alt=\\"\\" width=\\"40\\"> Bike\\u003c/li>\\n  \\u003cli>\\u003cimg src=\\"pics/city.svg\\" alt=\\"\\" width=\\"40\\"> City\\u003c/li>\\n  \\u003cli>\\u003cimg src=\\"pics/train.svg\\" alt=\\"\\" width=\\"40\\"> Train\\u003c/li>\\n\\u003c/ul>");', solution: `<style>
  li img { display: none; }
  li:nth-child(-n + 3) img { display: inline; }
</style>
<ul>
  <li><img src="pics/cat.svg" alt="" width="40"> Cat</li>
  <li><img src="pics/bike.svg" alt="" width="40"> Bike</li>
  <li><img src="pics/city.svg" alt="" width="40"> City</li>
  <li><img src="pics/train.svg" alt="" width="40"> Train</li>
</ul>` } },
  ],
};
