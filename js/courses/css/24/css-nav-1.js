export default {
  id: 'css-nav-1',
  title: { en: 'Menus 1', hi: 'Menus 1' },
  blocks: [
    { en: 'Twelve ways to show people where they can go.', hi: 'Logon ko raasta dikhane ke baarah tareeke.' },
    { h: { en: 'A pill that floats', hi: 'Tairti capsule' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: its children side by side, \`4px\` between them, \`fit-content\` wide, in the middle of the page (automatic margin left and right), \`6px\` air inside, ends round like a pill (\`99px\`), ground \`rgb(17 24 39 / 88%)\`, what lies behind it gets \`blur(10px)\`
- **\`.n a\`**: \`10px 20px\` air inside, ends round like a pill (\`99px\`), letters \`#d1d5db\`, no underline
- **\`.n .on\`**: ground \`white\`, letters \`#111827\``, hi: `Design sheet:

- **\`.n\`**: bachche saath-saath, beech mein \`4px\`, \`fit-content\` chauda, page ke beech (left-right automatic margin), andar \`6px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`rgb(17 24 39 / 88%)\`, peeche wali cheez par \`blur(10px)\`
- **\`.n a\`**: andar \`10px 20px\` hawa, dono sire capsule jaise gol (\`99px\`), akshar \`#d1d5db\`, underline nahi
- **\`.n .on\`**: zameen \`white\`, akshar \`#111827\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<nav class="n">
  <a class="on" href="#1">Home</a>
  <a href="#2">Work</a>
  <a href="#3">Me</a>
</nav>`, starter: `.n {

}
.n a {

}
.n .on {

}`, test: 'return sheet(".n {\\n  display: flex;\\n  gap: 4px;\\n  width: fit-content;\\n  margin: 0 auto;\\n  padding: 6px;\\n  border-radius: 99px;\\n  background: rgb(17 24 39 / 88%);\\n  backdrop-filter: blur(10px);\\n}\\n.n a {\\n  padding: 10px 20px;\\n  border-radius: 99px;\\n  color: #d1d5db;\\n  text-decoration: none;\\n}\\n.n .on {\\n  background: white;\\n  color: #111827;\\n}");', solution: `.n {
  display: flex;
  gap: 4px;
  width: fit-content;
  margin: 0 auto;
  padding: 6px;
  border-radius: 99px;
  background: rgb(17 24 39 / 88%);
  backdrop-filter: blur(10px);
}
.n a {
  padding: 10px 20px;
  border-radius: 99px;
  color: #d1d5db;
  text-decoration: none;
}
.n .on {
  background: white;
  color: #111827;
}`, hint: { en: 'Properties you need: `display`, `gap`, `width`, `margin`, `padding`, `border-radius`, `background`, `backdrop-filter`, `color`, `text-decoration`', hi: 'Ye properties lagengi: `display`, `gap`, `width`, `margin`, `padding`, `border-radius`, `background`, `backdrop-filter`, `color`, `text-decoration`' } } },
    { h: { en: 'Tabs like a folder', hi: 'Folder jaise tabs' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: its children side by side, \`6px\` between them, \`0 10px\` air inside, line below \`3px solid #b45309\`
- **\`.n a\`**: \`12px 20px 9px\` air inside, corners \`12px 12px 0 0\`, ground \`#fde7c8\`, letters \`#7c2d12\`, no underline
- **\`.n .on\`**: ground \`#b45309\`, letters \`white\``, hi: `Design sheet:

- **\`.n\`**: bachche saath-saath, beech mein \`6px\`, andar \`0 10px\` hawa, neeche line \`3px solid #b45309\`
- **\`.n a\`**: andar \`12px 20px 9px\` hawa, kone \`12px 12px 0 0\`, zameen \`#fde7c8\`, akshar \`#7c2d12\`, underline nahi
- **\`.n .on\`**: zameen \`#b45309\`, akshar \`white\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<nav class="n">
  <a class="on" href="#1">Letters</a>
  <a href="#2">Bills</a>
  <a href="#3">Love</a>
</nav>`, starter: '', test: 'return sheet(".n {\\n  display: flex;\\n  gap: 6px;\\n  padding: 0 10px;\\n  border-bottom: 3px solid #b45309;\\n}\\n.n a {\\n  padding: 12px 20px 9px;\\n  border-radius: 12px 12px 0 0;\\n  background: #fde7c8;\\n  color: #7c2d12;\\n  text-decoration: none;\\n}\\n.n .on {\\n  background: #b45309;\\n  color: white;\\n}");', solution: `.n {
  display: flex;
  gap: 6px;
  padding: 0 10px;
  border-bottom: 3px solid #b45309;
}
.n a {
  padding: 12px 20px 9px;
  border-radius: 12px 12px 0 0;
  background: #fde7c8;
  color: #7c2d12;
  text-decoration: none;
}
.n .on {
  background: #b45309;
  color: white;
}`, hint: { en: 'Properties you need: `display`, `gap`, `padding`, `border-bottom`, `border-radius`, `background`, `color`, `text-decoration`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `border-bottom`, `border-radius`, `background`, `color`, `text-decoration`' } } },
    { h: { en: 'The line under the menu', hi: 'Menu ke neeche ki line' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: its children side by side, \`26px\` between them, line below \`1px solid #e5e7eb\`
- **\`.n a\`**: the reference for what lies on it, \`12px 2px\` air inside, letters \`#6b7280\`, no underline
- **\`.n a::after\`**: content \`""\`, lies freely on its parent, distance to the edges \`auto 0 -1px\`, \`3px\` high, corners \`3px 3px 0 0\`, ground \`#2563eb\`, size times \`0 1\`, \`scale\` changes in \`0.25s\`
- **\`.n a:hover::after, .n .on::after\`**: size times \`1\`
- **\`.n .on\`**: letters \`#111827\``, hi: `Design sheet:

- **\`.n\`**: bachche saath-saath, beech mein \`26px\`, neeche line \`1px solid #e5e7eb\`
- **\`.n a\`**: uske upar wali cheezon ka sandarbh, andar \`12px 2px\` hawa, akshar \`#6b7280\`, underline nahi
- **\`.n a::after\`**: content \`""\`, parent par aazaad, kinaron se \`auto 0 -1px\`, \`3px\` ooncha, kone \`3px 3px 0 0\`, zameen \`#2563eb\`, size \`0 1\` guna, \`scale\` \`0.25s\` mein badle
- **\`.n a:hover::after, .n .on::after\`**: size \`1\` guna
- **\`.n .on\`**: akshar \`#111827\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<nav class="n">
  <a class="on" href="#1">Today</a>
  <a href="#2">Week</a>
  <a href="#3">All</a>
</nav>`, starter: '', test: 'return sheet(".n {\\n  display: flex;\\n  gap: 26px;\\n  border-bottom: 1px solid #e5e7eb;\\n}\\n.n a {\\n  position: relative;\\n  padding: 12px 2px;\\n  color: #6b7280;\\n  text-decoration: none;\\n}\\n.n a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: auto 0 -1px;\\n  height: 3px;\\n  border-radius: 3px 3px 0 0;\\n  background: #2563eb;\\n  scale: 0 1;\\n  transition: scale 0.25s;\\n}\\n.n a:hover::after, .n .on::after {\\n  scale: 1;\\n}\\n.n .on {\\n  color: #111827;\\n}");', solution: `.n {
  display: flex;
  gap: 26px;
  border-bottom: 1px solid #e5e7eb;
}
.n a {
  position: relative;
  padding: 12px 2px;
  color: #6b7280;
  text-decoration: none;
}
.n a::after {
  content: "";
  position: absolute;
  inset: auto 0 -1px;
  height: 3px;
  border-radius: 3px 3px 0 0;
  background: #2563eb;
  scale: 0 1;
  transition: scale 0.25s;
}
.n a:hover::after, .n .on::after {
  scale: 1;
}
.n .on {
  color: #111827;
}`, hint: { en: 'Properties you need: `display`, `gap`, `border-bottom`, `position`, `padding`, `color`, `text-decoration`, `content`, `inset`, `height`, `border-radius`, `background`, `scale`, `transition`', hi: 'Ye properties lagengi: `display`, `gap`, `border-bottom`, `position`, `padding`, `color`, `text-decoration`, `content`, `inset`, `height`, `border-radius`, `background`, `scale`, `transition`' } } },
    { h: { en: 'Drop down with grace', hi: 'Shaan se khulta menu' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: the reference for what lies on it, \`fit-content\` wide
- **\`.n button\`**: \`12px 20px\` air inside, no border, corners \`12px\`, ground \`#111827\`, letters \`white\`, font \`600 16px system-ui\`
- **\`.n ul\`**: lies freely on its parent, \`calc(100% + 8px)\` from the top, \`0\` from the left, at least \`160px\` wide, no margin, \`6px\` air inside, no points, corners \`14px\`, ground \`white\`, shadow \`0 16px 40px rgb(0 0 0 / 20%)\`, opacity \`0\`, \`visibility: hidden\`, moved by \`0 -8px\`, everything changes in \`0.2s\`
- **\`.n:hover ul, .n:focus-within ul\`**: opacity \`1\`, \`visibility: visible\`, moved by \`0 0\`
- **\`.n a\`**: a line of its own (block), \`10px 12px\` air inside, corners \`9px\`, letters \`#111827\`, no underline
- **\`.n a:hover\`**: ground \`#f3f4f6\``, hi: `Design sheet:

- **\`.n\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda
- **\`.n button\`**: andar \`12px 20px\` hawa, bina border, kone \`12px\`, zameen \`#111827\`, akshar \`white\`, font \`600 16px system-ui\`
- **\`.n ul\`**: parent par aazaad, upar se \`calc(100% + 8px)\`, left se \`0\`, kam se kam \`160px\` chauda, bina margin, andar \`6px\` hawa, bina points, kone \`14px\`, zameen \`white\`, shadow \`0 16px 40px rgb(0 0 0 / 20%)\`, opacity \`0\`, \`visibility: hidden\`, \`0 -8px\` khiska, sab kuch \`0.2s\` mein badle
- **\`.n:hover ul, .n:focus-within ul\`**: opacity \`1\`, \`visibility: visible\`, \`0 0\` khiska
- **\`.n a\`**: apni alag line (block), andar \`10px 12px\` hawa, kone \`9px\`, akshar \`#111827\`, underline nahi
- **\`.n a:hover\`**: zameen \`#f3f4f6\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<nav class="n">
  <button>Cities ▾</button>
  <ul>
    <li>
      <a href="#1">Kochi</a>
    </li>
    <li>
      <a href="#2">Pune</a>
    </li>
  </ul>
</nav>`, starter: `.n {

}
.n button {

}
.n ul {

}
.n:hover ul, .n:focus-within ul {

}
.n a {

}
.n a:hover {

}`, test: 'return sheet(".n {\\n  position: relative;\\n  width: fit-content;\\n}\\n.n button {\\n  padding: 12px 20px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #111827;\\n  color: white;\\n  font: 600 16px system-ui;\\n}\\n.n ul {\\n  position: absolute;\\n  top: calc(100% + 8px);\\n  left: 0;\\n  min-width: 160px;\\n  margin: 0;\\n  padding: 6px;\\n  list-style: none;\\n  border-radius: 14px;\\n  background: white;\\n  box-shadow: 0 16px 40px rgb(0 0 0 / 20%);\\n  opacity: 0;\\n  visibility: hidden;\\n  translate: 0 -8px;\\n  transition: all 0.2s;\\n}\\n.n:hover ul, .n:focus-within ul {\\n  opacity: 1;\\n  visibility: visible;\\n  translate: 0 0;\\n}\\n.n a {\\n  display: block;\\n  padding: 10px 12px;\\n  border-radius: 9px;\\n  color: #111827;\\n  text-decoration: none;\\n}\\n.n a:hover {\\n  background: #f3f4f6;\\n}");', solution: `.n {
  position: relative;
  width: fit-content;
}
.n button {
  padding: 12px 20px;
  border: 0;
  border-radius: 12px;
  background: #111827;
  color: white;
  font: 600 16px system-ui;
}
.n ul {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 160px;
  margin: 0;
  padding: 6px;
  list-style: none;
  border-radius: 14px;
  background: white;
  box-shadow: 0 16px 40px rgb(0 0 0 / 20%);
  opacity: 0;
  visibility: hidden;
  translate: 0 -8px;
  transition: all 0.2s;
}
.n:hover ul, .n:focus-within ul {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}
.n a {
  display: block;
  padding: 10px 12px;
  border-radius: 9px;
  color: #111827;
  text-decoration: none;
}
.n a:hover {
  background: #f3f4f6;
}`, hint: { en: 'Properties you need: `position`, `width`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `top`, `left`, `min-width`, `margin`, `list-style`, `box-shadow`, `opacity`, `visibility`, `translate`, `transition`, `display`, `text-decoration`', hi: 'Ye properties lagengi: `position`, `width`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `top`, `left`, `min-width`, `margin`, `list-style`, `box-shadow`, `opacity`, `visibility`, `translate`, `transition`, `display`, `text-decoration`' } } },
    { h: { en: 'The burger becomes a cross', hi: 'Burger se cross' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: a grid, everything in the middle of its cell, both ways, \`56px\` wide, \`56px\` high, corners \`14px\`, ground \`#0f172a\`, the hand as pointer
- **\`.n input\`**: lies freely on its parent, opacity \`0\`
- **\`.n i, .n i::before, .n i::after\`**: \`26px\` wide, \`3px\` high, corners \`2px\`, ground \`white\`, \`rotate\` changes in \`0.25s\`, \`translate\` changes in \`0.25s\`, \`background-color\` changes in \`0.25s\`
- **\`.n i\`**: the reference for what lies on it
- **\`.n i::before, .n i::after\`**: content \`""\`, lies freely on its parent, \`0\` from the left
- **\`.n i::before\`**: moved by \`0 -8px\`
- **\`.n i::after\`**: moved by \`0 8px\`
- **\`.n :checked + i\`**: ground \`transparent\`
- **\`.n :checked + i::before\`**: moved by \`0 0\`, turned by \`45deg\`
- **\`.n :checked + i::after\`**: moved by \`0 0\`, turned by \`-45deg\``, hi: `Design sheet:

- **\`.n\`**: ek grid, sab apne cell ke beech, dono taraf se, \`56px\` chauda, \`56px\` ooncha, kone \`14px\`, zameen \`#0f172a\`, pointer haath ban jaaye
- **\`.n input\`**: parent par aazaad, opacity \`0\`
- **\`.n i, .n i::before, .n i::after\`**: \`26px\` chauda, \`3px\` ooncha, kone \`2px\`, zameen \`white\`, \`rotate\` \`0.25s\` mein badle, \`translate\` \`0.25s\` mein badle, \`background-color\` \`0.25s\` mein badle
- **\`.n i\`**: uske upar wali cheezon ka sandarbh
- **\`.n i::before, .n i::after\`**: content \`""\`, parent par aazaad, left se \`0\`
- **\`.n i::before\`**: \`0 -8px\` khiska
- **\`.n i::after\`**: \`0 8px\` khiska
- **\`.n :checked + i\`**: zameen \`transparent\`
- **\`.n :checked + i::before\`**: \`0 0\` khiska, \`45deg\` ghooma
- **\`.n :checked + i::after\`**: \`0 0\` khiska, \`-45deg\` ghooma` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<label class="n" aria-label="Menu">
  <input type="checkbox">
  <i>
  </i>
</label>`, starter: '', test: 'return sheet(".n {\\n  display: grid;\\n  place-items: center;\\n  width: 56px;\\n  height: 56px;\\n  border-radius: 14px;\\n  background: #0f172a;\\n  cursor: pointer;\\n}\\n.n input {\\n  position: absolute;\\n  opacity: 0;\\n}\\n.n i, .n i::before, .n i::after {\\n  width: 26px;\\n  height: 3px;\\n  border-radius: 2px;\\n  background: white;\\n  transition: rotate 0.25s, translate 0.25s, background-color 0.25s;\\n}\\n.n i {\\n  position: relative;\\n}\\n.n i::before, .n i::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 0;\\n}\\n.n i::before {\\n  translate: 0 -8px;\\n}\\n.n i::after {\\n  translate: 0 8px;\\n}\\n.n :checked + i {\\n  background-color: transparent;\\n}\\n.n :checked + i::before {\\n  translate: 0 0;\\n  rotate: 45deg;\\n}\\n.n :checked + i::after {\\n  translate: 0 0;\\n  rotate: -45deg;\\n}");', solution: `.n {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: #0f172a;
  cursor: pointer;
}
.n input {
  position: absolute;
  opacity: 0;
}
.n i, .n i::before, .n i::after {
  width: 26px;
  height: 3px;
  border-radius: 2px;
  background: white;
  transition: rotate 0.25s, translate 0.25s, background-color 0.25s;
}
.n i {
  position: relative;
}
.n i::before, .n i::after {
  content: "";
  position: absolute;
  left: 0;
}
.n i::before {
  translate: 0 -8px;
}
.n i::after {
  translate: 0 8px;
}
.n :checked + i {
  background-color: transparent;
}
.n :checked + i::before {
  translate: 0 0;
  rotate: 45deg;
}
.n :checked + i::after {
  translate: 0 0;
  rotate: -45deg;
}`, hint: { en: 'Properties you need: `display`, `place-items`, `width`, `height`, `border-radius`, `background`, `cursor`, `position`, `opacity`, `transition`, `content`, `left`, `translate`, `background-color`, `rotate`', hi: 'Ye properties lagengi: `display`, `place-items`, `width`, `height`, `border-radius`, `background`, `cursor`, `position`, `opacity`, `transition`, `content`, `left`, `translate`, `background-color`, `rotate`' } } },
    { h: { en: 'Side bar with icons', hi: 'Icons wala sidebar' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.n\`**: a grid, \`4px\` between them, \`210px\` wide, \`14px\` air inside, corners \`20px\`, ground \`#1e1b4b\`
- **\`.n a\`**: its children side by side, middle from top to bottom, \`12px\` between them, \`12px 14px\` air inside, corners \`12px\`, letters \`#c7d2fe\`, no underline
- **\`.n a:hover\`**: ground \`rgb(255 255 255 / 8%)\`
- **\`.n .on\`**: ground \`#4f46e5\`, letters \`white\``, hi: `Design sheet:

- **\`.n\`**: ek grid, beech mein \`4px\`, \`210px\` chauda, andar \`14px\` hawa, kone \`20px\`, zameen \`#1e1b4b\`
- **\`.n a\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`12px\`, andar \`12px 14px\` hawa, kone \`12px\`, akshar \`#c7d2fe\`, underline nahi
- **\`.n a:hover\`**: zameen \`rgb(255 255 255 / 8%)\`
- **\`.n .on\`**: zameen \`#4f46e5\`, akshar \`white\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 16px/1.4 system-ui;
  }
}
</style>
<nav class="n">
  <a class="on" href="#1">
    <b>🏠</b>Home</a>
  <a href="#2">
    <b>📦</b>Orders</a>
  <a href="#3">
    <b>💬</b>Talk</a>
</nav>`, starter: '', test: 'return sheet(".n {\\n  display: grid;\\n  gap: 4px;\\n  width: 210px;\\n  padding: 14px;\\n  border-radius: 20px;\\n  background: #1e1b4b;\\n}\\n.n a {\\n  display: flex;\\n  align-items: center;\\n  gap: 12px;\\n  padding: 12px 14px;\\n  border-radius: 12px;\\n  color: #c7d2fe;\\n  text-decoration: none;\\n}\\n.n a:hover {\\n  background: rgb(255 255 255 / 8%);\\n}\\n.n .on {\\n  background: #4f46e5;\\n  color: white;\\n}");', solution: `.n {
  display: grid;
  gap: 4px;
  width: 210px;
  padding: 14px;
  border-radius: 20px;
  background: #1e1b4b;
}
.n a {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  color: #c7d2fe;
  text-decoration: none;
}
.n a:hover {
  background: rgb(255 255 255 / 8%);
}
.n .on {
  background: #4f46e5;
  color: white;
}`, hint: { en: 'Properties you need: `display`, `gap`, `width`, `padding`, `border-radius`, `background`, `align-items`, `color`, `text-decoration`', hi: 'Ye properties lagengi: `display`, `gap`, `width`, `padding`, `border-radius`, `background`, `align-items`, `color`, `text-decoration`' } } },
  ],
};
