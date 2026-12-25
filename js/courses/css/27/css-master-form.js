export default {
  id: 'css-master-form',
  title: { en: 'Master: Fields', hi: 'Master: Fields' },
  blocks: [
    { en: 'First `font: inherit` and `width: 100%` with `box-sizing: border-box`. A clear focus, `accent-color` for ticks, `:user-invalid` for mistakes that the visitor has really made.', hi: 'Pehle `font: inherit` aur `width: 100%`, `box-sizing: border-box`. Saaf focus, tick ke liye `accent-color`, `:user-invalid` un galtiyon ke liye jo visitor ne sach mein ki.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.f {
  display: grid;
  gap: 15px;
  max-width: 405px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 2px solid #0f7f69;
  border-radius: 0px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #cdeee2;
  outline-offset: 0px;
}
.tick input {
  width: 21px;
  height: 21px;
  accent-color: #0f7f69;
}
.f button {
  padding: 14px;
  border: 0;
  border-radius: 0px;
  background: #0f7f69;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Omar">
  </label>
  <label class="tick">
    <input type="checkbox" checked> 9 meals</label>
    <button>Get the app</button>
  </form>` },
    { how: { en: `- **\`.f\`**: a grid, \`15px\` between them, at most \`405px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`12px 14px\` air inside, border \`2px solid #0f7f69\`, corners \`0px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 4px solid #cdeee2\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`21px\` wide, \`21px\` high, colour of the tick \`#0f7f69\`
- **\`.f button\`**: \`14px\` air inside, no border, corners \`0px\`, ground \`#0f7f69\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `- **\`.f\`**: ek grid, beech mein \`15px\`, zyada se zyada \`405px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`12px 14px\` hawa, border \`2px solid #0f7f69\`, kone \`0px\`, page ka font
- **\`.f input:focus\`**: \`outline: 4px solid #cdeee2\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`21px\` chauda, \`21px\` ooncha, tick ka rang \`#0f7f69\`
- **\`.f button\`**: andar \`14px\` hawa, bina border, kone \`0px\`, zameen \`#0f7f69\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.f\`**: a grid, \`12px\` between them, at most \`300px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`11px 14px\` air inside, border \`1px solid #2459d6\`, corners \`12px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 3px solid #d5e3ff\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`18px\` wide, \`18px\` high, colour of the tick \`#2459d6\`
- **\`.f button\`**: \`13px\` air inside, no border, corners \`12px\`, ground \`#2459d6\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.f\`**: ek grid, beech mein \`12px\`, zyada se zyada \`300px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`11px 14px\` hawa, border \`1px solid #2459d6\`, kone \`12px\`, page ka font
- **\`.f input:focus\`**: \`outline: 3px solid #d5e3ff\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`18px\` chauda, \`18px\` ooncha, tick ka rang \`#2459d6\`
- **\`.f button\`**: andar \`13px\` hawa, bina border, kone \`12px\`, zameen \`#2459d6\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Asha">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Rule 1</label>
    <button>Send a bug</button>
  </form>`, starter: `.f {
  display: grid;
  ___: 12px;
  max-width: 300px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 1px solid #2459d6;
  border-radius: ___;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #d5e3ff;
  outline-offset: 0px;
}
.tick input {
  width: 18px;
  height: 18px;
  accent-color: #2459d6;
}
.f button {
  ___: 13px;
  border: 0;
  border-radius: 12px;
  background: #2459d6;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 12px;\\n  max-width: 300px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 11px 14px;\\n  border: 1px solid #2459d6;\\n  border-radius: 12px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #d5e3ff;\\n  outline-offset: 0px;\\n}\\n.tick input {\\n  width: 18px;\\n  height: 18px;\\n  accent-color: #2459d6;\\n}\\n.f button {\\n  padding: 13px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #2459d6;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 12px;
  max-width: 300px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 1px solid #2459d6;
  border-radius: 12px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #d5e3ff;
  outline-offset: 0px;
}
.tick input {
  width: 18px;
  height: 18px;
  accent-color: #2459d6;
}
.f button {
  padding: 13px;
  border: 0;
  border-radius: 12px;
  background: #2459d6;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.f\`**: a grid, \`13px\` between them, at most \`305px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`12px 14px\` air inside, border \`2px solid #e8b04b\`, corners \`0px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 4px solid #24262d\`, \`outline-offset: 1px\`
- **\`.tick input\`**: \`19px\` wide, \`19px\` high, colour of the tick \`#e8b04b\`
- **\`.f button\`**: \`14px\` air inside, no border, corners \`0px\`, ground \`#e8b04b\`, letters \`#1a1303\`, font \`700 16px system-ui, sans-serif\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.f\`**: ek grid, beech mein \`13px\`, zyada se zyada \`305px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`12px 14px\` hawa, border \`2px solid #e8b04b\`, kone \`0px\`, page ka font
- **\`.f input:focus\`**: \`outline: 4px solid #24262d\`, \`outline-offset: 1px\`
- **\`.tick input\`**: \`19px\` chauda, \`19px\` ooncha, tick ka rang \`#e8b04b\`
- **\`.f button\`**: andar \`14px\` hawa, bina border, kone \`0px\`, zameen \`#e8b04b\`, akshar \`#1a1303\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Omar">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Light</label>
    <button>See how it works</button>
  </form>`, starter: `.f {
  display: grid;
  gap: 13px;
  max-width: 305px;
}
.f input:not([type]) {
  width: ___;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 2px solid #e8b04b;
  border-radius: 0px;
  font: inherit;
}
.f input:focus {
  ___: 4px solid #24262d;
  outline-offset: 1px;
}
.tick input {
  width: 19px;
  height: 19px;
  accent-color: #e8b04b;
}
.f button {
  padding: 14px;
  border: 0;
  border-radius: ___;
  background: #e8b04b;
  color: #1a1303;
  font: 700 16px system-ui, sans-serif;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 13px;\\n  max-width: 305px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 12px 14px;\\n  border: 2px solid #e8b04b;\\n  border-radius: 0px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #24262d;\\n  outline-offset: 1px;\\n}\\n.tick input {\\n  width: 19px;\\n  height: 19px;\\n  accent-color: #e8b04b;\\n}\\n.f button {\\n  padding: 14px;\\n  border: 0;\\n  border-radius: 0px;\\n  background: #e8b04b;\\n  color: #1a1303;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 13px;
  max-width: 305px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 2px solid #e8b04b;
  border-radius: 0px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #24262d;
  outline-offset: 1px;
}
.tick input {
  width: 19px;
  height: 19px;
  accent-color: #e8b04b;
}
.f button {
  padding: 14px;
  border: 0;
  border-radius: 0px;
  background: #e8b04b;
  color: #1a1303;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.f\`**: a grid, \`14px\` between them, at most \`310px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`13px 14px\` air inside, border \`1px solid #2459d6\`, ends round like a pill (\`99px\`), the font of the page
- **\`.f input:focus\`**: \`outline: 3px solid #d5e3ff\`, \`outline-offset: 2px\`
- **\`.tick input\`**: \`20px\` wide, \`20px\` high, colour of the tick \`#2459d6\`
- **\`.f button\`**: \`15px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#2459d6\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.f\`**: ek grid, beech mein \`14px\`, zyada se zyada \`310px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`13px 14px\` hawa, border \`1px solid #2459d6\`, dono sire capsule jaise gol (\`99px\`), page ka font
- **\`.f input:focus\`**: \`outline: 3px solid #d5e3ff\`, \`outline-offset: 2px\`
- **\`.tick input\`**: \`20px\` chauda, \`20px\` ooncha, tick ka rang \`#2459d6\`
- **\`.f button\`**: andar \`15px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#2459d6\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Leela">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Live</label>
    <button>Take a seat</button>
  </form>`, starter: `.f {
  display: grid;
  gap: 14px;
  max-width: 310px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  ___: 13px 14px;
  border: 1px solid #2459d6;
  border-radius: 99px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #d5e3ff;
  outline-offset: 2px;
}
.tick input {
  width: ___;
  height: 20px;
  accent-color: #2459d6;
}
.f button {
  padding: 15px;
  border: 0;
  border-radius: 99px;
  background: #2459d6;
  ___: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 14px;\\n  max-width: 310px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 13px 14px;\\n  border: 1px solid #2459d6;\\n  border-radius: 99px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #d5e3ff;\\n  outline-offset: 2px;\\n}\\n.tick input {\\n  width: 20px;\\n  height: 20px;\\n  accent-color: #2459d6;\\n}\\n.f button {\\n  padding: 15px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #2459d6;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 14px;
  max-width: 310px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 14px;
  border: 1px solid #2459d6;
  border-radius: 99px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #d5e3ff;
  outline-offset: 2px;
}
.tick input {
  width: 20px;
  height: 20px;
  accent-color: #2459d6;
}
.f button {
  padding: 15px;
  border: 0;
  border-radius: 99px;
  background: #2459d6;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.f\`**: a grid, \`15px\` between them, at most \`315px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`14px 14px\` air inside, border \`2px solid #0f7ea8\`, corners \`8px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 4px solid #cfe7f2\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`21px\` wide, \`21px\` high, colour of the tick \`#0f7ea8\`
- **\`.f button\`**: \`16px\` air inside, no border, corners \`8px\`, ground \`#0f7ea8\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.f\`**: ek grid, beech mein \`15px\`, zyada se zyada \`315px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`14px 14px\` hawa, border \`2px solid #0f7ea8\`, kone \`8px\`, page ka font
- **\`.f input:focus\`**: \`outline: 4px solid #cfe7f2\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`21px\` chauda, \`21px\` ooncha, tick ka rang \`#0f7ea8\`
- **\`.f button\`**: andar \`16px\` hawa, bina border, kone \`8px\`, zameen \`#0f7ea8\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Kabir">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Rowing boat, two hours</label>
    <button>Reserve a boat</button>
  </form>`, starter: `.f {
  display: ___;
  gap: 15px;
  max-width: 315px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 14px;
  border: 2px solid #0f7ea8;
  border-radius: ___;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #cfe7f2;
  outline-offset: 0px;
}
.tick input {
  width: 21px;
  height: 21px;
  ___: #0f7ea8;
}
.f button {
  padding: 16px;
  border: 0;
  border-radius: 8px;
  background: #0f7ea8;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 15px;\\n  max-width: 315px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 14px 14px;\\n  border: 2px solid #0f7ea8;\\n  border-radius: 8px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #cfe7f2;\\n  outline-offset: 0px;\\n}\\n.tick input {\\n  width: 21px;\\n  height: 21px;\\n  accent-color: #0f7ea8;\\n}\\n.f button {\\n  padding: 16px;\\n  border: 0;\\n  border-radius: 8px;\\n  background: #0f7ea8;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 15px;
  max-width: 315px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 14px;
  border: 2px solid #0f7ea8;
  border-radius: 8px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #cfe7f2;
  outline-offset: 0px;
}
.tick input {
  width: 21px;
  height: 21px;
  accent-color: #0f7ea8;
}
.f button {
  padding: 16px;
  border: 0;
  border-radius: 8px;
  background: #0f7ea8;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.f\`**: \`16px\` between them
- **\`.f input:not([type])\`**: \`100%\` wide, \`15px 14px\` air inside, corners \`12px\`
- **\`.f input:focus\`**: \`outline: 3px solid #ffd6df\`
- **\`.tick input\`**: \`22px\` wide, colour of the tick \`#c92a5f\`
- **\`.f button\`**: no border, ground \`#c92a5f\`, font \`700 16px system-ui, sans-serif\``, hi: `Ye lines abhi baaki hain:

- **\`.f\`**: beech mein \`16px\`
- **\`.f input:not([type])\`**: \`100%\` chauda, andar \`15px 14px\` hawa, kone \`12px\`
- **\`.f input:focus\`**: \`outline: 3px solid #ffd6df\`
- **\`.tick input\`**: \`22px\` chauda, tick ka rang \`#c92a5f\`
- **\`.f button\`**: bina border, zameen \`#c92a5f\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Zoya">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Fri</label>
    <button>Come and dance</button>
  </form>`, starter: `.f {
  display: grid;
  max-width: 320px;
}
.f input:not([type]) {
  box-sizing: border-box;
  border: 1px solid #c92a5f;
  font: inherit;
}
.f input:focus {
  outline-offset: 1px;
}
.tick input {
  height: 22px;
}
.f button {
  padding: 13px;
  border-radius: 12px;
  color: #ffffff;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 16px;\\n  max-width: 320px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 15px 14px;\\n  border: 1px solid #c92a5f;\\n  border-radius: 12px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #ffd6df;\\n  outline-offset: 1px;\\n}\\n.tick input {\\n  width: 22px;\\n  height: 22px;\\n  accent-color: #c92a5f;\\n}\\n.f button {\\n  padding: 13px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #c92a5f;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 16px;
  max-width: 320px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 15px 14px;
  border: 1px solid #c92a5f;
  border-radius: 12px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #ffd6df;
  outline-offset: 1px;
}
.tick input {
  width: 22px;
  height: 22px;
  accent-color: #c92a5f;
}
.f button {
  padding: 13px;
  border: 0;
  border-radius: 12px;
  background: #c92a5f;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.f\`**: a grid, at most \`325px\` wide
- **\`.f input:not([type])\`**: padding and border count into the width, border \`2px solid #d7261b\`, the font of the page
- **\`.f input:focus\`**: \`outline-offset: 2px\`
- **\`.tick input\`**: \`23px\` high
- **\`.f button\`**: \`14px\` air inside, corners \`0px\`, letters \`#ffffff\``, hi: `Ye lines abhi baaki hain:

- **\`.f\`**: ek grid, zyada se zyada \`325px\` chauda
- **\`.f input:not([type])\`**: padding aur border chaudai mein gine, border \`2px solid #d7261b\`, page ka font
- **\`.f input:focus\`**: \`outline-offset: 2px\`
- **\`.tick input\`**: \`23px\` ooncha
- **\`.f button\`**: andar \`14px\` hawa, kone \`0px\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Asha">
  </label>
  <label class="tick">
    <input type="checkbox" checked> 21:00</label>
    <button>Run with us</button>
  </form>`, starter: `.f {
  gap: 17px;
}
.f input:not([type]) {
  width: 100%;
  padding: 11px 14px;
  border-radius: 0px;
}
.f input:focus {
  outline: 4px solid #eeeeee;
}
.tick input {
  width: 23px;
  accent-color: #d7261b;
}
.f button {
  border: 0;
  background: #d7261b;
  font: 700 16px system-ui, sans-serif;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 17px;\\n  max-width: 325px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 11px 14px;\\n  border: 2px solid #d7261b;\\n  border-radius: 0px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #eeeeee;\\n  outline-offset: 2px;\\n}\\n.tick input {\\n  width: 23px;\\n  height: 23px;\\n  accent-color: #d7261b;\\n}\\n.f button {\\n  padding: 14px;\\n  border: 0;\\n  border-radius: 0px;\\n  background: #d7261b;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 17px;
  max-width: 325px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 2px solid #d7261b;
  border-radius: 0px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #eeeeee;
  outline-offset: 2px;
}
.tick input {
  width: 23px;
  height: 23px;
  accent-color: #d7261b;
}
.f button {
  padding: 14px;
  border: 0;
  border-radius: 0px;
  background: #d7261b;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.f\`**: \`12px\` between them
- **\`.f input:not([type])\`**: \`100%\` wide, \`12px 14px\` air inside, ends round like a pill (\`99px\`)
- **\`.f input:focus\`**: \`outline: 3px solid #d5e3ff\`
- **\`.tick input\`**: \`18px\` wide, colour of the tick \`#2459d6\`
- **\`.f button\`**: no border, ground \`#2459d6\`, font \`700 16px system-ui, sans-serif\``, hi: `Ye lines abhi baaki hain:

- **\`.f\`**: beech mein \`12px\`
- **\`.f input:not([type])\`**: \`100%\` chauda, andar \`12px 14px\` hawa, dono sire capsule jaise gol (\`99px\`)
- **\`.f input:focus\`**: \`outline: 3px solid #d5e3ff\`
- **\`.tick input\`**: \`18px\` chauda, tick ka rang \`#2459d6\`
- **\`.f button\`**: bina border, zameen \`#2459d6\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Omar">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Headphones</label>
    <button>Bag (3)</button>
  </form>`, starter: `.f {
  display: grid;
  max-width: 330px;
}
.f input:not([type]) {
  box-sizing: border-box;
  border: 1px solid #2459d6;
  font: inherit;
}
.f input:focus {
  outline-offset: 0px;
}
.tick input {
  height: 18px;
}
.f button {
  padding: 15px;
  border-radius: 99px;
  color: #ffffff;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 12px;\\n  max-width: 330px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 12px 14px;\\n  border: 1px solid #2459d6;\\n  border-radius: 99px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #d5e3ff;\\n  outline-offset: 0px;\\n}\\n.tick input {\\n  width: 18px;\\n  height: 18px;\\n  accent-color: #2459d6;\\n}\\n.f button {\\n  padding: 15px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #2459d6;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 12px;
  max-width: 330px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid #2459d6;
  border-radius: 99px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #d5e3ff;
  outline-offset: 0px;
}
.tick input {
  width: 18px;
  height: 18px;
  accent-color: #2459d6;
}
.f button {
  padding: 15px;
  border: 0;
  border-radius: 99px;
  background: #2459d6;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.f\`**: a grid, at most \`335px\` wide
- **\`.f input:not([type])\`**: padding and border count into the width, border \`2px solid #0f7ea8\`, the font of the page
- **\`.f input:focus\`**: \`outline-offset: 1px\`
- **\`.tick input\`**: \`19px\` high
- **\`.f button\`**: \`16px\` air inside, corners \`8px\`, letters \`#ffffff\``, hi: `Ye lines abhi baaki hain:

- **\`.f\`**: ek grid, zyada se zyada \`335px\` chauda
- **\`.f input:not([type])\`**: padding aur border chaudai mein gine, border \`2px solid #0f7ea8\`, page ka font
- **\`.f input:focus\`**: \`outline-offset: 1px\`
- **\`.tick input\`**: \`19px\` ooncha
- **\`.f button\`**: andar \`16px\` hawa, kone \`8px\`, akshar \`#ffffff\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Leela">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Warm</label>
    <button>Reserve a morning</button>
  </form>`, starter: `.f {
  gap: 13px;
}
.f input:not([type]) {
  width: 100%;
  padding: 13px 14px;
  border-radius: 8px;
}
.f input:focus {
  outline: 4px solid #cfe7f2;
}
.tick input {
  width: 19px;
  accent-color: #0f7ea8;
}
.f button {
  border: 0;
  background: #0f7ea8;
  font: 700 16px system-ui, sans-serif;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 13px;\\n  max-width: 335px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 13px 14px;\\n  border: 2px solid #0f7ea8;\\n  border-radius: 8px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #cfe7f2;\\n  outline-offset: 1px;\\n}\\n.tick input {\\n  width: 19px;\\n  height: 19px;\\n  accent-color: #0f7ea8;\\n}\\n.f button {\\n  padding: 16px;\\n  border: 0;\\n  border-radius: 8px;\\n  background: #0f7ea8;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 13px;
  max-width: 335px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 14px;
  border: 2px solid #0f7ea8;
  border-radius: 8px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #cfe7f2;
  outline-offset: 1px;
}
.tick input {
  width: 19px;
  height: 19px;
  accent-color: #0f7ea8;
}
.f button {
  padding: 16px;
  border: 0;
  border-radius: 8px;
  background: #0f7ea8;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.f\`**: a grid, \`14px\` between them, at most \`340px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`14px 14px\` air inside, border \`1px solid #b34a25\`, corners \`12px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 3px solid #f2d8ca\`, \`outline-offset: 2px\`
- **\`.tick input\`**: \`20px\` wide, \`20px\` high, colour of the tick \`#b34a25\`
- **\`.f button\`**: \`13px\` air inside, no border, corners \`12px\`, ground \`#b34a25\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.f\`**: ek grid, beech mein \`14px\`, zyada se zyada \`340px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`14px 14px\` hawa, border \`1px solid #b34a25\`, kone \`12px\`, page ka font
- **\`.f input:focus\`**: \`outline: 3px solid #f2d8ca\`, \`outline-offset: 2px\`
- **\`.tick input\`**: \`20px\` chauda, \`20px\` ooncha, tick ka rang \`#b34a25\`
- **\`.f button\`**: andar \`13px\` hawa, bina border, kone \`12px\`, zameen \`#b34a25\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Kabir">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Week 1</label>
    <button>Join on Thursday</button>
  </form>`, starter: `.f {
  display: grid;
  gap: 14px;
  max-width: 340px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 14px;
  border: 1px solid #b34a25;
  border-radius: 12px;
  font inherit;
}
.f input:focus {
  outline: 3px solid #f2d8ca;
  outline-offset: 2px;
}
.tick input {
  width: 20px;
  height: 20px;
  accent-color: #b34a25;
}
.f button {
  padding: 13px;
  border: 0;
  border-radius: 12px;
  background: #b34a25;
  colors: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 14px;\\n  max-width: 340px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 14px 14px;\\n  border: 1px solid #b34a25;\\n  border-radius: 12px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #f2d8ca;\\n  outline-offset: 2px;\\n}\\n.tick input {\\n  width: 20px;\\n  height: 20px;\\n  accent-color: #b34a25;\\n}\\n.f button {\\n  padding: 13px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #b34a25;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 14px;
  max-width: 340px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 14px;
  border: 1px solid #b34a25;
  border-radius: 12px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #f2d8ca;
  outline-offset: 2px;
}
.tick input {
  width: 20px;
  height: 20px;
  accent-color: #b34a25;
}
.f button {
  padding: 13px;
  border: 0;
  border-radius: 12px;
  background: #b34a25;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.f\`**: a grid, \`15px\` between them, at most \`345px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`15px 14px\` air inside, border \`2px solid #d7261b\`, corners \`0px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 4px solid #eeeeee\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`21px\` wide, \`21px\` high, colour of the tick \`#d7261b\`
- **\`.f button\`**: \`14px\` air inside, no border, corners \`0px\`, ground \`#d7261b\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.f\`**: ek grid, beech mein \`15px\`, zyada se zyada \`345px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`15px 14px\` hawa, border \`2px solid #d7261b\`, kone \`0px\`, page ka font
- **\`.f input:focus\`**: \`outline: 4px solid #eeeeee\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`21px\` chauda, \`21px\` ooncha, tick ka rang \`#d7261b\`
- **\`.f button\`**: andar \`14px\` hawa, bina border, kone \`0px\`, zameen \`#d7261b\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Zoya">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Roofs</label>
    <button>Every Sunday at eight, at the old post office.</button>
  </form>`, starter: `.f {
  display: grid;
  gap: 15px;
  max-width: 345px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 15px 14px;
  border: 2px solid #d7261b;
  border-radius: 0px;
  font: inherit;
}
.f input:focus {
  outline = 4px solid #eeeeee;
  outline-offset: 0px;
}
.tick input {
  width: 21px;
  height: 21px;
  accent-color: #d7261b;
}
.f button {
  padding: 14px;
  border: 0;
  border-radius: 0px;
  background: #d7261b;
  color: #ffffff;
  font: "700 16px system-ui, sans-serif";
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 15px;\\n  max-width: 345px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 15px 14px;\\n  border: 2px solid #d7261b;\\n  border-radius: 0px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #eeeeee;\\n  outline-offset: 0px;\\n}\\n.tick input {\\n  width: 21px;\\n  height: 21px;\\n  accent-color: #d7261b;\\n}\\n.f button {\\n  padding: 14px;\\n  border: 0;\\n  border-radius: 0px;\\n  background: #d7261b;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 15px;
  max-width: 345px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 15px 14px;
  border: 2px solid #d7261b;
  border-radius: 0px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #eeeeee;
  outline-offset: 0px;
}
.tick input {
  width: 21px;
  height: 21px;
  accent-color: #d7261b;
}
.f button {
  padding: 14px;
  border: 0;
  border-radius: 0px;
  background: #d7261b;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.f\`**: a grid, \`16px\` between them, at most \`350px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`11px 14px\` air inside, border \`1px solid #4a5f7d\`, ends round like a pill (\`99px\`), the font of the page
- **\`.f input:focus\`**: \`outline: 3px solid #dde2e9\`, \`outline-offset: 1px\`
- **\`.tick input\`**: \`22px\` wide, \`22px\` high, colour of the tick \`#4a5f7d\`
- **\`.f button\`**: \`15px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#4a5f7d\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.f\`**: ek grid, beech mein \`16px\`, zyada se zyada \`350px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`11px 14px\` hawa, border \`1px solid #4a5f7d\`, dono sire capsule jaise gol (\`99px\`), page ka font
- **\`.f input:focus\`**: \`outline: 3px solid #dde2e9\`, \`outline-offset: 1px\`
- **\`.tick input\`**: \`22px\` chauda, \`22px\` ooncha, tick ka rang \`#4a5f7d\`
- **\`.f button\`**: andar \`15px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#4a5f7d\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Asha">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Since 1931</label>
    <button>Visitors on Saturdays, if they can find us.</button>
  </form>`, starter: `.f {
  display grid;
  gap: 16px;
  max-width: 350px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 1px solid #4a5f7d;
  border-radius: 99px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #dde2e9;
  outine-offset: 1px;
}
.tick input {
  width: 22px;
  height: 22px;
  accent-color: #4a5f7d;
}
.f button {
  padding: 15px;
  border: 0;
  border-radius: 99px;
  background: #4a5f7d;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 16px;\\n  max-width: 350px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 11px 14px;\\n  border: 1px solid #4a5f7d;\\n  border-radius: 99px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #dde2e9;\\n  outline-offset: 1px;\\n}\\n.tick input {\\n  width: 22px;\\n  height: 22px;\\n  accent-color: #4a5f7d;\\n}\\n.f button {\\n  padding: 15px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #4a5f7d;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 16px;
  max-width: 350px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 1px solid #4a5f7d;
  border-radius: 99px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #dde2e9;
  outline-offset: 1px;
}
.tick input {
  width: 22px;
  height: 22px;
  accent-color: #4a5f7d;
}
.f button {
  padding: 15px;
  border: 0;
  border-radius: 99px;
  background: #4a5f7d;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.f\`**: a grid, \`17px\` between them, at most \`355px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`12px 14px\` air inside, border \`2px solid #4a5f7d\`, corners \`8px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 4px solid #dde2e9\`, \`outline-offset: 2px\`
- **\`.tick input\`**: \`23px\` wide, \`23px\` high, colour of the tick \`#4a5f7d\`
- **\`.f button\`**: \`16px\` air inside, no border, corners \`8px\`, ground \`#4a5f7d\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.f\`**: ek grid, beech mein \`17px\`, zyada se zyada \`355px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`12px 14px\` hawa, border \`2px solid #4a5f7d\`, kone \`8px\`, page ka font
- **\`.f input:focus\`**: \`outline: 4px solid #dde2e9\`, \`outline-offset: 2px\`
- **\`.tick input\`**: \`23px\` chauda, \`23px\` ooncha, tick ka rang \`#4a5f7d\`
- **\`.f button\`**: andar \`16px\` hawa, bina border, kone \`8px\`, zameen \`#4a5f7d\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Omar">
  </label>
  <label class="tick">
    <input type="checkbox" checked> The number is known by nine people</label>
    <button>Somebody always picks up.</button>
  </form>`, starter: `.f {
  display: grid;
  gap = 17px;
  max-width: 355px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 2px solid #4a5f7d;
  border-radius: 8px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #dde2e9;
  outline-offset: 2px;
}
.tick input {
  width: "23px";
  height: 23px;
  accent-color: #4a5f7d;
}
.f button {
  padding: 16px;
  border: 0;
  border-radius: 8px;
  background: #4a5f7d;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, test: 'return sheet(".f {\\n  display: grid;\\n  gap: 17px;\\n  max-width: 355px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 12px 14px;\\n  border: 2px solid #4a5f7d;\\n  border-radius: 8px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #dde2e9;\\n  outline-offset: 2px;\\n}\\n.tick input {\\n  width: 23px;\\n  height: 23px;\\n  accent-color: #4a5f7d;\\n}\\n.f button {\\n  padding: 16px;\\n  border: 0;\\n  border-radius: 8px;\\n  background: #4a5f7d;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 17px;
  max-width: 355px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 2px solid #4a5f7d;
  border-radius: 8px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #dde2e9;
  outline-offset: 2px;
}
.tick input {
  width: 23px;
  height: 23px;
  accent-color: #4a5f7d;
}
.f button {
  padding: 16px;
  border: 0;
  border-radius: 8px;
  background: #4a5f7d;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.f\`**: a grid, \`12px\` between them, at most \`360px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`13px 14px\` air inside, border \`1px solid #0f7f69\`, corners \`12px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 3px solid #cdeee2\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`18px\` wide, \`18px\` high, colour of the tick \`#0f7f69\`
- **\`.f button\`**: \`13px\` air inside, no border, corners \`12px\`, ground \`#0f7f69\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `Sab likho:

- **\`.f\`**: ek grid, beech mein \`12px\`, zyada se zyada \`360px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`13px 14px\` hawa, border \`1px solid #0f7f69\`, kone \`12px\`, page ka font
- **\`.f input:focus\`**: \`outline: 3px solid #cdeee2\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`18px\` chauda, \`18px\` ooncha, tick ka rang \`#0f7f69\`
- **\`.f button\`**: andar \`13px\` hawa, bina border, kone \`12px\`, zameen \`#0f7f69\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Leela">
  </label>
  <label class="tick">
    <input type="checkbox" checked> 9 meals</label>
    <button>Get the app</button>
  </form>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  gap: 12px;\\n  max-width: 360px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 13px 14px;\\n  border: 1px solid #0f7f69;\\n  border-radius: 12px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #cdeee2;\\n  outline-offset: 0px;\\n}\\n.tick input {\\n  width: 18px;\\n  height: 18px;\\n  accent-color: #0f7f69;\\n}\\n.f button {\\n  padding: 13px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #0f7f69;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 12px;
  max-width: 360px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 14px;
  border: 1px solid #0f7f69;
  border-radius: 12px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #cdeee2;
  outline-offset: 0px;
}
.tick input {
  width: 18px;
  height: 18px;
  accent-color: #0f7f69;
}
.f button {
  padding: 13px;
  border: 0;
  border-radius: 12px;
  background: #0f7f69;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.f\`**: a grid, \`13px\` between them, at most \`365px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`14px 14px\` air inside, border \`2px solid #8ea2ff\`, corners \`0px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 4px solid #1f2450\`, \`outline-offset: 1px\`
- **\`.tick input\`**: \`19px\` wide, \`19px\` high, colour of the tick \`#8ea2ff\`
- **\`.f button\`**: \`14px\` air inside, no border, corners \`0px\`, ground \`#8ea2ff\`, letters \`#0d1030\`, font \`700 16px system-ui, sans-serif\``, hi: `Sab likho:

- **\`.f\`**: ek grid, beech mein \`13px\`, zyada se zyada \`365px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`14px 14px\` hawa, border \`2px solid #8ea2ff\`, kone \`0px\`, page ka font
- **\`.f input:focus\`**: \`outline: 4px solid #1f2450\`, \`outline-offset: 1px\`
- **\`.tick input\`**: \`19px\` chauda, \`19px\` ooncha, tick ka rang \`#8ea2ff\`
- **\`.f button\`**: andar \`14px\` hawa, bina border, kone \`0px\`, zameen \`#8ea2ff\`, akshar \`#0d1030\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Kabir">
  </label>
  <label class="tick">
    <input type="checkbox" checked> T-4 days</label>
    <button>Remind me</button>
  </form>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  gap: 13px;\\n  max-width: 365px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 14px 14px;\\n  border: 2px solid #8ea2ff;\\n  border-radius: 0px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #1f2450;\\n  outline-offset: 1px;\\n}\\n.tick input {\\n  width: 19px;\\n  height: 19px;\\n  accent-color: #8ea2ff;\\n}\\n.f button {\\n  padding: 14px;\\n  border: 0;\\n  border-radius: 0px;\\n  background: #8ea2ff;\\n  color: #0d1030;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 13px;
  max-width: 365px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 14px;
  border: 2px solid #8ea2ff;
  border-radius: 0px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #1f2450;
  outline-offset: 1px;
}
.tick input {
  width: 19px;
  height: 19px;
  accent-color: #8ea2ff;
}
.f button {
  padding: 14px;
  border: 0;
  border-radius: 0px;
  background: #8ea2ff;
  color: #0d1030;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.f\`**: a grid, \`14px\` between them, at most \`370px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`15px 14px\` air inside, border \`1px solid #3c7a45\`, ends round like a pill (\`99px\`), the font of the page
- **\`.f input:focus\`**: \`outline: 3px solid #d9e6d2\`, \`outline-offset: 2px\`
- **\`.tick input\`**: \`20px\` wide, \`20px\` high, colour of the tick \`#3c7a45\`
- **\`.f button\`**: \`15px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#3c7a45\`, letters \`#ffffff\`, font \`700 16px system-ui, sans-serif\``, hi: `Sab likho:

- **\`.f\`**: ek grid, beech mein \`14px\`, zyada se zyada \`370px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`15px 14px\` hawa, border \`1px solid #3c7a45\`, dono sire capsule jaise gol (\`99px\`), page ka font
- **\`.f input:focus\`**: \`outline: 3px solid #d9e6d2\`, \`outline-offset: 2px\`
- **\`.tick input\`**: \`20px\` chauda, \`20px\` ooncha, tick ka rang \`#3c7a45\`
- **\`.f button\`**: andar \`15px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#3c7a45\`, akshar \`#ffffff\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Zoya">
  </label>
  <label class="tick">
    <input type="checkbox" checked> 1 kg</label>
    <button>Take a bag</button>
  </form>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  gap: 14px;\\n  max-width: 370px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 15px 14px;\\n  border: 1px solid #3c7a45;\\n  border-radius: 99px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #d9e6d2;\\n  outline-offset: 2px;\\n}\\n.tick input {\\n  width: 20px;\\n  height: 20px;\\n  accent-color: #3c7a45;\\n}\\n.f button {\\n  padding: 15px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #3c7a45;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 14px;
  max-width: 370px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 15px 14px;
  border: 1px solid #3c7a45;
  border-radius: 99px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #d9e6d2;
  outline-offset: 2px;
}
.tick input {
  width: 20px;
  height: 20px;
  accent-color: #3c7a45;
}
.f button {
  padding: 15px;
  border: 0;
  border-radius: 99px;
  background: #3c7a45;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.f\`**: a grid, \`15px\` between them, at most \`375px\` wide
- **\`.f input:not([type])\`**: \`100%\` wide, padding and border count into the width, \`11px 14px\` air inside, border \`2px solid #8ea2ff\`, corners \`8px\`, the font of the page
- **\`.f input:focus\`**: \`outline: 4px solid #1f2450\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`21px\` wide, \`21px\` high, colour of the tick \`#8ea2ff\`
- **\`.f button\`**: \`16px\` air inside, no border, corners \`8px\`, ground \`#8ea2ff\`, letters \`#0d1030\`, font \`700 16px system-ui, sans-serif\``, hi: `Sab likho:

- **\`.f\`**: ek grid, beech mein \`15px\`, zyada se zyada \`375px\` chauda
- **\`.f input:not([type])\`**: \`100%\` chauda, padding aur border chaudai mein gine, andar \`11px 14px\` hawa, border \`2px solid #8ea2ff\`, kone \`8px\`, page ka font
- **\`.f input:focus\`**: \`outline: 4px solid #1f2450\`, \`outline-offset: 0px\`
- **\`.tick input\`**: \`21px\` chauda, \`21px\` ooncha, tick ka rang \`#8ea2ff\`
- **\`.f button\`**: andar \`16px\` hawa, bina border, kone \`8px\`, zameen \`#8ea2ff\`, akshar \`#0d1030\`, font \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Asha">
  </label>
  <label class="tick">
    <input type="checkbox" checked> 18°</label>
    <button>Look for a free night</button>
  </form>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  gap: 15px;\\n  max-width: 375px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 11px 14px;\\n  border: 2px solid #8ea2ff;\\n  border-radius: 8px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #1f2450;\\n  outline-offset: 0px;\\n}\\n.tick input {\\n  width: 21px;\\n  height: 21px;\\n  accent-color: #8ea2ff;\\n}\\n.f button {\\n  padding: 16px;\\n  border: 0;\\n  border-radius: 8px;\\n  background: #8ea2ff;\\n  color: #0d1030;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 15px;
  max-width: 375px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 2px solid #8ea2ff;
  border-radius: 8px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #1f2450;
  outline-offset: 0px;
}
.tick input {
  width: 21px;
  height: 21px;
  accent-color: #8ea2ff;
}
.f button {
  padding: 16px;
  border: 0;
  border-radius: 8px;
  background: #8ea2ff;
  color: #0d1030;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'Properties: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `width`, `box-sizing`, `padding`, `border`, `border-radius`, `font`, `outline`, `outline-offset`, `height`, `accent-color`, `background`, `color`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.f\`, \`.f input:not([type])\`, \`.f input:focus\`, \`.tick input\`, \`.f button\`

The numbers and colours, not in order: \`#06231a\`, \`#5fd3a2\`, \`0\`, \`100%\`, \`12px\`, \`12px 14px\`, \`13px\`, \`16px\`, \`1px\`, \`1px solid #5fd3a2\`, \`22px\`, \`380px\`, \`3px solid #163530\`, \`700 16px system-ui, sans-serif\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.f\`, \`.f input:not([type])\`, \`.f input:focus\`, \`.tick input\`, \`.f button\`

Number aur rang, bina kram ke: \`#06231a\`, \`#5fd3a2\`, \`0\`, \`100%\`, \`12px\`, \`12px 14px\`, \`13px\`, \`16px\`, \`1px\`, \`1px solid #5fd3a2\`, \`22px\`, \`380px\`, \`3px solid #163530\`, \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Omar">
  </label>
  <label class="tick">
    <input type="checkbox" checked> 06:00</label>
    <button>Check a mountain</button>
  </form>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  gap: 16px;\\n  max-width: 380px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 12px 14px;\\n  border: 1px solid #5fd3a2;\\n  border-radius: 12px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #163530;\\n  outline-offset: 1px;\\n}\\n.tick input {\\n  width: 22px;\\n  height: 22px;\\n  accent-color: #5fd3a2;\\n}\\n.f button {\\n  padding: 13px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #5fd3a2;\\n  color: #06231a;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 16px;
  max-width: 380px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid #5fd3a2;
  border-radius: 12px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #163530;
  outline-offset: 1px;
}
.tick input {
  width: 22px;
  height: 22px;
  accent-color: #5fd3a2;
}
.f button {
  padding: 13px;
  border: 0;
  border-radius: 12px;
  background: #5fd3a2;
  color: #06231a;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'First step: **`.f`**: a grid, `16px` between them, at most `380px` wide', hi: 'Pehla kadam: **`.f`**: ek grid, beech mein `16px`, zyada se zyada `380px` chauda' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.f\`, \`.f input:not([type])\`, \`.f input:focus\`, \`.tick input\`, \`.f button\`

The numbers and colours, not in order: \`#c92a5f\`, \`#ffffff\`, \`0\`, \`0px\`, \`100%\`, \`13px 14px\`, \`14px\`, \`17px\`, \`23px\`, \`2px\`, \`2px solid #c92a5f\`, \`385px\`, \`4px solid #ffd6df\`, \`700 16px system-ui, sans-serif\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.f\`, \`.f input:not([type])\`, \`.f input:focus\`, \`.tick input\`, \`.f button\`

Number aur rang, bina kram ke: \`#c92a5f\`, \`#ffffff\`, \`0\`, \`0px\`, \`100%\`, \`13px 14px\`, \`14px\`, \`17px\`, \`23px\`, \`2px\`, \`2px solid #c92a5f\`, \`385px\`, \`4px solid #ffd6df\`, \`700 16px system-ui, sans-serif\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Leela">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Hands, forty minutes</label>
    <button>Choose an hour</button>
  </form>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  gap: 17px;\\n  max-width: 385px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 13px 14px;\\n  border: 2px solid #c92a5f;\\n  border-radius: 0px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #ffd6df;\\n  outline-offset: 2px;\\n}\\n.tick input {\\n  width: 23px;\\n  height: 23px;\\n  accent-color: #c92a5f;\\n}\\n.f button {\\n  padding: 14px;\\n  border: 0;\\n  border-radius: 0px;\\n  background: #c92a5f;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 17px;
  max-width: 385px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 14px;
  border: 2px solid #c92a5f;
  border-radius: 0px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #ffd6df;
  outline-offset: 2px;
}
.tick input {
  width: 23px;
  height: 23px;
  accent-color: #c92a5f;
}
.f button {
  padding: 14px;
  border: 0;
  border-radius: 0px;
  background: #c92a5f;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'First step: **`.f`**: a grid, `17px` between them, at most `385px` wide', hi: 'Pehla kadam: **`.f`**: ek grid, beech mein `17px`, zyada se zyada `385px` chauda' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.f\`, \`.f input:not([type])\`, \`.f input:focus\`, \`.tick input\`, \`.f button\`

The numbers and colours, not in order: \`#d7261b\`, \`#ffffff\`, \`0\`, \`0px\`, \`100%\`, \`12px\`, \`14px 14px\`, \`15px\`, \`18px\`, \`1px solid #d7261b\`, \`390px\`, \`3px solid #eeeeee\`, \`700 16px system-ui, sans-serif\`, \`99px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.f\`, \`.f input:not([type])\`, \`.f input:focus\`, \`.tick input\`, \`.f button\`

Number aur rang, bina kram ke: \`#d7261b\`, \`#ffffff\`, \`0\`, \`0px\`, \`100%\`, \`12px\`, \`14px 14px\`, \`15px\`, \`18px\`, \`1px solid #d7261b\`, \`390px\`, \`3px solid #eeeeee\`, \`700 16px system-ui, sans-serif\`, \`99px\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Kabir">
  </label>
  <label class="tick">
    <input type="checkbox" checked> An hour</label>
    <button>Take a table</button>
  </form>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  gap: 12px;\\n  max-width: 390px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 14px 14px;\\n  border: 1px solid #d7261b;\\n  border-radius: 99px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 3px solid #eeeeee;\\n  outline-offset: 0px;\\n}\\n.tick input {\\n  width: 18px;\\n  height: 18px;\\n  accent-color: #d7261b;\\n}\\n.f button {\\n  padding: 15px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #d7261b;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 12px;
  max-width: 390px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 14px;
  border: 1px solid #d7261b;
  border-radius: 99px;
  font: inherit;
}
.f input:focus {
  outline: 3px solid #eeeeee;
  outline-offset: 0px;
}
.tick input {
  width: 18px;
  height: 18px;
  accent-color: #d7261b;
}
.f button {
  padding: 15px;
  border: 0;
  border-radius: 99px;
  background: #d7261b;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'First step: **`.f`**: a grid, `12px` between them, at most `390px` wide', hi: 'Pehla kadam: **`.f`**: ek grid, beech mein `12px`, zyada se zyada `390px` chauda' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.f\`, \`.f input:not([type])\`, \`.f input:focus\`, \`.tick input\`, \`.f button\`

The numbers and colours, not in order: \`#0f7f69\`, \`#ffffff\`, \`0\`, \`100%\`, \`13px\`, \`15px 14px\`, \`16px\`, \`19px\`, \`1px\`, \`2px solid #0f7f69\`, \`395px\`, \`4px solid #cdeee2\`, \`700 16px system-ui, sans-serif\`, \`8px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.f\`, \`.f input:not([type])\`, \`.f input:focus\`, \`.tick input\`, \`.f button\`

Number aur rang, bina kram ke: \`#0f7f69\`, \`#ffffff\`, \`0\`, \`100%\`, \`13px\`, \`15px 14px\`, \`16px\`, \`19px\`, \`1px\`, \`2px solid #0f7f69\`, \`395px\`, \`4px solid #cdeee2\`, \`700 16px system-ui, sans-serif\`, \`8px\`` }, html: `<style data-cs>
@layer base {
  .f {
    font: 17px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<form class="f">
  <label>Name<input value="Zoya">
  </label>
  <label class="tick">
    <input type="checkbox" checked> Sat</label>
    <button>Bring your team</button>
  </form>`, starter: '', test: 'return sheet(".f {\\n  display: grid;\\n  gap: 13px;\\n  max-width: 395px;\\n}\\n.f input:not([type]) {\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 15px 14px;\\n  border: 2px solid #0f7f69;\\n  border-radius: 8px;\\n  font: inherit;\\n}\\n.f input:focus {\\n  outline: 4px solid #cdeee2;\\n  outline-offset: 1px;\\n}\\n.tick input {\\n  width: 19px;\\n  height: 19px;\\n  accent-color: #0f7f69;\\n}\\n.f button {\\n  padding: 16px;\\n  border: 0;\\n  border-radius: 8px;\\n  background: #0f7f69;\\n  color: #ffffff;\\n  font: 700 16px system-ui, sans-serif;\\n}");', solution: `.f {
  display: grid;
  gap: 13px;
  max-width: 395px;
}
.f input:not([type]) {
  width: 100%;
  box-sizing: border-box;
  padding: 15px 14px;
  border: 2px solid #0f7f69;
  border-radius: 8px;
  font: inherit;
}
.f input:focus {
  outline: 4px solid #cdeee2;
  outline-offset: 1px;
}
.tick input {
  width: 19px;
  height: 19px;
  accent-color: #0f7f69;
}
.f button {
  padding: 16px;
  border: 0;
  border-radius: 8px;
  background: #0f7f69;
  color: #ffffff;
  font: 700 16px system-ui, sans-serif;
}`, hint: { en: 'First step: **`.f`**: a grid, `13px` between them, at most `395px` wide', hi: 'Pehla kadam: **`.f`**: ek grid, beech mein `13px`, zyada se zyada `395px` chauda' } } },
  ],
};
