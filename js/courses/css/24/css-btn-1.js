export default {
  id: 'css-btn-1',
  title: { en: 'Buttons 1', hi: 'Buttons 1' },
  blocks: [
    { en: 'Thirty buttons, each with its own character. The finished one stands above each task: press it, hold it, move the mouse over it. Then build it from the design sheet.', hi: 'Tees button, har ek ka apna kirdaar. Taiyaar wala har task ke upar hai: dabao, pakdo, mouse le jao. Phir design sheet se banao.' },
    { h: { en: 'Colour comes from the left', hi: 'Rang left se aaye' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`14px 28px\` air inside, border \`2px solid #1d4ed8\`, corners \`12px\`, letters \`#1d4ed8\`, font \`700 17px system-ui\`, ground \`linear-gradient(#1d4ed8, #1d4ed8) 0 0 / 0 100% no-repeat\`, \`background-size\` changes in \`0.35s\`, \`color\` changes in \`0.35s\`
- **\`.b:hover\`**: size of the pattern \`100% 100%\`, letters \`white\``, hi: `Design sheet:

- **\`.b\`**: andar \`14px 28px\` hawa, border \`2px solid #1d4ed8\`, kone \`12px\`, akshar \`#1d4ed8\`, font \`700 17px system-ui\`, zameen \`linear-gradient(#1d4ed8, #1d4ed8) 0 0 / 0 100% no-repeat\`, \`background-size\` \`0.35s\` mein badle, \`color\` \`0.35s\` mein badle
- **\`.b:hover\`**: pattern ka size \`100% 100%\`, akshar \`white\`` }, html: '<button class="b">Book a seat</button>', starter: `.b {

}
.b:hover {

}`, test: 'return sheet(".b {\\n  padding: 14px 28px;\\n  border: 2px solid #1d4ed8;\\n  border-radius: 12px;\\n  color: #1d4ed8;\\n  font: 700 17px system-ui;\\n  background: linear-gradient(#1d4ed8, #1d4ed8) 0 0 / 0 100% no-repeat;\\n  transition: background-size 0.35s, color 0.35s;\\n}\\n.b:hover {\\n  background-size: 100% 100%;\\n  color: white;\\n}");', solution: `.b {
  padding: 14px 28px;
  border: 2px solid #1d4ed8;
  border-radius: 12px;
  color: #1d4ed8;
  font: 700 17px system-ui;
  background: linear-gradient(#1d4ed8, #1d4ed8) 0 0 / 0 100% no-repeat;
  transition: background-size 0.35s, color 0.35s;
}
.b:hover {
  background-size: 100% 100%;
  color: white;
}`, hint: { en: 'Properties you need: `padding`, `border`, `border-radius`, `color`, `font`, `background`, `transition`, `background-size`', hi: 'Ye properties lagengi: `padding`, `border`, `border-radius`, `color`, `font`, `background`, `transition`, `background-size`' } } },
    { h: { en: 'Rise and shadow', hi: 'Uthe aur shadow' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`15px 30px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#e0562b\`, letters \`white\`, font \`700 17px system-ui\`, shadow \`0 6px 0 #a43a17\`, \`translate\` changes in \`0.15s\`, \`box-shadow\` changes in \`0.15s\`
- **\`.b:hover\`**: moved by \`0 -2px\`, shadow \`0 8px 0 #a43a17\`
- **\`.b:active\`**: moved by \`0 6px\`, shadow \`0 0 0 #a43a17\``, hi: `Design sheet:

- **\`.b\`**: andar \`15px 30px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#e0562b\`, akshar \`white\`, font \`700 17px system-ui\`, shadow \`0 6px 0 #a43a17\`, \`translate\` \`0.15s\` mein badle, \`box-shadow\` \`0.15s\` mein badle
- **\`.b:hover\`**: \`0 -2px\` khiska, shadow \`0 8px 0 #a43a17\`
- **\`.b:active\`**: \`0 6px\` khiska, shadow \`0 0 0 #a43a17\`` }, html: '<button class="b">Join free</button>', starter: '', test: 'return sheet(".b {\\n  padding: 15px 30px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #e0562b;\\n  color: white;\\n  font: 700 17px system-ui;\\n  box-shadow: 0 6px 0 #a43a17;\\n  transition: translate 0.15s, box-shadow 0.15s;\\n}\\n.b:hover {\\n  translate: 0 -2px;\\n  box-shadow: 0 8px 0 #a43a17;\\n}\\n.b:active {\\n  translate: 0 6px;\\n  box-shadow: 0 0 0 #a43a17;\\n}");', solution: `.b {
  padding: 15px 30px;
  border: 0;
  border-radius: 99px;
  background: #e0562b;
  color: white;
  font: 700 17px system-ui;
  box-shadow: 0 6px 0 #a43a17;
  transition: translate 0.15s, box-shadow 0.15s;
}
.b:hover {
  translate: 0 -2px;
  box-shadow: 0 8px 0 #a43a17;
}
.b:active {
  translate: 0 6px;
  box-shadow: 0 0 0 #a43a17;
}`, hint: { en: 'Properties you need: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `box-shadow`, `transition`, `translate`', hi: 'Ye properties lagengi: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `box-shadow`, `transition`, `translate`' } } },
    { h: { en: 'Glass button on a photo', hi: 'Photo par kaanch ka button' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: a grid, everything in the middle of its cell, both ways, \`220px\` high, corners \`20px\`, ground \`url(photos/villa.jpg) center / cover\`
- **\`.b\`**: \`14px 26px\` air inside, border \`1px solid rgb(255 255 255 / 50%)\`, corners \`14px\`, ground \`rgb(255 255 255 / 18%)\`, what lies behind it gets \`blur(10px)\`, letters \`white\`, font \`600 17px system-ui\``, hi: `Design sheet:

- **\`.p\`**: ek grid, sab apne cell ke beech, dono taraf se, \`220px\` ooncha, kone \`20px\`, zameen \`url(photos/villa.jpg) center / cover\`
- **\`.b\`**: andar \`14px 26px\` hawa, border \`1px solid rgb(255 255 255 / 50%)\`, kone \`14px\`, zameen \`rgb(255 255 255 / 18%)\`, peeche wali cheez par \`blur(10px)\`, akshar \`white\`, font \`600 17px system-ui\`` }, html: `<div class="p">
  <button class="b">See the rooms</button>
</div>`, starter: '', test: 'return sheet(".p {\\n  display: grid;\\n  place-items: center;\\n  height: 220px;\\n  border-radius: 20px;\\n  background: url(photos/villa.jpg) center / cover;\\n}\\n.b {\\n  padding: 14px 26px;\\n  border: 1px solid rgb(255 255 255 / 50%);\\n  border-radius: 14px;\\n  background: rgb(255 255 255 / 18%);\\n  backdrop-filter: blur(10px);\\n  color: white;\\n  font: 600 17px system-ui;\\n}");', solution: `.p {
  display: grid;
  place-items: center;
  height: 220px;
  border-radius: 20px;
  background: url(photos/villa.jpg) center / cover;
}
.b {
  padding: 14px 26px;
  border: 1px solid rgb(255 255 255 / 50%);
  border-radius: 14px;
  background: rgb(255 255 255 / 18%);
  backdrop-filter: blur(10px);
  color: white;
  font: 600 17px system-ui;
}`, hint: { en: 'Properties you need: `display`, `place-items`, `height`, `border-radius`, `background`, `padding`, `border`, `backdrop-filter`, `color`, `font`', hi: 'Ye properties lagengi: `display`, `place-items`, `height`, `border-radius`, `background`, `padding`, `border`, `backdrop-filter`, `color`, `font`' } } },
    { h: { en: 'Arrow that walks', hi: 'Chalta hua teer' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: its children side by side, itself only as wide as needed, \`10px\` between them, \`13px 22px\` air inside, corners \`10px\`, ground \`#0f172a\`, letters \`white\`, no underline, font \`600 17px system-ui\`
- **\`.b i\`**: not italic, \`translate\` changes in \`0.25s\`
- **\`.b:hover i\`**: moved by \`6px 0\``, hi: `Design sheet:

- **\`.b\`**: bachche saath-saath, khud zaroorat jitna chauda, beech mein \`10px\`, andar \`13px 22px\` hawa, kone \`10px\`, zameen \`#0f172a\`, akshar \`white\`, underline nahi, font \`600 17px system-ui\`
- **\`.b i\`**: tirchha nahi, \`translate\` \`0.25s\` mein badle
- **\`.b:hover i\`**: \`6px 0\` khiska` }, html: `<a class="b" href="#x">Next chapter <i>→</i>
</a>`, starter: `.b {

}
.b i {

}
.b:hover i {

}`, test: 'return sheet(".b {\\n  display: inline-flex;\\n  gap: 10px;\\n  padding: 13px 22px;\\n  border-radius: 10px;\\n  background: #0f172a;\\n  color: white;\\n  text-decoration: none;\\n  font: 600 17px system-ui;\\n}\\n.b i {\\n  font-style: normal;\\n  transition: translate 0.25s;\\n}\\n.b:hover i {\\n  translate: 6px 0;\\n}");', solution: `.b {
  display: inline-flex;
  gap: 10px;
  padding: 13px 22px;
  border-radius: 10px;
  background: #0f172a;
  color: white;
  text-decoration: none;
  font: 600 17px system-ui;
}
.b i {
  font-style: normal;
  transition: translate 0.25s;
}
.b:hover i {
  translate: 6px 0;
}`, hint: { en: 'Properties you need: `display`, `gap`, `padding`, `border-radius`, `background`, `color`, `text-decoration`, `font`, `font-style`, `transition`, `translate`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `border-radius`, `background`, `color`, `text-decoration`, `font`, `font-style`, `transition`, `translate`' } } },
    { h: { en: 'Shine that runs over', hi: 'Upar se guzarti chamak' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: the reference for what lies on it, what sticks out is cut off, \`15px 34px\` air inside, no border, corners \`12px\`, ground \`linear-gradient(135deg, #c08a24, #f0cf7a 50%, #b07a18)\`, letters \`#3a2503\`, font \`800 17px system-ui\`
- **\`.b::after\`**: content \`""\`, lies freely on its parent, covers everything from edge to edge, ground \`linear-gradient(110deg, transparent 40%, rgb(255 255 255 / 70%) 50%, transparent 60%)\`, moved by \`-100% 0\`, \`translate\` changes in \`0.6s\`
- **\`.b:hover::after\`**: moved by \`100% 0\``, hi: `Design sheet:

- **\`.b\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, andar \`15px 34px\` hawa, bina border, kone \`12px\`, zameen \`linear-gradient(135deg, #c08a24, #f0cf7a 50%, #b07a18)\`, akshar \`#3a2503\`, font \`800 17px system-ui\`
- **\`.b::after\`**: content \`""\`, parent par aazaad, kinare se kinare tak sab dhake, zameen \`linear-gradient(110deg, transparent 40%, rgb(255 255 255 / 70%) 50%, transparent 60%)\`, \`-100% 0\` khiska, \`translate\` \`0.6s\` mein badle
- **\`.b:hover::after\`**: \`100% 0\` khiska` }, html: '<button class="b">Get gold</button>', starter: '', test: 'return sheet(".b {\\n  position: relative;\\n  overflow: hidden;\\n  padding: 15px 34px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: linear-gradient(135deg, #c08a24, #f0cf7a 50%, #b07a18);\\n  color: #3a2503;\\n  font: 800 17px system-ui;\\n}\\n.b::after {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: 0;\\n  background: linear-gradient(110deg, transparent 40%, rgb(255 255 255 / 70%) 50%, transparent 60%);\\n  translate: -100% 0;\\n  transition: translate 0.6s;\\n}\\n.b:hover::after {\\n  translate: 100% 0;\\n}");', solution: `.b {
  position: relative;
  overflow: hidden;
  padding: 15px 34px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, #c08a24, #f0cf7a 50%, #b07a18);
  color: #3a2503;
  font: 800 17px system-ui;
}
.b::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 40%, rgb(255 255 255 / 70%) 50%, transparent 60%);
  translate: -100% 0;
  transition: translate 0.6s;
}
.b:hover::after {
  translate: 100% 0;
}`, hint: { en: 'Properties you need: `position`, `overflow`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `content`, `inset`, `translate`, `transition`', hi: 'Ye properties lagengi: `position`, `overflow`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `content`, `inset`, `translate`, `transition`' } } },
    { h: { en: 'Gradient border', hi: 'Gradient wala border' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`14px 28px\` air inside, border \`3px solid transparent\`, corners \`16px\`, ground \`linear-gradient(white, white) padding-box, linear-gradient(90deg, #7c3aed, #ec4899, #f59e0b) border-box\`, letters \`#4c1d95\`, font \`700 17px system-ui\``, hi: `Design sheet:

- **\`.b\`**: andar \`14px 28px\` hawa, border \`3px solid transparent\`, kone \`16px\`, zameen \`linear-gradient(white, white) padding-box, linear-gradient(90deg, #7c3aed, #ec4899, #f59e0b) border-box\`, akshar \`#4c1d95\`, font \`700 17px system-ui\`` }, html: '<button class="b">Try the beta</button>', starter: '', test: 'return sheet(".b {\\n  padding: 14px 28px;\\n  border: 3px solid transparent;\\n  border-radius: 16px;\\n  background: linear-gradient(white, white) padding-box, linear-gradient(90deg, #7c3aed, #ec4899, #f59e0b) border-box;\\n  color: #4c1d95;\\n  font: 700 17px system-ui;\\n}");', solution: `.b {
  padding: 14px 28px;
  border: 3px solid transparent;
  border-radius: 16px;
  background: linear-gradient(white, white) padding-box, linear-gradient(90deg, #7c3aed, #ec4899, #f59e0b) border-box;
  color: #4c1d95;
  font: 700 17px system-ui;
}`, hint: { en: 'Properties you need: `padding`, `border`, `border-radius`, `background`, `color`, `font`', hi: 'Ye properties lagengi: `padding`, `border`, `border-radius`, `background`, `color`, `font`' } } },
    { h: { en: 'Soft clay', hi: 'Naram mitti' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`18px 32px\` air inside, no border, corners \`24px\`, ground \`#f6d6e0\`, letters \`#7a2747\`, font \`700 18px system-ui\`, shadow \`inset 0 -6px 10px rgb(122 39 71 / 20%), inset 0 6px 10px rgb(255 255 255 / 80%), 0 10px 20px rgb(122 39 71 / 20%)\``, hi: `Design sheet:

- **\`.b\`**: andar \`18px 32px\` hawa, bina border, kone \`24px\`, zameen \`#f6d6e0\`, akshar \`#7a2747\`, font \`700 18px system-ui\`, shadow \`inset 0 -6px 10px rgb(122 39 71 / 20%), inset 0 6px 10px rgb(255 255 255 / 80%), 0 10px 20px rgb(122 39 71 / 20%)\`` }, html: '<button class="b">Press me</button>', starter: `.b {

}`, test: 'return sheet(".b {\\n  padding: 18px 32px;\\n  border: 0;\\n  border-radius: 24px;\\n  background: #f6d6e0;\\n  color: #7a2747;\\n  font: 700 18px system-ui;\\n  box-shadow: inset 0 -6px 10px rgb(122 39 71 / 20%), inset 0 6px 10px rgb(255 255 255 / 80%), 0 10px 20px rgb(122 39 71 / 20%);\\n}");', solution: `.b {
  padding: 18px 32px;
  border: 0;
  border-radius: 24px;
  background: #f6d6e0;
  color: #7a2747;
  font: 700 18px system-ui;
  box-shadow: inset 0 -6px 10px rgb(122 39 71 / 20%), inset 0 6px 10px rgb(255 255 255 / 80%), 0 10px 20px rgb(122 39 71 / 20%);
}`, hint: { en: 'Properties you need: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `box-shadow`', hi: 'Ye properties lagengi: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `box-shadow`' } } },
    { h: { en: 'Neon at night', hi: 'Raat ka neon' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: a grid, everything in the middle of its cell, both ways, \`180px\` high, ground \`#0b0716\`
- **\`.b\`**: \`14px 30px\` air inside, border \`2px solid #ff4fd8\`, corners \`10px\`, a see-through ground, letters \`#ff9beb\`, font \`600 18px system-ui\`, shadow of the letters \`0 0 12px #ff4fd8\`, shadow \`0 0 18px #ff4fd8, inset 0 0 12px rgb(255 79 216 / 50%)\``, hi: `Design sheet:

- **\`.p\`**: ek grid, sab apne cell ke beech, dono taraf se, \`180px\` ooncha, zameen \`#0b0716\`
- **\`.b\`**: andar \`14px 30px\` hawa, border \`2px solid #ff4fd8\`, kone \`10px\`, paardarshi zameen, akshar \`#ff9beb\`, font \`600 18px system-ui\`, aksharon ki shadow \`0 0 12px #ff4fd8\`, shadow \`0 0 18px #ff4fd8, inset 0 0 12px rgb(255 79 216 / 50%)\`` }, html: `<div class="p">
  <button class="b">Open late</button>
</div>`, starter: '', test: 'return sheet(".p {\\n  display: grid;\\n  place-items: center;\\n  height: 180px;\\n  background: #0b0716;\\n}\\n.b {\\n  padding: 14px 30px;\\n  border: 2px solid #ff4fd8;\\n  border-radius: 10px;\\n  background: transparent;\\n  color: #ff9beb;\\n  font: 600 18px system-ui;\\n  text-shadow: 0 0 12px #ff4fd8;\\n  box-shadow: 0 0 18px #ff4fd8, inset 0 0 12px rgb(255 79 216 / 50%);\\n}");', solution: `.p {
  display: grid;
  place-items: center;
  height: 180px;
  background: #0b0716;
}
.b {
  padding: 14px 30px;
  border: 2px solid #ff4fd8;
  border-radius: 10px;
  background: transparent;
  color: #ff9beb;
  font: 600 18px system-ui;
  text-shadow: 0 0 12px #ff4fd8;
  box-shadow: 0 0 18px #ff4fd8, inset 0 0 12px rgb(255 79 216 / 50%);
}`, hint: { en: 'Properties you need: `display`, `place-items`, `height`, `background`, `padding`, `border`, `border-radius`, `color`, `font`, `text-shadow`, `box-shadow`', hi: 'Ye properties lagengi: `display`, `place-items`, `height`, `background`, `padding`, `border`, `border-radius`, `color`, `font`, `text-shadow`, `box-shadow`' } } },
    { h: { en: 'Brutal and proud', hi: 'Seedha aur garvit' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`16px 26px\` air inside, border \`3px solid #111111\`, sharp corners, ground \`#ffe14d\`, letters \`#111111\`, font \`900 18px system-ui\`, shadow \`7px 7px 0 #111111\`, \`translate\` changes in \`0.1s\`, \`box-shadow\` changes in \`0.1s\`
- **\`.b:hover\`**: moved by \`4px 4px\`, shadow \`3px 3px 0 #111111\``, hi: `Design sheet:

- **\`.b\`**: andar \`16px 26px\` hawa, border \`3px solid #111111\`, tez kone, zameen \`#ffe14d\`, akshar \`#111111\`, font \`900 18px system-ui\`, shadow \`7px 7px 0 #111111\`, \`translate\` \`0.1s\` mein badle, \`box-shadow\` \`0.1s\` mein badle
- **\`.b:hover\`**: \`4px 4px\` khiska, shadow \`3px 3px 0 #111111\`` }, html: '<button class="b">Buy the chair</button>', starter: '', test: 'return sheet(".b {\\n  padding: 16px 26px;\\n  border: 3px solid #111111;\\n  border-radius: 0;\\n  background: #ffe14d;\\n  color: #111111;\\n  font: 900 18px system-ui;\\n  box-shadow: 7px 7px 0 #111111;\\n  transition: translate 0.1s, box-shadow 0.1s;\\n}\\n.b:hover {\\n  translate: 4px 4px;\\n  box-shadow: 3px 3px 0 #111111;\\n}");', solution: `.b {
  padding: 16px 26px;
  border: 3px solid #111111;
  border-radius: 0;
  background: #ffe14d;
  color: #111111;
  font: 900 18px system-ui;
  box-shadow: 7px 7px 0 #111111;
  transition: translate 0.1s, box-shadow 0.1s;
}
.b:hover {
  translate: 4px 4px;
  box-shadow: 3px 3px 0 #111111;
}`, hint: { en: 'Properties you need: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `box-shadow`, `transition`, `translate`', hi: 'Ye properties lagengi: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `box-shadow`, `transition`, `translate`' } } },
    { h: { en: 'Underline that grows', hi: 'Badhti underline' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`4px\` air below, letters \`#134e4a\`, no underline, font \`600 22px Georgia, serif\`, ground \`linear-gradient(#0d9488, #0d9488) 0 100% / 0 3px no-repeat\`, \`background-size\` changes in \`0.4s\`
- **\`.b:hover\`**: size of the pattern \`100% 3px\``, hi: `Design sheet:

- **\`.b\`**: neeche \`4px\` hawa, akshar \`#134e4a\`, underline nahi, font \`600 22px Georgia, serif\`, zameen \`linear-gradient(#0d9488, #0d9488) 0 100% / 0 3px no-repeat\`, \`background-size\` \`0.4s\` mein badle
- **\`.b:hover\`**: pattern ka size \`100% 3px\`` }, html: '<a class="b" href="#x">Read the story</a>', starter: `.b {

}
.b:hover {

}`, test: 'return sheet(".b {\\n  padding-bottom: 4px;\\n  color: #134e4a;\\n  text-decoration: none;\\n  font: 600 22px Georgia, serif;\\n  background: linear-gradient(#0d9488, #0d9488) 0 100% / 0 3px no-repeat;\\n  transition: background-size 0.4s;\\n}\\n.b:hover {\\n  background-size: 100% 3px;\\n}");', solution: `.b {
  padding-bottom: 4px;
  color: #134e4a;
  text-decoration: none;
  font: 600 22px Georgia, serif;
  background: linear-gradient(#0d9488, #0d9488) 0 100% / 0 3px no-repeat;
  transition: background-size 0.4s;
}
.b:hover {
  background-size: 100% 3px;
}`, hint: { en: 'Properties you need: `padding-bottom`, `color`, `text-decoration`, `font`, `background`, `transition`, `background-size`', hi: 'Ye properties lagengi: `padding-bottom`, `color`, `text-decoration`, `font`, `background`, `transition`, `background-size`' } } },
  ],
};
