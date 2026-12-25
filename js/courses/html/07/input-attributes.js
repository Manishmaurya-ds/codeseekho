export default {
  id: 'input-attributes',
  title: { en: 'Attributes of fields and forms', hi: 'Fields aur form ke attributes' },
  blocks: [
    { en: `| Attribute | Effect |
|---|---|
| \`value\` | start value |
| \`placeholder\` | grey example text, disappears while typing |
| \`required\` | must be filled |
| \`readonly\` | can be read and is sent, but not changed |
| \`disabled\` | switched off and **not** sent |
| \`maxlength\`, \`minlength\` | number of characters |
| \`pattern\` | the text must match a pattern |
| \`size\` | visible width in characters |
| \`autofocus\` | the cursor is here at the start |
| \`autocomplete\` | the browser may fill it in: \`name\`, \`email\`, \`tel\`, \`one-time-code\`, \`off\` |
| \`inputmode\` | keyboard on phones: \`numeric\`, \`decimal\`, \`email\` |
| \`multiple\` | several files or mails |

On the \`<form>\`: \`action\`, \`method\`, \`target\`, \`autocomplete="off"\`, \`novalidate\` (no checks), \`enctype\`, \`name\`.

On a submit button: \`formaction\`, \`formmethod\`, \`formtarget\`, \`formnovalidate\` replace those of the form. And \`form="id"\` lets a field belong to a form although it stands outside.`, hi: `| Attribute | Asar |
|---|---|
| \`value\` | shuru ki value |
| \`placeholder\` | grey example text, likhte hi gayab |
| \`required\` | bharna zaroori |
| \`readonly\` | padh sakte hain, bheja jaata hai, par badal nahi sakte |
| \`disabled\` | band aur **nahi** bheja jaata |
| \`maxlength\`, \`minlength\` | kitne akshar |
| \`pattern\` | text pattern jaisa hona chahiye |
| \`size\` | aksharon mein dikhne wali chaudai |
| \`autofocus\` | shuru mein cursor yahan |
| \`autocomplete\` | browser khud bhar sakta hai: \`name\`, \`email\`, \`tel\`, \`one-time-code\`, \`off\` |
| \`inputmode\` | phone ka keyboard: \`numeric\`, \`decimal\`, \`email\` |
| \`multiple\` | kai files ya mails |

\`<form>\` par: \`action\`, \`method\`, \`target\`, \`autocomplete="off"\`, \`novalidate\` (check nahi), \`enctype\`, \`name\`.

Submit button par: \`formaction\`, \`formmethod\`, \`formtarget\`, \`formnovalidate\` form wale ko badal dete hain. Aur \`form="id"\` se field form ke bahar hokar bhi uska ho sakta hai.` },
    { title: { en: 'A field for a one-time password', hi: 'OTP ka field' }, code: `<form>
  <label>Phone <input type="tel" name="phone" value="98765 43210" readonly></label><br><br>
  <label>Code
    <input name="otp" inputmode="numeric" autocomplete="one-time-code"
           pattern="[0-9]{6}" maxlength="6" placeholder="6 digits" required>
  </label>
  <button>Check</button>
  <button formnovalidate formaction="/resend">Send again</button>
</form>` },
    { how: { en: `1. \`readonly\`: the number is shown but can't be changed.
2. \`inputmode="numeric"\` shows number keys, and \`autocomplete="one-time-code"\` lets the phone offer the code from the SMS.
3. \`pattern="[0-9]{6}"\`: exactly six digits.
4. The second button sends the form to another address without checking the code.`, hi: `1. \`readonly\`: number dikhta hai par badal nahi sakta.
2. \`inputmode="numeric"\` number keys dikhata hai, \`autocomplete="one-time-code"\` se phone SMS ka code khud deta hai.
3. \`pattern="[0-9]{6}"\`: bilkul chhah digit.
4. Doosra button form ko doosre address par bina check bhejta hai.` } },
    { warn: { en: 'A placeholder is not a label. It disappears as soon as somebody types, and then nobody knows what belongs there.', hi: 'Placeholder label nahi hai. Likhte hi gayab ho jaata hai, phir pata nahi chalta wahan kya aana tha.' } },
    { quiz: [{ q: { en: '? Which one is sent to the server: `readonly` or `disabled`?', hi: 'Server ko kaun jaata hai: `readonly` ya `disabled`?' }, options: ['`readonly`', '`disabled`', { en: 'Both', hi: 'Dono' }, { en: 'None', hi: 'Koi nahi' }], answer: 0, why: { en: 'A disabled field is ignored completely.', hi: 'Disabled field poori tarah chhod diya jaata hai.' } }, { q: { en: '? What does `pattern="[A-Z]{3}"` accept?', hi: '`pattern="[A-Z]{3}"` kya leta hai?' }, options: ['`abc`', '`ABC`', '`ABCD`', '`A1C`'], answer: 1, why: { en: 'Exactly three capital letters.', hi: 'Bilkul teen bade akshar.' } }] },
    { exercise: { task: { en: 'The name must be filled. Add the attribute.', hi: 'Name bharna zaroori ho. Attribute jodo.' }, starter: '<label>Name <input type="text" name="name"></label>', test: 'return same("\\u003clabel>Name \\u003cinput type=\\"text\\" name=\\"name\\" required>\\u003c/label>");', solution: '<label>Name <input type="text" name="name" required></label>' } },
    { exercise: { task: { en: 'Write a field `pin` (label around it: `PIN code `): text, number keys on phones, exactly six digits as pattern (`[0-9]{6}`), at most 6 characters.', hi: 'Field `pin` likho (bahar label: `PIN code `): text, phone par number keys, pattern mein bilkul chhah digit (`[0-9]{6}`), zyada se zyada 6 akshar.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>PIN code \\u003cinput type=\\"text\\" name=\\"pin\\" inputmode=\\"numeric\\" pattern=\\"[0-9]{6}\\" maxlength=\\"6\\">\\u003c/label>");', solution: '<label>PIN code <input type="text" name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6"></label>' } },
    { exercise: { task: { en: 'The placeholder is used as a label. Write a real label `Mail ` around the field and the placeholder `name@example.com`.', hi: 'Placeholder label ki jagah hai. Field ke bahar asli label `Mail ` aur placeholder `name@example.com` likho.' }, starter: '<input type="email" name="mail" placeholder="Mail">', test: 'return same("\\u003clabel>Mail \\u003cinput type=\\"email\\" name=\\"mail\\" placeholder=\\"name@example.com\\">\\u003c/label>");', solution: '<label>Mail <input type="email" name="mail" placeholder="name@example.com"></label>' } },
    { exercise: { task: { en: 'The country should be visible and sent, but not changed. Use the right attribute instead of `disabled`.', hi: 'Country dikhe aur bheja jaaye, par badle nahi. `disabled` ki jagah sahi attribute lagao.' }, starter: '<label>Country <input name="country" value="India" disabled></label>', test: 'return same("\\u003clabel>Country \\u003cinput name=\\"country\\" value=\\"India\\" readonly>\\u003c/label>");', solution: '<label>Country <input name="country" value="India" readonly></label>' } },
    { exercise: { task: { en: 'Let the browser help: the fields are for the full name (`name`), the mail (`email`) and the phone (`tel`). Set `autocomplete`.', hi: 'Browser ko madad karne do: fields poore naam (`name`), mail (`email`) aur phone (`tel`) ke hain. `autocomplete` lagao.' }, starter: `<label>Name <input name="n"></label>
<label>Mail <input type="email" name="m"></label>
<label>Phone <input type="tel" name="p"></label>`, test: 'return same("\\u003clabel>Name \\u003cinput name=\\"n\\" autocomplete=\\"name\\">\\u003c/label>\\n\\u003clabel>Mail \\u003cinput type=\\"email\\" name=\\"m\\" autocomplete=\\"email\\">\\u003c/label>\\n\\u003clabel>Phone \\u003cinput type=\\"tel\\" name=\\"p\\" autocomplete=\\"tel\\">\\u003c/label>");', solution: `<label>Name <input name="n" autocomplete="name"></label>
<label>Mail <input type="email" name="m" autocomplete="email"></label>
<label>Phone <input type="tel" name="p" autocomplete="tel"></label>` } },
    { exercise: { task: { en: 'The cursor should be in the search field when the page opens.', hi: 'Page khulte hi cursor search field mein ho.' }, starter: '<label>Search <input type="search" name="q"></label>', test: 'return same("\\u003clabel>Search \\u003cinput type=\\"search\\" name=\\"q\\" autofocus>\\u003c/label>");', solution: '<label>Search <input type="search" name="q" autofocus></label>' } },
    { exercise: { task: { en: 'The button stands outside the form. Connect it with `form`.', hi: 'Button form ke bahar hai. `form` se jodo.' }, starter: `<form id="f1" action="/save" method="post">
  <label>Title <input name="title"></label>
</form>
<button>Save</button>`, test: 'return same("\\u003cform id=\\"f1\\" action=\\"/save\\" method=\\"post\\">\\n  \\u003clabel>Title \\u003cinput name=\\"title\\">\\u003c/label>\\n\\u003c/form>\\n\\u003cbutton form=\\"f1\\">Save\\u003c/button>");', solution: `<form id="f1" action="/save" method="post">
  <label>Title <input name="title"></label>
</form>
<button form="f1">Save</button>` } },
    { exercise: { task: { en: 'Add a second button `Save as draft` that sends the same form to `/draft` without checks.', hi: 'Doosra button `Save as draft` jodo jo wahi form bina check `/draft` par bheje.' }, starter: `<form action="/publish" method="post">
  <label>Text <input name="text" required></label>
  <button>Publish</button>
</form>`, test: 'return same("\\u003cform action=\\"/publish\\" method=\\"post\\">\\n  \\u003clabel>Text \\u003cinput name=\\"text\\" required>\\u003c/label>\\n  \\u003cbutton>Publish\\u003c/button>\\n  \\u003cbutton formaction=\\"/draft\\" formnovalidate>Save as draft\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/publish" method="post">
  <label>Text <input name="text" required></label>
  <button>Publish</button>
  <button formaction="/draft" formnovalidate>Save as draft</button>
</form>` } },
    { exercise: { task: { en: 'A user name: 4 to 12 characters, needed, with the label `User name ` around the field `user`.', hi: 'User name: 4 se 12 akshar, zaroori, field `user` ke bahar label `User name `.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>User name \\u003cinput type=\\"text\\" name=\\"user\\" minlength=\\"4\\" maxlength=\\"12\\" required>\\u003c/label>");', solution: '<label>User name <input type="text" name="user" minlength="4" maxlength="12" required></label>' } },
  ],
};
