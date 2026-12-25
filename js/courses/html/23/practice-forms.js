export default {
  id: 'practice-forms',
  title: { en: 'Practice: forms', hi: 'Practice: forms' },
  blocks: [
    { en: `A solved task: "A needed field for an age from 18 to 60 with the label \`Age \`."

1. Which type? A number: \`type="number"\`.
2. Limits: \`min="18" max="60"\`.
3. Needed: \`required\`.
4. The label goes around the field, and the field gets a \`name\`.`, hi: `Solve kiya task: "18 se 60 ki umar ka zaroori field, label \`Age \`."

1. Kaunsa type? Number: \`type="number"\`.
2. Hadd: \`min="18" max="60"\`.
3. Zaroori: \`required\`.
4. Label field ke bahar, field ko \`name\`.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: '<label>Age <input type="number" name="age" min="18" max="60" required></label>' },
    { en: 'If a task says "label around it", write `<label>Text <input …></label>` like here.', hi: 'Task mein "bahar label" likha ho toh yahan jaise `<label>Text <input …></label>` likho.' },
    { h: { en: 'Single fields', hi: 'Akele fields' } },
    { exercise: { task: { en: 'A text field `nick` with the label around it: `Nickname `.', hi: 'Text field `nick`, bahar label: `Nickname `.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Nickname \\u003cinput type=\\"text\\" name=\\"nick\\">\\u003c/label>");', solution: '<label>Nickname <input type="text" name="nick"></label>' } },
    { exercise: { task: { en: 'A password field `pw` with the label `Password` connected by the id `pw` (label first, then field).', hi: 'Password field `pw`, id `pw` se juda label `Password` (pehle label, phir field).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel for=\\"pw\\">Password\\u003c/label> \\u003cinput type=\\"password\\" id=\\"pw\\" name=\\"pw\\">");', solution: '<label for="pw">Password</label> <input type="password" id="pw" name="pw">' } },
    { exercise: { task: { en: 'A date field `day` around it `Day of travel `, not before 1 January 2027.', hi: 'Date field `day`, bahar `Day of travel `, 1 January 2027 se pehle nahi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Day of travel \\u003cinput type=\\"date\\" name=\\"day\\" min=\\"2027-01-01\\">\\u003c/label>");', solution: '<label>Day of travel <input type="date" name="day" min="2027-01-01"></label>' } },
    { exercise: { task: { en: 'A field for the temperature `temp` (`Temperature `) from 35 to 43 in steps of 0.1.', hi: 'Temperature field `temp` (`Temperature `), 35 se 43, step 0.1.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Temperature \\u003cinput type=\\"number\\" name=\\"temp\\" min=\\"35\\" max=\\"43\\" step=\\"0.1\\">\\u003c/label>");', solution: '<label>Temperature <input type="number" name="temp" min="35" max="43" step="0.1"></label>' } },
    { exercise: { task: { en: 'A slider `bright` (`Brightness `) from 1 to 5, starting at 3.', hi: 'Slider `bright` (`Brightness `), 1 se 5, shuru 3.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Brightness \\u003cinput type=\\"range\\" name=\\"bright\\" min=\\"1\\" max=\\"5\\" value=\\"3\\">\\u003c/label>");', solution: '<label>Brightness <input type="range" name="bright" min="1" max="5" value="3"></label>' } },
    { exercise: { task: { en: 'A colour field `paint` (`Wall colour `) with the start value `#f4e7c5`.', hi: 'Colour field `paint` (`Wall colour `), shuru `#f4e7c5`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Wall colour \\u003cinput type=\\"color\\" name=\\"paint\\" value=\\"#f4e7c5\\">\\u003c/label>");', solution: '<label>Wall colour <input type="color" name="paint" value="#f4e7c5"></label>' } },
    { exercise: { task: { en: 'A web address field `blog` (`Your blog `) with the placeholder `https://`.', hi: 'Web address field `blog` (`Your blog `), placeholder `https://`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Your blog \\u003cinput type=\\"url\\" name=\\"blog\\" placeholder=\\"https://\\">\\u003c/label>");', solution: '<label>Your blog <input type="url" name="blog" placeholder="https://"></label>' } },
    { exercise: { task: { en: 'A file field `pics` (`Photos `) for several pictures.', hi: 'Kai pictures ka file field `pics` (`Photos `).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Photos \\u003cinput type=\\"file\\" name=\\"pics\\" accept=\\"image/*\\" multiple>\\u003c/label>");', solution: '<label>Photos <input type="file" name="pics" accept="image/*" multiple></label>' } },
    { exercise: { task: { en: 'A file field `sheet` (`Excel list `) that accepts files ending in `.xlsx` or `.csv`.', hi: 'File field `sheet` (`Excel list `) jo `.xlsx` ya `.csv` le.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["label input[type=\\"file\\"][name=\\"sheet\\"]",["js:(doc.querySelector('input').accept || doc.querySelector('input').getAttribute('accept') || '').split(',').map((x) => x.trim()).sort().join() === '.csv,.xlsx'","accept should be \\".xlsx,.csv\\"","accept \\".xlsx,.csv\\" ho"]]);`, solution: '<label>Excel list <input type="file" name="sheet" accept=".xlsx,.csv"></label>' } },
    { exercise: { task: { en: 'A week field `w` (`Holiday week `).', hi: 'Hafte ka field `w` (`Holiday week `).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Holiday week \\u003cinput type=\\"week\\" name=\\"w\\">\\u003c/label>");', solution: '<label>Holiday week <input type="week" name="w"></label>' } },
    { exercise: { task: { en: 'A hidden field `lang` with the value `hi`.', hi: 'Hidden field `lang`, value `hi`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cinput type=\\"hidden\\" name=\\"lang\\" value=\\"hi\\">");', solution: '<input type="hidden" name="lang" value="hi">' } },
    { exercise: { task: { en: 'A search field `q` that has the cursor at the start and the `aria-label` `Search the shop`.', hi: 'Search field `q`, shuru mein cursor, `aria-label` `Search the shop`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cinput type=\\"search\\" name=\\"q\\" autofocus aria-label=\\"Search the shop\\">");', solution: '<input type="search" name="q" autofocus aria-label="Search the shop">' } },
    { exercise: { task: { en: 'A text field `card` (`Library card `) with exactly 8 digits as pattern, number keys on phones, needed.', hi: 'Text field `card` (`Library card `), pattern bilkul 8 digit, phone par number keys, zaroori.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["label input[name=\\"card\\"][inputmode=\\"numeric\\"][required]",["js:((r) => r.test('12345678') && !r.test('1234567') && !r.test('123456789') && !r.test('1234567a'))(new RegExp('^(?:' + doc.querySelector('input').getAttribute('pattern') + ')$'))","The pattern must accept exactly 8 digits.","Pattern bilkul 8 digit le."]]);`, solution: '<label>Library card <input type="text" name="card" pattern="[0-9]{8}" inputmode="numeric" required></label>' } },
    { exercise: { task: { en: `A field \`city\` with the fixed value \`Shimla\` that is sent, but can't be changed (\`City \`).`, hi: 'Field `city`, value `Shimla`, jo bheji jaaye par badle nahi (`City `).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>City \\u003cinput name=\\"city\\" value=\\"Shimla\\" readonly>\\u003c/label>");', solution: '<label>City <input name="city" value="Shimla" readonly></label>' } },
    { exercise: { task: { en: 'A text of several lines `review` (`Your review `), 4 rows, at most 300 characters.', hi: 'Kai lines ka `review` (`Your review `), 4 rows, max 300 akshar.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Your review \\u003ctextarea name=\\"review\\" rows=\\"4\\" maxlength=\\"300\\">\\u003c/textarea>\\u003c/label>");', solution: '<label>Your review <textarea name="review" rows="4" maxlength="300"></textarea></label>' } },
    { exercise: { task: { en: 'A new password `new` (`New password `): at least 10 characters, needed, and `autocomplete` `new-password`.', hi: 'Naya password `new` (`New password `): kam se kam 10 akshar, zaroori, `autocomplete` `new-password`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>New password \\u003cinput type=\\"password\\" name=\\"new\\" minlength=\\"10\\" required autocomplete=\\"new-password\\">\\u003c/label>");', solution: '<label>New password <input type="password" name="new" minlength="10" required autocomplete="new-password"></label>' } },
    { h: { en: 'Choices', hi: 'Choices' } },
    { exercise: { task: { en: 'Radio buttons `seat` in labels: ` Window` (`w`, chosen) and ` Aisle` (`a`).', hi: 'Labels mein radio `seat`: ` Window` (`w`, chuna) aur ` Aisle` (`a`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"seat\\" value=\\"w\\" checked> Window\\u003c/label>\\n\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"seat\\" value=\\"a\\"> Aisle\\u003c/label>");', solution: `<label><input type="radio" name="seat" value="w" checked> Window</label>
<label><input type="radio" name="seat" value="a"> Aisle</label>` } },
    { exercise: { task: { en: 'One needed choice of three: radios `class` ` Sleeper` (`sl`), ` AC 3` (`a3`), ` AC 2` (`a2`). `required` on the first is enough.', hi: 'Teen mein se ek zaroori: radio `class` ` Sleeper` (`sl`), ` AC 3` (`a3`), ` AC 2` (`a2`). Pehle par `required` kaafi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"class\\" value=\\"sl\\" required> Sleeper\\u003c/label>\\n\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"class\\" value=\\"a3\\"> AC 3\\u003c/label>\\n\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"class\\" value=\\"a2\\"> AC 2\\u003c/label>");', solution: `<label><input type="radio" name="class" value="sl" required> Sleeper</label>
<label><input type="radio" name="class" value="a3"> AC 3</label>
<label><input type="radio" name="class" value="a2"> AC 2</label>` } },
    { exercise: { task: { en: 'A checkbox `news` (value `yes`, ticked) with the text ` Send me news`.', hi: 'Checkbox `news` (value `yes`, tick), text ` Send me news`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"news\\" value=\\"yes\\" checked> Send me news\\u003c/label>");', solution: '<label><input type="checkbox" name="news" value="yes" checked> Send me news</label>' } },
    { exercise: { task: { en: 'A drop-down `month` (label around it `Month `) with `January`, `February`, `March` and the values 1, 2, 3.', hi: 'Drop-down `month` (bahar `Month `): `January`, `February`, `March`, values 1, 2, 3.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Month \\u003cselect name=\\"month\\">\\u003coption value=\\"1\\">January\\u003c/option>\\u003coption value=\\"2\\">February\\u003c/option>\\u003coption value=\\"3\\">March\\u003c/option>\\u003c/select>\\u003c/label>");', solution: '<label>Month <select name="month"><option value="1">January</option><option value="2">February</option><option value="3">March</option></select></label>' } },
    { exercise: { task: { en: 'In this list `Tamil` should be chosen and `French` should not be available.', hi: 'List mein `Tamil` chuna ho aur `French` available na ho.' }, starter: '<select name="lang"><option>Hindi</option><option>Tamil</option><option>French</option></select>', test: 'return same("\\u003cselect name=\\"lang\\">\\u003coption>Hindi\\u003c/option>\\u003coption selected>Tamil\\u003c/option>\\u003coption disabled>French\\u003c/option>\\u003c/select>");', solution: '<select name="lang"><option>Hindi</option><option selected>Tamil</option><option disabled>French</option></select>' } },
    { exercise: { task: { en: 'A field `metal` (`Metal `) with suggestions `Gold`, `Silver`, `Copper` from the datalist `metals`.', hi: 'Field `metal` (`Metal `), datalist `metals` se sujhaav `Gold`, `Silver`, `Copper`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Metal \\u003cinput name=\\"metal\\" list=\\"metals\\">\\u003c/label>\\n\\u003cdatalist id=\\"metals\\">\\u003coption value=\\"Gold\\">\\u003coption value=\\"Silver\\">\\u003coption value=\\"Copper\\">\\u003c/datalist>");', solution: `<label>Metal <input name="metal" list="metals"></label>
<datalist id="metals"><option value="Gold"><option value="Silver"><option value="Copper"></datalist>` } },
    { exercise: { task: { en: 'Suggested values on a slider: `range` `p` from 0 to 100 (`Percent `) with the datalist `marks`: 0, 50, 100.', hi: 'Slider par nishaan: `range` `p` 0 se 100 (`Percent `), datalist `marks`: 0, 50, 100.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Percent \\u003cinput type=\\"range\\" name=\\"p\\" min=\\"0\\" max=\\"100\\" list=\\"marks\\">\\u003c/label>\\n\\u003cdatalist id=\\"marks\\">\\u003coption value=\\"0\\">\\u003coption value=\\"50\\">\\u003coption value=\\"100\\">\\u003c/datalist>");', solution: `<label>Percent <input type="range" name="p" min="0" max="100" list="marks"></label>
<datalist id="marks"><option value="0"><option value="50"><option value="100"></datalist>` } },
    { exercise: { task: { en: 'A group `Meal` (fieldset, legend) with two checkboxes `meal` in labels: ` Veg` (`veg`), ` Jain` (`jain`).', hi: 'Group `Meal` (fieldset, legend), labels mein do checkbox `meal`: ` Veg` (`veg`), ` Jain` (`jain`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfieldset>\\n  \\u003clegend>Meal\\u003c/legend>\\n  \\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"meal\\" value=\\"veg\\"> Veg\\u003c/label>\\n  \\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"meal\\" value=\\"jain\\"> Jain\\u003c/label>\\n\\u003c/fieldset>");', solution: `<fieldset>
  <legend>Meal</legend>
  <label><input type="checkbox" name="meal" value="veg"> Veg</label>
  <label><input type="checkbox" name="meal" value="jain"> Jain</label>
</fieldset>` } },
    { exercise: { task: { en: 'Switch off the whole group at once.', hi: 'Poora group ek saath band karo.' }, starter: `<fieldset>
  <legend>Payment</legend>
  <label><input type="radio" name="p" value="c"> Cash</label>
  <label><input type="radio" name="p" value="d"> Card</label>
</fieldset>`, test: 'return same("\\u003cfieldset disabled>\\n  \\u003clegend>Payment\\u003c/legend>\\n  \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"p\\" value=\\"c\\"> Cash\\u003c/label>\\n  \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"p\\" value=\\"d\\"> Card\\u003c/label>\\n\\u003c/fieldset>");', solution: `<fieldset disabled>
  <legend>Payment</legend>
  <label><input type="radio" name="p" value="c"> Cash</label>
  <label><input type="radio" name="p" value="d"> Card</label>
</fieldset>` } },
    { h: { en: 'Whole forms', hi: 'Poore forms' } },
    { exercise: { task: { en: 'A newsletter form: `action` `/news`, `post`, a mail field `mail` with `aria-label` `Your mail`, needed, and a button `Subscribe`.', hi: 'Newsletter form: `action` `/news`, `post`, `aria-label` `Your mail` wala zaroori mail field `mail`, button `Subscribe`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/news\\" method=\\"post\\">\\n  \\u003cinput type=\\"email\\" name=\\"mail\\" aria-label=\\"Your mail\\" required>\\n  \\u003cbutton>Subscribe\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/news" method="post">
  <input type="email" name="mail" aria-label="Your mail" required>
  <button>Subscribe</button>
</form>` } },
    { exercise: { task: { en: 'A search form for `/find` with `get` inside a `search` element: field `q` (type `search`, `aria-label` `Search`) and the button `Go`.', hi: '`search` element ke andar `/find` ka `get` form: field `q` (type `search`, `aria-label` `Search`), button `Go`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csearch>\\n  \\u003cform action=\\"/find\\" method=\\"get\\">\\n    \\u003cinput type=\\"search\\" name=\\"q\\" aria-label=\\"Search\\">\\n    \\u003cbutton>Go\\u003c/button>\\n  \\u003c/form>\\n\\u003c/search>");', solution: `<search>
  <form action="/find" method="get">
    <input type="search" name="q" aria-label="Search">
    <button>Go</button>
  </form>
</search>` } },
    { exercise: { task: { en: 'A form that opens its result in a new tab: `action` `/bill`, `get`, `target` `_blank`, a number field `no` (`Bill number `) and the button `Show`.', hi: 'Form jo natija naye tab mein khole: `action` `/bill`, `get`, `target` `_blank`, number field `no` (`Bill number `), button `Show`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/bill\\" method=\\"get\\" target=\\"_blank\\">\\n  \\u003clabel>Bill number \\u003cinput type=\\"number\\" name=\\"no\\">\\u003c/label>\\n  \\u003cbutton>Show\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/bill" method="get" target="_blank">
  <label>Bill number <input type="number" name="no"></label>
  <button>Show</button>
</form>` } },
    { exercise: { task: { en: 'Two buttons that send different values: `Yes` and `No` with the name `answer` and the values `yes`, `no`, in a form to `/vote` with `post`.', hi: 'Do buttons alag values bhejein: `Yes` aur `No`, name `answer`, values `yes`, `no`, `/vote` par `post` form.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/vote\\" method=\\"post\\">\\n  \\u003cbutton name=\\"answer\\" value=\\"yes\\">Yes\\u003c/button>\\n  \\u003cbutton name=\\"answer\\" value=\\"no\\">No\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/vote" method="post">
  <button name="answer" value="yes">Yes</button>
  <button name="answer" value="no">No</button>
</form>` } },
    { exercise: { task: { en: 'A picture as a submit button: `input` of the type `image` with `pics/logo.svg`, `alt` `Send`, width 60, in a form to `/go`.', hi: 'Submit button picture: type `image` ka `input`, `pics/logo.svg`, `alt` `Send`, width 60, `/go` form mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/go\\">\\u003cinput type=\\"image\\" src=\\"pics/logo.svg\\" alt=\\"Send\\" width=\\"60\\">\\u003c/form>");', solution: '<form action="/go"><input type="image" src="pics/logo.svg" alt="Send" width="60"></form>' } },
    { exercise: { task: { en: 'Without autofill: a form to `/secret` with `post` where the browser stores nothing (`autocomplete="off"`), with a text field `code` (`Code `) and the button `Open`.', hi: 'Bina autofill: `/secret` par `post` form jahan browser kuch na rakhe (`autocomplete="off"`), text field `code` (`Code `), button `Open`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/secret\\" method=\\"post\\" autocomplete=\\"off\\">\\n  \\u003clabel>Code \\u003cinput type=\\"text\\" name=\\"code\\">\\u003c/label>\\n  \\u003cbutton>Open\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/secret" method="post" autocomplete="off">
  <label>Code <input type="text" name="code"></label>
  <button>Open</button>
</form>` } },
    { exercise: { task: { en: 'What does the server get? The form holds the fields `a` = `1`, `b` (ticked checkbox with the value `x`), `c` (disabled) = `3`. Write into `code` the text that is sent: name and value pairs joined with `&`.', hi: 'Server ko kya milta hai? Form mein `a` = `1`, `b` (tick checkbox, value `x`), `c` (disabled) = `3`. `code` mein bheja gaya text likho: name-value jodiyan `&` se judi.' }, starter: `<form>
  <input name="a" value="1">
  <input type="checkbox" name="b" value="x" checked>
  <input name="c" value="3" disabled>
</form>
<code></code>`, test: 'return same("\\u003cform>\\n  \\u003cinput name=\\"a\\" value=\\"1\\">\\n  \\u003cinput type=\\"checkbox\\" name=\\"b\\" value=\\"x\\" checked>\\n  \\u003cinput name=\\"c\\" value=\\"3\\" disabled>\\n\\u003c/form>\\n\\u003ccode>a=1&amp;b=x\\u003c/code>");', solution: `<form>
  <input name="a" value="1">
  <input type="checkbox" name="b" value="x" checked>
  <input name="c" value="3" disabled>
</form>
<code>a=1&amp;b=x</code>`, hint: { en: 'A disabled field is not sent.', hi: 'Disabled field nahi bheja jaata.' } } },
    { exercise: { task: { en: 'Mistakes in a form: the label points to nothing (`mail`), the field has no name (`mail`), the button does not send (it is `type="button"`). Repair all three.', hi: 'Form ki galtiyan: label kahin nahi (`mail`), field ka name nahi (`mail`), button nahi bhejta (`type="button"`). Teeno theek karo.' }, starter: `<form action="/a" method="post">
  <label for="email">Mail</label>
  <input type="email" id="mail">
  <button type="button">Send</button>
</form>`, test: `return ck(["form label[for=\\"mail\\"]=Mail","input[type=\\"email\\"]#mail[name=\\"mail\\"]",["js:doc.querySelector('button').type === 'submit'","The button must be a submit button.","Button submit ho."]]);`, solution: `<form action="/a" method="post">
  <label for="mail">Mail</label>
  <input type="email" id="mail" name="mail">
  <button type="submit">Send</button>
</form>` } },
  ],
};
