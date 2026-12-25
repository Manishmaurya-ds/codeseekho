export default {
  id: 'form-elements',
  title: { en: 'select, textarea, datalist, output', hi: 'select, textarea, datalist, output' },
  blocks: [
    { en: `- \`<select>\` with \`<option>\`: a drop-down list. \`<optgroup label="…">\` groups options.
- \`<textarea>\`: a text of several lines. Its start text stands **between** the tags, not in \`value\`.
- \`<datalist>\`: suggestions while typing. The field gets \`list="id"\`.
- \`<output>\`: the result of a calculation.
- \`<button>\`: \`submit\` (sends), \`reset\` (empties), \`button\` (does nothing by itself).`, hi: `- \`<option>\` wala \`<select>\`: drop-down list. \`<optgroup label="…">\` options ka group.
- \`<textarea>\`: kai lines ka text. Shuru ka text tags ke **beech** hota hai, \`value\` mein nahi.
- \`<datalist>\`: likhte waqt sujhaav. Field ko \`list="id"\` milta hai.
- \`<output>\`: hisaab ka natija.
- \`<button>\`: \`submit\` (bhejta hai), \`reset\` (khaali karta hai), \`button\` (khud kuch nahi karta).` },
    { title: { en: 'All in one', hi: 'Sab ek mein' }, code: `<form oninput="total.value = plates.value * dish.value">
  <p><label>Dish
    <select name="dish">
      <option value="60">Idli (60)</option>
      <optgroup label="Dosa">
        <option value="80">Plain (80)</option>
        <option value="110" selected>Masala (110)</option>
      </optgroup>
    </select></label></p>
  <p><label>Plates <input type="number" name="plates" value="2" min="1"></label></p>
  <p>Total: ₹<output name="total">220</output></p>
  <p><label>From <input name="from" list="towns"></label>
    <datalist id="towns"><option value="Agra"><option value="Ajmer"><option value="Amritsar"></datalist></p>
  <p><label>Note<br><textarea name="note" rows="3" cols="30">Less oil, please</textarea></label></p>
  <button>Order</button> <button type="reset">Start again</button>
</form>` },
    { how: { en: `1. The visitor sees the text of the option, the server gets its \`value\`.
2. \`selected\` marks the choice at the start.
3. Each change runs \`oninput\` and writes the new total into \`<output>\`.
4. Type \`A\` into the field \`From\`: the list helps, but any other town is allowed too.
5. \`rows\` and \`cols\` give the size of the text field.`, hi: `1. Visitor option ka text dekhta hai, server ko \`value\` milti hai.
2. \`selected\` shuru ki choice hai.
3. Har badlaav \`oninput\` chalata hai aur naya total \`<output>\` mein likhta hai.
4. \`From\` field mein \`A\` likho: list madad karti hai, par koi aur sheher bhi chalega.
5. \`rows\` aur \`cols\` text field ka size dete hain.` } },
    { quiz: [{ q: { en: '? Where does the start text of a textarea stand?', hi: 'Textarea ka shuru ka text kahan hota hai?' }, options: [{ en: 'In `value`', hi: '`value` mein' }, { en: 'Between the tags', hi: 'Tags ke beech' }, { en: 'In `placeholder`', hi: '`placeholder` mein' }, { en: 'In `title`', hi: '`title` mein' }], answer: 1, why: { en: '`<textarea>Hello</textarea>`', hi: '`<textarea>Hello</textarea>`' } }, { q: { en: '? You have a `<button>` without `type` in a form. What does a click do?', hi: 'Form mein bina `type` ka `<button>`. Click se kya hoga?' }, options: [{ en: 'Nothing', hi: 'Kuch nahi' }, { en: 'It sends the form', hi: 'Form bhej deta hai' }, { en: 'It empties the form', hi: 'Form khaali karta hai' }, { en: 'It closes the page', hi: 'Page band karta hai' }], answer: 1, why: { en: '`submit` is the default. For your own scripts write `type="button"`.', hi: 'Default `submit` hai. Apne scripts ke liye `type="button"` likho.' } }, { q: { en: '? Select or datalist: which allows a value that is not in the list?', hi: 'Select ya datalist: list se bahar ki value kaun leta hai?' }, options: ['`select`', '`datalist`', { en: 'Both', hi: 'Dono' }, { en: 'None', hi: 'Koi nahi' }], answer: 1, why: { en: 'A datalist only suggests.', hi: 'Datalist sirf sujhaav deta hai.' } }] },
    { exercise: { task: { en: 'Write a drop-down list `size` (label around it: `Size `) with `Small` (`s`), `Medium` (`m`), `Large` (`l`). `Medium` is chosen.', hi: 'Drop-down `size` likho (bahar label: `Size `): `Small` (`s`), `Medium` (`m`), `Large` (`l`). `Medium` chuna ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Size\\n  \\u003cselect name=\\"size\\">\\n    \\u003coption value=\\"s\\">Small\\u003c/option>\\n    \\u003coption value=\\"m\\" selected>Medium\\u003c/option>\\n    \\u003coption value=\\"l\\">Large\\u003c/option>\\n  \\u003c/select>\\n\\u003c/label>");', solution: `<label>Size
  <select name="size">
    <option value="s">Small</option>
    <option value="m" selected>Medium</option>
    <option value="l">Large</option>
  </select>
</label>` } },
    { exercise: { task: { en: 'Write a text field for several lines `message` (label around it: `Message `) with 5 rows and 40 columns, empty.', hi: 'Kai lines ka text field `message` likho (bahar label: `Message `), 5 rows aur 40 columns, khaali.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Message \\u003ctextarea name=\\"message\\" rows=\\"5\\" cols=\\"40\\">\\u003c/textarea>\\u003c/label>");', solution: '<label>Message <textarea name="message" rows="5" cols="40"></textarea></label>' } },
    { exercise: { task: { en: 'The start text does not appear. Repair the textarea.', hi: 'Shuru ka text nahi dikhta. Textarea theek karo.' }, starter: '<textarea name="wish" value="A blue bicycle"></textarea>', test: 'return same("\\u003ctextarea name=\\"wish\\">A blue bicycle\\u003c/textarea>");', solution: '<textarea name="wish">A blue bicycle</textarea>' } },
    { exercise: { task: { en: 'Group the cities: `Mumbai`, `Pune` under `West`; `Chennai`, `Kochi` under `South`.', hi: 'Cities ka group banao: `West` mein `Mumbai`, `Pune`; `South` mein `Chennai`, `Kochi`.' }, starter: `<select name="city">
  <option>Mumbai</option>
  <option>Pune</option>
  <option>Chennai</option>
  <option>Kochi</option>
</select>`, test: 'return same("\\u003cselect name=\\"city\\">\\n  \\u003coptgroup label=\\"West\\">\\n    \\u003coption>Mumbai\\u003c/option>\\n    \\u003coption>Pune\\u003c/option>\\n  \\u003c/optgroup>\\n  \\u003coptgroup label=\\"South\\">\\n    \\u003coption>Chennai\\u003c/option>\\n    \\u003coption>Kochi\\u003c/option>\\n  \\u003c/optgroup>\\n\\u003c/select>");', solution: `<select name="city">
  <optgroup label="West">
    <option>Mumbai</option>
    <option>Pune</option>
  </optgroup>
  <optgroup label="South">
    <option>Chennai</option>
    <option>Kochi</option>
  </optgroup>
</select>` } },
    { exercise: { task: { en: 'Connect the field with the suggestions (id `fruits`).', hi: 'Field ko sujhaavon se jodo (id `fruits`).' }, starter: `<label>Fruit <input name="fruit"></label>
<datalist>
  <option value="Mango">
  <option value="Guava">
</datalist>`, test: 'return same("\\u003clabel>Fruit \\u003cinput name=\\"fruit\\" list=\\"fruits\\">\\u003c/label>\\n\\u003cdatalist id=\\"fruits\\">\\n  \\u003coption value=\\"Mango\\">\\n  \\u003coption value=\\"Guava\\">\\n\\u003c/datalist>");', solution: `<label>Fruit <input name="fruit" list="fruits"></label>
<datalist id="fruits">
  <option value="Mango">
  <option value="Guava">
</datalist>` } },
    { exercise: { task: { en: 'Write three buttons: `Save` (sends), `Clear` (empties the form), `Help` (does nothing by itself), each with the right `type`.', hi: 'Teen buttons likho: `Save` (bheje), `Clear` (form khaali), `Help` (khud kuch nahi), har ek sahi `type` ke saath.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton type=\\"submit\\">Save\\u003c/button>\\n\\u003cbutton type=\\"reset\\">Clear\\u003c/button>\\n\\u003cbutton type=\\"button\\">Help\\u003c/button>");', solution: `<button type="submit">Save</button>
<button type="reset">Clear</button>
<button type="button">Help</button>` } },
    { exercise: { task: { en: 'A list where nothing is chosen yet: add a first option `Choose a class` with an empty value that is `selected` and `disabled`.', hi: 'List jisme abhi kuch chuna nahi: pehla option `Choose a class` jodo, khaali value, `selected` aur `disabled`.' }, starter: `<select name="class">
  <option value="9">Class 9</option>
  <option value="10">Class 10</option>
</select>`, test: 'return same("\\u003cselect name=\\"class\\">\\n  \\u003coption value=\\"\\" selected disabled>Choose a class\\u003c/option>\\n  \\u003coption value=\\"9\\">Class 9\\u003c/option>\\n  \\u003coption value=\\"10\\">Class 10\\u003c/option>\\n\\u003c/select>");', solution: `<select name="class">
  <option value="" selected disabled>Choose a class</option>
  <option value="9">Class 9</option>
  <option value="10">Class 10</option>
</select>` } },
    { exercise: { task: { en: 'Let visitors choose several colours: `select` with `multiple` and `size` 3, name `colours`, options `Red`, `Green`, `Blue`.', hi: 'Visitor kai rang chun sake: `multiple` aur `size` 3 wala `select`, name `colours`, options `Red`, `Green`, `Blue`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cselect name=\\"colours\\" multiple size=\\"3\\">\\n  \\u003coption>Red\\u003c/option>\\n  \\u003coption>Green\\u003c/option>\\n  \\u003coption>Blue\\u003c/option>\\n\\u003c/select>");', solution: `<select name="colours" multiple size="3">
  <option>Red</option>
  <option>Green</option>
  <option>Blue</option>
</select>` } },
  ],
};
