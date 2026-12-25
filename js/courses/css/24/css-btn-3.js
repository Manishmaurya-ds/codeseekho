export default {
  id: 'css-btn-3',
  title: { en: 'Buttons 3', hi: 'Buttons 3' },
  blocks: [
    { en: 'Thirty buttons, each with its own character. The finished one stands above each task: press it, hold it, move the mouse over it. Then build it from the design sheet.', hi: 'Tees button, har ek ka apna kirdaar. Taiyaar wala har task ke upar hai: dabao, pakdo, mouse le jao. Phir design sheet se banao.' },
    { h: { en: 'Fill from the middle', hi: 'Beech se bhare' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: the reference for what lies on it, what sticks out is cut off, layer \`0\`, \`15px 32px\` air inside, border \`2px solid #15803d\`, ends round like a pill (\`99px\`), ground \`white\`, letters \`#15803d\`, font \`700 17px system-ui\`, \`color\` changes in \`0.4s\`
- **\`.b::before\`**: content \`""\`, lies freely on its parent, layer \`-1\`, \`50%\` from the left, \`50%\` from the top, \`220px\` wide, \`220px\` high, round as a circle, ground \`#15803d\`, moved by \`-50% -50%\`, size times \`0\`, \`scale\` changes in \`0.5s\`
- **\`.b:hover\`**: letters \`white\`
- **\`.b:hover::before\`**: size times \`1\``, hi: `Design sheet:

- **\`.b\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, layer \`0\`, andar \`15px 32px\` hawa, border \`2px solid #15803d\`, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#15803d\`, font \`700 17px system-ui\`, \`color\` \`0.4s\` mein badle
- **\`.b::before\`**: content \`""\`, parent par aazaad, layer \`-1\`, left se \`50%\`, upar se \`50%\`, \`220px\` chauda, \`220px\` ooncha, gol, circle jaisa, zameen \`#15803d\`, \`-50% -50%\` khiska, size \`0\` guna, \`scale\` \`0.5s\` mein badle
- **\`.b:hover\`**: akshar \`white\`
- **\`.b:hover::before\`**: size \`1\` guna` }, html: '<button class="b">Explore</button>', starter: `.b {

}
.b::before {

}
.b:hover {

}
.b:hover::before {

}`, test: 'return sheet(".b {\\n  position: relative;\\n  overflow: hidden;\\n  z-index: 0;\\n  padding: 15px 32px;\\n  border: 2px solid #15803d;\\n  border-radius: 99px;\\n  background: white;\\n  color: #15803d;\\n  font: 700 17px system-ui;\\n  transition: color 0.4s;\\n}\\n.b::before {\\n  content: \\"\\";\\n  position: absolute;\\n  z-index: -1;\\n  left: 50%;\\n  top: 50%;\\n  width: 220px;\\n  height: 220px;\\n  border-radius: 50%;\\n  background: #15803d;\\n  translate: -50% -50%;\\n  scale: 0;\\n  transition: scale 0.5s;\\n}\\n.b:hover {\\n  color: white;\\n}\\n.b:hover::before {\\n  scale: 1;\\n}");', solution: `.b {
  position: relative;
  overflow: hidden;
  z-index: 0;
  padding: 15px 32px;
  border: 2px solid #15803d;
  border-radius: 99px;
  background: white;
  color: #15803d;
  font: 700 17px system-ui;
  transition: color 0.4s;
}
.b::before {
  content: "";
  position: absolute;
  z-index: -1;
  left: 50%;
  top: 50%;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: #15803d;
  translate: -50% -50%;
  scale: 0;
  transition: scale 0.5s;
}
.b:hover {
  color: white;
}
.b:hover::before {
  scale: 1;
}`, hint: { en: 'Properties you need: `position`, `overflow`, `z-index`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `transition`, `content`, `left`, `top`, `width`, `height`, `translate`, `scale`', hi: 'Ye properties lagengi: `position`, `overflow`, `z-index`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `transition`, `content`, `left`, `top`, `width`, `height`, `translate`, `scale`' } } },
    { h: { en: 'Keys of a keyboard', hi: 'Keyboard ki keys' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.k\`**: font \`18px system-ui\`
- **\`.k kbd\`**: stands in the line but has width and height, \`6px 12px\` air inside, border \`1px solid #c3cad8\`, corners \`8px\`, ground \`linear-gradient(#ffffff, #eef1f6)\`, shadow \`0 3px 0 #c3cad8\`, font \`600 15px system-ui\``, hi: `Design sheet:

- **\`.k\`**: font \`18px system-ui\`
- **\`.k kbd\`**: line mein khada, par chaudai-oonchai ke saath, andar \`6px 12px\` hawa, border \`1px solid #c3cad8\`, kone \`8px\`, zameen \`linear-gradient(#ffffff, #eef1f6)\`, shadow \`0 3px 0 #c3cad8\`, font \`600 15px system-ui\`` }, html: `<p class="k">Press <kbd>Ctrl</kbd> + <kbd>S</kbd>
</p>`, starter: '', test: 'return sheet(".k {\\n  font: 18px system-ui;\\n}\\n.k kbd {\\n  display: inline-block;\\n  padding: 6px 12px;\\n  border: 1px solid #c3cad8;\\n  border-radius: 8px;\\n  background: linear-gradient(#ffffff, #eef1f6);\\n  box-shadow: 0 3px 0 #c3cad8;\\n  font: 600 15px system-ui;\\n}");', solution: `.k {
  font: 18px system-ui;
}
.k kbd {
  display: inline-block;
  padding: 6px 12px;
  border: 1px solid #c3cad8;
  border-radius: 8px;
  background: linear-gradient(#ffffff, #eef1f6);
  box-shadow: 0 3px 0 #c3cad8;
  font: 600 15px system-ui;
}`, hint: { en: 'Properties you need: `font`, `display`, `padding`, `border`, `border-radius`, `background`, `box-shadow`', hi: 'Ye properties lagengi: `font`, `display`, `padding`, `border`, `border-radius`, `background`, `box-shadow`' } } },
    { h: { en: 'Play on a photo', hi: 'Photo par play' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: a grid, everything in the middle of its cell, both ways, shape \`16 / 9\` (width to height), at most \`360px\` wide, corners \`18px\`, ground \`url(photos/guitar.jpg) center / cover\`
- **\`.b\`**: \`72px\` wide, \`72px\` high, \`8px\` air on the left, no border, round as a circle, ground \`rgb(255 255 255 / 90%)\`, letters \`#111827\`, letters \`26px\` big, \`scale\` changes in \`0.2s\`
- **\`.b:hover\`**: size times \`1.12\``, hi: `Design sheet:

- **\`.p\`**: ek grid, sab apne cell ke beech, dono taraf se, shape \`16 / 9\` (chaudai aur oonchai), zyada se zyada \`360px\` chauda, kone \`18px\`, zameen \`url(photos/guitar.jpg) center / cover\`
- **\`.b\`**: \`72px\` chauda, \`72px\` ooncha, left mein \`8px\` hawa, bina border, gol, circle jaisa, zameen \`rgb(255 255 255 / 90%)\`, akshar \`#111827\`, akshar \`26px\` bade, \`scale\` \`0.2s\` mein badle
- **\`.b:hover\`**: size \`1.12\` guna` }, html: `<div class="p">
  <button class="b" aria-label="Play">▶</button>
</div>`, starter: '', test: 'return sheet(".p {\\n  display: grid;\\n  place-items: center;\\n  aspect-ratio: 16 / 9;\\n  max-width: 360px;\\n  border-radius: 18px;\\n  background: url(photos/guitar.jpg) center / cover;\\n}\\n.b {\\n  width: 72px;\\n  height: 72px;\\n  padding-left: 8px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: rgb(255 255 255 / 90%);\\n  color: #111827;\\n  font-size: 26px;\\n  transition: scale 0.2s;\\n}\\n.b:hover {\\n  scale: 1.12;\\n}");', solution: `.p {
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 9;
  max-width: 360px;
  border-radius: 18px;
  background: url(photos/guitar.jpg) center / cover;
}
.b {
  width: 72px;
  height: 72px;
  padding-left: 8px;
  border: 0;
  border-radius: 50%;
  background: rgb(255 255 255 / 90%);
  color: #111827;
  font-size: 26px;
  transition: scale 0.2s;
}
.b:hover {
  scale: 1.12;
}`, hint: { en: 'Properties you need: `display`, `place-items`, `aspect-ratio`, `max-width`, `border-radius`, `background`, `width`, `height`, `padding-left`, `border`, `color`, `font-size`, `transition`, `scale`', hi: 'Ye properties lagengi: `display`, `place-items`, `aspect-ratio`, `max-width`, `border-radius`, `background`, `width`, `height`, `padding-left`, `border`, `color`, `font-size`, `transition`, `scale`' } } },
    { h: { en: 'Price inside', hi: 'Andar daam' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: its children side by side, itself only as wide as needed, middle from top to bottom, \`14px\` between them, \`6px 6px 6px 22px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#3f1d0b\`, letters \`#ffe8d2\`, font \`600 16px system-ui\`
- **\`.b b\`**: \`10px 16px\` air inside, ends round like a pill (\`99px\`), ground \`#ffb877\`, letters \`#3f1d0b\``, hi: `Design sheet:

- **\`.b\`**: bachche saath-saath, khud zaroorat jitna chauda, upar-neeche se beech mein, beech mein \`14px\`, andar \`6px 6px 6px 22px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#3f1d0b\`, akshar \`#ffe8d2\`, font \`600 16px system-ui\`
- **\`.b b\`**: andar \`10px 16px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#ffb877\`, akshar \`#3f1d0b\`` }, html: `<button class="b">Add to bag <b>₹350</b>
</button>`, starter: `.b {

}
.b b {

}`, test: 'return sheet(".b {\\n  display: inline-flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 6px 6px 6px 22px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #3f1d0b;\\n  color: #ffe8d2;\\n  font: 600 16px system-ui;\\n}\\n.b b {\\n  padding: 10px 16px;\\n  border-radius: 99px;\\n  background: #ffb877;\\n  color: #3f1d0b;\\n}");', solution: `.b {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 6px 6px 6px 22px;
  border: 0;
  border-radius: 99px;
  background: #3f1d0b;
  color: #ffe8d2;
  font: 600 16px system-ui;
}
.b b {
  padding: 10px 16px;
  border-radius: 99px;
  background: #ffb877;
  color: #3f1d0b;
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `padding`, `border`, `border-radius`, `background`, `color`, `font`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `padding`, `border`, `border-radius`, `background`, `color`, `font`' } } },
    { h: { en: 'Dashed for uploads', hi: 'Upload ke liye dashed' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`100%\` wide, \`34px\` air inside, border \`2px dashed #94a3b8\`, corners \`20px\`, ground \`#f8fafc\`, letters \`#475569\`, font \`600 17px system-ui\`
- **\`.b:hover\`**: border colour \`#2563eb\`, ground \`#eff6ff\`, letters \`#2563eb\``, hi: `Design sheet:

- **\`.b\`**: \`100%\` chauda, andar \`34px\` hawa, border \`2px dashed #94a3b8\`, kone \`20px\`, zameen \`#f8fafc\`, akshar \`#475569\`, font \`600 17px system-ui\`
- **\`.b:hover\`**: border ka rang \`#2563eb\`, zameen \`#eff6ff\`, akshar \`#2563eb\`` }, html: '<button class="b">＋ Add a photo</button>', starter: '', test: 'return sheet(".b {\\n  width: 100%;\\n  padding: 34px;\\n  border: 2px dashed #94a3b8;\\n  border-radius: 20px;\\n  background: #f8fafc;\\n  color: #475569;\\n  font: 600 17px system-ui;\\n}\\n.b:hover {\\n  border-color: #2563eb;\\n  background: #eff6ff;\\n  color: #2563eb;\\n}");', solution: `.b {
  width: 100%;
  padding: 34px;
  border: 2px dashed #94a3b8;
  border-radius: 20px;
  background: #f8fafc;
  color: #475569;
  font: 600 17px system-ui;
}
.b:hover {
  border-color: #2563eb;
  background: #eff6ff;
  color: #2563eb;
}`, hint: { en: 'Properties you need: `width`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `border-color`', hi: 'Ye properties lagengi: `width`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `border-color`' } } },
    { h: { en: 'Danger asks first', hi: 'Khatra pehle poochhe' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`13px 24px\` air inside, border \`2px solid #fecaca\`, corners \`12px\`, ground \`#fef2f2\`, letters \`#b91c1c\`, font \`700 16px system-ui\`, \`background-color\` changes in \`0.2s\`, \`color\` changes in \`0.2s\`
- **\`.b:hover\`**: ground \`#b91c1c\`, letters \`white\`
- **\`.b:focus-visible\`**: \`outline: 3px solid #b91c1c\`, \`outline-offset: 3px\``, hi: `Design sheet:

- **\`.b\`**: andar \`13px 24px\` hawa, border \`2px solid #fecaca\`, kone \`12px\`, zameen \`#fef2f2\`, akshar \`#b91c1c\`, font \`700 16px system-ui\`, \`background-color\` \`0.2s\` mein badle, \`color\` \`0.2s\` mein badle
- **\`.b:hover\`**: zameen \`#b91c1c\`, akshar \`white\`
- **\`.b:focus-visible\`**: \`outline: 3px solid #b91c1c\`, \`outline-offset: 3px\`` }, html: '<button class="b">Delete everything</button>', starter: '', test: 'return sheet(".b {\\n  padding: 13px 24px;\\n  border: 2px solid #fecaca;\\n  border-radius: 12px;\\n  background: #fef2f2;\\n  color: #b91c1c;\\n  font: 700 16px system-ui;\\n  transition: background-color 0.2s, color 0.2s;\\n}\\n.b:hover {\\n  background-color: #b91c1c;\\n  color: white;\\n}\\n.b:focus-visible {\\n  outline: 3px solid #b91c1c;\\n  outline-offset: 3px;\\n}");', solution: `.b {
  padding: 13px 24px;
  border: 2px solid #fecaca;
  border-radius: 12px;
  background: #fef2f2;
  color: #b91c1c;
  font: 700 16px system-ui;
  transition: background-color 0.2s, color 0.2s;
}
.b:hover {
  background-color: #b91c1c;
  color: white;
}
.b:focus-visible {
  outline: 3px solid #b91c1c;
  outline-offset: 3px;
}`, hint: { en: 'Properties you need: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `transition`, `background-color`, `outline`, `outline-offset`', hi: 'Ye properties lagengi: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `transition`, `background-color`, `outline`, `outline-offset`' } } },
    { h: { en: 'Moving stripes', hi: 'Chalti patti' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`15px 28px\` air inside, no border, corners \`10px\`, ground \`repeating-linear-gradient(45deg, #4f46e5 0 14px, #4338ca 14px 28px)\`, size of the pattern \`200% 100%\`, letters \`white\`, font \`700 16px system-ui\`, animation \`walk 6s linear infinite\`
- \`@keyframes walk\`: \`to\` the pattern starts at \`-158px 0\``, hi: `Design sheet:

- **\`.b\`**: andar \`15px 28px\` hawa, bina border, kone \`10px\`, zameen \`repeating-linear-gradient(45deg, #4f46e5 0 14px, #4338ca 14px 28px)\`, pattern ka size \`200% 100%\`, akshar \`white\`, font \`700 16px system-ui\`, animation \`walk 6s linear infinite\`
- \`@keyframes walk\`: \`to\` pattern \`-158px 0\` se shuru` }, html: '<button class="b">Building the page</button>', starter: `.b {

}
@keyframes walk {
  to {

  }
}`, test: 'return sheet(".b {\\n  padding: 15px 28px;\\n  border: 0;\\n  border-radius: 10px;\\n  background: repeating-linear-gradient(45deg, #4f46e5 0 14px, #4338ca 14px 28px);\\n  background-size: 200% 100%;\\n  color: white;\\n  font: 700 16px system-ui;\\n  animation: walk 6s linear infinite;\\n}\\n@keyframes walk {\\n  to {\\n    background-position: -158px 0;\\n  }\\n}");', solution: `.b {
  padding: 15px 28px;
  border: 0;
  border-radius: 10px;
  background: repeating-linear-gradient(45deg, #4f46e5 0 14px, #4338ca 14px 28px);
  background-size: 200% 100%;
  color: white;
  font: 700 16px system-ui;
  animation: walk 6s linear infinite;
}
@keyframes walk {
  to {
    background-position: -158px 0;
  }
}`, hint: { en: 'Properties you need: `padding`, `border`, `border-radius`, `background`, `background-size`, `color`, `font`, `animation`, `background-position`', hi: 'Ye properties lagengi: `padding`, `border`, `border-radius`, `background`, `background-size`, `color`, `font`, `animation`, `background-position`' } } },
    { h: { en: 'Like with a heart', hi: 'Dil wala like' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: letters \`54px\` big, the hand as pointer, letters \`#cbd5e1\`
- **\`.b input\`**: lies freely on its parent, opacity \`0\`
- **\`.b span\`**: stands in the line but has width and height, \`scale\` changes in \`0.2s\`, \`color\` changes in \`0.2s\`
- **\`.b:has(:checked) span\`**: letters \`#e11d48\`, size times \`1.25\``, hi: `Design sheet:

- **\`.b\`**: akshar \`54px\` bade, pointer haath ban jaaye, akshar \`#cbd5e1\`
- **\`.b input\`**: parent par aazaad, opacity \`0\`
- **\`.b span\`**: line mein khada, par chaudai-oonchai ke saath, \`scale\` \`0.2s\` mein badle, \`color\` \`0.2s\` mein badle
- **\`.b:has(:checked) span\`**: akshar \`#e11d48\`, size \`1.25\` guna` }, html: `<label class="b">
  <input type="checkbox"> <span>♥</span>
</label>`, starter: '', test: 'return sheet(".b {\\n  font-size: 54px;\\n  cursor: pointer;\\n  color: #cbd5e1;\\n}\\n.b input {\\n  position: absolute;\\n  opacity: 0;\\n}\\n.b span {\\n  display: inline-block;\\n  transition: scale 0.2s, color 0.2s;\\n}\\n.b:has(:checked) span {\\n  color: #e11d48;\\n  scale: 1.25;\\n}");', solution: `.b {
  font-size: 54px;
  cursor: pointer;
  color: #cbd5e1;
}
.b input {
  position: absolute;
  opacity: 0;
}
.b span {
  display: inline-block;
  transition: scale 0.2s, color 0.2s;
}
.b:has(:checked) span {
  color: #e11d48;
  scale: 1.25;
}`, hint: { en: 'Properties you need: `font-size`, `cursor`, `color`, `position`, `opacity`, `display`, `transition`, `scale`', hi: 'Ye properties lagengi: `font-size`, `cursor`, `color`, `position`, `opacity`, `display`, `transition`, `scale`' } } },
    { h: { en: 'Old computer', hi: 'Purana computer' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`8px 34px\` air inside, border \`3px outset #dfdfdf\`, ground \`#c6c6c6\`, letters \`#000000\`, font \`700 15px Verdana, sans-serif\`
- **\`.b:active\`**: border style \`inset\``, hi: `Design sheet:

- **\`.b\`**: andar \`8px 34px\` hawa, border \`3px outset #dfdfdf\`, zameen \`#c6c6c6\`, akshar \`#000000\`, font \`700 15px Verdana, sans-serif\`
- **\`.b:active\`**: border ka style \`inset\`` }, html: '<button class="b">OK</button>', starter: '', test: 'return sheet(".b {\\n  padding: 8px 34px;\\n  border: 3px outset #dfdfdf;\\n  background: #c6c6c6;\\n  color: #000000;\\n  font: 700 15px Verdana, sans-serif;\\n}\\n.b:active {\\n  border-style: inset;\\n}");', solution: `.b {
  padding: 8px 34px;
  border: 3px outset #dfdfdf;
  background: #c6c6c6;
  color: #000000;
  font: 700 15px Verdana, sans-serif;
}
.b:active {
  border-style: inset;
}`, hint: { en: 'Properties you need: `padding`, `border`, `background`, `color`, `font`, `border-style`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`, `font`, `border-style`' } } },
    { h: { en: 'Launch', hi: 'Launch' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: a grid, everything in the middle of its cell, both ways, \`240px\` high, corners \`20px\`, ground \`linear-gradient(rgb(8 12 30 / 40%),rgb(8 12 30 / 70%)),url(photos/stars.jpg) center / cover\`
- **\`.b\`**: \`18px 40px\` air inside, no border, ends round like a pill (\`99px\`), ground \`linear-gradient(90deg, #ff6a3d, #ff2e63)\`, letters \`white\`, font \`800 20px system-ui\`, shadow \`0 0 40px rgb(255 80 80 / 60%)\`, \`translate\` changes in \`0.4s cubic-bezier(0.3, -0.5, 0.7, 1.5)\`
- **\`.b:hover\`**: moved by \`0 -14px\``, hi: `Design sheet:

- **\`.p\`**: ek grid, sab apne cell ke beech, dono taraf se, \`240px\` ooncha, kone \`20px\`, zameen \`linear-gradient(rgb(8 12 30 / 40%),rgb(8 12 30 / 70%)),url(photos/stars.jpg) center / cover\`
- **\`.b\`**: andar \`18px 40px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`linear-gradient(90deg, #ff6a3d, #ff2e63)\`, akshar \`white\`, font \`800 20px system-ui\`, shadow \`0 0 40px rgb(255 80 80 / 60%)\`, \`translate\` \`0.4s cubic-bezier(0.3, -0.5, 0.7, 1.5)\` mein badle
- **\`.b:hover\`**: \`0 -14px\` khiska` }, html: `<div class="p">
  <button class="b">🚀 Launch</button>
</div>`, starter: `.p {

}
.b {

}
.b:hover {

}`, test: 'return sheet(".p {\\n  display: grid;\\n  place-items: center;\\n  height: 240px;\\n  border-radius: 20px;\\n  background: linear-gradient(rgb(8 12 30 / 40%),rgb(8 12 30 / 70%)),url(photos/stars.jpg) center / cover;\\n}\\n.b {\\n  padding: 18px 40px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: linear-gradient(90deg, #ff6a3d, #ff2e63);\\n  color: white;\\n  font: 800 20px system-ui;\\n  box-shadow: 0 0 40px rgb(255 80 80 / 60%);\\n  transition: translate 0.4s cubic-bezier(0.3, -0.5, 0.7, 1.5);\\n}\\n.b:hover {\\n  translate: 0 -14px;\\n}");', solution: `.p {
  display: grid;
  place-items: center;
  height: 240px;
  border-radius: 20px;
  background: linear-gradient(rgb(8 12 30 / 40%),rgb(8 12 30 / 70%)),url(photos/stars.jpg) center / cover;
}
.b {
  padding: 18px 40px;
  border: 0;
  border-radius: 99px;
  background: linear-gradient(90deg, #ff6a3d, #ff2e63);
  color: white;
  font: 800 20px system-ui;
  box-shadow: 0 0 40px rgb(255 80 80 / 60%);
  transition: translate 0.4s cubic-bezier(0.3, -0.5, 0.7, 1.5);
}
.b:hover {
  translate: 0 -14px;
}`, hint: { en: 'Properties you need: `display`, `place-items`, `height`, `border-radius`, `background`, `padding`, `border`, `color`, `font`, `box-shadow`, `transition`, `translate`', hi: 'Ye properties lagengi: `display`, `place-items`, `height`, `border-radius`, `background`, `padding`, `border`, `color`, `font`, `box-shadow`, `transition`, `translate`' } } },
  ],
};
