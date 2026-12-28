export default {
  id: 'js-form-validate',
  title: { en: 'Check forms: help instead of scolding', hi: 'Forms jaanchna: daantne ki jagah madad' },
  blocks: [
    { en: `The browser can check a lot by itself: \`required\`, \`type="email"\`, \`min\`, \`max\`, \`minlength\`, \`pattern\`. JavaScript asks for the result:

- \`field.checkValidity()\` / \`form.checkValidity()\`: true or false
- \`field.validity\`: why not? \`valueMissing\`, \`typeMismatch\`, \`tooShort\`, \`rangeOverflow\`, \`patternMismatch\` …
- \`field.setCustomValidity('The passwords differ')\`: your own reason; an empty text means "fine again"
- \`form.reportValidity()\`: shows the messages of the browser

Good manners: show the mistake **next to the field**, in simple words, with a way out. Not while somebody is still typing for the first time, but when the field is left (\`blur\`). Put the cursor into the first wrong field. Connect the message with \`aria-describedby\` and set \`aria-invalid\`.

And: the check in the browser is only comfort. **The server must check everything again**, because anybody can switch off your JavaScript.`, hi: `Browser bahut kuch khud jaanchta hai: \`required\`, \`type="email"\`, \`min\`, \`max\`, \`minlength\`, \`pattern\`. JavaScript result poochta hai:

- \`field.checkValidity()\` / \`form.checkValidity()\`: true ya false
- \`field.validity\`: kyun nahi? \`valueMissing\`, \`typeMismatch\`, \`tooShort\`, \`rangeOverflow\`, \`patternMismatch\` …
- \`field.setCustomValidity('The passwords differ')\`: apni wajah; khaali text matlab "ab theek"
- \`form.reportValidity()\`: browser ke messages dikhata hai

Achhe tareeke: galti **field ke paas**, simple shabdon mein, hal ke saath. Pehli baar likhte waqt nahi, field chhodne par (\`blur\`). Cursor pehle galat field mein. Message \`aria-describedby\` se jodo, \`aria-invalid\` lagao.

Aur: browser ki jaanch sirf suvidha hai. **Server ko sab phir jaanchna hai**, kyunki koi bhi tumhara JavaScript band kar sakta hai.` },
    { title: { en: 'Ask the browser', hi: 'Browser se poocho' }, code: `const mail = document.querySelector('#mail');
for (const text of ['', 'asha', 'asha@mail.in']) {
  mail.value = text;
  const v = mail.validity;
  console.log(JSON.stringify(text), v.valid, v.valueMissing ? 'missing' : v.typeMismatch ? 'no e-mail' : 'fine');
}`, html: `<style data-cs>
@layer base {
  form { display: grid; gap: 4px; max-width: 320px; padding: 20px; border-radius: 18px; background: #f3f0ff; }
  input { display: block; width: 100%; box-sizing: border-box; padding: 10px; border: 2px solid #c9bdf5; border-radius: 10px; font: inherit; }
  input[aria-invalid=true] { border-color: #d92c2c; }
  .err { min-height: 18px; margin: 0; color: #b42318; font-size: 14px; }
  button { padding: 12px; border: 0; border-radius: 12px; background: #5b34d9; color: white; font: inherit; }
  #ok { color: #14713a; font-weight: 700; }
}
</style>
<form id="signup" novalidate>
  <label>E-mail <input name="mail" id="mail" type="email" required></label><p class="err" id="mail-err"></p>
  <label>Password <input name="pw" id="pw" type="password" required minlength="8"></label><p class="err" id="pw-err"></p>
  <label>Again <input name="pw2" id="pw2" type="password" required></label><p class="err" id="pw2-err"></p>
  <button>Sign up</button>
</form>
<p id="ok"></p>` },
    { exercise: { task: { en: 'When `#mail` is left (`blur`), `#mail-err` shows `Please enter your e-mail` (empty), `This is no e-mail` (wrong) or nothing.', hi: '`#mail` chhodne par (`blur`) `#mail-err` mein `Please enter your e-mail` (khaali), `This is no e-mail` (galat) ya kuch nahi.' }, html: `<style data-cs>
@layer base {
  form { display: grid; gap: 4px; max-width: 320px; padding: 20px; border-radius: 18px; background: #f3f0ff; }
  input { display: block; width: 100%; box-sizing: border-box; padding: 10px; border: 2px solid #c9bdf5; border-radius: 10px; font: inherit; }
  input[aria-invalid=true] { border-color: #d92c2c; }
  .err { min-height: 18px; margin: 0; color: #b42318; font-size: 14px; }
  button { padding: 12px; border: 0; border-radius: 12px; background: #5b34d9; color: white; font: inherit; }
  #ok { color: #14713a; font-weight: 700; }
}
</style>
<form id="signup" novalidate>
  <label>E-mail <input name="mail" id="mail" type="email" required></label><p class="err" id="mail-err"></p>
  <label>Password <input name="pw" id="pw" type="password" required minlength="8"></label><p class="err" id="pw-err"></p>
  <label>Again <input name="pw2" id="pw2" type="password" required></label><p class="err" id="pw2-err"></p>
  <button>Sign up</button>
</form>
<p id="ok"></p>`, starter: '', solution: `const mail = document.querySelector('#mail');
mail.addEventListener('blur', () => {
  const { valueMissing, typeMismatch } = mail.validity;
  document.querySelector('#mail-err').textContent = valueMissing
    ? 'Please enter your e-mail'
    : typeMismatch
      ? 'This is no e-mail'
      : '';
});`, test: 'return jsx({"do":[["blur","#mail"],["see","#mail-err"],["type","#mail","asha"],["blur","#mail"],["see","#mail-err"],["type","#mail","a@b.in"],["blur","#mail"],["see","#mail-err"]]},["\\"Please enter your e-mail\\"","\\"This is no e-mail\\"","\\"\\""]);' } },
    { exercise: { task: { en: 'The whole form: at `submit` check all three fields. Messages: mail `E-mail is not right`, password `At least 8 signs`, again `The passwords differ`. Wrong fields get `aria-invalid="true"`, right ones `"false"`. All fine: `#ok` shows `Welcome!`.', hi: 'Poora form: `submit` par teeno fields. Messages: mail `E-mail is not right`, password `At least 8 signs`, again `The passwords differ`. Galat field `aria-invalid="true"`, sahi `"false"`. Sab theek: `#ok` mein `Welcome!`.' }, html: `<style data-cs>
@layer base {
  form { display: grid; gap: 4px; max-width: 320px; padding: 20px; border-radius: 18px; background: #f3f0ff; }
  input { display: block; width: 100%; box-sizing: border-box; padding: 10px; border: 2px solid #c9bdf5; border-radius: 10px; font: inherit; }
  input[aria-invalid=true] { border-color: #d92c2c; }
  .err { min-height: 18px; margin: 0; color: #b42318; font-size: 14px; }
  button { padding: 12px; border: 0; border-radius: 12px; background: #5b34d9; color: white; font: inherit; }
  #ok { color: #14713a; font-weight: 700; }
}
</style>
<form id="signup" novalidate>
  <label>E-mail <input name="mail" id="mail" type="email" required></label><p class="err" id="mail-err"></p>
  <label>Password <input name="pw" id="pw" type="password" required minlength="8"></label><p class="err" id="pw-err"></p>
  <label>Again <input name="pw2" id="pw2" type="password" required></label><p class="err" id="pw2-err"></p>
  <button>Sign up</button>
</form>
<p id="ok"></p>`, starter: '', solution: `const form = document.querySelector('#signup');
const { mail, pw, pw2 } = form.elements;
const rules = [
  [mail, () => mail.checkValidity(), 'E-mail is not right'],
  [pw, () => pw.value.length >= 8, 'At least 8 signs'],
  [
    pw2,
    () => pw2.value !== '' && pw2.value === pw.value,
    'The passwords differ',
  ],
];
form.addEventListener('submit', (event) => {
  event.preventDefault();
  let fine = true;
  for (const [field, test, message] of rules) {
    const ok = test();
    field.setAttribute('aria-invalid', String(!ok));
    document.querySelector(\`#\${field.id}-err\`).textContent = ok
      ? ''
      : message;
    if (!ok) fine = false;
  }
  document.querySelector('#ok').textContent = fine ? 'Welcome!' : '';
});`, test: `return jsx({"do":[["click","button"],["see",".err"],["type","#mail","a@b.in"],["type","#pw","secret123"],["type","#pw2","secret12"],["click","button"],["see",".err"],["x","[...document.querySelectorAll('input')].map((i) => i.getAttribute('aria-invalid'))"],["type","#pw2","secret123"],["click","button"],["see","#ok"]]},["[\\"E-mail is not right\\", \\"At least 8 signs\\", \\"The passwords differ\\"]","[\\"\\", \\"\\", \\"The passwords differ\\"]","[\\"false\\", \\"false\\", \\"true\\"]","\\"Welcome!\\""]);` } },
    { exercise: { task: { en: 'A strength meter: `strength(password)` gives 0 to 4 points (at least 8 signs, small **and** big letters, a digit, another sign).', hi: 'Strength meter: `strength(password)` 0 se 4 points (kam se kam 8 signs, chhote **aur** bade akshar, digit, koi aur sign).' }, html: `<style data-cs>
@layer base {
  form { display: grid; gap: 4px; max-width: 320px; padding: 20px; border-radius: 18px; background: #f3f0ff; }
  input { display: block; width: 100%; box-sizing: border-box; padding: 10px; border: 2px solid #c9bdf5; border-radius: 10px; font: inherit; }
  input[aria-invalid=true] { border-color: #d92c2c; }
  .err { min-height: 18px; margin: 0; color: #b42318; font-size: 14px; }
  button { padding: 12px; border: 0; border-radius: 12px; background: #5b34d9; color: white; font: inherit; }
  #ok { color: #14713a; font-weight: 700; }
}
</style>
<form id="signup" novalidate>
  <label>E-mail <input name="mail" id="mail" type="email" required></label><p class="err" id="mail-err"></p>
  <label>Password <input name="pw" id="pw" type="password" required minlength="8"></label><p class="err" id="pw-err"></p>
  <label>Again <input name="pw2" id="pw2" type="password" required></label><p class="err" id="pw2-err"></p>
  <button>Sign up</button>
</form>
<p id="ok"></p>`, starter: '', solution: `function strength(password) {
  return [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\\d/.test(password),
    /[^a-zA-Z\\d]/.test(password),
  ].filter(Boolean).length;
}`, test: `return jsx({"do":[["x","['', 'abcdefgh', 'Abcdefg1', 'Abc1!xyz'].map(strength)"]]},["[0, 1, 3, 4]"]);` } },
    { quiz: [{ q: { en: 'Your form checks everything in the browser. Does the server have to check, too?', hi: 'Form browser mein sab jaanchta hai. Server ko bhi jaanchna hai?' }, options: [{ en: 'No, once is enough', hi: 'Nahi, ek baar kaafi' }, { en: 'Yes, always', hi: 'Haan, hamesha' }, { en: 'Only for passwords', hi: 'Sirf passwords ke liye' }], answer: 1, why: { en: 'Anybody can send data to your server without using your page.', hi: 'Koi bhi tumhare page ke bina server ko data bhej sakta hai.' } }] },
  ],
};
