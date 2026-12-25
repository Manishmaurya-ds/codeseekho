export default {
  id: 'form-validation',
  title: { en: 'Checking the input', hi: 'Input check karna' },
  blocks: [
    { en: `The browser checks forms before it sends them: \`required\`, \`type\`, \`min\`, \`max\`, \`minlength\`, \`pattern\`. If something is wrong, it shows a message and does not send.

With CSS you show the state: \`:valid\`, \`:invalid\`, \`:required\`, \`:optional\`, and best \`:user-invalid\`, which waits until the visitor has typed something.

With JavaScript you write your own messages: \`field.setCustomValidity('…')\`. An empty text means: everything is fine.`, hi: `Browser form bhejne se pehle check karta hai: \`required\`, \`type\`, \`min\`, \`max\`, \`minlength\`, \`pattern\`. Kuch galat ho toh message dikhata hai aur nahi bhejta.

CSS se haalat dikhao: \`:valid\`, \`:invalid\`, \`:required\`, \`:optional\`, aur sabse achha \`:user-invalid\`, jo visitor ke likhne ka intezaar karta hai.

JavaScript se apne messages: \`field.setCustomValidity('…')\`. Khaali text matlab: sab theek.` },
    { title: { en: 'Red and green fields', hi: 'Laal aur hare fields' }, code: `<style>
  input { padding: 10px; border: 2px solid #bbb; border-radius: 8px; }
  input:user-valid { border-color: seagreen; }
  input:user-invalid { border-color: crimson; }
  .help { color: crimson; display: none; }
  input:user-invalid ~ .help { display: block; }
</style>
<form>
  <label for="v">Vehicle number</label><br>
  <input id="v" name="v" pattern="[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}" placeholder="MH12AB1234" required>
  <span class="help">Example: MH12AB1234</span>
  <p><button>Search</button></p>
</form>` },
    { how: { en: `1. The pattern: two capital letters, two digits, two letters, four digits.
2. \`:user-invalid\` colours the field red only after the visitor has tried.
3. \`~ .help\` shows the hint that stands after a wrong field. No JavaScript at all.`, hi: `1. Pattern: do bade akshar, do digit, do akshar, chaar digit.
2. \`:user-invalid\` field ko tabhi laal karta hai jab visitor koshish kar chuka ho.
3. \`~ .help\` galat field ke baad wala hint dikhata hai. JavaScript bilkul nahi.` } },
    { en: `Common patterns:

| Pattern | Accepts |
|---|---|
| \`[0-9]{10}\` | 10 digits |
| \`[6-9][0-9]{9}\` | an Indian mobile number |
| \`[A-Za-z ]+\` | letters and spaces |
| \`[A-Z]{5}[0-9]{4}[A-Z]\` | a PAN |
| \`.{8,}\` | at least 8 characters |
| \`.*[0-9].*\` | at least one digit |`, hi: `Aam patterns:

| Pattern | Kya leta hai |
|---|---|
| \`[0-9]{10}\` | 10 digit |
| \`[6-9][0-9]{9}\` | Indian mobile number |
| \`[A-Za-z ]+\` | akshar aur space |
| \`[A-Z]{5}[0-9]{4}[A-Z]\` | PAN |
| \`.{8,}\` | kam se kam 8 akshar |
| \`.*[0-9].*\` | kam se kam ek digit |` },
    { title: { en: 'Two passwords must be equal', hi: 'Do passwords barabar hon' }, code: `<form id="f">
  <label>Password <input type="password" id="p1" required minlength="8"></label><br>
  <label>Once more <input type="password" id="p2" required></label><br>
  <button>Create account</button>
</form>
<script>
  f.oninput = () => {
    p2.setCustomValidity(p1.value === p2.value ? '' : 'The passwords are different.');
  };
</script>` },
    { how: { en: `1. HTML alone can't compare two fields, so a small script helps.
2. If they are equal, the message is empty and the form can be sent.
3. Otherwise the browser shows your text.`, hi: `1. HTML akela do fields compare nahi kar sakta, isliye chhota script.
2. Barabar ho toh message khaali aur form jaa sakta hai.
3. Warna browser tumhara text dikhata hai.` } },
    { warn: { en: 'Checks in the browser are only a help for honest visitors. Anybody can go around them. The server must check everything again.', hi: 'Browser ke check sirf imaandaar visitors ki madad hain. Koi bhi inhe chhod sakta hai. Server ko sab dobara check karna chahiye.' } },
    { quiz: [{ q: { en: '? Which pattern fits a ten digit number starting with 6 to 9?', hi: '6 se 9 se shuru hone wale das digit number ka pattern?' }, options: ['`[0-9]{10}`', '`[6-9][0-9]{9}`', '`[6-9]{10}`', '`6-9{10}`'], answer: 1, why: { en: 'One digit from 6 to 9, then nine of any kind.', hi: 'Ek digit 6 se 9, phir nau koi bhi.' } }, { q: { en: '? Why `:user-invalid` and not `:invalid`?', hi: '`:invalid` ki jagah `:user-invalid` kyun?' }, options: [{ en: 'It is shorter', hi: 'Chhota hai' }, { en: '`:invalid` is red before anybody has typed', hi: '`:invalid` kuch likhne se pehle hi laal hota hai' }, { en: 'It works without a form', hi: 'Bina form chalta hai' }, { en: 'It sends the form', hi: 'Form bhejta hai' }], answer: 1, why: { en: 'An empty required field is invalid from the start.', hi: 'Khaali required field shuru se hi invalid hai.' } }] },
    { exercise: { task: { en: 'The mobile number must have 10 digits and start with 6, 7, 8 or 9. Add `pattern`, and make it needed.', hi: 'Mobile number mein 10 digit hon aur 6, 7, 8 ya 9 se shuru ho. `pattern` jodo, aur zaroori banao.' }, starter: '<label>Mobile <input type="tel" name="m"></label>', test: 'return same("\\u003clabel>Mobile \\u003cinput type=\\"tel\\" name=\\"m\\" pattern=\\"[6-9][0-9]{9}\\" required>\\u003c/label>");', solution: '<label>Mobile <input type="tel" name="m" pattern="[6-9][0-9]{9}" required></label>' } },
    { exercise: { task: { en: 'A coupon has three capital letters, a hyphen and two digits, e.g. `SUN-25`. Add the pattern and this example as placeholder.', hi: 'Coupon mein teen bade akshar, hyphen aur do digit, jaise `SUN-25`. Pattern aur ye example placeholder jodo.' }, starter: '<label>Coupon <input name="coupon"></label>', test: `return ck(["input[name=\\"coupon\\"][pattern][placeholder=\\"SUN-25\\"]",["js:((r) => r.test('SUN-25') && r.test('ABC-00') && !r.test('sun-25') && !r.test('SU-25') && !r.test('SUN25') && !r.test('SUN-255'))(new RegExp('^(?:' + doc.querySelector('input').getAttribute('pattern') + ')$'))","The pattern must accept SUN-25, but not sun-25, SUN25 or SUN-255.","Pattern SUN-25 le, par sun-25, SUN25 ya SUN-255 nahi."]]);`, solution: '<label>Coupon <input name="coupon" pattern="[A-Z]{3}-[0-9]{2}" placeholder="SUN-25"></label>' } },
    { exercise: { task: { en: 'Write a rule: fields that are wrong after typing (`input:user-invalid`) get a border `2px solid red`.', hi: 'Rule likho: likhne ke baad galat fields (`input:user-invalid`) ko border `2px solid red`.' }, starter: `<style>

</style>
<label>Mail <input type="email" name="mail" required></label>`, test: 'return same("\\u003cstyle>\\n  input:user-invalid { border: 2px solid red; }\\n\\u003c/style>\\n\\u003clabel>Mail \\u003cinput type=\\"email\\" name=\\"mail\\" required>\\u003c/label>");', solution: `<style>
  input:user-invalid { border: 2px solid red; }
</style>
<label>Mail <input type="email" name="mail" required></label>` } },
    { exercise: { task: { en: 'Mark needed fields with a red line on the left: `input:required` gets `border-left: 4px solid crimson`.', hi: 'Zaroori fields par left mein laal line: `input:required` ko `border-left: 4px solid crimson`.' }, starter: `<style>

</style>
<input name="a" required>
<input name="b">`, test: 'return same("\\u003cstyle>\\n  input:required { border-left: 4px solid crimson; }\\n\\u003c/style>\\n\\u003cinput name=\\"a\\" required>\\n\\u003cinput name=\\"b\\">");', solution: `<style>
  input:required { border-left: 4px solid crimson; }
</style>
<input name="a" required>
<input name="b">` } },
    { exercise: { task: { en: 'Write a pattern field `pan` (label around it: `PAN `) for five capital letters, four digits and one capital letter.', hi: 'Field `pan` likho (bahar label: `PAN `), pattern: paanch bade akshar, chaar digit, ek bada akshar.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["label input[name=\\"pan\\"][pattern]",["js:((r) => r.test('ABCDE1234F') && !r.test('ABCD1234F') && !r.test('abcde1234f') && !r.test('ABCDE12345'))(new RegExp('^(?:' + doc.querySelector('input').getAttribute('pattern') + ')$'))","The pattern must accept ABCDE1234F and nothing shorter or in small letters.","Pattern ABCDE1234F le, chhota ya small letters nahi."]]);`, solution: '<label>PAN <input name="pan" pattern="[A-Z]{5}[0-9]{4}[A-Z]"></label>' } },
    { exercise: { task: { en: 'Finish the script: the message is `Please choose an even number.` if the number is odd, otherwise empty.', hi: 'Script poora karo: number odd ho toh message `Please choose an even number.`, warna khaali.' }, starter: `<label>Even number <input type="number" id="n" value="2"></label>
<script>
  function check() {

  }
  n.oninput = check;
  check();
</script>`, test: `return ck([["js:($('#n').value = '7', $('#n').dispatchEvent(new Event('input')), $('#n').validationMessage === 'Please choose an even number.')","For 7 the message should be: Please choose an even number.","7 ke liye message ho: Please choose an even number."],["js:($('#n').value = '8', $('#n').dispatchEvent(new Event('input')), $('#n').validationMessage === '')","For 8 there should be no message.","8 ke liye koi message na ho."]]);`, solution: `<label>Even number <input type="number" id="n" value="2"></label>
<script>
  function check() {
    n.setCustomValidity(n.value % 2 === 0 ? '' : 'Please choose an even number.');
  }
  n.oninput = check;
  check();
</script>` } },
    { exercise: { task: { en: 'Search pages need no checks. Switch them off for the whole form.', hi: 'Search page ko check nahi chahiye. Poore form ke liye band karo.' }, starter: `<form action="/find">
  <label>Mail or name <input type="email" name="who"></label>
  <button>Find</button>
</form>`, test: 'return same("\\u003cform action=\\"/find\\" novalidate>\\n  \\u003clabel>Mail or name \\u003cinput type=\\"email\\" name=\\"who\\">\\u003c/label>\\n  \\u003cbutton>Find\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/find" novalidate>
  <label>Mail or name <input type="email" name="who"></label>
  <button>Find</button>
</form>` } },
  ],
};
