export default {
  id: 'css-field',
  title: { en: 'Fields and forms', hi: 'Fields aur forms' },
  blocks: [
    { en: 'Fields decide whether somebody finishes your form. Large, calm, clear.', hi: 'Field tay karti hai ki koi form poora karega ya nahi. Bada, shaant, saaf.' },
    { h: { en: 'Search with a lens', hi: 'Lens wala search' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: its children side by side, middle from top to bottom, \`10px\` between them, at most \`360px\` wide, \`0 18px\` air inside, border \`2px solid transparent\`, ends round like a pill (\`99px\`), ground \`#f1f3f8\`
- **\`.s input\`**: flex \`1\`, at least \`0\` wide, \`14px 0\` air inside, no border, no outline, no ground, the font of the page
- **\`.s:focus-within\`**: border colour \`#4f46e5\`, ground \`white\``, hi: `Design sheet:

- **\`.s\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`10px\`, zyada se zyada \`360px\` chauda, andar \`0 18px\` hawa, border \`2px solid transparent\`, dono sire capsule jaise gol (\`99px\`), zameen \`#f1f3f8\`
- **\`.s input\`**: flex \`1\`, kam se kam \`0\` chauda, andar \`14px 0\` hawa, bina border, outline nahi, bina zameen, page ka font
- **\`.s:focus-within\`**: border ka rang \`#4f46e5\`, zameen \`white\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<label class="s">
  <span>🔎</span>
  <input type="search" placeholder="Search 400 recipes">
</label>`, starter: `.s {

}
.s input {

}
.s:focus-within {

}`, test: 'return sheet(".s {\\n  display: flex;\\n  align-items: center;\\n  gap: 10px;\\n  max-width: 360px;\\n  padding: 0 18px;\\n  border: 2px solid transparent;\\n  border-radius: 99px;\\n  background: #f1f3f8;\\n}\\n.s input {\\n  flex: 1;\\n  min-width: 0;\\n  padding: 14px 0;\\n  border: 0;\\n  outline: 0;\\n  background: none;\\n  font: inherit;\\n}\\n.s:focus-within {\\n  border-color: #4f46e5;\\n  background: white;\\n}");', solution: `.s {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 360px;
  padding: 0 18px;
  border: 2px solid transparent;
  border-radius: 99px;
  background: #f1f3f8;
}
.s input {
  flex: 1;
  min-width: 0;
  padding: 14px 0;
  border: 0;
  outline: 0;
  background: none;
  font: inherit;
}
.s:focus-within {
  border-color: #4f46e5;
  background: white;
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `max-width`, `padding`, `border`, `border-radius`, `background`, `flex`, `min-width`, `outline`, `font`, `border-color`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `max-width`, `padding`, `border`, `border-radius`, `background`, `flex`, `min-width`, `outline`, `font`, `border-color`' } } },
    { h: { en: 'Letter from the word in the field', hi: 'Upar jaata shabd' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: the reference for what lies on it, at most \`340px\` wide
- **\`.s input\`**: \`100%\` wide, \`26px 16px 10px\` air inside, border \`2px solid #cbd5e1\`, corners \`14px\`, the font of the page
- **\`.s label\`**: lies freely on its parent, \`18px\` from the left, \`19px\` from the top, letters \`#64748b\`, clicks go through it, the nail for turning at \`0 0\`, \`translate\` changes in \`0.2s\`, \`scale\` changes in \`0.2s\`
- **\`.s input:focus + label, .s input:not(:placeholder-shown) + label\`**: moved by \`0 -10px\`, size times \`0.75\``, hi: `Design sheet:

- **\`.s\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`340px\` chauda
- **\`.s input\`**: \`100%\` chauda, andar \`26px 16px 10px\` hawa, border \`2px solid #cbd5e1\`, kone \`14px\`, page ka font
- **\`.s label\`**: parent par aazaad, left se \`18px\`, upar se \`19px\`, akshar \`#64748b\`, click uske paar jaaye, ghoomne ki keel \`0 0\` par, \`translate\` \`0.2s\` mein badle, \`scale\` \`0.2s\` mein badle
- **\`.s input:focus + label, .s input:not(:placeholder-shown) + label\`**: \`0 -10px\` khiska, size \`0.75\` guna` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<div class="s">
  <input id="n" placeholder=" ">
  <label for="n">Your name</label>
</div>`, starter: '', test: 'return sheet(".s {\\n  position: relative;\\n  max-width: 340px;\\n}\\n.s input {\\n  width: 100%;\\n  padding: 26px 16px 10px;\\n  border: 2px solid #cbd5e1;\\n  border-radius: 14px;\\n  font: inherit;\\n}\\n.s label {\\n  position: absolute;\\n  left: 18px;\\n  top: 19px;\\n  color: #64748b;\\n  pointer-events: none;\\n  transform-origin: 0 0;\\n  transition: translate 0.2s, scale 0.2s;\\n}\\n.s input:focus + label, .s input:not(:placeholder-shown) + label {\\n  translate: 0 -10px;\\n  scale: 0.75;\\n}");', solution: `.s {
  position: relative;
  max-width: 340px;
}
.s input {
  width: 100%;
  padding: 26px 16px 10px;
  border: 2px solid #cbd5e1;
  border-radius: 14px;
  font: inherit;
}
.s label {
  position: absolute;
  left: 18px;
  top: 19px;
  color: #64748b;
  pointer-events: none;
  transform-origin: 0 0;
  transition: translate 0.2s, scale 0.2s;
}
.s input:focus + label, .s input:not(:placeholder-shown) + label {
  translate: 0 -10px;
  scale: 0.75;
}`, hint: { en: 'Properties you need: `position`, `max-width`, `width`, `padding`, `border`, `border-radius`, `font`, `left`, `top`, `color`, `pointer-events`, `transform-origin`, `transition`, `translate`, `scale`', hi: 'Ye properties lagengi: `position`, `max-width`, `width`, `padding`, `border`, `border-radius`, `font`, `left`, `top`, `color`, `pointer-events`, `transform-origin`, `transition`, `translate`, `scale`' } } },
    { h: { en: 'Six boxes for a code', hi: 'Code ke chhe box' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, six equal columns, \`8px\` between them, at most \`330px\` wide
- **\`.s input\`**: \`100%\` wide, shape \`4 / 5\` (width to height), border \`2px solid #d1d5db\`, corners \`12px\`, text in the middle, font \`700 26px system-ui\`
- **\`.s input:focus\`**: no outline, border colour \`#0891b2\`, shadow \`0 0 0 4px rgb(8 145 178 / 20%)\``, hi: `Design sheet:

- **\`.s\`**: ek grid, chhe barabar column, beech mein \`8px\`, zyada se zyada \`330px\` chauda
- **\`.s input\`**: \`100%\` chauda, shape \`4 / 5\` (chaudai aur oonchai), border \`2px solid #d1d5db\`, kone \`12px\`, text beech mein, font \`700 26px system-ui\`
- **\`.s input:focus\`**: outline nahi, border ka rang \`#0891b2\`, shadow \`0 0 0 4px rgb(8 145 178 / 20%)\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<div class="s">
  <input maxlength="1" value="4" aria-label="1">
  <input maxlength="1" value="0" aria-label="2">
  <input maxlength="1" value="7" aria-label="3">
  <input maxlength="1" aria-label="4">
  <input maxlength="1" aria-label="5">
  <input maxlength="1" aria-label="6">
</div>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  grid-template-columns: repeat(6, 1fr);\\n  gap: 8px;\\n  max-width: 330px;\\n}\\n.s input {\\n  width: 100%;\\n  aspect-ratio: 4 / 5;\\n  border: 2px solid #d1d5db;\\n  border-radius: 12px;\\n  text-align: center;\\n  font: 700 26px system-ui;\\n}\\n.s input:focus {\\n  outline: 0;\\n  border-color: #0891b2;\\n  box-shadow: 0 0 0 4px rgb(8 145 178 / 20%);\\n}");', solution: `.s {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  max-width: 330px;
}
.s input {
  width: 100%;
  aspect-ratio: 4 / 5;
  border: 2px solid #d1d5db;
  border-radius: 12px;
  text-align: center;
  font: 700 26px system-ui;
}
.s input:focus {
  outline: 0;
  border-color: #0891b2;
  box-shadow: 0 0 0 4px rgb(8 145 178 / 20%);
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `max-width`, `width`, `aspect-ratio`, `border`, `border-radius`, `text-align`, `font`, `outline`, `border-color`, `box-shadow`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `max-width`, `width`, `aspect-ratio`, `border`, `border-radius`, `text-align`, `font`, `outline`, `border-color`, `box-shadow`' } } },
    { h: { en: 'News by mail in one line', hi: 'Ek line mein newsletter' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: its children side by side, at most \`400px\` wide, \`6px\` air inside, corners \`16px\`, ground \`white\`, shadow \`0 10px 34px rgb(31 41 55 / 16%)\`
- **\`.s input\`**: flex \`1\`, at least \`0\` wide, \`12px 14px\` air inside, no border, no outline, the font of the page
- **\`.s button\`**: \`12px 18px\` air inside, no border, corners \`11px\`, ground \`#1f2937\`, letters \`white\`, font \`600 16px system-ui\``, hi: `Design sheet:

- **\`.s\`**: bachche saath-saath, zyada se zyada \`400px\` chauda, andar \`6px\` hawa, kone \`16px\`, zameen \`white\`, shadow \`0 10px 34px rgb(31 41 55 / 16%)\`
- **\`.s input\`**: flex \`1\`, kam se kam \`0\` chauda, andar \`12px 14px\` hawa, bina border, outline nahi, page ka font
- **\`.s button\`**: andar \`12px 18px\` hawa, bina border, kone \`11px\`, zameen \`#1f2937\`, akshar \`white\`, font \`600 16px system-ui\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<form class="s">
  <input type="email" placeholder="you@example.com" aria-label="Mail">
  <button>Send me one</button>
</form>`, starter: `.s {

}
.s input {

}
.s button {

}`, test: 'return sheet(".s {\\n  display: flex;\\n  max-width: 400px;\\n  padding: 6px;\\n  border-radius: 16px;\\n  background: white;\\n  box-shadow: 0 10px 34px rgb(31 41 55 / 16%);\\n}\\n.s input {\\n  flex: 1;\\n  min-width: 0;\\n  padding: 12px 14px;\\n  border: 0;\\n  outline: 0;\\n  font: inherit;\\n}\\n.s button {\\n  padding: 12px 18px;\\n  border: 0;\\n  border-radius: 11px;\\n  background: #1f2937;\\n  color: white;\\n  font: 600 16px system-ui;\\n}");', solution: `.s {
  display: flex;
  max-width: 400px;
  padding: 6px;
  border-radius: 16px;
  background: white;
  box-shadow: 0 10px 34px rgb(31 41 55 / 16%);
}
.s input {
  flex: 1;
  min-width: 0;
  padding: 12px 14px;
  border: 0;
  outline: 0;
  font: inherit;
}
.s button {
  padding: 12px 18px;
  border: 0;
  border-radius: 11px;
  background: #1f2937;
  color: white;
  font: 600 16px system-ui;
}`, hint: { en: 'Properties you need: `display`, `max-width`, `padding`, `border-radius`, `background`, `box-shadow`, `flex`, `min-width`, `border`, `outline`, `font`, `color`', hi: 'Ye properties lagengi: `display`, `max-width`, `padding`, `border-radius`, `background`, `box-shadow`, `flex`, `min-width`, `border`, `outline`, `font`, `color`' } } },
    { h: { en: 'Credit card as a form (test only)', hi: 'Card jaisa form (sirf test)' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, \`16px\` between them, the content at the bottom, at most \`340px\` wide, shape \`1.586\` (width to height), \`24px\` air inside, corners \`20px\`, ground \`linear-gradient(135deg, #0f172a, #334155 60%, #0f766e)\`, letters \`white\`
- **\`.s label\`**: a grid, \`2px\` between them, letters \`12px\` big, opacity \`0.9\`
- **\`.s input\`**: \`4px 0\` air inside, no border, line below \`1px solid rgb(255 255 255 / 35%)\`, no ground, letters \`white\`, font \`600 18px 'Courier New', monospace\``, hi: `Design sheet:

- **\`.s\`**: ek grid, beech mein \`16px\`, content neeche, zyada se zyada \`340px\` chauda, shape \`1.586\` (chaudai aur oonchai), andar \`24px\` hawa, kone \`20px\`, zameen \`linear-gradient(135deg, #0f172a, #334155 60%, #0f766e)\`, akshar \`white\`
- **\`.s label\`**: ek grid, beech mein \`2px\`, akshar \`12px\` bade, opacity \`0.9\`
- **\`.s input\`**: andar \`4px 0\` hawa, bina border, neeche line \`1px solid rgb(255 255 255 / 35%)\`, bina zameen, akshar \`white\`, font \`600 18px 'Courier New', monospace\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<form class="s">
  <label>Name on the card<input value="ASHA VERMA">
  </label>
  <label>Number<input value="0000 0000 0000 0000">
  </label>
</form>`, starter: '', test: `return sheet(".s {\\n  display: grid;\\n  gap: 16px;\\n  align-content: end;\\n  max-width: 340px;\\n  aspect-ratio: 1.586;\\n  padding: 24px;\\n  border-radius: 20px;\\n  background: linear-gradient(135deg, #0f172a, #334155 60%, #0f766e);\\n  color: white;\\n}\\n.s label {\\n  display: grid;\\n  gap: 2px;\\n  font-size: 12px;\\n  opacity: 0.9;\\n}\\n.s input {\\n  padding: 4px 0;\\n  border: 0;\\n  border-bottom: 1px solid rgb(255 255 255 / 35%);\\n  background: none;\\n  color: white;\\n  font: 600 18px 'Courier New', monospace;\\n}");`, solution: `.s {
  display: grid;
  gap: 16px;
  align-content: end;
  max-width: 340px;
  aspect-ratio: 1.586;
  padding: 24px;
  border-radius: 20px;
  background: linear-gradient(135deg, #0f172a, #334155 60%, #0f766e);
  color: white;
}
.s label {
  display: grid;
  gap: 2px;
  font-size: 12px;
  opacity: 0.9;
}
.s input {
  padding: 4px 0;
  border: 0;
  border-bottom: 1px solid rgb(255 255 255 / 35%);
  background: none;
  color: white;
  font: 600 18px 'Courier New', monospace;
}`, hint: { en: 'Properties you need: `display`, `gap`, `align-content`, `max-width`, `aspect-ratio`, `padding`, `border-radius`, `background`, `color`, `font-size`, `opacity`, `border`, `border-bottom`, `font`', hi: 'Ye properties lagengi: `display`, `gap`, `align-content`, `max-width`, `aspect-ratio`, `padding`, `border-radius`, `background`, `color`, `font-size`, `opacity`, `border`, `border-bottom`, `font`' } } },
    { h: { en: 'Comment box with a face', hi: 'Chehre wala comment box' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, columns \`48px 1fr\`, \`10px 14px\` between them, at most \`380px\` wide, \`18px\` air inside, border \`1px solid #e5e7eb\`, corners \`20px\`
- **\`.s img\`**: \`48px\` wide, \`48px\` high, round as a circle, the picture fills its place without being squeezed
- **\`.s textarea\`**: \`12px\` air inside, no border, corners \`12px\`, ground \`#f3f4f6\`, the font of the page, \`resize: vertical\`
- **\`.s button\`**: columns \`2\`, \`justify-self: end\`, \`10px 24px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#ea580c\`, letters \`white\`, font \`700 15px system-ui\``, hi: `Design sheet:

- **\`.s\`**: ek grid, column \`48px 1fr\`, beech mein \`10px 14px\`, zyada se zyada \`380px\` chauda, andar \`18px\` hawa, border \`1px solid #e5e7eb\`, kone \`20px\`
- **\`.s img\`**: \`48px\` chauda, \`48px\` ooncha, gol, circle jaisa, picture bina dabe apni jagah bhare
- **\`.s textarea\`**: andar \`12px\` hawa, bina border, kone \`12px\`, zameen \`#f3f4f6\`, page ka font, \`resize: vertical\`
- **\`.s button\`**: column \`2\`, \`justify-self: end\`, andar \`10px 24px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#ea580c\`, akshar \`white\`, font \`700 15px system-ui\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<form class="s">
  <img src="photos/cat.jpg" alt="">
  <textarea rows="2" placeholder="Say something kind">
  </textarea>
  <button>Post</button>
</form>`, starter: '', test: 'return sheet(".s {\\n  display: grid;\\n  grid-template-columns: 48px 1fr;\\n  gap: 10px 14px;\\n  max-width: 380px;\\n  padding: 18px;\\n  border: 1px solid #e5e7eb;\\n  border-radius: 20px;\\n}\\n.s img {\\n  width: 48px;\\n  height: 48px;\\n  border-radius: 50%;\\n  object-fit: cover;\\n}\\n.s textarea {\\n  padding: 12px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #f3f4f6;\\n  font: inherit;\\n  resize: vertical;\\n}\\n.s button {\\n  grid-column: 2;\\n  justify-self: end;\\n  padding: 10px 24px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #ea580c;\\n  color: white;\\n  font: 700 15px system-ui;\\n}");', solution: `.s {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 10px 14px;
  max-width: 380px;
  padding: 18px;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
}
.s img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}
.s textarea {
  padding: 12px;
  border: 0;
  border-radius: 12px;
  background: #f3f4f6;
  font: inherit;
  resize: vertical;
}
.s button {
  grid-column: 2;
  justify-self: end;
  padding: 10px 24px;
  border: 0;
  border-radius: 99px;
  background: #ea580c;
  color: white;
  font: 700 15px system-ui;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `max-width`, `padding`, `border`, `border-radius`, `width`, `height`, `object-fit`, `background`, `font`, `resize`, `grid-column`, `justify-self`, `color`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `max-width`, `padding`, `border`, `border-radius`, `width`, `height`, `object-fit`, `background`, `font`, `resize`, `grid-column`, `justify-self`, `color`' } } },
    { h: { en: 'Filters as chips', hi: 'Chips jaise filter' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: its children side by side, what does not fit goes to the next line, \`8px\` between them
- **\`.s input\`**: lies freely on its parent, opacity \`0\`
- **\`.s label\`**: \`9px 16px\` air inside, border \`1px solid #d1d5db\`, ends round like a pill (\`99px\`), the hand as pointer, letters \`15px\` big
- **\`.s label:has(:checked)\`**: border colour \`#047857\`, ground \`#d1fae5\`, letters \`#065f46\`
- **\`.s label:has(:checked)::before\`**: content \`"✓ "\``, hi: `Design sheet:

- **\`.s\`**: bachche saath-saath, jo na aaye wo agli line mein, beech mein \`8px\`
- **\`.s input\`**: parent par aazaad, opacity \`0\`
- **\`.s label\`**: andar \`9px 16px\` hawa, border \`1px solid #d1d5db\`, dono sire capsule jaise gol (\`99px\`), pointer haath ban jaaye, akshar \`15px\` bade
- **\`.s label:has(:checked)\`**: border ka rang \`#047857\`, zameen \`#d1fae5\`, akshar \`#065f46\`
- **\`.s label:has(:checked)::before\`**: content \`"✓ "\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<div class="s">
  <label>
    <input type="checkbox" checked>Vegetarian</label>
    <label>
      <input type="checkbox">Under 20 minutes</label>
      <label>
        <input type="checkbox">One pot</label>
      </div>`, starter: `.s {

}
.s input {

}
.s label {

}
.s label:has(:checked) {

}
.s label:has(:checked)::before {

}`, test: 'return sheet(".s {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\n.s input {\\n  position: absolute;\\n  opacity: 0;\\n}\\n.s label {\\n  padding: 9px 16px;\\n  border: 1px solid #d1d5db;\\n  border-radius: 99px;\\n  cursor: pointer;\\n  font-size: 15px;\\n}\\n.s label:has(:checked) {\\n  border-color: #047857;\\n  background: #d1fae5;\\n  color: #065f46;\\n}\\n.s label:has(:checked)::before {\\n  content: \\"✓ \\";\\n}");', solution: `.s {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.s input {
  position: absolute;
  opacity: 0;
}
.s label {
  padding: 9px 16px;
  border: 1px solid #d1d5db;
  border-radius: 99px;
  cursor: pointer;
  font-size: 15px;
}
.s label:has(:checked) {
  border-color: #047857;
  background: #d1fae5;
  color: #065f46;
}
.s label:has(:checked)::before {
  content: "✓ ";
}`, hint: { en: 'Properties you need: `display`, `flex-wrap`, `gap`, `position`, `opacity`, `padding`, `border`, `border-radius`, `cursor`, `font-size`, `border-color`, `background`, `color`, `content`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `gap`, `position`, `opacity`, `padding`, `border`, `border-radius`, `cursor`, `font-size`, `border-color`, `background`, `color`, `content`' } } },
    { h: { en: 'Error that shakes', hi: 'Galti jo hile' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: at most \`320px\` wide
- **\`.s input\`**: \`100%\` wide, \`14px\` air inside, border \`2px solid #dc2626\`, corners \`12px\`, the font of the page, animation \`a 0.4s\`
- **\`.s p\`**: outer distance \`8px 0 0\`, letters \`#b91c1c\`, letters \`15px\` big
- \`@keyframes a\`: \`25%\` moved by \`-8px 0\`; \`75%\` moved by \`8px 0\``, hi: `Design sheet:

- **\`.s\`**: zyada se zyada \`320px\` chauda
- **\`.s input\`**: \`100%\` chauda, andar \`14px\` hawa, border \`2px solid #dc2626\`, kone \`12px\`, page ka font, animation \`a 0.4s\`
- **\`.s p\`**: bahar \`8px 0 0\` doori, akshar \`#b91c1c\`, akshar \`15px\` bade
- \`@keyframes a\`: \`25%\` \`-8px 0\` khiska; \`75%\` \`8px 0\` khiska` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<div class="s">
  <input value="12/2020" aria-label="Date">
  <p>This date is over. The boat too.</p>
</div>`, starter: '', test: 'return sheet(".s {\\n  max-width: 320px;\\n}\\n.s input {\\n  width: 100%;\\n  padding: 14px;\\n  border: 2px solid #dc2626;\\n  border-radius: 12px;\\n  font: inherit;\\n  animation: a 0.4s;\\n}\\n.s p {\\n  margin: 8px 0 0;\\n  color: #b91c1c;\\n  font-size: 15px;\\n}\\n@keyframes a {\\n  25% {\\n    translate: -8px 0;\\n  }\\n  75% {\\n    translate: 8px 0;\\n  }\\n}");', solution: `.s {
  max-width: 320px;
}
.s input {
  width: 100%;
  padding: 14px;
  border: 2px solid #dc2626;
  border-radius: 12px;
  font: inherit;
  animation: a 0.4s;
}
.s p {
  margin: 8px 0 0;
  color: #b91c1c;
  font-size: 15px;
}
@keyframes a {
  25% {
    translate: -8px 0;
  }
  75% {
    translate: 8px 0;
  }
}`, hint: { en: 'Properties you need: `max-width`, `width`, `padding`, `border`, `border-radius`, `font`, `animation`, `margin`, `color`, `font-size`, `translate`', hi: 'Ye properties lagengi: `max-width`, `width`, `padding`, `border`, `border-radius`, `font`, `animation`, `margin`, `color`, `font-size`, `translate`' } } },
    { h: { en: 'Login on a photo', hi: 'Photo par login' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: a grid, everything in the middle of its cell, both ways, \`40px 18px\` air inside, corners \`24px\`, ground \`url(photos/forest.jpg) center / cover\`
- **\`.s\`**: a grid, \`12px\` between them, \`100%\` wide, at most \`300px\` wide, \`26px\` air inside, corners \`22px\`, ground \`rgb(255 255 255 / 82%)\`, what lies behind it gets \`blur(12px)\`
- **\`.s h2\`**: no margin
- **\`.s input\`**: \`100%\` wide, \`13px 14px\` air inside, border \`1px solid #cbd5e1\`, corners \`12px\`, the font of the page
- **\`.s button\`**: \`14px\` air inside, no border, corners \`12px\`, ground \`#14532d\`, letters \`white\`, font \`700 16px system-ui\``, hi: `Design sheet:

- **\`.p\`**: ek grid, sab apne cell ke beech, dono taraf se, andar \`40px 18px\` hawa, kone \`24px\`, zameen \`url(photos/forest.jpg) center / cover\`
- **\`.s\`**: ek grid, beech mein \`12px\`, \`100%\` chauda, zyada se zyada \`300px\` chauda, andar \`26px\` hawa, kone \`22px\`, zameen \`rgb(255 255 255 / 82%)\`, peeche wali cheez par \`blur(12px)\`
- **\`.s h2\`**: bina margin
- **\`.s input\`**: \`100%\` chauda, andar \`13px 14px\` hawa, border \`1px solid #cbd5e1\`, kone \`12px\`, page ka font
- **\`.s button\`**: andar \`14px\` hawa, bina border, kone \`12px\`, zameen \`#14532d\`, akshar \`white\`, font \`700 16px system-ui\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<div class="p">
  <form class="s">
    <h2>Welcome back</h2>
    <input placeholder="Mail" aria-label="Mail">
    <input type="password" placeholder="Password" aria-label="Password">
    <button>Come in</button>
  </form>
</div>`, starter: '', test: 'return sheet(".p {\\n  display: grid;\\n  place-items: center;\\n  padding: 40px 18px;\\n  border-radius: 24px;\\n  background: url(photos/forest.jpg) center / cover;\\n}\\n.s {\\n  display: grid;\\n  gap: 12px;\\n  width: 100%;\\n  max-width: 300px;\\n  padding: 26px;\\n  border-radius: 22px;\\n  background: rgb(255 255 255 / 82%);\\n  backdrop-filter: blur(12px);\\n}\\n.s h2 {\\n  margin: 0;\\n}\\n.s input {\\n  width: 100%;\\n  padding: 13px 14px;\\n  border: 1px solid #cbd5e1;\\n  border-radius: 12px;\\n  font: inherit;\\n}\\n.s button {\\n  padding: 14px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #14532d;\\n  color: white;\\n  font: 700 16px system-ui;\\n}");', solution: `.p {
  display: grid;
  place-items: center;
  padding: 40px 18px;
  border-radius: 24px;
  background: url(photos/forest.jpg) center / cover;
}
.s {
  display: grid;
  gap: 12px;
  width: 100%;
  max-width: 300px;
  padding: 26px;
  border-radius: 22px;
  background: rgb(255 255 255 / 82%);
  backdrop-filter: blur(12px);
}
.s h2 {
  margin: 0;
}
.s input {
  width: 100%;
  padding: 13px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  font: inherit;
}
.s button {
  padding: 14px;
  border: 0;
  border-radius: 12px;
  background: #14532d;
  color: white;
  font: 700 16px system-ui;
}`, hint: { en: 'Properties you need: `display`, `place-items`, `padding`, `border-radius`, `background`, `gap`, `width`, `max-width`, `backdrop-filter`, `margin`, `border`, `font`, `color`', hi: 'Ye properties lagengi: `display`, `place-items`, `padding`, `border-radius`, `background`, `gap`, `width`, `max-width`, `backdrop-filter`, `margin`, `border`, `font`, `color`' } } },
    { h: { en: 'A form in two columns', hi: 'Do column ka form' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.s\`**: a grid, two equal columns, \`16px\` between them, at most \`420px\` wide
- **\`.s label\`**: a grid, \`6px\` between them, letters \`14px\` big, weight \`600\`
- **\`.s label:nth-child(3)\`**: from the first to the last column
- **\`.s input\`**: \`100%\` wide, \`11px 12px\` air inside, border \`1px solid #94a3b8\`, corners \`10px\`, font \`16px system-ui\``, hi: `Design sheet:

- **\`.s\`**: ek grid, do barabar column, beech mein \`16px\`, zyada se zyada \`420px\` chauda
- **\`.s label\`**: ek grid, beech mein \`6px\`, akshar \`14px\` bade, motai \`600\`
- **\`.s label:nth-child(3)\`**: pehle se aakhri column tak
- **\`.s input\`**: \`100%\` chauda, andar \`11px 12px\` hawa, border \`1px solid #94a3b8\`, kone \`10px\`, font \`16px system-ui\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
    color: #1f2937;
  }
  * {
    box-sizing: border-box;
  }
}
</style>
<form class="s">
  <label>First name<input value="Omar">
  </label>
  <label>Last name<input value="Khan">
  </label>
  <label>Street<input value="7 Lake Road">
  </label>
  <label>City<input value="Nashik">
  </label>
</form>`, starter: `.s {

}
.s label {

}
.s label:nth-child(3) {

}
.s input {

}`, test: 'return sheet(".s {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  gap: 16px;\\n  max-width: 420px;\\n}\\n.s label {\\n  display: grid;\\n  gap: 6px;\\n  font-size: 14px;\\n  font-weight: 600;\\n}\\n.s label:nth-child(3) {\\n  grid-column: 1 / -1;\\n}\\n.s input {\\n  width: 100%;\\n  padding: 11px 12px;\\n  border: 1px solid #94a3b8;\\n  border-radius: 10px;\\n  font: 16px system-ui;\\n}");', solution: `.s {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  max-width: 420px;
}
.s label {
  display: grid;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
}
.s label:nth-child(3) {
  grid-column: 1 / -1;
}
.s input {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #94a3b8;
  border-radius: 10px;
  font: 16px system-ui;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `max-width`, `font-size`, `font-weight`, `grid-column`, `width`, `padding`, `border`, `border-radius`, `font`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `max-width`, `font-size`, `font-weight`, `grid-column`, `width`, `padding`, `border`, `border-radius`, `font`' } } },
  ],
};
