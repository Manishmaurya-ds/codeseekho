export default {
  id: 'css-nav-2',
  title: { en: 'Menus 2', hi: 'Menus 2' },
  blocks: [
    { en: 'Twelve ways to show people where they can go.', hi: 'Logon ko raasta dikhane ke baarah tareeke.' },
    { h: { en: 'Dock that swells', hi: 'Phoolta dock' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: its children side by side, all stand at the bottom, \`10px\` between them, \`fit-content\` wide, \`62px\` high, outer distance \`40px auto 0\`, \`10px 16px\` air inside, corners \`22px\`, ground \`rgb(100 116 139 / 25%)\`
- **\`.n a\`**: letters \`38px\` big, line height \`1.2\`, no underline, the nail for turning at \`bottom\`, \`scale\` changes in \`0.2s\`
- **\`.n a:hover\`**: size times \`1.5\`
- **\`.n a:has(+ a:hover), .n a:hover + a\`**: size times \`1.2\``, hi: `Design sheet:

- **\`.n\`**: bachche saath-saath, sab neeche khade, beech mein \`10px\`, \`fit-content\` chauda, \`62px\` ooncha, bahar \`40px auto 0\` doori, andar \`10px 16px\` hawa, kone \`22px\`, zameen \`rgb(100 116 139 / 25%)\`
- **\`.n a\`**: akshar \`38px\` bade, line height \`1.2\`, underline nahi, ghoomne ki keel \`bottom\` par, \`scale\` \`0.2s\` mein badle
- **\`.n a:hover\`**: size \`1.5\` guna
- **\`.n a:has(+ a:hover), .n a:hover + a\`**: size \`1.2\` guna` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<nav class="n">
  <a href="#1">📷</a>
  <a href="#2">🎵</a>
  <a href="#3">✉️</a>
  <a href="#4">🗺️</a>
</nav>`, starter: `.n {

}
.n a {

}
.n a:hover {

}
.n a:has(+ a:hover), .n a:hover + a {

}`, test: 'return sheet(".n {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 10px;\\n  width: fit-content;\\n  height: 62px;\\n  margin: 40px auto 0;\\n  padding: 10px 16px;\\n  border-radius: 22px;\\n  background: rgb(100 116 139 / 25%);\\n}\\n.n a {\\n  font-size: 38px;\\n  line-height: 1.2;\\n  text-decoration: none;\\n  transform-origin: bottom;\\n  transition: scale 0.2s;\\n}\\n.n a:hover {\\n  scale: 1.5;\\n}\\n.n a:has(+ a:hover), .n a:hover + a {\\n  scale: 1.2;\\n}");', solution: `.n {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  width: fit-content;
  height: 62px;
  margin: 40px auto 0;
  padding: 10px 16px;
  border-radius: 22px;
  background: rgb(100 116 139 / 25%);
}
.n a {
  font-size: 38px;
  line-height: 1.2;
  text-decoration: none;
  transform-origin: bottom;
  transition: scale 0.2s;
}
.n a:hover {
  scale: 1.5;
}
.n a:has(+ a:hover), .n a:hover + a {
  scale: 1.2;
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `width`, `height`, `margin`, `padding`, `border-radius`, `background`, `font-size`, `line-height`, `text-decoration`, `transform-origin`, `transition`, `scale`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `width`, `height`, `margin`, `padding`, `border-radius`, `background`, `font-size`, `line-height`, `text-decoration`, `transform-origin`, `transition`, `scale`' } } },
    { h: { en: 'Steps with arrows', hi: 'Teer wale steps' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: its children side by side, no margin, no padding, no points
- **\`.n li\`**: flex \`1\`, \`14px 10px 14px 26px\` air inside, ground \`#e2e8f0\`, letters \`#475569\`, cut out with \`polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)\`
- **\`.n .done\`**: ground \`#0d9488\`, letters \`white\`
- **\`.n .now\`**: ground \`#134e4a\`, letters \`white\``, hi: `Design sheet:

- **\`.n\`**: bachche saath-saath, bina margin, bina padding, bina points
- **\`.n li\`**: flex \`1\`, andar \`14px 10px 14px 26px\` hawa, zameen \`#e2e8f0\`, akshar \`#475569\`, \`polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)\` se kata
- **\`.n .done\`**: zameen \`#0d9488\`, akshar \`white\`
- **\`.n .now\`**: zameen \`#134e4a\`, akshar \`white\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<ol class="n">
  <li class="done">Cart</li>
  <li class="now">Address</li>
  <li>Done</li>
</ol>`, starter: '', test: 'return sheet(".n {\\n  display: flex;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\n.n li {\\n  flex: 1;\\n  padding: 14px 10px 14px 26px;\\n  background: #e2e8f0;\\n  color: #475569;\\n  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%);\\n}\\n.n .done {\\n  background: #0d9488;\\n  color: white;\\n}\\n.n .now {\\n  background: #134e4a;\\n  color: white;\\n}");', solution: `.n {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.n li {
  flex: 1;
  padding: 14px 10px 14px 26px;
  background: #e2e8f0;
  color: #475569;
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%);
}
.n .done {
  background: #0d9488;
  color: white;
}
.n .now {
  background: #134e4a;
  color: white;
}`, hint: { en: 'Properties you need: `display`, `margin`, `padding`, `list-style`, `flex`, `background`, `color`, `clip-path`', hi: 'Ye properties lagengi: `display`, `margin`, `padding`, `list-style`, `flex`, `background`, `color`, `clip-path`' } } },
    { h: { en: 'Full page menu', hi: 'Poore page ka menu' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: a grid, the content in the middle from top to bottom, \`10px\` between them, at least \`320px\` high, \`30px\` air inside, ground \`#7f1d1d\`, \`counter-reset: n\`
- **\`.n a\`**: \`counter-increment: n\`, letters \`#fecaca\`, font \`700 44px/1 Georgia, serif\`, no underline, \`padding-left\` changes in \`0.3s\`, \`color\` changes in \`0.3s\`
- **\`.n a::before\`**: content \`counter(n) " "\`, letters \`16px\` big, \`vertical-align: top\`
- **\`.n a:hover\`**: \`24px\` air on the left, letters \`white\``, hi: `Design sheet:

- **\`.n\`**: ek grid, content upar-neeche se beech mein, beech mein \`10px\`, kam se kam \`320px\` ooncha, andar \`30px\` hawa, zameen \`#7f1d1d\`, \`counter-reset: n\`
- **\`.n a\`**: \`counter-increment: n\`, akshar \`#fecaca\`, font \`700 44px/1 Georgia, serif\`, underline nahi, \`padding-left\` \`0.3s\` mein badle, \`color\` \`0.3s\` mein badle
- **\`.n a::before\`**: content \`counter(n) " "\`, akshar \`16px\` bade, \`vertical-align: top\`
- **\`.n a:hover\`**: left mein \`24px\` hawa, akshar \`white\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<nav class="n">
  <a href="#1">Rooms</a>
  <a href="#2">Kitchen</a>
  <a href="#3">Beach</a>
</nav>`, starter: '', test: 'return sheet(".n {\\n  display: grid;\\n  align-content: center;\\n  gap: 10px;\\n  min-height: 320px;\\n  padding: 30px;\\n  background: #7f1d1d;\\n  counter-reset: n;\\n}\\n.n a {\\n  counter-increment: n;\\n  color: #fecaca;\\n  font: 700 44px/1 Georgia, serif;\\n  text-decoration: none;\\n  transition: padding-left 0.3s, color 0.3s;\\n}\\n.n a::before {\\n  content: counter(n) \\" \\";\\n  font-size: 16px;\\n  vertical-align: top;\\n}\\n.n a:hover {\\n  padding-left: 24px;\\n  color: white;\\n}");', solution: `.n {
  display: grid;
  align-content: center;
  gap: 10px;
  min-height: 320px;
  padding: 30px;
  background: #7f1d1d;
  counter-reset: n;
}
.n a {
  counter-increment: n;
  color: #fecaca;
  font: 700 44px/1 Georgia, serif;
  text-decoration: none;
  transition: padding-left 0.3s, color 0.3s;
}
.n a::before {
  content: counter(n) " ";
  font-size: 16px;
  vertical-align: top;
}
.n a:hover {
  padding-left: 24px;
  color: white;
}`, hint: { en: 'Properties you need: `display`, `align-content`, `gap`, `min-height`, `padding`, `background`, `counter-reset`, `counter-increment`, `color`, `font`, `text-decoration`, `transition`, `content`, `font-size`, `vertical-align`, `padding-left`', hi: 'Ye properties lagengi: `display`, `align-content`, `gap`, `min-height`, `padding`, `background`, `counter-reset`, `counter-increment`, `color`, `font`, `text-decoration`, `transition`, `content`, `font-size`, `vertical-align`, `padding-left`' } } },
    { h: { en: 'Page numbers', hi: 'Page number' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: its children side by side, middle from top to bottom, \`6px\` between them
- **\`.n a\`**: a grid, everything in the middle of its cell, both ways, \`42px\` wide, \`42px\` high, round as a circle, letters \`#334155\`, no underline
- **\`.n a:hover\`**: ground \`#e2e8f0\`
- **\`.n .on\`**: ground \`#334155\`, letters \`white\``, hi: `Design sheet:

- **\`.n\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`6px\`
- **\`.n a\`**: ek grid, sab apne cell ke beech, dono taraf se, \`42px\` chauda, \`42px\` ooncha, gol, circle jaisa, akshar \`#334155\`, underline nahi
- **\`.n a:hover\`**: zameen \`#e2e8f0\`
- **\`.n .on\`**: zameen \`#334155\`, akshar \`white\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<nav class="n">
  <a href="#1">1</a>
  <a class="on" href="#2">2</a>
  <a href="#3">3</a>
  <span>…</span>
  <a href="#9">9</a>
</nav>`, starter: `.n {

}
.n a {

}
.n a:hover {

}
.n .on {

}`, test: 'return sheet(".n {\\n  display: flex;\\n  align-items: center;\\n  gap: 6px;\\n}\\n.n a {\\n  display: grid;\\n  place-items: center;\\n  width: 42px;\\n  height: 42px;\\n  border-radius: 50%;\\n  color: #334155;\\n  text-decoration: none;\\n}\\n.n a:hover {\\n  background: #e2e8f0;\\n}\\n.n .on {\\n  background: #334155;\\n  color: white;\\n}");', solution: `.n {
  display: flex;
  align-items: center;
  gap: 6px;
}
.n a {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  color: #334155;
  text-decoration: none;
}
.n a:hover {
  background: #e2e8f0;
}
.n .on {
  background: #334155;
  color: white;
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `place-items`, `width`, `height`, `border-radius`, `color`, `text-decoration`, `background`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `place-items`, `width`, `height`, `border-radius`, `color`, `text-decoration`, `background`' } } },
    { h: { en: 'Letters from A to Z', hi: 'A se Z' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: a grid, as many equal columns as fit, each at least \`44px\` (\`auto-fill\`), \`4px\` between them
- **\`.n a\`**: \`10px 0\` air inside, corners \`8px\`, ground \`#fdf2f8\`, letters \`#9d174d\`, text in the middle, no underline, weight \`700\`
- **\`.n a:hover\`**: ground \`#9d174d\`, letters \`#fdf2f8\``, hi: `Design sheet:

- **\`.n\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`44px\` (\`auto-fill\`), beech mein \`4px\`
- **\`.n a\`**: andar \`10px 0\` hawa, kone \`8px\`, zameen \`#fdf2f8\`, akshar \`#9d174d\`, text beech mein, underline nahi, motai \`700\`
- **\`.n a:hover\`**: zameen \`#9d174d\`, akshar \`#fdf2f8\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<nav class="n">
  <a href="#A">A</a>
  <a href="#B">B</a>
  <a href="#C">C</a>
  <a href="#D">D</a>
  <a href="#E">E</a>
  <a href="#F">F</a>
  <a href="#G">G</a>
  <a href="#H">H</a>
</nav>`, starter: '', test: 'return sheet(".n {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));\\n  gap: 4px;\\n}\\n.n a {\\n  padding: 10px 0;\\n  border-radius: 8px;\\n  background: #fdf2f8;\\n  color: #9d174d;\\n  text-align: center;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n.n a:hover {\\n  background: #9d174d;\\n  color: #fdf2f8;\\n}");', solution: `.n {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
  gap: 4px;
}
.n a {
  padding: 10px 0;
  border-radius: 8px;
  background: #fdf2f8;
  color: #9d174d;
  text-align: center;
  text-decoration: none;
  font-weight: 700;
}
.n a:hover {
  background: #9d174d;
  color: #fdf2f8;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `padding`, `border-radius`, `background`, `color`, `text-align`, `text-decoration`, `font-weight`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `border-radius`, `background`, `color`, `text-align`, `text-decoration`, `font-weight`' } } },
    { h: { en: 'Foot of a large site', hi: 'Badi site ka foot' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: a grid, as many equal columns as fit, each at least \`130px\` (\`auto-fit\`), \`24px\` between them, \`36px 26px\` air inside, ground \`#0c1f17\`, letters \`#a7c4b5\`
- **\`.n h4\`**: outer distance \`0 0 10px\`, letters \`white\`, letters \`16px\` big
- **\`.n a\`**: a line of its own (block), \`5px 0\` air inside, letters in the colour of the parent, no underline
- **\`.n a:hover\`**: letters \`white\`, underlined`, hi: `Design sheet:

- **\`.n\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`130px\` (\`auto-fit\`), beech mein \`24px\`, andar \`36px 26px\` hawa, zameen \`#0c1f17\`, akshar \`#a7c4b5\`
- **\`.n h4\`**: bahar \`0 0 10px\` doori, akshar \`white\`, akshar \`16px\` bade
- **\`.n a\`**: apni alag line (block), andar \`5px 0\` hawa, akshar parent ke rang mein, underline nahi
- **\`.n a:hover\`**: akshar \`white\`, underline ke saath` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<footer class="n">
  <section>
    <h4>Shop</h4>
    <a href="#1">Cups</a>
    <a href="#2">Lamps</a>
  </section>
  <section>
    <h4>Help</h4>
    <a href="#3">Letters</a>
    <a href="#4">Broken things</a>
  </section>
</footer>`, starter: '', test: 'return sheet(".n {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));\\n  gap: 24px;\\n  padding: 36px 26px;\\n  background: #0c1f17;\\n  color: #a7c4b5;\\n}\\n.n h4 {\\n  margin: 0 0 10px;\\n  color: white;\\n  font-size: 16px;\\n}\\n.n a {\\n  display: block;\\n  padding: 5px 0;\\n  color: inherit;\\n  text-decoration: none;\\n}\\n.n a:hover {\\n  color: white;\\n  text-decoration: underline;\\n}");', solution: `.n {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 24px;
  padding: 36px 26px;
  background: #0c1f17;
  color: #a7c4b5;
}
.n h4 {
  margin: 0 0 10px;
  color: white;
  font-size: 16px;
}
.n a {
  display: block;
  padding: 5px 0;
  color: inherit;
  text-decoration: none;
}
.n a:hover {
  color: white;
  text-decoration: underline;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `color`, `margin`, `font-size`, `text-decoration`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `padding`, `background`, `color`, `margin`, `font-size`, `text-decoration`' } } },
  ],
};
