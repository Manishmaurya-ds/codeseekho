export default {
  id: 'input-types-2',
  title: { en: 'Input types: choices, colours, files, buttons', hi: 'Input types: choice, colour, file, button' },
  blocks: [
    { en: `| Type | For |
|---|---|
| \`checkbox\` | yes or no, or several choices |
| \`radio\` | exactly one of several choices |
| \`color\` | colour picker |
| \`file\` | upload a file |
| \`hidden\` | a value the visitor does not see |
| \`submit\`, \`reset\`, \`button\`, \`image\` | buttons |

**Radio buttons** with the same \`name\` form a group: only one can be chosen. Each has its own \`value\`, which is sent. \`checked\` marks the choice at the start.`, hi: `| Type | Kis liye |
|---|---|
| \`checkbox\` | haan ya na, ya kai choices |
| \`radio\` | kai mein se bilkul ek |
| \`color\` | colour picker |
| \`file\` | file upload |
| \`hidden\` | value jo visitor nahi dekhta |
| \`submit\`, \`reset\`, \`button\`, \`image\` | buttons |

Same \`name\` wale **radio buttons** ek group hain: sirf ek chuna ja sakta hai. Har ek ki apni \`value\` hoti hai, wahi bheji jaati hai. \`checked\` shuru ki choice hai.` },
    { title: { en: 'A pizza form', hi: 'Pizza form' }, code: `<form>
  <fieldset>
    <legend>Size</legend>
    <label><input type="radio" name="size" value="s"> Small</label>
    <label><input type="radio" name="size" value="m" checked> Medium</label>
    <label><input type="radio" name="size" value="l"> Large</label>
  </fieldset>
  <fieldset>
    <legend>Extras</legend>
    <label><input type="checkbox" name="extra" value="cheese"> Cheese</label>
    <label><input type="checkbox" name="extra" value="corn"> Corn</label>
  </fieldset>
  <p><label>Colour of the box <input type="color" name="box" value="#e4572e"></label></p>
  <p><label>Photo for the box <input type="file" name="photo" accept="image/*"></label></p>
  <input type="hidden" name="shop" value="17">
  <button>Order</button>
</form>` },
    { how: { en: `1. All three radios are called \`size\`, so only one can be on.
2. Checkboxes are independent of each other. Several can have the same name.
3. \`accept="image/*"\` shows only pictures in the file window. \`multiple\` would allow several files.
4. The hidden field tells the server which shop it is.
5. \`<fieldset>\` groups fields, \`<legend>\` is the title of the group.`, hi: `1. Teeno radio ka naam \`size\` hai, isliye ek hi on ho sakta hai.
2. Checkbox ek-doosre se azaad hain. Kai ka same name ho sakta hai.
3. \`accept="image/*"\` file window mein sirf pictures dikhata hai. \`multiple\` se kai files.
4. Hidden field server ko batata hai kaunsi shop.
5. \`<fieldset>\` fields ka group, \`<legend>\` group ka title.` } },
    { warn: { en: 'A form with files needs `method="post"` and `enctype="multipart/form-data"`. Otherwise only the file name is sent. And `hidden` is not secret: everybody can see it in the source.', hi: 'File wale form ko `method="post"` aur `enctype="multipart/form-data"` chahiye. Warna sirf file ka naam jaata hai. Aur `hidden` secret nahi: source mein sab dekh sakte hain.' } },
    { quiz: [{ q: { en: '? You ask "Yes or no?" with two radio buttons. What must be the same?', hi: 'Do radio buttons se "Haan ya na?" poochte ho. Kya same hona chahiye?' }, options: ['`value`', '`name`', '`id`', '`checked`'], answer: 1, why: { en: 'The name makes the group.', hi: 'Name se group banta hai.' } }, { q: { en: '? What does a checked box without `value` send?', hi: 'Bina `value` ke tick kiya box kya bhejta hai?' }, options: ['`yes`', '`true`', '`on`', { en: 'Nothing', hi: 'Kuch nahi' }], answer: 2, why: { en: 'So always write a useful `value`.', hi: 'Isliye hamesha kaam ki `value` likho.' } }] },
    { exercise: { task: { en: 'Write two radio buttons in labels: ` Yes` and ` No`. The name is `coming`, the values `yes` and `no`. `Yes` is chosen at the start.', hi: 'Labels mein do radio buttons likho: ` Yes` aur ` No`. Name `coming`, values `yes` aur `no`. Shuru mein `Yes` chuna ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"coming\\" value=\\"yes\\" checked> Yes\\u003c/label>\\n\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"coming\\" value=\\"no\\"> No\\u003c/label>");', solution: `<label><input type="radio" name="coming" value="yes" checked> Yes</label>
<label><input type="radio" name="coming" value="no"> No</label>` } },
    { exercise: { task: { en: 'Both radio buttons can be on at the same time. Repair it (the group is called `pay`).', hi: 'Dono radio buttons ek saath on ho jaate hain. Theek karo (group ka naam `pay`).' }, starter: `<label><input type="radio" name="cash" value="cash"> Cash</label>
<label><input type="radio" name="card" value="card"> Card</label>`, test: 'return same("\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"pay\\" value=\\"cash\\"> Cash\\u003c/label>\\n\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"pay\\" value=\\"card\\"> Card\\u003c/label>");', solution: `<label><input type="radio" name="pay" value="cash"> Cash</label>
<label><input type="radio" name="pay" value="card"> Card</label>` } },
    { exercise: { task: { en: 'Write a checkbox in a label: ` I agree to the rules`, name `agree`, value `yes`.', hi: 'Label mein checkbox likho: ` I agree to the rules`, name `agree`, value `yes`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"agree\\" value=\\"yes\\"> I agree to the rules\\u003c/label>");', solution: '<label><input type="checkbox" name="agree" value="yes"> I agree to the rules</label>' } },
    { exercise: { task: { en: 'Three checkboxes with the name `day` in labels: ` Mon` (`mon`), ` Tue` (`tue`), ` Wed` (`wed`). Tuesday is ticked.', hi: 'Labels mein name `day` ke teen checkbox: ` Mon` (`mon`), ` Tue` (`tue`), ` Wed` (`wed`). Tuesday par tick ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"day\\" value=\\"mon\\"> Mon\\u003c/label>\\n\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"day\\" value=\\"tue\\" checked> Tue\\u003c/label>\\n\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"day\\" value=\\"wed\\"> Wed\\u003c/label>");', solution: `<label><input type="checkbox" name="day" value="mon"> Mon</label>
<label><input type="checkbox" name="day" value="tue" checked> Tue</label>
<label><input type="checkbox" name="day" value="wed"> Wed</label>` } },
    { exercise: { task: { en: 'Write a file field `marksheet` (label around it: `Mark sheet `) that accepts only PDF files (`application/pdf`).', hi: 'File field `marksheet` likho (bahar label: `Mark sheet `) jo sirf PDF (`application/pdf`) le.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Mark sheet \\u003cinput type=\\"file\\" name=\\"marksheet\\" accept=\\"application/pdf\\">\\u003c/label>");', solution: '<label>Mark sheet <input type="file" name="marksheet" accept="application/pdf"></label>' } },
    { exercise: { task: { en: 'The files of this form never arrive. Change method and encoding.', hi: 'Is form ki files kabhi nahi pahunchti. Method aur encoding badlo.' }, starter: `<form action="/upload">
  <label>Photos <input type="file" name="photos" multiple></label>
  <button>Upload</button>
</form>`, test: 'return same("\\u003cform action=\\"/upload\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\n  \\u003clabel>Photos \\u003cinput type=\\"file\\" name=\\"photos\\" multiple>\\u003c/label>\\n  \\u003cbutton>Upload\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/upload" method="post" enctype="multipart/form-data">
  <label>Photos <input type="file" name="photos" multiple></label>
  <button>Upload</button>
</form>` } },
    { exercise: { task: { en: 'Group the two fields in a `fieldset` with the legend `Address`.', hi: 'Dono fields ko legend `Address` wale `fieldset` mein daalo.' }, starter: `<label>Street <input name="street"></label>
<label>Town <input name="town"></label>`, test: 'return same("\\u003cfieldset>\\n  \\u003clegend>Address\\u003c/legend>\\n  \\u003clabel>Street \\u003cinput name=\\"street\\">\\u003c/label>\\n  \\u003clabel>Town \\u003cinput name=\\"town\\">\\u003c/label>\\n\\u003c/fieldset>");', solution: `<fieldset>
  <legend>Address</legend>
  <label>Street <input name="street"></label>
  <label>Town <input name="town"></label>
</fieldset>` } },
    { exercise: { task: { en: 'Write a colour picker `theme` (label around it: `Colour `) that starts with `#1d5fa8`, and a hidden field `page` with the value `3`.', hi: 'Colour picker `theme` likho (bahar label: `Colour `) jo `#1d5fa8` se shuru ho, aur hidden field `page`, value `3`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Colour \\u003cinput type=\\"color\\" name=\\"theme\\" value=\\"#1d5fa8\\">\\u003c/label>\\n\\u003cinput type=\\"hidden\\" name=\\"page\\" value=\\"3\\">");', solution: `<label>Colour <input type="color" name="theme" value="#1d5fa8"></label>
<input type="hidden" name="page" value="3">` } },
  ],
};
