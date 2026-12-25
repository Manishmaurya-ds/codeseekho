export default {
  id: 'challenge-home',
  title: { en: 'Challenge 1: home, kitchen and shop', hi: 'Challenge 1: ghar, kitchen aur shop' },
  blocks: [
    { en: 'Mixed tasks. Every task is something that a real page of a shop or a kitchen needs. You are not told which chapter it comes from: finding the right element is part of the task.', hi: 'Mile-jule tasks. Har task shop ya kitchen ke asli page ki cheez hai. Chapter nahi bataya jaata: sahi element dhoondhna task ka hissa hai.' },
    { exercise: { task: { en: `Topic of the page: \`Grandma's kitchen\`.`, hi: `Page ka topic: \`Grandma's kitchen\`.` }, starter: `<!-- Write your HTML here -->
`, test: `return same("\\u003ch1>Grandma's kitchen\\u003c/h1>");`, solution: `<h1>Grandma's kitchen</h1>` } },
    { exercise: { task: { en: 'A recipe name as a part of the page: `Kheer`. Below it: `Serves four.`', hi: 'Page ke hisse ki tarah recipe naam: `Kheer`. Neeche: `Serves four.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2>Kheer\\u003c/h2>\\n\\u003cp>Serves four.\\u003c/p>");', solution: `<h2>Kheer</h2>
<p>Serves four.</p>` } },
    { exercise: { task: { en: 'Ingredients in no special order: `1 litre milk`, `half a cup of rice`, `sugar`.', hi: 'Bina khaas order ke ingredients: `1 litre milk`, `half a cup of rice`, `sugar`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli>1 litre milk\\u003c/li>\\u003cli>half a cup of rice\\u003c/li>\\u003cli>sugar\\u003c/li>\\u003c/ul>");', solution: '<ul><li>1 litre milk</li><li>half a cup of rice</li><li>sugar</li></ul>' } },
    { exercise: { task: { en: 'Steps in order: `Boil the milk`, `Add the rice`, `Stir for 30 minutes`.', hi: 'Order mein steps: `Boil the milk`, `Add the rice`, `Stir for 30 minutes`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col>\\u003cli>Boil the milk\\u003c/li>\\u003cli>Add the rice\\u003c/li>\\u003cli>Stir for 30 minutes\\u003c/li>\\u003c/ol>");', solution: '<ol><li>Boil the milk</li><li>Add the rice</li><li>Stir for 30 minutes</li></ol>' } },
    { exercise: { task: { en: 'A safety note where the first two words are important: `Hot pot! Use a cloth.`', hi: 'Suraksha note, pehle do shabd zaroori: `Hot pot! Use a cloth.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cstrong>Hot pot!\\u003c/strong> Use a cloth.\\u003c/p>");', solution: '<p><strong>Hot pot!</strong> Use a cloth.</p>' } },
    { exercise: { task: { en: '`Tip` that unfolds to the paragraph `A little saffron makes it golden.`', hi: '`Tip` jo khulkar paragraph `A little saffron makes it golden.` dikhaye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdetails>\\u003csummary>Tip\\u003c/summary>\\u003cp>A little saffron makes it golden.\\u003c/p>\\u003c/details>");', solution: '<details><summary>Tip</summary><p>A little saffron makes it golden.</p></details>' } },
    { exercise: { task: { en: 'The photo `photos/cookbook.jpg` with the visible text `The old family book`. The hidden description: `Brown book between spices`.', hi: 'Photo `photos/cookbook.jpg`, dikhne wala text `The old family book`, chhupa varnan `Brown book between spices`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfigure>\\u003cimg src=\\"photos/cookbook.jpg\\" alt=\\"Brown book between spices\\">\\u003cfigcaption>The old family book\\u003c/figcaption>\\u003c/figure>");', solution: '<figure><img src="photos/cookbook.jpg" alt="Brown book between spices"><figcaption>The old family book</figcaption></figure>' } },
    { exercise: { task: { en: 'Cooking time for people and machines: paragraph `Ready in 45 minutes`.', hi: 'Pakane ka samay insaan aur machine ke liye: paragraph `Ready in 45 minutes`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Ready in \\u003ctime datetime=\\"PT45M\\">45 minutes\\u003c/time>\\u003c/p>");', solution: '<p>Ready in <time datetime="PT45M">45 minutes</time></p>' } },
    { exercise: { task: { en: 'The temperature `180 °C` stays on one line: paragraph `Oven: 180 °C` with an unbreakable space before `°C`.', hi: '`180 °C` ek line mein rahe: paragraph `Oven: 180 °C`, `°C` se pehle na tootne wala space.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Oven: 180&nbsp;°C\\u003c/p>") && ck([["src:/180&(nbsp|#160|#xa0);°C/i","Write 180&nbsp;°C","180&nbsp;°C likho"]]);', solution: '<p>Oven: 180&nbsp;°C</p>' } },
    { exercise: { task: { en: 'Two prices, the old one no longer true: `₹120 ₹95`, the new one important, in one paragraph.', hi: 'Do daam, purana ab sach nahi: `₹120 ₹95`, naya zaroori, ek paragraph mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cs>₹120\\u003c/s> \\u003cstrong>₹95\\u003c/strong>\\u003c/p>");', solution: '<p><s>₹120</s> <strong>₹95</strong></p>' } },
    { exercise: { task: { en: 'A price list with headings: `Vegetable` / `per kilo`; `Potato` / `₹30`; `Peas` / `₹80`.', hi: 'Headings wali price list: `Vegetable` / `per kilo`; `Potato` / `₹30`; `Peas` / `₹80`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ctr>\\u003cth>Vegetable\\u003c/th>\\u003cth>per kilo\\u003c/th>\\u003c/tr>\\u003ctr>\\u003ctd>Potato\\u003c/td>\\u003ctd>₹30\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Peas\\u003c/td>\\u003ctd>₹80\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><th>Vegetable</th><th>per kilo</th></tr><tr><td>Potato</td><td>₹30</td></tr><tr><td>Peas</td><td>₹80</td></tr></table>' } },
    { exercise: { task: { en: 'In this list `Closed` belongs to both columns.', hi: 'Is list mein `Closed` dono columns ka hai.' }, starter: '<table><tr><th>Day</th><th>Morning</th><th>Evening</th></tr><tr><td>Sunday</td><td>Closed</td><td></td></tr></table>', test: 'return same("\\u003ctable>\\u003ctr>\\u003cth>Day\\u003c/th>\\u003cth>Morning\\u003c/th>\\u003cth>Evening\\u003c/th>\\u003c/tr>\\u003ctr>\\u003ctd>Sunday\\u003c/td>\\u003ctd colspan=\\"2\\">Closed\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><th>Day</th><th>Morning</th><th>Evening</th></tr><tr><td>Sunday</td><td colspan="2">Closed</td></tr></table>' } },
    { exercise: { task: { en: 'A link that calls the shop: `Call Raju Dairy`, number +91 141 222 111.', hi: 'Shop ko call karne wala link: `Call Raju Dairy`, number +91 141 222 111.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"tel:+91141222111\\">Call Raju Dairy\\u003c/a>");', solution: '<a href="tel:+91141222111">Call Raju Dairy</a>' } },
    { exercise: { task: { en: 'A field for the amount of milk in litres (`Milk in litres `, name `milk`), half litres allowed, at least 0.5.', hi: 'Doodh litre mein (`Milk in litres `, name `milk`), aadha litre chalega, kam se kam 0.5.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Milk in litres \\u003cinput type=\\"number\\" name=\\"milk\\" min=\\"0.5\\" step=\\"0.5\\">\\u003c/label>");', solution: '<label>Milk in litres <input type="number" name="milk" min="0.5" step="0.5"></label>' } },
    { exercise: { task: { en: '`How do you want it?`: exactly one of ` Cold` (`c`) and ` Hot` (`h`), group name `serve`, as a titled group.', hi: '`How do you want it?`: ` Cold` (`c`) aur ` Hot` (`h`) mein se ek, group `serve`, title wala group.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfieldset>\\u003clegend>How do you want it?\\u003c/legend>\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"serve\\" value=\\"c\\"> Cold\\u003c/label>\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"serve\\" value=\\"h\\"> Hot\\u003c/label>\\u003c/fieldset>");', solution: '<fieldset><legend>How do you want it?</legend><label><input type="radio" name="serve" value="c"> Cold</label><label><input type="radio" name="serve" value="h"> Hot</label></fieldset>' } },
    { exercise: { task: { en: 'A delivery day not before 5 January 2027 (`Deliver on `, name `day`), needed.', hi: 'Delivery ka din, 5 January 2027 se pehle nahi (`Deliver on `, name `day`), zaroori.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Deliver on \\u003cinput type=\\"date\\" name=\\"day\\" min=\\"2027-01-05\\" required>\\u003c/label>");', solution: '<label>Deliver on <input type="date" name="day" min="2027-01-05" required></label>' } },
    { exercise: { task: { en: 'An order form to `/order` that keeps the values out of the address, with a text for the cook (`Note `, name `note`, 3 rows) and the button `Order`.', hi: '`/order` ka form, values address mein na dikhein; cook ke liye text (`Note `, name `note`, 3 rows), button `Order`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/order\\" method=\\"post\\">\\u003clabel>Note \\u003ctextarea name=\\"note\\" rows=\\"3\\">\\u003c/textarea>\\u003c/label>\\u003cbutton>Order\\u003c/button>\\u003c/form>");', solution: '<form action="/order" method="post"><label>Note <textarea name="note" rows="3"></textarea></label><button>Order</button></form>' } },
    { exercise: { task: { en: 'Stock: 8 of 50 jars, as a measured value with the text `8 of 50`.', hi: 'Stock: 50 mein 8 jars, maapi value, text `8 of 50`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmeter value=\\"8\\" min=\\"0\\" max=\\"50\\">8 of 50\\u003c/meter>");', solution: '<meter value="8" min="0" max="50">8 of 50</meter>' } },
    { exercise: { task: { en: 'The shop sign in `gold` on `#5a1a1a`, centred: heading `Rao Sweets`.', hi: 'Shop board `#5a1a1a` par `gold`, beech mein: heading `Rao Sweets`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1 style=\\"color: gold; background-color: #5a1a1a; text-align: center\\">Rao Sweets\\u003c/h1>");', solution: '<h1 style="color: gold; background-color: #5a1a1a; text-align: center">Rao Sweets</h1>' } },
    { exercise: { task: { en: 'Name on the left, price on the right (`.row`), with a dotted line below: `border-bottom: 1px dotted gray`.', hi: 'Naam left, daam right (`.row`), neeche dotted line: `border-bottom: 1px dotted gray`.' }, starter: `<style>

</style>
<div class="row"><span>Rasgulla</span><span>₹25</span></div>`, test: 'return same("\\u003cstyle>\\n  .row { display: flex; justify-content: space-between; border-bottom: 1px dotted gray; }\\n\\u003c/style>\\n\\u003cdiv class=\\"row\\">\\u003cspan>Rasgulla\\u003c/span>\\u003cspan>₹25\\u003c/span>\\u003c/div>");', solution: `<style>
  .row { display: flex; justify-content: space-between; border-bottom: 1px dotted gray; }
</style>
<div class="row"><span>Rasgulla</span><span>₹25</span></div>` } },
    { exercise: { task: { en: 'Shelf of products: as many columns as fit, each at least 140 pixels, gap 14 pixels (`.shelf`).', hi: 'Products ki shelf: jitne fit hon utne columns, kam se kam 140 pixel, gap 14 pixel (`.shelf`).' }, starter: `<style>

</style>
<div class="shelf"><div>Rice</div><div>Dal</div><div>Oil</div><div>Salt</div></div>`, test: 'return same("\\u003cstyle>\\n  .shelf { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 14px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"shelf\\">\\u003cdiv>Rice\\u003c/div>\\u003cdiv>Dal\\u003c/div>\\u003cdiv>Oil\\u003c/div>\\u003cdiv>Salt\\u003c/div>\\u003c/div>");', solution: `<style>
  .shelf { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 14px; }
</style>
<div class="shelf"><div>Rice</div><div>Dal</div><div>Oil</div><div>Salt</div></div>` } },
    { exercise: { task: { en: 'A round product picture: `photos/croissant.jpg` (`Croissant`), 120 × 120, cut, not squashed. Use only `style`.', hi: 'Gol product picture: `photos/croissant.jpg` (`Croissant`), 120 × 120, kati hui, pichki nahi. Sirf `style`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"photos/croissant.jpg\\" alt=\\"Croissant\\" style=\\"width: 120px; height: 120px; border-radius: 50%; object-fit: cover\\">");', solution: '<img src="photos/croissant.jpg" alt="Croissant" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover">' } },
    { exercise: { task: { en: 'The label `New` in a corner: `.new` 8 pixels from top and right of `.item`.', hi: 'Label `New` kone mein: `.new` `.item` ke upar aur right se 8 pixel.' }, starter: `<style>
  .item { height: 90px; background: linen; }
</style>
<div class="item"><span class="new">New</span></div>`, test: 'return same("\\u003cstyle>\\n  .item { height: 90px; background: linen; position: relative; }\\n  .new { position: absolute; top: 8px; right: 8px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"item\\">\\u003cspan class=\\"new\\">New\\u003c/span>\\u003c/div>");', solution: `<style>
  .item { height: 90px; background: linen; position: relative; }
  .new { position: absolute; top: 8px; right: 8px; }
</style>
<div class="item"><span class="new">New</span></div>` } },
    { exercise: { task: { en: 'Three mistakes on the price tag. It should be the paragraph `Mango ₹90` with the price bold and `green`.', hi: 'Price tag par teen galtiyan. Paragraph `Mango ₹90`, daam bold aur `green`.' }, starter: '<p>Mango <b style="colour: green>₹90</p>', test: 'return same("\\u003cp>Mango \\u003cb style=\\"color: green\\">₹90\\u003c/b>\\u003c/p>");', solution: '<p>Mango <b style="color: green">₹90</b></p>' } },
    { exercise: { task: { en: 'A small till: `qty` × 35 shown in `sum` on every input.', hi: 'Chhota hisaab: har input par `qty` × 35 `sum` mein.' }, starter: '<input id="qty" type="number" value="1" aria-label="Plates"> × ₹35 = ₹<b id="sum">35</b>', test: `return ck([["js:($('#qty').value = '6', $('#qty').dispatchEvent(new Event('input', { bubbles: true })), $('#sum').textContent.trim() === '210')","6 × 35 = 210","6 × 35 = 210"]]);`, solution: `<input id="qty" type="number" value="1" aria-label="Plates"> × ₹35 = ₹<b id="sum">35</b>
<script>
  qty.oninput = () => { sum.textContent = qty.value * 35; };
</script>` } },
    { exercise: { task: { en: 'Every click on `add` adds the text `Tea` as a new item to `list`.', hi: '`add` par har click `list` mein naya item `Tea` jode.' }, starter: '<ul id="list"></ul><button id="add">Add tea</button>', test: `return ck([["js:($('#add').click(), $('#add').click(), $$('#list li').map((l) => l.textContent.trim()).join() === 'Tea,Tea')","Two clicks: two items.","Do click: do items."]]);`, solution: `<ul id="list"></ul><button id="add">Add tea</button>
<script>
  add.onclick = () => {
    const li = document.createElement('li');
    li.textContent = 'Tea';
    list.append(li);
  };
</script>` } },
    { exercise: { task: { en: 'A till receipt 80mm × 120mm, margin 4mm, letters in `monospace`.', hi: 'Receipt 80mm × 120mm, margin 4mm, akshar `monospace`.' }, starter: `<style>

</style>
<p>1 x Dosa 60</p>`, test: 'return same("\\u003cstyle>\\n  @page { size: 80mm 120mm; margin: 4mm; }\\n  body { font-family: monospace; }\\n\\u003c/style>\\n\\u003cp>1 x Dosa 60\\u003c/p>");', solution: `<style>
  @page { size: 80mm 120mm; margin: 4mm; }
  body { font-family: monospace; }
</style>
<p>1 x Dosa 60</p>` } },
    { exercise: { task: { en: 'A recipe card for the PDF that is never cut (`.recipe`) and has a `border` `2px solid #b5452c` and round corners of 4mm.', hi: 'PDF ka recipe card jo na kate (`.recipe`), `border` `2px solid #b5452c`, kone 4mm.' }, starter: `<style>

</style>
<div class="recipe"><h2>Poha</h2></div>`, test: 'return same("\\u003cstyle>\\n  .recipe { break-inside: avoid; border: 2px solid #b5452c; border-radius: 4mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"recipe\\">\\u003ch2>Poha\\u003c/h2>\\u003c/div>");', solution: `<style>
  .recipe { break-inside: avoid; border: 2px solid #b5452c; border-radius: 4mm; }
</style>
<div class="recipe"><h2>Poha</h2></div>` } },
    { exercise: { task: { en: 'Contact of the shop in the right element, two lines: `Gita Stores`, `Main Bazaar, Pushkar`.', hi: 'Shop ka contact sahi element mein, do lines: `Gita Stores`, `Main Bazaar, Pushkar`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caddress>Gita Stores\\u003cbr>Main Bazaar, Pushkar\\u003c/address>");', solution: '<address>Gita Stores<br>Main Bazaar, Pushkar</address>' } },
    { exercise: { task: { en: '`MRP` with its long form `Maximum Retail Price`, in the paragraph `MRP ₹45`.', hi: 'Paragraph `MRP ₹45`, `MRP` ka poora naam `Maximum Retail Price`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cabbr title=\\"Maximum Retail Price\\">MRP\\u003c/abbr> ₹45\\u003c/p>");', solution: '<p><abbr title="Maximum Retail Price">MRP</abbr> ₹45</p>' } },
    { exercise: { task: { en: 'A cup in SVG: a `rect` (x 20, y 30, 50 × 50, `rx` 8, `chocolate`) and a handle: circle (70, 55), radius 14, no fill, stroke `chocolate`, 6 thick. First the handle. `viewBox` `0 0 100 100`, width 120.', hi: 'SVG mein cup: `rect` (x 20, y 30, 50 × 50, `rx` 8, `chocolate`) aur handle: circle (70, 55), radius 14, fill nahi, stroke `chocolate`, 6 mota. Pehle handle. `viewBox` `0 0 100 100`, width 120.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"120\\">\\n  \\u003ccircle cx=\\"70\\" cy=\\"55\\" r=\\"14\\" fill=\\"none\\" stroke=\\"chocolate\\" stroke-width=\\"6\\" />\\n  \\u003crect x=\\"20\\" y=\\"30\\" width=\\"50\\" height=\\"50\\" rx=\\"8\\" fill=\\"chocolate\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="120">
  <circle cx="70" cy="55" r="14" fill="none" stroke="chocolate" stroke-width="6" />
  <rect x="20" y="30" width="50" height="50" rx="8" fill="chocolate" />
</svg>` } },
    { exercise: { task: { en: 'A menu of the page with the current part marked: `Sweets` (`sweets.html`, current), `Snacks` (`snacks.html`).', hi: 'Page ka menu, abhi wala mark: `Sweets` (`sweets.html`, abhi), `Snacks` (`snacks.html`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cnav>\\u003ca href=\\"sweets.html\\" aria-current=\\"page\\">Sweets\\u003c/a> \\u003ca href=\\"snacks.html\\">Snacks\\u003c/a>\\u003c/nav>");', solution: '<nav><a href="sweets.html" aria-current="page">Sweets</a> <a href="snacks.html">Snacks</a></nav>' } },
    { exercise: { task: { en: 'The voice should read the button `+` as `One more`.', hi: 'Awaaz button `+` ko `One more` padhe.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton aria-label=\\"One more\\">+\\u003c/button>");', solution: '<button aria-label="One more">+</button>' } },
    { exercise: { task: { en: 'A card with the photo on top: rule for `.c`: white, corners 16 pixels, nothing sticks out, shadow `0 4px 18px rgb(0 0 0 / 12%)`, at most 260 pixels wide; its `img` fills the width as a block.', hi: 'Upar photo wala card: `.c`: white, kone 16 pixel, kuch bahar na nikle, shadow `0 4px 18px rgb(0 0 0 / 12%)`, max 260 pixel; uski `img` poori chaudi block.' }, starter: `<style>

</style>
<div class="c"><img src="photos/strawberry.jpg" alt="Strawberries"><p>Fresh today</p></div>`, test: 'return same("\\u003cstyle>\\n  .c { background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 18px rgb(0 0 0 / 12%); max-width: 260px; }\\n  .c img { width: 100%; display: block; }\\n\\u003c/style>\\n\\u003cdiv class=\\"c\\">\\u003cimg src=\\"photos/strawberry.jpg\\" alt=\\"Strawberries\\">\\u003cp>Fresh today\\u003c/p>\\u003c/div>");', solution: `<style>
  .c { background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 18px rgb(0 0 0 / 12%); max-width: 260px; }
  .c img { width: 100%; display: block; }
</style>
<div class="c"><img src="photos/strawberry.jpg" alt="Strawberries"><p>Fresh today</p></div>` } },
    { exercise: { task: { en: 'Suggestions while typing a spice: field `spice` (`Spice `), list `spices` with `Cumin`, `Clove`, `Cardamom`.', hi: 'Masala likhte waqt sujhaav: field `spice` (`Spice `), list `spices`: `Cumin`, `Clove`, `Cardamom`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Spice \\u003cinput name=\\"spice\\" list=\\"spices\\">\\u003c/label>\\n\\u003cdatalist id=\\"spices\\">\\u003coption value=\\"Cumin\\">\\u003coption value=\\"Clove\\">\\u003coption value=\\"Cardamom\\">\\u003c/datalist>");', solution: `<label>Spice <input name="spice" list="spices"></label>
<datalist id="spices"><option value="Cumin"><option value="Clove"><option value="Cardamom"></datalist>` } },
    { exercise: { task: { en: 'The whole recipe as one complete thing that could stand alone: title `Lemon tea` (level 2), paragraph `Two minutes.`, and at its end `By Farah`.', hi: 'Poori recipe jo akeli khadi ho sake: title `Lemon tea` (level 2), paragraph `Two minutes.`, ant mein `By Farah`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003carticle>\\u003ch2>Lemon tea\\u003c/h2>\\u003cp>Two minutes.\\u003c/p>\\u003cfooter>By Farah\\u003c/footer>\\u003c/article>");', solution: '<article><h2>Lemon tea</h2><p>Two minutes.</p><footer>By Farah</footer></article>' } },
    { exercise: { task: { en: 'A timer line that shows `12` of `30` minutes done, text `12 of 30`.', hi: 'Timer line: `30` mein `12` minute hue, text `12 of 30`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cprogress value=\\"12\\" max=\\"30\\">12 of 30\\u003c/progress>");', solution: '<progress value="12" max="30">12 of 30</progress>' } },
    { exercise: { task: { en: `Let \`Out of stock\` buttons look and act switched off: the button \`Buy\` can't be pressed; rule: \`button:disabled\` has the opacity 0.4.`, hi: '`Out of stock`: button `Buy` dabaya na ja sake; rule: `button:disabled` opacity 0.4.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  button:disabled { opacity: 0.4; }\\n\\u003c/style>\\n\\u003cbutton disabled>Buy\\u003c/button>");', solution: `<style>
  button:disabled { opacity: 0.4; }
</style>
<button disabled>Buy</button>` } },
  ],
};
