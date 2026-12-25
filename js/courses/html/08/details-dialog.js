export default {
  id: 'details-dialog',
  title: { en: 'details, dialog and popover', hi: 'details, dialog aur popover' },
  blocks: [
    { en: `Three elements open and close by themselves, with little or no JavaScript:

- \`<details>\` with \`<summary>\`: a part that unfolds. \`open\` shows it from the start. Several with the same \`name\` form an accordion: only one is open.
- \`<dialog>\`: a window over the page. \`showModal()\` opens it, a form with \`method="dialog"\` closes it.
- \`popover\`: a small box that opens over the page. A button with \`popovertarget="id"\` opens it. A click outside or Esc closes it.`, hi: `Teen elements khud khulte-band hote hain, kam ya bina JavaScript ke:

- \`<summary>\` wala \`<details>\`: khulne wala hissa. \`open\` se shuru se khula. Same \`name\` wale kai accordion bante hain: sirf ek khula.
- \`<dialog>\`: page ke upar window. \`showModal()\` kholta hai, \`method="dialog"\` wala form band karta hai.
- \`popover\`: page ke upar chhota box. \`popovertarget="id"\` wala button kholta hai. Bahar click ya Esc band karta hai.` },
    { title: { en: 'Questions that unfold', hi: 'Khulne wale sawaal' }, code: `<style>
  details { border-bottom: 1px solid #ddd; padding: 14px 0; }
  summary { font-weight: 600; cursor: pointer; }
</style>
<details name="faq" open>
  <summary>When do you open?</summary>
  <p>Every day at ten.</p>
</details>
<details name="faq">
  <summary>Do you deliver?</summary>
  <p>Yes, within five kilometres.</p>
</details>` },
    { how: { en: `1. \`summary\` is always visible, the rest unfolds.
2. Both have \`name="faq"\`, so opening one closes the other.
3. Perfect for FAQs: no script needed.`, hi: `1. \`summary\` hamesha dikhta hai, baaki khulta hai.
2. Dono ka \`name="faq"\`, isliye ek khulne par doosra band.
3. FAQ ke liye perfect: script nahi chahiye.` } },
    { title: { en: 'A window and a popover', hi: 'Window aur popover' }, code: `<style>
  dialog { border: 0; border-radius: 20px; padding: 28px; max-width: 300px; }
  dialog::backdrop { background: rgb(0 0 0 / 60%); backdrop-filter: blur(4px); }
  [popover] { border: 0; border-radius: 12px; padding: 14px 18px; box-shadow: 0 10px 40px rgb(0 0 0 / 25%); }
</style>
<button onclick="box.showModal()">Delete photo</button>
<dialog id="box">
  <h2>Really delete?</h2>
  <form method="dialog">
    <button value="no">Keep</button>
    <button value="yes">Delete</button>
  </form>
</dialog>

<button popovertarget="tip">What is this?</button>
<div id="tip" popover>Photos are kept for thirty days.</div>` },
    { how: { en: `1. \`box.showModal()\` opens the dialog and blocks the page behind it. \`::backdrop\` styles the dark layer.
2. Every button in a \`method="dialog"\` form closes the window. \`box.returnValue\` then tells which one it was.
3. The popover needs no script at all: \`popovertarget\` holds its id.`, hi: `1. \`box.showModal()\` dialog kholta hai aur peeche ka page rok deta hai. \`::backdrop\` kaali parat ko style deta hai.
2. \`method="dialog"\` form ka har button window band karta hai. \`box.returnValue\` batata hai kaunsa tha.
3. Popover ko script nahi chahiye: \`popovertarget\` mein uski id.` } },
    { quiz: [{ q: { en: '? Which element holds the always visible line of `<details>`?', hi: '`<details>` ki hamesha dikhne wali line kaunsa element hai?' }, options: ['`<legend>`', '`<summary>`', '`<caption>`', '`<title>`'], answer: 1, why: { en: '`legend` belongs to `fieldset`, `caption` to `table`.', hi: '`legend` `fieldset` ka, `caption` `table` ka.' } }, { q: { en: '? What closes a popover? Choose all.', hi: 'Popover kaise band hota hai? Sab chuno.' }, options: [{ en: 'A click outside', hi: 'Bahar click' }, { en: 'The Esc key', hi: 'Esc key' }, { en: 'Only a script', hi: 'Sirf script' }, { en: 'Its button again', hi: 'Uska button phir se' }], answer: [0, 1, 3], why: { en: 'That is why popovers are so practical.', hi: 'Isliye popover itna kaam ka hai.' } }] },
    { exercise: { task: { en: 'Write a `details` with the summary `Ingredients` and the paragraph `Rice, milk, sugar`.', hi: '`details` likho: summary `Ingredients`, paragraph `Rice, milk, sugar`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdetails>\\n  \\u003csummary>Ingredients\\u003c/summary>\\n  \\u003cp>Rice, milk, sugar\\u003c/p>\\n\\u003c/details>");', solution: `<details>
  <summary>Ingredients</summary>
  <p>Rice, milk, sugar</p>
</details>` } },
    { exercise: { task: { en: 'Show the answer from the start.', hi: 'Jawab shuru se dikhao.' }, starter: `<details>
  <summary>Entry fee</summary>
  <p>Free for everybody</p>
</details>`, test: 'return same("\\u003cdetails open>\\n  \\u003csummary>Entry fee\\u003c/summary>\\n  \\u003cp>Free for everybody\\u003c/p>\\n\\u003c/details>");', solution: `<details open>
  <summary>Entry fee</summary>
  <p>Free for everybody</p>
</details>` } },
    { exercise: { task: { en: 'Make an accordion: only one of the two may be open. The common name is `rules`.', hi: 'Accordion banao: do mein se ek hi khule. Common name `rules`.' }, starter: `<details><summary>Rule 1</summary><p>Be on time.</p></details>
<details><summary>Rule 2</summary><p>Be kind.</p></details>`, test: 'return same("\\u003cdetails name=\\"rules\\">\\u003csummary>Rule 1\\u003c/summary>\\u003cp>Be on time.\\u003c/p>\\u003c/details>\\n\\u003cdetails name=\\"rules\\">\\u003csummary>Rule 2\\u003c/summary>\\u003cp>Be kind.\\u003c/p>\\u003c/details>");', solution: `<details name="rules"><summary>Rule 1</summary><p>Be on time.</p></details>
<details name="rules"><summary>Rule 2</summary><p>Be kind.</p></details>` } },
    { exercise: { task: { en: 'Write a button `Size guide` that opens a popover `div` with the id `guide` and the text `M fits 38 to 40`.', hi: 'Button `Size guide` likho jo id `guide` wala popover `div` khole, text `M fits 38 to 40`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton popovertarget=\\"guide\\">Size guide\\u003c/button>\\n\\u003cdiv id=\\"guide\\" popover>M fits 38 to 40\\u003c/div>");', solution: `<button popovertarget="guide">Size guide</button>
<div id="guide" popover>M fits 38 to 40</div>` } },
    { exercise: { task: { en: 'Write a dialog with the id `hello`: `h2` `Welcome` and a form that closes it with the button `OK`. A button `Open` outside opens it as a modal window.', hi: 'id `hello` wala dialog: `h2` `Welcome` aur form jo button `OK` se band kare. Bahar ka button `Open` use modal window ki tarah khole.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["dialog#hello h2=Welcome","dialog#hello form[method=\\"dialog\\"] button=OK",["js:([...$$('button')].find((b) => b.textContent.trim() === 'Open').click(), $('#hello').open && $('#hello').matches(':modal'))","The button Open should open the dialog with showModal().","Button Open showModal() se dialog khole."]]);`, solution: `<button onclick="hello.showModal()">Open</button>
<dialog id="hello">
  <h2>Welcome</h2>
  <form method="dialog"><button>OK</button></form>
</dialog>` } },
    { exercise: { task: { en: 'Darken the page behind the dialog: `dialog::backdrop` has the background `rgb(0 0 0 / 70%)`.', hi: 'Dialog ke peeche page dark karo: `dialog::backdrop` background `rgb(0 0 0 / 70%)`.' }, starter: `<style>

</style>
<dialog id="d">Hi</dialog>`, test: 'return same("\\u003cstyle>\\n  dialog::backdrop { background: rgb(0 0 0 / 70%); }\\n\\u003c/style>\\n\\u003cdialog id=\\"d\\">Hi\\u003c/dialog>");', solution: `<style>
  dialog::backdrop { background: rgb(0 0 0 / 70%); }
</style>
<dialog id="d">Hi</dialog>` } },
    { exercise: { task: { en: 'Change the triangle of the summary to nothing: `summary` gets `list-style: none`. An open `details` (`details[open]`) has the background `#fff7e0`.', hi: 'Summary ka triangle hatao: `summary` ko `list-style: none`. Khula `details` (`details[open]`) background `#fff7e0`.' }, starter: `<style>

</style>
<details open><summary>Tea</summary><p>₹15</p></details>`, test: 'return same("\\u003cstyle>\\n  summary { list-style: none; }\\n  details[open] { background: #fff7e0; }\\n\\u003c/style>\\n\\u003cdetails open>\\u003csummary>Tea\\u003c/summary>\\u003cp>₹15\\u003c/p>\\u003c/details>");', solution: `<style>
  summary { list-style: none; }
  details[open] { background: #fff7e0; }
</style>
<details open><summary>Tea</summary><p>₹15</p></details>` } },
  ],
};
