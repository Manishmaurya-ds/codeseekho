export default {
  id: 'css-switch-1',
  title: { en: 'Switches and choices 1', hi: 'Switches aur choices 1' },
  blocks: [
    { en: 'All of these are real checkboxes and radio buttons. Blind people and keyboards can use them, no script needed.', hi: 'Ye sab asli checkbox aur radio button hain. Blind log aur keyboard inhe use kar sakte hain, script nahi chahiye.' },
    { h: { en: 'The switch of a phone', hi: 'Phone ka switch' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: without the look of the browser, the reference for what lies on it, \`56px\` wide, \`32px\` high, outer distance \`0 8px 0 0\`, \`vertical-align: middle\`, corners \`16px\`, ground \`#d1d5db\`, \`background-color\` changes in \`0.25s\`
- **\`.s::before\`**: content \`""\`, lies freely on its parent, \`3px\` from the top, \`3px\` from the left, \`26px\` wide, \`26px\` high, round as a circle, ground \`white\`, shadow \`0 2px 5px rgb(0 0 0 / 25%)\`, \`translate\` changes in \`0.25s\`
- **\`.s:checked\`**: ground \`#22c55e\`
- **\`.s:checked::before\`**: moved by \`24px 0\``, hi: `Design sheet:

- **\`.s\`**: browser ke look ke bina, uske upar wali cheezon ka sandarbh, \`56px\` chauda, \`32px\` ooncha, bahar \`0 8px 0 0\` doori, \`vertical-align: middle\`, kone \`16px\`, zameen \`#d1d5db\`, \`background-color\` \`0.25s\` mein badle
- **\`.s::before\`**: content \`""\`, parent par aazaad, upar se \`3px\`, left se \`3px\`, \`26px\` chauda, \`26px\` ooncha, gol, circle jaisa, zameen \`white\`, shadow \`0 2px 5px rgb(0 0 0 / 25%)\`, \`translate\` \`0.25s\` mein badle
- **\`.s:checked\`**: zameen \`#22c55e\`
- **\`.s:checked::before\`**: \`24px 0\` khiska` }, html: `<style data-cs>
@layer base {
  body {
    font: 18px system-ui;
  }
  label {
    cursor: pointer;
  }
}
</style>
<label>
  <input type="checkbox" class="s" checked> Wi-Fi</label>`, starter: `.s {

}
.s::before {

}
.s:checked {

}
.s:checked::before {

}`, test: 'return sheet(".s {\\n  appearance: none;\\n  position: relative;\\n  width: 56px;\\n  height: 32px;\\n  margin: 0 8px 0 0;\\n  vertical-align: middle;\\n  border-radius: 16px;\\n  background: #d1d5db;\\n  transition: background-color 0.25s;\\n}\\n.s::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 3px;\\n  left: 3px;\\n  width: 26px;\\n  height: 26px;\\n  border-radius: 50%;\\n  background: white;\\n  box-shadow: 0 2px 5px rgb(0 0 0 / 25%);\\n  transition: translate 0.25s;\\n}\\n.s:checked {\\n  background: #22c55e;\\n}\\n.s:checked::before {\\n  translate: 24px 0;\\n}");', solution: `.s {
  appearance: none;
  position: relative;
  width: 56px;
  height: 32px;
  margin: 0 8px 0 0;
  vertical-align: middle;
  border-radius: 16px;
  background: #d1d5db;
  transition: background-color 0.25s;
}
.s::before {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 2px 5px rgb(0 0 0 / 25%);
  transition: translate 0.25s;
}
.s:checked {
  background: #22c55e;
}
.s:checked::before {
  translate: 24px 0;
}`, hint: { en: 'Properties you need: `appearance`, `position`, `width`, `height`, `margin`, `vertical-align`, `border-radius`, `background`, `transition`, `content`, `top`, `left`, `box-shadow`, `translate`', hi: 'Ye properties lagengi: `appearance`, `position`, `width`, `height`, `margin`, `vertical-align`, `border-radius`, `background`, `transition`, `content`, `top`, `left`, `box-shadow`, `translate`' } } },
    { h: { en: 'Day and night', hi: 'Din aur raat' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: without the look of the browser, the reference for what lies on it, what sticks out is cut off, \`84px\` wide, \`42px\` high, no margin, \`vertical-align: middle\`, corners \`21px\`, ground \`linear-gradient(#7dd3fc, #bae6fd)\`, \`filter\` changes in \`0.4s\`
- **\`.s::before\`**: content \`""\`, lies freely on its parent, \`5px\` from the top, \`5px\` from the left, \`32px\` wide, \`32px\` high, round as a circle, ground \`#fde047\`, \`translate\` changes in \`0.4s\`, \`box-shadow\` changes in \`0.4s\`, \`background-color\` changes in \`0.4s\`
- **\`.s:checked\`**: ground \`linear-gradient(#1e1b4b, #312e81)\`
- **\`.s:checked::before\`**: moved by \`42px 0\`, ground \`transparent\`, shadow \`inset -9px -4px 0 #fef9c3\``, hi: `Design sheet:

- **\`.s\`**: browser ke look ke bina, uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`84px\` chauda, \`42px\` ooncha, bina margin, \`vertical-align: middle\`, kone \`21px\`, zameen \`linear-gradient(#7dd3fc, #bae6fd)\`, \`filter\` \`0.4s\` mein badle
- **\`.s::before\`**: content \`""\`, parent par aazaad, upar se \`5px\`, left se \`5px\`, \`32px\` chauda, \`32px\` ooncha, gol, circle jaisa, zameen \`#fde047\`, \`translate\` \`0.4s\` mein badle, \`box-shadow\` \`0.4s\` mein badle, \`background-color\` \`0.4s\` mein badle
- **\`.s:checked\`**: zameen \`linear-gradient(#1e1b4b, #312e81)\`
- **\`.s:checked::before\`**: \`42px 0\` khiska, zameen \`transparent\`, shadow \`inset -9px -4px 0 #fef9c3\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 18px system-ui;
  }
  label {
    cursor: pointer;
  }
}
</style>
<label>
  <input type="checkbox" class="s"> Mode</label>`, starter: '', test: 'return sheet(".s {\\n  appearance: none;\\n  position: relative;\\n  overflow: hidden;\\n  width: 84px;\\n  height: 42px;\\n  margin: 0;\\n  vertical-align: middle;\\n  border-radius: 21px;\\n  background: linear-gradient(#7dd3fc, #bae6fd);\\n  transition: filter 0.4s;\\n}\\n.s::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 5px;\\n  left: 5px;\\n  width: 32px;\\n  height: 32px;\\n  border-radius: 50%;\\n  background: #fde047;\\n  transition: translate 0.4s, box-shadow 0.4s, background-color 0.4s;\\n}\\n.s:checked {\\n  background: linear-gradient(#1e1b4b, #312e81);\\n}\\n.s:checked::before {\\n  translate: 42px 0;\\n  background-color: transparent;\\n  box-shadow: inset -9px -4px 0 #fef9c3;\\n}");', solution: `.s {
  appearance: none;
  position: relative;
  overflow: hidden;
  width: 84px;
  height: 42px;
  margin: 0;
  vertical-align: middle;
  border-radius: 21px;
  background: linear-gradient(#7dd3fc, #bae6fd);
  transition: filter 0.4s;
}
.s::before {
  content: "";
  position: absolute;
  top: 5px;
  left: 5px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #fde047;
  transition: translate 0.4s, box-shadow 0.4s, background-color 0.4s;
}
.s:checked {
  background: linear-gradient(#1e1b4b, #312e81);
}
.s:checked::before {
  translate: 42px 0;
  background-color: transparent;
  box-shadow: inset -9px -4px 0 #fef9c3;
}`, hint: { en: 'Properties you need: `appearance`, `position`, `overflow`, `width`, `height`, `margin`, `vertical-align`, `border-radius`, `background`, `transition`, `content`, `top`, `left`, `translate`, `background-color`, `box-shadow`', hi: 'Ye properties lagengi: `appearance`, `position`, `overflow`, `width`, `height`, `margin`, `vertical-align`, `border-radius`, `background`, `transition`, `content`, `top`, `left`, `translate`, `background-color`, `box-shadow`' } } },
    { h: { en: 'A tick that draws itself', hi: 'Tick jo khud bane' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: without the look of the browser, the reference for what lies on it, \`30px\` wide, \`30px\` high, outer distance \`0 8px 0 0\`, \`vertical-align: middle\`, border \`3px solid #64748b\`, corners \`8px\`, \`background-color\` changes in \`0.2s\`
- **\`.s::before\`**: content \`""\`, lies freely on its parent, \`7px\` from the left, \`1px\` from the top, \`7px\` wide, \`14px\` high, border \`solid white\`, border width \`0 4px 4px 0\`, turned by \`45deg\`, cut out with \`inset(100% 0 0 0)\`, \`clip-path\` changes in \`0.25s\`
- **\`.s:checked\`**: border colour \`#2563eb\`, ground \`#2563eb\`
- **\`.s:checked::before\`**: cut out with \`inset(-4px)\``, hi: `Design sheet:

- **\`.s\`**: browser ke look ke bina, uske upar wali cheezon ka sandarbh, \`30px\` chauda, \`30px\` ooncha, bahar \`0 8px 0 0\` doori, \`vertical-align: middle\`, border \`3px solid #64748b\`, kone \`8px\`, \`background-color\` \`0.2s\` mein badle
- **\`.s::before\`**: content \`""\`, parent par aazaad, left se \`7px\`, upar se \`1px\`, \`7px\` chauda, \`14px\` ooncha, border \`solid white\`, border ki motai \`0 4px 4px 0\`, \`45deg\` ghooma, \`inset(100% 0 0 0)\` se kata, \`clip-path\` \`0.25s\` mein badle
- **\`.s:checked\`**: border ka rang \`#2563eb\`, zameen \`#2563eb\`
- **\`.s:checked::before\`**: \`inset(-4px)\` se kata` }, html: `<style data-cs>
@layer base {
  body {
    font: 18px system-ui;
  }
  label {
    cursor: pointer;
  }
}
</style>
<label>
  <input type="checkbox" class="s"> I have read it</label>`, starter: '', test: 'return sheet(".s {\\n  appearance: none;\\n  position: relative;\\n  width: 30px;\\n  height: 30px;\\n  margin: 0 8px 0 0;\\n  vertical-align: middle;\\n  border: 3px solid #64748b;\\n  border-radius: 8px;\\n  transition: background-color 0.2s;\\n}\\n.s::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 7px;\\n  top: 1px;\\n  width: 7px;\\n  height: 14px;\\n  border: solid white;\\n  border-width: 0 4px 4px 0;\\n  rotate: 45deg;\\n  clip-path: inset(100% 0 0 0);\\n  transition: clip-path 0.25s;\\n}\\n.s:checked {\\n  border-color: #2563eb;\\n  background: #2563eb;\\n}\\n.s:checked::before {\\n  clip-path: inset(-4px);\\n}");', solution: `.s {
  appearance: none;
  position: relative;
  width: 30px;
  height: 30px;
  margin: 0 8px 0 0;
  vertical-align: middle;
  border: 3px solid #64748b;
  border-radius: 8px;
  transition: background-color 0.2s;
}
.s::before {
  content: "";
  position: absolute;
  left: 7px;
  top: 1px;
  width: 7px;
  height: 14px;
  border: solid white;
  border-width: 0 4px 4px 0;
  rotate: 45deg;
  clip-path: inset(100% 0 0 0);
  transition: clip-path 0.25s;
}
.s:checked {
  border-color: #2563eb;
  background: #2563eb;
}
.s:checked::before {
  clip-path: inset(-4px);
}`, hint: { en: 'Properties you need: `appearance`, `position`, `width`, `height`, `margin`, `vertical-align`, `border`, `border-radius`, `transition`, `content`, `left`, `top`, `border-width`, `rotate`, `clip-path`, `border-color`, `background`', hi: 'Ye properties lagengi: `appearance`, `position`, `width`, `height`, `margin`, `vertical-align`, `border`, `border-radius`, `transition`, `content`, `left`, `top`, `border-width`, `rotate`, `clip-path`, `border-color`, `background`' } } },
    { h: { en: 'Choose a size', hi: 'Size chuno' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: its children side by side, \`10px\` between them
- **\`.s label\`**: a grid, everything in the middle of its cell, both ways, \`52px\` wide, \`52px\` high, border \`2px solid #cbd5e1\`, corners \`14px\`, weight \`700\`
- **\`.s input\`**: lies freely on its parent, opacity \`0\`
- **\`.s label:has(:checked)\`**: border colour \`#111827\`, ground \`#111827\`, letters \`white\``, hi: `Design sheet:

- **\`.s\`**: bachche saath-saath, beech mein \`10px\`
- **\`.s label\`**: ek grid, sab apne cell ke beech, dono taraf se, \`52px\` chauda, \`52px\` ooncha, border \`2px solid #cbd5e1\`, kone \`14px\`, motai \`700\`
- **\`.s input\`**: parent par aazaad, opacity \`0\`
- **\`.s label:has(:checked)\`**: border ka rang \`#111827\`, zameen \`#111827\`, akshar \`white\`` }, html: `<style data-cs>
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
    <input type="radio" name="z">S</label>
    <label>
      <input type="radio" name="z" checked>M</label>
      <label>
        <input type="radio" name="z">L</label>
      </div>`, starter: `.s {

}
.s label {

}
.s input {

}
.s label:has(:checked) {

}`, test: 'return sheet(".s {\\n  display: flex;\\n  gap: 10px;\\n}\\n.s label {\\n  display: grid;\\n  place-items: center;\\n  width: 52px;\\n  height: 52px;\\n  border: 2px solid #cbd5e1;\\n  border-radius: 14px;\\n  font-weight: 700;\\n}\\n.s input {\\n  position: absolute;\\n  opacity: 0;\\n}\\n.s label:has(:checked) {\\n  border-color: #111827;\\n  background: #111827;\\n  color: white;\\n}");', solution: `.s {
  display: flex;
  gap: 10px;
}
.s label {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border: 2px solid #cbd5e1;
  border-radius: 14px;
  font-weight: 700;
}
.s input {
  position: absolute;
  opacity: 0;
}
.s label:has(:checked) {
  border-color: #111827;
  background: #111827;
  color: white;
}`, hint: { en: 'Properties you need: `display`, `gap`, `place-items`, `width`, `height`, `border`, `border-radius`, `font-weight`, `position`, `opacity`, `border-color`, `background`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `place-items`, `width`, `height`, `border`, `border-radius`, `font-weight`, `position`, `opacity`, `border-color`, `background`, `color`' } } },
    { h: { en: 'Choose a colour', hi: 'Rang chuno' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: its children side by side, \`18px\` between them, \`8px\` air inside
- **\`.s input\`**: without the look of the browser, \`36px\` wide, \`36px\` high, no margin, round as a circle, ground \`var(--c)\`, the hand as pointer
- **\`.s input:checked\`**: \`outline: 3px solid var(--c)\`, \`outline-offset: 4px\``, hi: `Design sheet:

- **\`.s\`**: bachche saath-saath, beech mein \`18px\`, andar \`8px\` hawa
- **\`.s input\`**: browser ke look ke bina, \`36px\` chauda, \`36px\` ooncha, bina margin, gol, circle jaisa, zameen \`var(--c)\`, pointer haath ban jaaye
- **\`.s input:checked\`**: \`outline: 3px solid var(--c)\`, \`outline-offset: 4px\`` }, html: `<style data-cs>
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
  <input type="radio" name="c" style="--c: #b91c1c" aria-label="Red" checked>
  <input type="radio" name="c" style="--c: #15803d" aria-label="Green">
  <input type="radio" name="c" style="--c: #1d4ed8" aria-label="Blue">
</div>`, starter: '', test: 'return sheet(".s {\\n  display: flex;\\n  gap: 18px;\\n  padding: 8px;\\n}\\n.s input {\\n  appearance: none;\\n  width: 36px;\\n  height: 36px;\\n  margin: 0;\\n  border-radius: 50%;\\n  background: var(--c);\\n  cursor: pointer;\\n}\\n.s input:checked {\\n  outline: 3px solid var(--c);\\n  outline-offset: 4px;\\n}");', solution: `.s {
  display: flex;
  gap: 18px;
  padding: 8px;
}
.s input {
  appearance: none;
  width: 36px;
  height: 36px;
  margin: 0;
  border-radius: 50%;
  background: var(--c);
  cursor: pointer;
}
.s input:checked {
  outline: 3px solid var(--c);
  outline-offset: 4px;
}`, hint: { en: 'Properties you need: `display`, `gap`, `padding`, `appearance`, `width`, `height`, `margin`, `border-radius`, `background`, `cursor`, `outline`, `outline-offset`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `appearance`, `width`, `height`, `margin`, `border-radius`, `background`, `cursor`, `outline`, `outline-offset`' } } },
    { h: { en: 'Cards to choose from', hi: 'Cards mein se chuno' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, \`12px\` between them, at most \`320px\` wide
- **\`.s label\`**: a grid, columns \`auto 1fr\`, \`2px 12px\` between them, middle from top to bottom, \`16px\` air inside, border \`2px solid #e2e8f0\`, corners \`16px\`
- **\`.s input\`**: two rows high, \`20px\` wide, \`20px\` high, colour of the tick \`#7c3aed\`
- **\`.s small\`**: letters \`#64748b\`
- **\`.s label:has(:checked)\`**: border colour \`#7c3aed\`, ground \`#f5f3ff\``, hi: `Design sheet:

- **\`.s\`**: ek grid, beech mein \`12px\`, zyada se zyada \`320px\` chauda
- **\`.s label\`**: ek grid, column \`auto 1fr\`, beech mein \`2px 12px\`, upar-neeche se beech mein, andar \`16px\` hawa, border \`2px solid #e2e8f0\`, kone \`16px\`
- **\`.s input\`**: do row ooncha, \`20px\` chauda, \`20px\` ooncha, tick ka rang \`#7c3aed\`
- **\`.s small\`**: akshar \`#64748b\`
- **\`.s label:has(:checked)\`**: border ka rang \`#7c3aed\`, zameen \`#f5f3ff\`` }, html: `<style data-cs>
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
    <input type="radio" name="k" checked>
    <b>By boat</b>
    <small>Friday, free</small>
  </label>
  <label>
    <input type="radio" name="k">
    <b>By bike</b>
    <small>Tomorrow, ₹60</small>
  </label>
</div>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  gap: 12px;\\n  max-width: 320px;\\n}\\n.s label {\\n  display: grid;\\n  grid-template-columns: auto 1fr;\\n  gap: 2px 12px;\\n  align-items: center;\\n  padding: 16px;\\n  border: 2px solid #e2e8f0;\\n  border-radius: 16px;\\n}\\n.s input {\\n  grid-row: span 2;\\n  width: 20px;\\n  height: 20px;\\n  accent-color: #7c3aed;\\n}\\n.s small {\\n  color: #64748b;\\n}\\n.s label:has(:checked) {\\n  border-color: #7c3aed;\\n  background: #f5f3ff;\\n}");', solution: `.s {
  display: grid;
  gap: 12px;
  max-width: 320px;
}
.s label {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 12px;
  align-items: center;
  padding: 16px;
  border: 2px solid #e2e8f0;
  border-radius: 16px;
}
.s input {
  grid-row: span 2;
  width: 20px;
  height: 20px;
  accent-color: #7c3aed;
}
.s small {
  color: #64748b;
}
.s label:has(:checked) {
  border-color: #7c3aed;
  background: #f5f3ff;
}`, hint: { en: 'Properties you need: `display`, `gap`, `max-width`, `grid-template-columns`, `align-items`, `padding`, `border`, `border-radius`, `grid-row`, `width`, `height`, `accent-color`, `color`, `border-color`, `background`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `grid-template-columns`, `align-items`, `padding`, `border`, `border-radius`, `grid-row`, `width`, `height`, `accent-color`, `color`, `border-color`, `background`' } } },
  ],
};
