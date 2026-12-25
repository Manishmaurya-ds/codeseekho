export default {
  id: 'form-state-selectors',
  title: { en: 'Fields that are right, wrong, ticked, off', hi: 'Field: sahi, galat, tick, band' },
  blocks: [
    { en: 'Form fields know their own state. CSS can look at it, without a single line of JavaScript.', hi: 'Form fields apni haalat jaante hain. CSS use dekh sakta hai, JavaScript ki ek line ke bina.' },
    { title: { en: 'Four selectors, four colours', hi: 'Chaar selector, chaar rang' }, code: `input:invalid {
  color: crimson;
}
input:valid {
  background: gold;
}
input:required {
  outline: 3px solid teal;
}
input:optional {
  letter-spacing: 3px;
}`, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>` },
    { en: `| Selector | It chooses |
|---|---|
| \`input:invalid\` | fields whose content is wrong |
| \`input:valid\` | fields whose content is fine |
| \`input:required\` | fields that must be filled |
| \`input:optional\` | fields that may stay empty |
| \`input:disabled\` | the field that is switched off |
| \`input:enabled\` | all fields that are not switched off |
| \`input:checked\` | what is ticked |
| \`input:read-only\` | what can only be read, not changed |
| \`input:read-write\` | fields in which people can type |
| \`input:in-range\` | a number between \`min\` and \`max\` |
| \`input:out-of-range\` | a number that is too small or too big |
| \`input:placeholder-shown\` | a field that still shows its grey hint |
| \`input:indeterminate\` | radio buttons as long as none of their group is chosen |
| \`button:default\` | the button that is used when somebody presses Enter |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`input:invalid\` | fields jinka content galat hai |
| \`input:valid\` | fields jinka content theek hai |
| \`input:required\` | fields jo bharna zaroori hai |
| \`input:optional\` | fields jo khaali reh sakti hain |
| \`input:disabled\` | band field |
| \`input:enabled\` | saari fields jo band nahi |
| \`input:checked\` | jo tick hai |
| \`input:read-only\` | jo sirf padha ja sakta hai |
| \`input:read-write\` | fields jinme log type kar sakte hain |
| \`input:in-range\` | number jo \`min\` aur \`max\` ke beech |
| \`input:out-of-range\` | number jo bahut chhota ya bada |
| \`input:placeholder-shown\` | field jisme abhi grey hint dikh raha hai |
| \`input:indeterminate\` | radio, jab tak group mein koi na chuna ho |
| \`button:default\` | button jo Enter dabane par chalta hai |` },
    { quiz: [{ q: { en: 'Whom does `input:disabled` choose?', hi: '`input:disabled` kise chunta hai?' }, options: [{ en: 'What can only be read, not changed', hi: 'Jo sirf padha ja sakta hai' }, { en: 'The field that is switched off', hi: 'Band field' }, { en: 'All fields that are not switched off', hi: 'Saari fields jo band nahi' }, { en: 'What is ticked', hi: 'Jo tick hai' }], answer: 1, why: { en: '`input:disabled`: the field that is switched off.', hi: '`input:disabled`: band field.' } }, { q: { en: 'Which selector chooses this: a field that still shows its grey hint?', hi: 'Kaunsa selector ye chunta hai: field jisme abhi grey hint dikh raha hai?' }, options: ['input:invalid', 'input:placeholder-shown', 'input:indeterminate', 'button:default'], answer: 1, why: { en: '`input:placeholder-shown` is the one. A field that still shows its grey hint.', hi: '`input:placeholder-shown` sahi hai. Field jisme abhi grey hint dikh raha hai.' } }] },
    { exercise: { task: { en: 'Give `background: palegreen` to **fields whose content is wrong**. All others stay as they are.', hi: '**Fields jinka content galat hai**: sirf inhe `background: palegreen` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:invalid {\\n  background: palegreen;\\n}") && ck(["loose",["src:/:invalid/","This time use :invalid","Is baar :invalid use karo"]]);', solution: `input:invalid {
  background: palegreen;
}` } },
    { exercise: { task: { en: 'Give `outline: 2px dashed crimson` to **fields whose content is fine**. All others stay as they are.', hi: '**Fields jinka content theek hai**: sirf inhe `outline: 2px dashed crimson` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:valid {\\n  outline: 2px dashed crimson;\\n}") && ck(["loose",["src:/:valid/","This time use :valid","Is baar :valid use karo"]]);', solution: `input:valid {
  outline: 2px dashed crimson;
}` } },
    { exercise: { task: { en: 'Give `color: seagreen` to **fields that must be filled**. All others stay as they are.', hi: '**Fields jo bharna zaroori hai**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:required {\\n  color: seagreen;\\n}") && ck(["loose",["src:/:required/","This time use :required","Is baar :required use karo"]]);', solution: `input:required {
  color: seagreen;
}` } },
    { exercise: { task: { en: 'Give `background: pink` to **fields that may stay empty**. All others stay as they are.', hi: '**Fields jo khaali reh sakti hain**: sirf inhe `background: pink` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:optional {\\n  background: pink;\\n}") && ck(["loose",["src:/:optional/","This time use :optional","Is baar :optional use karo"]]);', solution: `input:optional {
  background: pink;
}` } },
    { exercise: { task: { en: 'Give `letter-spacing: 3px` to **the field that is switched off**. All others stay as they are.', hi: '**Band field**: sirf inhe `letter-spacing: 3px` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:disabled {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/:disabled/","This time use :disabled","Is baar :disabled use karo"]]);', solution: `input:disabled {
  letter-spacing: 3px;
}` } },
    { exercise: { task: { en: 'Give `background: lavender` to **all fields that are not switched off**. All others stay as they are.', hi: '**Saari fields jo band nahi**: sirf inhe `background: lavender` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:enabled {\\n  background: lavender;\\n}") && ck(["loose",["src:/:enabled/","This time use :enabled","Is baar :enabled use karo"]]);', solution: `input:enabled {
  background: lavender;
}` } },
    { exercise: { task: { en: 'Give `color: crimson` to **what is ticked**. All others stay as they are.', hi: '**Jo tick hai**: sirf inhe `color: crimson` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:checked {\\n  color: crimson;\\n}") && ck(["loose",["src:/:checked/","This time use :checked","Is baar :checked use karo"]]);', solution: `input:checked {
  color: crimson;
}` } },
    { exercise: { task: { en: 'Give `background: gold` to **what can only be read, not changed**. All others stay as they are.', hi: '**Jo sirf padha ja sakta hai**: sirf inhe `background: gold` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:read-only {\\n  background: gold;\\n}") && ck(["loose",["src:/:read-only/","This time use :read-only","Is baar :read-only use karo"]]);', solution: `input:read-only {
  background: gold;
}`, hint: { en: 'The pattern is `input:read-…`', hi: 'Pattern: `input:read-…`' } } },
    { exercise: { task: { en: 'Give `outline: 3px solid teal` to **fields in which people can type**. All others stay as they are.', hi: '**Fields jinme log type kar sakte hain**: sirf inhe `outline: 3px solid teal` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:read-write {\\n  outline: 3px solid teal;\\n}") && ck(["loose",["src:/:read-write/","This time use :read-write","Is baar :read-write use karo"]]);', solution: `input:read-write {
  outline: 3px solid teal;
}`, hint: { en: 'The pattern is `input:read-…`', hi: 'Pattern: `input:read-…`' } } },
    { exercise: { task: { en: 'Give `background: lightblue` to **a number between `min` and `max`**. All others stay as they are.', hi: '**Number jo `min` aur `max` ke beech**: sirf inhe `background: lightblue` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:in-range {\\n  background: lightblue;\\n}") && ck(["loose",["src:/:in-range/","This time use :in-range","Is baar :in-range use karo"]]);', solution: `input:in-range {
  background: lightblue;
}`, hint: { en: 'The pattern is `input:in-…`', hi: 'Pattern: `input:in-…`' } } },
    { exercise: { task: { en: 'Give `color: royalblue` to **a number that is too small or too big**. All others stay as they are.', hi: '**Number jo bahut chhota ya bada**: sirf inhe `color: royalblue` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:out-of-range {\\n  color: royalblue;\\n}") && ck(["loose",["src:/:out-of-range/","This time use :out-of-range","Is baar :out-of-range use karo"]]);', solution: `input:out-of-range {
  color: royalblue;
}`, hint: { en: 'The pattern is `input:out-of-…`', hi: 'Pattern: `input:out-of-…`' } } },
    { exercise: { task: { en: 'Give `text-decoration: underline` to **a field that still shows its grey hint**. All others stay as they are.', hi: '**Field jisme abhi grey hint dikh raha hai**: sirf inhe `text-decoration: underline` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:placeholder-shown {\\n  text-decoration: underline;\\n}") && ck(["loose",["src:/:placeholder-shown/","This time use :placeholder-shown","Is baar :placeholder-shown use karo"]]);', solution: `input:placeholder-shown {
  text-decoration: underline;
}`, hint: { en: 'The pattern is `input:placeholder-…`', hi: 'Pattern: `input:placeholder-…`' } } },
    { exercise: { task: { en: 'Give `background: palegreen` to **radio buttons as long as none of their group is chosen**. All others stay as they are.', hi: '**Radio, jab tak group mein koi na chuna ho**: sirf inhe `background: palegreen` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:indeterminate {\\n  background: palegreen;\\n}") && ck(["loose",["src:/:indeterminate/","This time use :indeterminate","Is baar :indeterminate use karo"]]);', solution: `input:indeterminate {
  background: palegreen;
}`, hint: { en: 'The pattern is `input:…`', hi: 'Pattern: `input:…`' } } },
    { exercise: { task: { en: 'Give `outline: 2px dashed crimson` to **the button that is used when somebody presses Enter**. All others stay as they are.', hi: '**Button jo Enter dabane par chalta hai**: sirf inhe `outline: 2px dashed crimson` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("button:default {\\n  outline: 2px dashed crimson;\\n}") && ck(["loose",["src:/:default/","This time use :default","Is baar :default use karo"]]);', solution: `button:default {
  outline: 2px dashed crimson;
}`, hint: { en: 'The pattern is `button:…`', hi: 'Pattern: `button:…`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `color: seagreen` to **the field that is switched off**. All others stay as they are.', hi: '**Khaali jagah bharo.** **Band field**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: `input:___ {
  color: seagreen;
}`, test: 'return sheet("input:disabled {\\n  color: seagreen;\\n}") && ck(["loose",["src:/:disabled/","This time use :disabled","Is baar :disabled use karo"]]);', solution: `input:disabled {
  color: seagreen;
}` } },
    { exercise: { task: { en: `**Two rules.**

- \`background: pink\` for a field that still shows its grey hint
- \`letter-spacing: 3px\` for fields in which people can type`, hi: `**Do rules.**

- Field jisme abhi grey hint dikh raha hai: \`background: pink\`
- Fields jinme log type kar sakte hain: \`letter-spacing: 3px\`` }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:placeholder-shown {\\n  background: pink;\\n}\\ninput:read-write {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/:placeholder-shown/","This time use :placeholder-shown","Is baar :placeholder-shown use karo"],["src:/:read-write/","This time use :read-write","Is baar :read-write use karo"]]);', solution: `input:placeholder-shown {
  background: pink;
}
input:read-write {
  letter-spacing: 3px;
}` } },
    { tip: { en: '`:invalid` is rude: it shouts before anybody has typed. Better: `:user-invalid`, it waits until the person has left the field.', hi: '`:invalid` badtameez hai: type karne se pehle hi chillata hai. Behtar: `:user-invalid`, wo field chhodne tak rukta hai.' } },
    { exercise: { task: { en: 'A field that somebody has filled wrongly (`:user-invalid`) gets `border-color: crimson`, a right one (`:user-valid`) gets `border-color: seagreen`.', hi: 'Galat bhari field (`:user-invalid`) ko `border-color: crimson`, sahi (`:user-valid`) ko `border-color: seagreen`.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:user-invalid {\\n  border-color: crimson;\\n}\\ninput:user-valid {\\n  border-color: seagreen;\\n}");', solution: `input:user-invalid {
  border-color: crimson;
}
input:user-valid {
  border-color: seagreen;
}` } },
    { exercise: { task: { en: 'A field that the browser has filled in by itself (`:autofill`) gets a green ring: `outline: 2px solid seagreen`.', hi: 'Browser ne khud bhari field (`:autofill`) ko hari ring: `outline: 2px solid seagreen`.' }, html: `<form>
  <p><input class="mail" type="email" value="not a mail"></p>
  <p><input class="name" value="Asha" required></p>
  <p><input class="age" type="number" min="18" max="99" value="12"></p>
  <p><input class="town" placeholder="Your town"></p>
  <p><input class="code" value="K-17" readonly></p>
  <p><input class="off" value="Closed" disabled></p>
  <p><input type="checkbox" class="yes" checked> <input type="checkbox" class="no"></p>
  <p><input type="radio" name="r"> <input type="radio" name="r"></p>
  <button>Send</button>
</form>`, starter: '', test: 'return sheet("input:autofill {\\n  outline: 2px solid seagreen;\\n}");', solution: `input:autofill {
  outline: 2px solid seagreen;
}` } },
  ],
};
