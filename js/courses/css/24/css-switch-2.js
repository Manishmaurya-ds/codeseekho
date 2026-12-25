export default {
  id: 'css-switch-2',
  title: { en: 'Switches and choices 2', hi: 'Switches aur choices 2' },
  blocks: [
    { en: 'All of these are real checkboxes and radio buttons. Blind people and keyboards can use them, no script needed.', hi: 'Ye sab asli checkbox aur radio button hain. Blind log aur keyboard inhe use kar sakte hain, script nahi chahiye.' },
    { h: { en: 'Five stars', hi: 'Paanch taare' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: its children side by side, itself only as wide as needed, its children side by side in reversed order, no margin, no padding, no border
- **\`.s input\`**: without the look of the browser, no margin, letters \`44px\` big, line height \`1\`, letters \`#d6d9e0\`, the hand as pointer
- **\`.s input::before\`**: content \`"★"\`
- **\`.s input:checked, .s input:checked ~ input\`**: letters \`#f5a524\``, hi: `Design sheet:

- **\`.s\`**: bachche saath-saath, khud zaroorat jitna chauda, bachche saath-saath, ulte kram mein, bina margin, bina padding, bina border
- **\`.s input\`**: browser ke look ke bina, bina margin, akshar \`44px\` bade, line height \`1\`, akshar \`#d6d9e0\`, pointer haath ban jaaye
- **\`.s input::before\`**: content \`"★"\`
- **\`.s input:checked, .s input:checked ~ input\`**: akshar \`#f5a524\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 18px system-ui;
  }
  label {
    cursor: pointer;
  }
}
</style>
<fieldset class="s">
  <input type="radio" name="r" value="5" aria-label="5">
  <input type="radio" name="r" value="4" aria-label="4" checked>
  <input type="radio" name="r" value="3" aria-label="3">
  <input type="radio" name="r" value="2" aria-label="2">
  <input type="radio" name="r" value="1" aria-label="1">
</fieldset>`, starter: `.s {

}
.s input {

}
.s input::before {

}
.s input:checked, .s input:checked ~ input {

}`, test: 'return sheet(".s {\\n  display: inline-flex;\\n  flex-direction: row-reverse;\\n  margin: 0;\\n  padding: 0;\\n  border: 0;\\n}\\n.s input {\\n  appearance: none;\\n  margin: 0;\\n  font-size: 44px;\\n  line-height: 1;\\n  color: #d6d9e0;\\n  cursor: pointer;\\n}\\n.s input::before {\\n  content: \\"★\\";\\n}\\n.s input:checked, .s input:checked ~ input {\\n  color: #f5a524;\\n}");', solution: `.s {
  display: inline-flex;
  flex-direction: row-reverse;
  margin: 0;
  padding: 0;
  border: 0;
}
.s input {
  appearance: none;
  margin: 0;
  font-size: 44px;
  line-height: 1;
  color: #d6d9e0;
  cursor: pointer;
}
.s input::before {
  content: "★";
}
.s input:checked, .s input:checked ~ input {
  color: #f5a524;
}`, hint: { en: 'Properties you need: `display`, `flex-direction`, `margin`, `padding`, `border`, `appearance`, `font-size`, `line-height`, `color`, `cursor`, `content`', hi: 'Ye properties lagengi: `display`, `flex-direction`, `margin`, `padding`, `border`, `appearance`, `font-size`, `line-height`, `color`, `cursor`, `content`' } } },
    { h: { en: 'The segment that slides', hi: 'Khisakta segment' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: the reference for what lies on it, a grid, two equal columns, \`240px\` wide, \`4px\` air inside, corners \`14px\`, ground \`#e5e7eb\`
- **\`.s::before\`**: content \`""\`, lies freely on its parent, distance to the edges \`4px 50% 4px 4px\`, corners \`11px\`, ground \`white\`, shadow \`0 2px 6px rgb(0 0 0 / 15%)\`, \`translate\` changes in \`0.25s\`
- **\`.s:has(label:last-child :checked)::before\`**: moved by \`100% 0\`
- **\`.s label\`**: the reference for what lies on it, \`10px\` air inside, text in the middle, weight \`600\`
- **\`.s input\`**: lies freely on its parent, opacity \`0\``, hi: `Design sheet:

- **\`.s\`**: uske upar wali cheezon ka sandarbh, ek grid, do barabar column, \`240px\` chauda, andar \`4px\` hawa, kone \`14px\`, zameen \`#e5e7eb\`
- **\`.s::before\`**: content \`""\`, parent par aazaad, kinaron se \`4px 50% 4px 4px\`, kone \`11px\`, zameen \`white\`, shadow \`0 2px 6px rgb(0 0 0 / 15%)\`, \`translate\` \`0.25s\` mein badle
- **\`.s:has(label:last-child :checked)::before\`**: \`100% 0\` khiska
- **\`.s label\`**: uske upar wali cheezon ka sandarbh, andar \`10px\` hawa, text beech mein, motai \`600\`
- **\`.s input\`**: parent par aazaad, opacity \`0\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 18px system-ui;
  }
  label {
    cursor: pointer;
  }
}
</style>
<div class="s">
  <label>
    <input type="radio" name="q" checked>List</label>
    <label>
      <input type="radio" name="q">Map</label>
    </div>`, starter: '', test: 'return sheet(".s {\\n  position: relative;\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  width: 240px;\\n  padding: 4px;\\n  border-radius: 14px;\\n  background: #e5e7eb;\\n}\\n.s::before {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: 4px 50% 4px 4px;\\n  border-radius: 11px;\\n  background: white;\\n  box-shadow: 0 2px 6px rgb(0 0 0 / 15%);\\n  transition: translate 0.25s;\\n}\\n.s:has(label:last-child :checked)::before {\\n  translate: 100% 0;\\n}\\n.s label {\\n  position: relative;\\n  padding: 10px;\\n  text-align: center;\\n  font-weight: 600;\\n}\\n.s input {\\n  position: absolute;\\n  opacity: 0;\\n}");', solution: `.s {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 240px;
  padding: 4px;
  border-radius: 14px;
  background: #e5e7eb;
}
.s::before {
  content: "";
  position: absolute;
  inset: 4px 50% 4px 4px;
  border-radius: 11px;
  background: white;
  box-shadow: 0 2px 6px rgb(0 0 0 / 15%);
  transition: translate 0.25s;
}
.s:has(label:last-child :checked)::before {
  translate: 100% 0;
}
.s label {
  position: relative;
  padding: 10px;
  text-align: center;
  font-weight: 600;
}
.s input {
  position: absolute;
  opacity: 0;
}`, hint: { en: 'Properties you need: `position`, `display`, `grid-template-columns`, `width`, `padding`, `border-radius`, `background`, `content`, `inset`, `box-shadow`, `transition`, `translate`, `text-align`, `font-weight`, `opacity`', hi: 'Ye properties lagengi: `position`, `display`, `grid-template-columns`, `width`, `padding`, `border-radius`, `background`, `content`, `inset`, `box-shadow`, `transition`, `translate`, `text-align`, `font-weight`, `opacity`' } } },
    { h: { en: 'Light switch on the wall', hi: 'Deewar ka switch' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: without the look of the browser, \`80px\` wide, \`120px\` high, outer distance \`10px\`, border \`10px solid #f5f5f4\`, corners \`12px\`, ground \`linear-gradient(#d6d3d1 50%, #fafaf9 50%)\`, shadow \`0 4px 14px rgb(0 0 0 / 30%)\`, the hand as pointer
- **\`.s:checked\`**: ground \`linear-gradient(#fafaf9 50%, #d6d3d1 50%)\`
- **\`body:has(.s:checked)\`**: ground \`#fef9c3\``, hi: `Design sheet:

- **\`.s\`**: browser ke look ke bina, \`80px\` chauda, \`120px\` ooncha, bahar \`10px\` doori, border \`10px solid #f5f5f4\`, kone \`12px\`, zameen \`linear-gradient(#d6d3d1 50%, #fafaf9 50%)\`, shadow \`0 4px 14px rgb(0 0 0 / 30%)\`, pointer haath ban jaaye
- **\`.s:checked\`**: zameen \`linear-gradient(#fafaf9 50%, #d6d3d1 50%)\`
- **\`body:has(.s:checked)\`**: zameen \`#fef9c3\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 18px system-ui;
  }
  label {
    cursor: pointer;
  }
}
</style>
<input type="checkbox" class="s" aria-label="Light">`, starter: '', test: 'return sheet(".s {\\n  appearance: none;\\n  width: 80px;\\n  height: 120px;\\n  margin: 10px;\\n  border: 10px solid #f5f5f4;\\n  border-radius: 12px;\\n  background: linear-gradient(#d6d3d1 50%, #fafaf9 50%);\\n  box-shadow: 0 4px 14px rgb(0 0 0 / 30%);\\n  cursor: pointer;\\n}\\n.s:checked {\\n  background: linear-gradient(#fafaf9 50%, #d6d3d1 50%);\\n}\\nbody:has(.s:checked) {\\n  background: #fef9c3;\\n}");', solution: `.s {
  appearance: none;
  width: 80px;
  height: 120px;
  margin: 10px;
  border: 10px solid #f5f5f4;
  border-radius: 12px;
  background: linear-gradient(#d6d3d1 50%, #fafaf9 50%);
  box-shadow: 0 4px 14px rgb(0 0 0 / 30%);
  cursor: pointer;
}
.s:checked {
  background: linear-gradient(#fafaf9 50%, #d6d3d1 50%);
}
body:has(.s:checked) {
  background: #fef9c3;
}`, hint: { en: 'Properties you need: `appearance`, `width`, `height`, `margin`, `border`, `border-radius`, `background`, `box-shadow`, `cursor`', hi: 'Ye properties lagengi: `appearance`, `width`, `height`, `margin`, `border`, `border-radius`, `background`, `box-shadow`, `cursor`' } } },
    { h: { en: 'To-do that crosses out', hi: 'Kaam jo kate' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, \`12px\` between them
- **\`.s label\`**: its children side by side, \`10px\` between them, middle from top to bottom, \`fit-content\` wide, ground \`linear-gradient(#111827, #111827) 100% 52% / 0 2px no-repeat\`, \`background-size\` changes in \`0.35s\`, \`opacity\` changes in \`0.35s\`
- **\`.s input\`**: \`20px\` wide, \`20px\` high, colour of the tick \`#16a34a\`
- **\`.s label:has(:checked)\`**: size of the pattern \`calc(100% - 30px) 2px\`, opacity \`0.5\``, hi: `Design sheet:

- **\`.s\`**: ek grid, beech mein \`12px\`
- **\`.s label\`**: bachche saath-saath, beech mein \`10px\`, upar-neeche se beech mein, \`fit-content\` chauda, zameen \`linear-gradient(#111827, #111827) 100% 52% / 0 2px no-repeat\`, \`background-size\` \`0.35s\` mein badle, \`opacity\` \`0.35s\` mein badle
- **\`.s input\`**: \`20px\` chauda, \`20px\` ooncha, tick ka rang \`#16a34a\`
- **\`.s label:has(:checked)\`**: pattern ka size \`calc(100% - 30px) 2px\`, opacity \`0.5\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 18px system-ui;
  }
  label {
    cursor: pointer;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" checked> Water the plants</label>
    <label>
      <input type="checkbox"> Answer Leela</label>
    </div>`, starter: `.s {

}
.s label {

}
.s input {

}
.s label:has(:checked) {

}`, test: 'return sheet(".s {\\n  display: grid;\\n  gap: 12px;\\n}\\n.s label {\\n  display: flex;\\n  gap: 10px;\\n  align-items: center;\\n  width: fit-content;\\n  background: linear-gradient(#111827, #111827) 100% 52% / 0 2px no-repeat;\\n  transition: background-size 0.35s, opacity 0.35s;\\n}\\n.s input {\\n  width: 20px;\\n  height: 20px;\\n  accent-color: #16a34a;\\n}\\n.s label:has(:checked) {\\n  background-size: calc(100% - 30px) 2px;\\n  opacity: 0.5;\\n}");', solution: `.s {
  display: grid;
  gap: 12px;
}
.s label {
  display: flex;
  gap: 10px;
  align-items: center;
  width: fit-content;
  background: linear-gradient(#111827, #111827) 100% 52% / 0 2px no-repeat;
  transition: background-size 0.35s, opacity 0.35s;
}
.s input {
  width: 20px;
  height: 20px;
  accent-color: #16a34a;
}
.s label:has(:checked) {
  background-size: calc(100% - 30px) 2px;
  opacity: 0.5;
}`, hint: { en: 'Properties you need: `display`, `gap`, `align-items`, `width`, `background`, `transition`, `height`, `accent-color`, `background-size`, `opacity`', hi: 'Ye properties lagengi: `display`, `gap`, `align-items`, `width`, `background`, `transition`, `height`, `accent-color`, `background-size`, `opacity`' } } },
    { h: { en: 'Volume', hi: 'Volume' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: without the look of the browser, \`280px\` wide, \`10px\` high, outer distance \`14px 0\`, corners \`5px\`, ground \`linear-gradient(90deg, #db2777 60%, #fbcfe8 0)\`
- **\`.s::-webkit-slider-thumb\`**: without the look of the browser, \`30px\` wide, \`30px\` high, border \`4px solid white\`, round as a circle, ground \`#db2777\`, shadow \`0 2px 8px rgb(0 0 0 / 30%)\``, hi: `Design sheet:

- **\`.s\`**: browser ke look ke bina, \`280px\` chauda, \`10px\` ooncha, bahar \`14px 0\` doori, kone \`5px\`, zameen \`linear-gradient(90deg, #db2777 60%, #fbcfe8 0)\`
- **\`.s::-webkit-slider-thumb\`**: browser ke look ke bina, \`30px\` chauda, \`30px\` ooncha, border \`4px solid white\`, gol, circle jaisa, zameen \`#db2777\`, shadow \`0 2px 8px rgb(0 0 0 / 30%)\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 18px system-ui;
  }
  label {
    cursor: pointer;
  }
}
</style>
<input type="range" class="s" value="60" aria-label="Volume">`, starter: '', test: 'return sheet(".s {\\n  appearance: none;\\n  width: 280px;\\n  height: 10px;\\n  margin: 14px 0;\\n  border-radius: 5px;\\n  background: linear-gradient(90deg, #db2777 60%, #fbcfe8 0);\\n}\\n.s::-webkit-slider-thumb {\\n  appearance: none;\\n  width: 30px;\\n  height: 30px;\\n  border: 4px solid white;\\n  border-radius: 50%;\\n  background: #db2777;\\n  box-shadow: 0 2px 8px rgb(0 0 0 / 30%);\\n}");', solution: `.s {
  appearance: none;
  width: 280px;
  height: 10px;
  margin: 14px 0;
  border-radius: 5px;
  background: linear-gradient(90deg, #db2777 60%, #fbcfe8 0);
}
.s::-webkit-slider-thumb {
  appearance: none;
  width: 30px;
  height: 30px;
  border: 4px solid white;
  border-radius: 50%;
  background: #db2777;
  box-shadow: 0 2px 8px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties you need: `appearance`, `width`, `height`, `margin`, `border-radius`, `background`, `border`, `box-shadow`', hi: 'Ye properties lagengi: `appearance`, `width`, `height`, `margin`, `border-radius`, `background`, `border`, `box-shadow`' } } },
    { h: { en: 'Accept with a button that wakes up', hi: 'Jaagne wala button' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, \`14px\` between them, \`justify-items: start\`
- **\`.s button\`**: \`14px 26px\` air inside, no border, corners \`12px\`, ground \`#166534\`, letters \`white\`, font \`700 17px system-ui\`, \`opacity\` changes in \`0.3s\`
- **\`.s:invalid button\`**: opacity \`0.35\`, clicks go through it`, hi: `Design sheet:

- **\`.s\`**: ek grid, beech mein \`14px\`, \`justify-items: start\`
- **\`.s button\`**: andar \`14px 26px\` hawa, bina border, kone \`12px\`, zameen \`#166534\`, akshar \`white\`, font \`700 17px system-ui\`, \`opacity\` \`0.3s\` mein badle
- **\`.s:invalid button\`**: opacity \`0.35\`, click uske paar jaaye` }, html: `<style data-cs>
@layer base {
  body {
    font: 18px system-ui;
  }
  label {
    cursor: pointer;
  }
}
</style>
<form class="s">
  <label>
    <input type="checkbox" required> I will bring the book back</label>
    <button>Take it home</button>
  </form>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 14px;\\n  justify-items: start;\\n}\\n.s button {\\n  padding: 14px 26px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #166534;\\n  color: white;\\n  font: 700 17px system-ui;\\n  transition: opacity 0.3s;\\n}\\n.s:invalid button {\\n  opacity: 0.35;\\n  pointer-events: none;\\n}");', solution: `.s {
  display: grid;
  gap: 14px;
  justify-items: start;
}
.s button {
  padding: 14px 26px;
  border: 0;
  border-radius: 12px;
  background: #166534;
  color: white;
  font: 700 17px system-ui;
  transition: opacity 0.3s;
}
.s:invalid button {
  opacity: 0.35;
  pointer-events: none;
}`, hint: { en: 'Properties you need: `display`, `gap`, `justify-items`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `transition`, `opacity`, `pointer-events`', hi: 'Ye properties lagengi: `display`, `gap`, `justify-items`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `transition`, `opacity`, `pointer-events`' } } },
  ],
};
