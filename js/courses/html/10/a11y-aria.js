export default {
  id: 'a11y-aria',
  title: { en: 'ARIA, landmarks and the keyboard', hi: 'ARIA, landmarks aur keyboard' },
  blocks: [
    { en: `**ARIA** attributes add information for screen readers where HTML has no element.

| Attribute | Says |
|---|---|
| \`aria-label="Close"\` | the name of an element without text |
| \`aria-labelledby="id"\` | the name stands in another element |
| \`aria-describedby="id"\` | extra help stands there |
| \`aria-hidden="true"\` | skip this, it is only decoration |
| \`aria-expanded="false"\` | the menu is closed |
| \`aria-current="page"\` | you are here |
| \`aria-live="polite"\` | read changes aloud |
| \`aria-invalid="true"\` | this value is wrong |
| \`role="alert"\`, \`role="tab"\` … | what kind of thing it is |

**First rule of ARIA: don't use it if a normal element does the job.** Wrong ARIA is worse than none.`, hi: `**ARIA** attributes screen reader ko jaankari dete hain jahan HTML mein element nahi hai.

| Attribute | Batata hai |
|---|---|
| \`aria-label="Close"\` | bina text wale element ka naam |
| \`aria-labelledby="id"\` | naam doosre element mein hai |
| \`aria-describedby="id"\` | extra madad wahan hai |
| \`aria-hidden="true"\` | chhodo, sirf sajawat |
| \`aria-expanded="false"\` | menu band hai |
| \`aria-current="page"\` | tum yahan ho |
| \`aria-live="polite"\` | badlaav padhkar sunao |
| \`aria-invalid="true"\` | ye value galat hai |
| \`role="alert"\`, \`role="tab"\` … | ye kis tarah ki cheez hai |

**ARIA ka pehla niyam: normal element kaam kar de toh ARIA mat lagao.** Galat ARIA na hone se bura hai.` },
    { title: { en: 'A menu button and a live message', hi: 'Menu button aur live message' }, code: `<button id="menu" aria-expanded="false" aria-controls="links" aria-label="Menu">☰</button>
<nav id="links" hidden aria-label="Main menu">
  <a href="#home" aria-current="page">Home</a> <a href="#shop">Shop</a>
</nav>
<p><button id="add">Add to bag <span aria-hidden="true">🛍️</span></button></p>
<p id="news" aria-live="polite"></p>
<script>
  menu.onclick = () => {
    links.hidden = !links.hidden;
    menu.setAttribute('aria-expanded', !links.hidden);
  };
  let n = 0;
  add.onclick = () => { n++; news.textContent = n + ' in your bag'; };
</script>` },
    { how: { en: `1. The sign ☰ has no name, so \`aria-label\` gives one.
2. \`aria-expanded\` must change together with the menu. That is the job of the script.
3. The emoji is hidden from the voice, otherwise it says "shopping bags".
4. When the text in the \`aria-live\` box changes, it is read aloud without moving the focus.`, hi: `1. ☰ ka naam nahi, isliye \`aria-label\` deta hai.
2. \`aria-expanded\` menu ke saath badalna chahiye. Ye script ka kaam.
3. Emoji awaaz se chhupa hai, warna "shopping bags" bolega.
4. \`aria-live\` box ka text badle toh bina focus hile padha jaata hai.` } },
    { en: `**Landmarks** are the big parts a screen reader can jump to: \`header\` (banner), \`nav\` (navigation), \`main\` (main), \`aside\` (complementary), \`footer\` (contentinfo), \`search\`, and a \`section\` with a name (region). You get them for free from semantic elements.

**Keyboard**: Tab goes forward, Shift + Tab back, Enter opens links and buttons, Space presses buttons, arrows move in radio groups and lists, Esc closes. Test your page once without a mouse!`, hi: `**Landmarks** bade hisse hain jin par screen reader ja sakta hai: \`header\` (banner), \`nav\` (navigation), \`main\` (main), \`aside\` (complementary), \`footer\` (contentinfo), \`search\`, aur naam wala \`section\` (region). Semantic elements se muft milte hain.

**Keyboard**: Tab aage, Shift + Tab peeche, Enter links aur buttons kholta hai, Space button dabata hai, arrows radio groups aur lists mein, Esc band karta hai. Apna page ek baar bina mouse test karo!` },
    { quiz: [{ q: { en: '? An icon button shows only a magnifying glass 🔍. What does it need?', hi: 'Icon button par sirf 🔍 hai. Kya chahiye?' }, options: ['`title="🔍"`', '`aria-label="Search"`', '`role="picture"`', { en: 'Nothing', hi: 'Kuch nahi' }], answer: 1, why: { en: 'A name that can be spoken.', hi: 'Naam jo bola ja sake.' } }, { q: { en: '? Which is better?', hi: 'Behtar kaunsa?' }, options: ['`<div role="button" tabindex="0">OK</div>`', '`<button>OK</button>`'], answer: 1, why: { en: 'The normal element does everything by itself.', hi: 'Normal element sab khud karta hai.' } }, { q: { en: '? What does `aria-live="polite"` do?', hi: '`aria-live="polite"` kya karta hai?' }, options: [{ en: 'Plays music', hi: 'Music bajata hai' }, { en: 'New text in this box is read aloud when there is a pause', hi: 'Is box ka naya text pause par padha jaata hai' }, { en: 'Updates the page', hi: 'Page update karta hai' }, { en: 'Shows a clock', hi: 'Ghadi dikhata hai' }], answer: 1, why: { en: 'Good for "3 results" or "saved".', hi: '"3 results" ya "saved" ke liye achha.' } }] },
    { exercise: { task: { en: 'Give the button with the ✕ the spoken name `Close`.', hi: '✕ wale button ko bolne wala naam `Close` do.' }, starter: '<button>✕</button>', test: 'return same("\\u003cbutton aria-label=\\"Close\\">✕\\u003c/button>");', solution: '<button aria-label="Close">✕</button>' } },
    { exercise: { task: { en: 'Hide the decoration from screen readers: the star in the `span`.', hi: 'Sajawat ko screen reader se chhupao: `span` ka taara.' }, starter: '<p><span>★</span> Our favourite</p>', test: 'return same("\\u003cp>\\u003cspan aria-hidden=\\"true\\">★\\u003c/span> Our favourite\\u003c/p>");', solution: '<p><span aria-hidden="true">★</span> Our favourite</p>' } },
    { exercise: { task: { en: 'Show in the menu that `Shop` is the current page.', hi: 'Menu mein dikhao ki abhi ka page `Shop` hai.' }, starter: `<nav>
  <a href="index.html">Home</a>
  <a href="shop.html">Shop</a>
</nav>`, test: 'return same("\\u003cnav>\\n  \\u003ca href=\\"index.html\\">Home\\u003c/a>\\n  \\u003ca href=\\"shop.html\\" aria-current=\\"page\\">Shop\\u003c/a>\\n\\u003c/nav>");', solution: `<nav>
  <a href="index.html">Home</a>
  <a href="shop.html" aria-current="page">Shop</a>
</nav>` } },
    { exercise: { task: { en: 'Connect the help text with the field: the paragraph gets the id `hint`, the field points to it with `aria-describedby`.', hi: 'Help text ko field se jodo: paragraph ko id `hint`, field `aria-describedby` se uski taraf.' }, starter: `<label>Password <input type="password" name="pw"></label>
<p>At least 8 characters</p>`, test: 'return same("\\u003clabel>Password \\u003cinput type=\\"password\\" name=\\"pw\\" aria-describedby=\\"hint\\">\\u003c/label>\\n\\u003cp id=\\"hint\\">At least 8 characters\\u003c/p>");', solution: `<label>Password <input type="password" name="pw" aria-describedby="hint"></label>
<p id="hint">At least 8 characters</p>` } },
    { exercise: { task: { en: 'Remove the needless ARIA: these elements already have the roles.', hi: 'Bekaar ARIA hatao: in elements ke paas roles pehle se hain.' }, starter: `<nav role="navigation"><a href="#x" role="link">Home</a></nav>
<main role="main"><button role="button">Play</button></main>`, test: 'return same("\\u003cnav>\\u003ca href=\\"#x\\">Home\\u003c/a>\\u003c/nav>\\n\\u003cmain>\\u003cbutton>Play\\u003c/button>\\u003c/main>");', solution: `<nav><a href="#x">Home</a></nav>
<main><button>Play</button></main>` } },
    { exercise: { task: { en: 'Name the section with its own heading: the `h2` gets the id `t1`, the `section` uses `aria-labelledby`.', hi: 'Section ko uski heading se naam do: `h2` ko id `t1`, `section` `aria-labelledby` use kare.' }, starter: `<section>
  <h2>Opening hours</h2>
  <p>9 to 5</p>
</section>`, test: 'return same("\\u003csection aria-labelledby=\\"t1\\">\\n  \\u003ch2 id=\\"t1\\">Opening hours\\u003c/h2>\\n  \\u003cp>9 to 5\\u003c/p>\\n\\u003c/section>");', solution: `<section aria-labelledby="t1">
  <h2 id="t1">Opening hours</h2>
  <p>9 to 5</p>
</section>` } },
    { exercise: { task: { en: 'Finish the script: a click shows or hides `more` and sets `aria-expanded` of the button to `true` or `false`.', hi: 'Script poora karo: click `more` ko dikhaye ya chhupaye aur button ka `aria-expanded` `true` ya `false` kare.' }, starter: `<button id="b" aria-expanded="false">Details</button>
<p id="more" hidden>Two rooms, one kitchen</p>
<script>

</script>`, test: `return ck([["js:($('#b').click(), !$('#more').hidden && $('#b').getAttribute('aria-expanded') === 'true')","First click: visible and aria-expanded=\\"true\\".","Pehla click: dikhe aur aria-expanded=\\"true\\"."],["js:($('#b').click(), $('#more').hidden && $('#b').getAttribute('aria-expanded') === 'false')","Second click: hidden and aria-expanded=\\"false\\".","Doosra click: chhupa aur aria-expanded=\\"false\\"."]]);`, solution: `<button id="b" aria-expanded="false">Details</button>
<p id="more" hidden>Two rooms, one kitchen</p>
<script>
  b.onclick = () => {
    more.hidden = !more.hidden;
    b.setAttribute('aria-expanded', !more.hidden);
  };
</script>` } },
    { exercise: { task: { en: 'Messages for errors: write an empty paragraph with the id `err` and the role `alert`, and mark the field as wrong with `aria-invalid`.', hi: 'Error message: id `err` aur role `alert` wala khaali paragraph, aur field ko `aria-invalid` se galat batao.' }, starter: '<label>Age <input name="age" value="abc"></label>', test: 'return same("\\u003clabel>Age \\u003cinput name=\\"age\\" value=\\"abc\\" aria-invalid=\\"true\\">\\u003c/label>\\n\\u003cp id=\\"err\\" role=\\"alert\\">\\u003c/p>");', solution: `<label>Age <input name="age" value="abc" aria-invalid="true"></label>
<p id="err" role="alert"></p>` } },
  ],
};
