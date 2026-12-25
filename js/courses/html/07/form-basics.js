export default {
  id: 'form-basics',
  title: { en: 'Your first form', hi: 'Pehla form' },
  blocks: [
    { en: `A form collects what the visitor types: a login, a search, an order. The parts:

- \`<form>\` around everything
- \`<label>\` the text that says what to type
- \`<input>\` the field
- \`<button>\` to send it

Label and field belong together: the \`for\` of the label is the \`id\` of the field. A tap on the label then jumps into the field, and screen readers read it aloud.

Every field needs a \`name\`. Without a name its value is not sent.`, hi: `Form woh leta hai jo visitor likhta hai: login, search, order. Hisse:

- \`<form>\` sab ke bahar
- \`<label>\` batata hai kya likhna hai
- \`<input>\` field
- \`<button>\` bhejne ke liye

Label aur field saath hote hain: label ka \`for\` field ki \`id\` hai. Label par tap karne se field khulta hai, aur screen reader use padhta hai.

Har field ko \`name\` chahiye. Bina name ke value nahi bheji jaati.` },
    { title: { en: 'A small form', hi: 'Chhota form' }, code: `<form action="/order" method="post">
  <p>
    <label for="who">Your name</label><br>
    <input type="text" id="who" name="who">
  </p>
  <p>
    <label for="mail">Your mail</label><br>
    <input type="email" id="mail" name="mail">
  </p>
  <button type="submit">Send</button>
</form>` },
    { how: { en: `1. \`action\` is the address that gets the data, \`method\` says how.
2. \`for="who"\` and \`id="who"\` connect label and field. \`name="who"\` is the name under which the value is sent.
3. \`type="email"\` checks that there is an \`@\`, and phones show the right keyboard.
4. \`type="submit"\` sends the form.`, hi: `1. \`action\` woh address hai jise data milta hai, \`method\` batata hai kaise.
2. \`for="who"\` aur \`id="who"\` label aur field ko jodte hain. \`name="who"\` woh naam hai jisse value jaati hai.
3. \`type="email"\` \`@\` check karta hai, aur phone sahi keyboard dikhata hai.
4. \`type="submit"\` form bhejta hai.` } },
    { h: { en: 'GET or POST?', hi: 'GET ya POST?' } },
    { en: `- \`method="get"\`: the values stand in the address: \`/search?q=shoes&size=8\`. Good for a search, because you can save and share the address.
- \`method="post"\`: the values travel inside the request, not in the address. For logins, orders, long texts and files.

HTML can't store the data by itself. A **server** receives it (written in Python, PHP, Node …). Without your own server you can use a form service, or let JavaScript work with the values.`, hi: `- \`method="get"\`: values address mein hoti hain: \`/search?q=shoes&size=8\`. Search ke liye achha, kyunki address save aur share ho sakta hai.
- \`method="post"\`: values request ke andar jaati hain, address mein nahi. Login, order, lambe text aur files ke liye.

HTML khud data store nahi kar sakta. **Server** use leta hai (Python, PHP, Node …). Apna server na ho toh form service use karo, ya JavaScript se values use karo.` },
    { title: { en: 'See what would be sent', hi: 'Dekho kya bheja jaata' }, code: `<form id="f">
  <label for="dish">Dish</label> <input id="dish" name="dish" value="Pav bhaji">
  <label for="n">Plates</label> <input id="n" name="plates" type="number" value="2">
  <button>Order</button>
</form>
<p id="out"></p>
<script>
  f.onsubmit = (event) => {
    event.preventDefault();
    out.textContent = new URLSearchParams(new FormData(f)).toString();
  };
</script>` },
    { how: { en: `1. Press the button: you see \`dish=Pav+bhaji&plates=2\`. That is what travels to the server.
2. Pairs of name and value, joined with \`&\`. A space becomes \`+\`.
3. Take away a \`name\` and run again: this field is missing.`, hi: `1. Button dabao: \`dish=Pav+bhaji&plates=2\` dikhega. Yahi server tak jaata hai.
2. Name aur value ki jodiyan, \`&\` se judi. Space \`+\` ban jaata hai.
3. Koi \`name\` hatao aur phir run karo: woh field gayab.` } },
    { quiz: [{ q: { en: '? Which attribute connects a label with its field?', hi: 'Label ko field se kaunsa attribute jodta hai?' }, options: ['`name`', '`for`', '`href`', '`value`'], answer: 1, why: { en: '`for` holds the `id` of the field.', hi: '`for` mein field ki `id` hoti hai.' } }, { q: { en: '? A field has an `id` but no `name`. What happens on sending?', hi: 'Field mein `id` hai par `name` nahi. Bhejne par?' }, options: [{ en: 'Everything is fine', hi: 'Sab theek' }, { en: 'Its value is not sent', hi: 'Value nahi jaati' }, { en: 'The form shows an error', hi: 'Error aata hai' }, { en: 'The id is sent', hi: 'id jaati hai' }], answer: 1, why: { en: 'The server gets pairs of `name` and value.', hi: 'Server ko `name` aur value ki jodi milti hai.' } }, { q: { en: '? A password form should use …', hi: 'Password form mein kya use karein?' }, options: ['`get`', '`post`', { en: 'both', hi: 'dono' }, '`mail`'], answer: 1, why: { en: 'With `get` the password would stand in the address and in the history.', hi: '`get` mein password address aur history mein dikhta.' } }] },
    { exercise: { task: { en: 'Write a text field with the label `City`. The id and the name are `city`.', hi: 'Label `City` wala text field likho. id aur name `city`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel for=\\"city\\">City\\u003c/label>\\n\\u003cinput type=\\"text\\" id=\\"city\\" name=\\"city\\">");', solution: `<label for="city">City</label>
<input type="text" id="city" name="city">` } },
    { exercise: { task: { en: 'The label is not connected with the field. Repair it.', hi: 'Label field se juda nahi hai. Theek karo.' }, starter: `<label>Phone</label>
<input type="tel" id="phone" name="phone">`, test: 'return same("\\u003clabel for=\\"phone\\">Phone\\u003c/label>\\n\\u003cinput type=\\"tel\\" id=\\"phone\\" name=\\"phone\\">");', solution: `<label for="phone">Phone</label>
<input type="tel" id="phone" name="phone">` } },
    { exercise: { task: { en: 'The value of this field never arrives. Add what is missing (`street`).', hi: 'Is field ki value kabhi nahi pahunchti. Jo nahi hai jodo (`street`).' }, starter: `<label for="street">Street</label>
<input type="text" id="street">`, test: 'return same("\\u003clabel for=\\"street\\">Street\\u003c/label>\\n\\u003cinput type=\\"text\\" id=\\"street\\" name=\\"street\\">");', solution: `<label for="street">Street</label>
<input type="text" id="street" name="street">` } },
    { exercise: { task: { en: 'Write a search form: `action` `/search`, `method` `get`, a label `Search` for a field with the id and name `q` of the type `search`, and a submit button `Go`.', hi: 'Search form likho: `action` `/search`, `method` `get`, label `Search`, id aur name `q` wala `search` type field, aur submit button `Go`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/search\\" method=\\"get\\">\\n  \\u003clabel for=\\"q\\">Search\\u003c/label>\\n  \\u003cinput type=\\"search\\" id=\\"q\\" name=\\"q\\">\\n  \\u003cbutton type=\\"submit\\">Go\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/search" method="get">
  <label for="q">Search</label>
  <input type="search" id="q" name="q">
  <button type="submit">Go</button>
</form>` } },
    { exercise: { task: { en: 'A label can also go around the field; then `for` is not needed. Write the label `Age ` around a number field with the name `age`.', hi: 'Label field ke bahar bhi lipat sakta hai; tab `for` nahi chahiye. Label `Age ` number field (name `age`) ke bahar likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Age \\u003cinput type=\\"number\\" name=\\"age\\">\\u003c/label>");', solution: '<label>Age <input type="number" name="age"></label>' } },
    { exercise: { task: { en: 'Write a login form: `action` `/login`, `post`, a text field `user` with the label `User`, a password field `pass` with the label `Password`, a submit button `Log in`. Each label and field stand in their own paragraph.', hi: 'Login form likho: `action` `/login`, `post`, label `User` wala text field `user`, label `Password` wala password field `pass`, submit button `Log in`. Har label aur field apne paragraph mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/login\\" method=\\"post\\">\\n  \\u003cp>\\u003clabel for=\\"user\\">User\\u003c/label> \\u003cinput type=\\"text\\" id=\\"user\\" name=\\"user\\">\\u003c/p>\\n  \\u003cp>\\u003clabel for=\\"pass\\">Password\\u003c/label> \\u003cinput type=\\"password\\" id=\\"pass\\" name=\\"pass\\">\\u003c/p>\\n  \\u003cbutton type=\\"submit\\">Log in\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/login" method="post">
  <p><label for="user">User</label> <input type="text" id="user" name="user"></p>
  <p><label for="pass">Password</label> <input type="password" id="pass" name="pass"></p>
  <button type="submit">Log in</button>
</form>` } },
    { exercise: { task: { en: 'A login must not use `get`. Change the method.', hi: 'Login `get` se nahi hona chahiye. Method badlo.' }, starter: `<form action="/pin" method="get">
  <label for="pin">PIN</label>
  <input type="password" id="pin" name="pin">
  <button>Open</button>
</form>`, test: 'return same("\\u003cform action=\\"/pin\\" method=\\"post\\">\\n  \\u003clabel for=\\"pin\\">PIN\\u003c/label>\\n  \\u003cinput type=\\"password\\" id=\\"pin\\" name=\\"pin\\">\\n  \\u003cbutton>Open\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/pin" method="post">
  <label for="pin">PIN</label>
  <input type="password" id="pin" name="pin">
  <button>Open</button>
</form>` } },
  ],
};
