export default {
  id: 'registered-properties',
  title: { en: 'Variables with a type: @property', hi: 'Type wale variables: @property' },
  blocks: [
    { en: 'Normally the browser does not know what is in a variable: a colour? a number? With `@property` you tell it. Then it can check the value, give it a start value, and above all **animate** it. A gradient, for example, cannot be animated by itself, but an angle in it can.', hi: 'Normally browser nahi jaanta variable mein kya hai: rang? number? `@property` se batate ho. Tab wo value check kar sakta hai, shuru ki value de sakta hai, aur sabse badi baat **animate** kar sakta hai. Gradient khud animate nahi hota, par uska kon ho sakta hai.' },
    { title: { en: 'A gradient that turns', hi: 'Ghoomta hua gradient' }, code: `@property --turn {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

.ring {
  background: conic-gradient(from var(--turn), crimson, gold, crimson);
  animation: round 3s linear infinite;
}

@keyframes round { to { --turn: 360deg; } }`, html: `<style data-cs>
@layer base {
  .ring { width: 160px; height: 160px; display: grid; place-items: center; border-radius: 50%; color: white; }
}
</style>
<div class="ring">Loading</div>
<p class="big">Hello</p>` },
    { how: { en: `1. \`syntax\` says what kind of value it is: an angle.
2. \`inherits\` says whether children take it over.
3. \`initial-value\` is used as long as nobody sets another one.
4. The animation changes only the angle. Delete the \`@property\` part and run again: nothing turns any more.`, hi: `1. \`syntax\` batata hai kaisi value: kon.
2. \`inherits\`: bachche lein ya nahi.
3. \`initial-value\` tab tak, jab tak koi doosri na de.
4. Animation sirf kon badalta hai. \`@property\` hissa hatao aur phir chalao: kuch nahi ghoomta.` } },
    { exercise: { task: { en: 'Register `--size` as a length (`"<length>"`), not inherited, start value `20px`. The text of `.big` is as big as `--size`.', hi: '`--size` ko length (`"<length>"`) register karo, virasat nahi, shuru `20px`. `.big` ka text `--size` jitna.' }, html: `<style data-cs>
@layer base {
  .ring { width: 160px; height: 160px; display: grid; place-items: center; border-radius: 50%; color: white; }
}
</style>
<div class="ring">Loading</div>
<p class="big">Hello</p>`, starter: '', test: 'return sheet("@property --size {\\n  syntax: \\"\\u003clength>\\";\\n  inherits: false;\\n  initial-value: 20px;\\n}\\n.big {\\n  font-size: var(--size);\\n}");', solution: `@property --size {
  syntax: "<length>";
  inherits: false;
  initial-value: 20px;
}
.big {
  font-size: var(--size);
}` } },
    { exercise: { task: { en: 'Register `--tone` as a colour (`"<color>"`), inherited, start value `teal`, and use it as background of `.ring`.', hi: '`--tone` ko rang (`"<color>"`) register karo, virasat mein mile, shuru `teal`, aur `.ring` ka background banao.' }, html: `<style data-cs>
@layer base {
  .ring { width: 160px; height: 160px; display: grid; place-items: center; border-radius: 50%; color: white; }
}
</style>
<div class="ring">Loading</div>
<p class="big">Hello</p>`, starter: '', test: 'return sheet("@property --tone {\\n  syntax: \\"\\u003ccolor>\\";\\n  inherits: true;\\n  initial-value: teal;\\n}\\n.ring {\\n  background: var(--tone);\\n}");', solution: `@property --tone {
  syntax: "<color>";
  inherits: true;
  initial-value: teal;
}
.ring {
  background: var(--tone);
}` } },
    { exercise: { task: { en: 'Register `--amount` as a number, not inherited, start `0.5`, and use it as `opacity` of `.ring`.', hi: '`--amount` ko number register karo, virasat nahi, shuru `0.5`, aur `.ring` ki `opacity`.' }, html: `<style data-cs>
@layer base {
  .ring { width: 160px; height: 160px; display: grid; place-items: center; border-radius: 50%; color: white; }
}
</style>
<div class="ring">Loading</div>
<p class="big">Hello</p>`, starter: '', test: 'return sheet("@property --amount {\\n  syntax: \\"\\u003cnumber>\\";\\n  inherits: false;\\n  initial-value: 0.5;\\n}\\n.ring {\\n  opacity: var(--amount);\\n}");', solution: `@property --amount {
  syntax: "<number>";
  inherits: false;
  initial-value: 0.5;
}
.ring {
  opacity: var(--amount);
}` } },
    { quiz: [{ q: { en: 'Why can the angle in the example be animated?', hi: 'Example mein kon animate kyun hota hai?' }, options: [{ en: 'Because every variable can', hi: 'Kyunki har variable ho sakta hai' }, { en: 'Because the browser knows by `@property` that it is an angle', hi: 'Kyunki `@property` se browser jaanta hai ki ye kon hai' }, { en: 'Because of `infinite`', hi: '`infinite` ki wajah se' }], answer: 1, why: { en: 'Without a type a variable is only text for the browser, and text has no middle.', hi: 'Type ke bina variable browser ke liye sirf text hai, aur text ka beech nahi hota.' } }] },
  ],
};
