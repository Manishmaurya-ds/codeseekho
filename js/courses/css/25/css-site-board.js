export default {
  id: 'css-site-board',
  title: { en: 'Websites: numbers for the owner', hi: 'Websites: Maalik ke number' },
  blocks: [
    { en: `Real jobs come like this: a customer, a text, a photo, and a **design sheet**. The HTML is ready. The finished page stands above each task.

1. Look at the page first. Which boxes lie beside each other, which below?
2. Write the rules from top to bottom, one line of the sheet after the other. Press **Check** often: it names the first thing that is different.
3. Pull the preview narrow and wide. What changes, and at which width?
4. Eight customers with the same plan and different looks: at the eighth you will write it without the sheet. That is the aim.`, hi: `Asli kaam aise hi aata hai: customer, text, photo aur **design sheet**. HTML taiyaar hai. Taiyaar page har task ke upar hai.

1. Pehle page dekho. Kaunse box saath hain, kaunse neeche?
2. Rules upar se neeche likho, sheet ki ek-ek line. **Check** baar-baar dabao: wo pehla farak batata hai.
3. Preview patla aur chauda karo. Kya badalta hai, kis chaudai par?
4. Aath customer, ek plan, alag look: aathwe tak tum bina sheet likhoge. Yahi maqsad hai.` },
    { h: { en: 'Kiln: a shop dashboard', hi: 'Kiln: dukaan ka dashboard' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f0f6ff\`, letters \`#10264f\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: a grid, at least \`100dvh\` high, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: its children side by side, \`6px\` between them, \`14px\` air inside, \`overflow-x: auto\`, ground \`#10264f\`, letters \`#f0f6ff\`
- **\`nav b\`**: \`9px 12px\` air inside
- **\`nav a\`**: \`9px 16px\` air inside, corners \`10px\`, letters in the colour of the parent, no underline
- **\`nav .on\`**: ground \`#2459d6\`, letters \`#ffffff\`
- **\`.app main\`**: \`20px\` air inside, at least \`0\` wide
- **\`h1\`**: outer distance \`0 0 18px\`, letters \`26px\` big, line height \`1.15\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`140px\` (\`auto-fit\`), \`12px\` between them
- **\`article\`**: \`18px\` air inside, corners \`18px\`, ground \`#d5e3ff\`
- **\`article span\`**: a line of its own (block), letters \`14px\` big
- **\`article strong\`**: letters \`30px\` big, line height \`1.2\`, all digits equally wide
- **\`figure\`**: its children side by side, all stand at the bottom, \`6px\` between them, \`170px\` high, outer distance \`18px 0\`, \`18px\` air inside, padding and border count into the width, corners \`18px\`, ground \`#d5e3ff\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` high, corners \`8px 8px 0 0\`, ground \`#2459d6\`
- From \`760px\` width on: **\`.app\`**: columns \`190px 1fr\`, \`grid-template-rows: 1fr\`
- From \`760px\` width on: **\`nav\`**: its children one below the other (flex)`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f0f6ff\`, akshar \`#10264f\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: ek grid, kam se kam \`100dvh\` ooncha, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: bachche saath-saath, beech mein \`6px\`, andar \`14px\` hawa, \`overflow-x: auto\`, zameen \`#10264f\`, akshar \`#f0f6ff\`
- **\`nav b\`**: andar \`9px 12px\` hawa
- **\`nav a\`**: andar \`9px 16px\` hawa, kone \`10px\`, akshar parent ke rang mein, underline nahi
- **\`nav .on\`**: zameen \`#2459d6\`, akshar \`#ffffff\`
- **\`.app main\`**: andar \`20px\` hawa, kam se kam \`0\` chauda
- **\`h1\`**: bahar \`0 0 18px\` doori, akshar \`26px\` bade, line height \`1.15\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`140px\` (\`auto-fit\`), beech mein \`12px\`
- **\`article\`**: andar \`18px\` hawa, kone \`18px\`, zameen \`#d5e3ff\`
- **\`article span\`**: apni alag line (block), akshar \`14px\` bade
- **\`article strong\`**: akshar \`30px\` bade, line height \`1.2\`, saare digit barabar chaude
- **\`figure\`**: bachche saath-saath, sab neeche khade, beech mein \`6px\`, \`170px\` ooncha, bahar \`18px 0\` doori, andar \`18px\` hawa, padding aur border chaudai mein gine, kone \`18px\`, zameen \`#d5e3ff\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` ooncha, kone \`8px 8px 0 0\`, zameen \`#2459d6\`
- \`760px\` chaudai se: **\`.app\`**: column \`190px 1fr\`, \`grid-template-rows: 1fr\`
- \`760px\` chaudai se: **\`nav\`**: bachche ek ke neeche ek (flex)` }, html: `<div class="app">
  <nav>
    <b>Kiln</b>
    <a class="on" href="#1">Today</a>
    <a href="#2">People</a>
    <a href="#3">Money</a>
  </nav>
  <main>
    <h1>Thursday, slow and good</h1>
    <section>
      <article>
        <span>Orders</span>
        <strong>38</strong>
      </article>
      <article>
        <span>Visitors</span>
        <strong>412</strong>
      </article>
      <article>
        <span>In the oven</span>
        <strong>114</strong>
      </article>
    </section>
    <figure>
      <i style="--v: 76%">
      </i>
      <i style="--v: 23%">
      </i>
      <i style="--v: 65%">
      </i>
      <i style="--v: 42%">
      </i>
      <i style="--v: 20%">
      </i>
      <i style="--v: 67%">
      </i>
      <i style="--v: 19%">
      </i>
    </figure>
    <p>The most wished thing today: a cup without a handle.</p>
  </main>
</div>`, starter: `body {

}
.app {

}
nav {

}
nav b {

}
nav a {

}
nav .on {

}
.app main {

}
h1 {

}
section {

}
article {

}
article span {

}
article strong {

}
figure {

}
figure i {

}
@media (min-width: 760px) {
  .app {

  }
  nav {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f0f6ff;\\n  color: #10264f;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\nnav {\\n  display: flex;\\n  gap: 6px;\\n  padding: 14px;\\n  overflow-x: auto;\\n  background: #10264f;\\n  color: #f0f6ff;\\n}\\nnav b {\\n  padding: 9px 12px;\\n}\\nnav a {\\n  padding: 9px 16px;\\n  border-radius: 10px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\nnav .on {\\n  background: #2459d6;\\n  color: #ffffff;\\n}\\n.app main {\\n  padding: 20px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 26px;\\n  line-height: 1.15;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\\n  gap: 12px;\\n}\\narticle {\\n  padding: 18px;\\n  border-radius: 18px;\\n  background: #d5e3ff;\\n}\\narticle span {\\n  display: block;\\n  font-size: 14px;\\n}\\narticle strong {\\n  font-size: 30px;\\n  line-height: 1.2;\\n  font-variant-numeric: tabular-nums;\\n}\\nfigure {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 6px;\\n  height: 170px;\\n  margin: 18px 0;\\n  padding: 18px;\\n  box-sizing: border-box;\\n  border-radius: 18px;\\n  background: #d5e3ff;\\n}\\nfigure i {\\n  flex: 1;\\n  height: var(--v);\\n  border-radius: 8px 8px 0 0;\\n  background: #2459d6;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 190px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n  nav {\\n    flex-direction: column;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #f0f6ff;
  color: #10264f;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
nav {
  display: flex;
  gap: 6px;
  padding: 14px;
  overflow-x: auto;
  background: #10264f;
  color: #f0f6ff;
}
nav b {
  padding: 9px 12px;
}
nav a {
  padding: 9px 16px;
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
}
nav .on {
  background: #2459d6;
  color: #ffffff;
}
.app main {
  padding: 20px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 26px;
  line-height: 1.15;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}
article {
  padding: 18px;
  border-radius: 18px;
  background: #d5e3ff;
}
article span {
  display: block;
  font-size: 14px;
}
article strong {
  font-size: 30px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
figure {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 170px;
  margin: 18px 0;
  padding: 18px;
  box-sizing: border-box;
  border-radius: 18px;
  background: #d5e3ff;
}
figure i {
  flex: 1;
  height: var(--v);
  border-radius: 8px 8px 0 0;
  background: #2459d6;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 190px 1fr;
    grid-template-rows: 1fr;
  }
  nav {
    flex-direction: column;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`' } } },
    { h: { en: 'Trailhead: a walks dashboard', hi: 'Trailhead: walks ka dashboard' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f1f5ec\`, letters \`#1f3324\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: a grid, at least \`100dvh\` high, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: its children side by side, \`6px\` between them, \`14px\` air inside, \`overflow-x: auto\`, ground \`#1f3324\`, letters \`#f1f5ec\`
- **\`nav b\`**: \`9px 12px\` air inside
- **\`nav a\`**: \`9px 16px\` air inside, ends round like a pill (\`99px\`), letters in the colour of the parent, no underline
- **\`nav .on\`**: ground \`#3c7a45\`, letters \`#ffffff\`
- **\`.app main\`**: \`21px\` air inside, at least \`0\` wide
- **\`h1\`**: outer distance \`0 0 18px\`, letters \`27px\` big, line height \`1.15\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`140px\` (\`auto-fit\`), \`12px\` between them
- **\`article\`**: \`18px\` air inside, corners \`6px\`, ground \`#d9e6d2\`
- **\`article span\`**: a line of its own (block), letters \`14px\` big
- **\`article strong\`**: letters \`31px\` big, line height \`1.2\`, all digits equally wide
- **\`figure\`**: its children side by side, all stand at the bottom, \`8px\` between them, \`175px\` high, outer distance \`18px 0\`, \`18px\` air inside, padding and border count into the width, corners \`18px\`, ground \`#d9e6d2\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` high, corners \`3px 3px 0 0\`, ground \`#3c7a45\`
- From \`760px\` width on: **\`.app\`**: columns \`193px 1fr\`, \`grid-template-rows: 1fr\`
- From \`760px\` width on: **\`nav\`**: its children one below the other (flex)`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f1f5ec\`, akshar \`#1f3324\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: ek grid, kam se kam \`100dvh\` ooncha, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: bachche saath-saath, beech mein \`6px\`, andar \`14px\` hawa, \`overflow-x: auto\`, zameen \`#1f3324\`, akshar \`#f1f5ec\`
- **\`nav b\`**: andar \`9px 12px\` hawa
- **\`nav a\`**: andar \`9px 16px\` hawa, dono sire capsule jaise gol (\`99px\`), akshar parent ke rang mein, underline nahi
- **\`nav .on\`**: zameen \`#3c7a45\`, akshar \`#ffffff\`
- **\`.app main\`**: andar \`21px\` hawa, kam se kam \`0\` chauda
- **\`h1\`**: bahar \`0 0 18px\` doori, akshar \`27px\` bade, line height \`1.15\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`140px\` (\`auto-fit\`), beech mein \`12px\`
- **\`article\`**: andar \`18px\` hawa, kone \`6px\`, zameen \`#d9e6d2\`
- **\`article span\`**: apni alag line (block), akshar \`14px\` bade
- **\`article strong\`**: akshar \`31px\` bade, line height \`1.2\`, saare digit barabar chaude
- **\`figure\`**: bachche saath-saath, sab neeche khade, beech mein \`8px\`, \`175px\` ooncha, bahar \`18px 0\` doori, andar \`18px\` hawa, padding aur border chaudai mein gine, kone \`18px\`, zameen \`#d9e6d2\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` ooncha, kone \`3px 3px 0 0\`, zameen \`#3c7a45\`
- \`760px\` chaudai se: **\`.app\`**: column \`193px 1fr\`, \`grid-template-rows: 1fr\`
- \`760px\` chaudai se: **\`nav\`**: bachche ek ke neeche ek (flex)` }, html: `<div class="app">
  <nav>
    <b>Trailhead</b>
    <a class="on" href="#1">Today</a>
    <a href="#2">People</a>
    <a href="#3">Money</a>
  </nav>
  <main>
    <h1>Three walks, one of them wet</h1>
    <section>
      <article>
        <span>People</span>
        <strong>27</strong>
      </article>
      <article>
        <span>Kilometres</span>
        <strong>61</strong>
      </article>
      <article>
        <span>Blisters</span>
        <strong>4</strong>
      </article>
    </section>
    <figure>
      <i style="--v: 83%">
      </i>
      <i style="--v: 30%">
      </i>
      <i style="--v: 72%">
      </i>
      <i style="--v: 49%">
      </i>
      <i style="--v: 27%">
      </i>
      <i style="--v: 74%">
      </i>
      <i style="--v: 26%">
      </i>
    </figure>
    <p>Kabir asks for two more umbrellas.</p>
  </main>
</div>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f1f5ec;\\n  color: #1f3324;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\nnav {\\n  display: flex;\\n  gap: 6px;\\n  padding: 14px;\\n  overflow-x: auto;\\n  background: #1f3324;\\n  color: #f1f5ec;\\n}\\nnav b {\\n  padding: 9px 12px;\\n}\\nnav a {\\n  padding: 9px 16px;\\n  border-radius: 99px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\nnav .on {\\n  background: #3c7a45;\\n  color: #ffffff;\\n}\\n.app main {\\n  padding: 21px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 27px;\\n  line-height: 1.15;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\\n  gap: 12px;\\n}\\narticle {\\n  padding: 18px;\\n  border-radius: 6px;\\n  background: #d9e6d2;\\n}\\narticle span {\\n  display: block;\\n  font-size: 14px;\\n}\\narticle strong {\\n  font-size: 31px;\\n  line-height: 1.2;\\n  font-variant-numeric: tabular-nums;\\n}\\nfigure {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 8px;\\n  height: 175px;\\n  margin: 18px 0;\\n  padding: 18px;\\n  box-sizing: border-box;\\n  border-radius: 18px;\\n  background: #d9e6d2;\\n}\\nfigure i {\\n  flex: 1;\\n  height: var(--v);\\n  border-radius: 3px 3px 0 0;\\n  background: #3c7a45;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 193px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n  nav {\\n    flex-direction: column;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #f1f5ec;
  color: #1f3324;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
nav {
  display: flex;
  gap: 6px;
  padding: 14px;
  overflow-x: auto;
  background: #1f3324;
  color: #f1f5ec;
}
nav b {
  padding: 9px 12px;
}
nav a {
  padding: 9px 16px;
  border-radius: 99px;
  color: inherit;
  text-decoration: none;
}
nav .on {
  background: #3c7a45;
  color: #ffffff;
}
.app main {
  padding: 21px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 27px;
  line-height: 1.15;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}
article {
  padding: 18px;
  border-radius: 6px;
  background: #d9e6d2;
}
article span {
  display: block;
  font-size: 14px;
}
article strong {
  font-size: 31px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
figure {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 175px;
  margin: 18px 0;
  padding: 18px;
  box-sizing: border-box;
  border-radius: 18px;
  background: #d9e6d2;
}
figure i {
  flex: 1;
  height: var(--v);
  border-radius: 3px 3px 0 0;
  background: #3c7a45;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 193px 1fr;
    grid-template-rows: 1fr;
  }
  nav {
    flex-direction: column;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`' } } },
    { h: { en: 'Drawing Room: a school dashboard', hi: 'Drawing Room: school ka dashboard' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f7f1fa\`, letters \`#371645\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: a grid, at least \`100dvh\` high, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: its children side by side, \`6px\` between them, \`14px\` air inside, \`overflow-x: auto\`, ground \`#371645\`, letters \`#f7f1fa\`
- **\`nav b\`**: \`9px 12px\` air inside
- **\`nav a\`**: \`9px 16px\` air inside, corners \`0px\`, letters in the colour of the parent, no underline
- **\`nav .on\`**: ground \`#8a35a8\`, letters \`#ffffff\`
- **\`.app main\`**: \`22px\` air inside, at least \`0\` wide
- **\`h1\`**: outer distance \`0 0 18px\`, letters \`28px\` big, line height \`1.15\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`140px\` (\`auto-fit\`), \`12px\` between them
- **\`article\`**: \`18px\` air inside, corners \`0px\`, ground \`#e8d6f0\`
- **\`article span\`**: a line of its own (block), letters \`14px\` big
- **\`article strong\`**: letters \`32px\` big, line height \`1.2\`, all digits equally wide
- **\`figure\`**: its children side by side, all stand at the bottom, \`10px\` between them, \`180px\` high, outer distance \`18px 0\`, \`18px\` air inside, padding and border count into the width, corners \`18px\`, ground \`#e8d6f0\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` high, corners \`0px 0px 0 0\`, ground \`#8a35a8\`
- From \`760px\` width on: **\`.app\`**: columns \`196px 1fr\`, \`grid-template-rows: 1fr\`
- From \`760px\` width on: **\`nav\`**: its children one below the other (flex)`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f7f1fa\`, akshar \`#371645\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: ek grid, kam se kam \`100dvh\` ooncha, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: bachche saath-saath, beech mein \`6px\`, andar \`14px\` hawa, \`overflow-x: auto\`, zameen \`#371645\`, akshar \`#f7f1fa\`
- **\`nav b\`**: andar \`9px 12px\` hawa
- **\`nav a\`**: andar \`9px 16px\` hawa, kone \`0px\`, akshar parent ke rang mein, underline nahi
- **\`nav .on\`**: zameen \`#8a35a8\`, akshar \`#ffffff\`
- **\`.app main\`**: andar \`22px\` hawa, kam se kam \`0\` chauda
- **\`h1\`**: bahar \`0 0 18px\` doori, akshar \`28px\` bade, line height \`1.15\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`140px\` (\`auto-fit\`), beech mein \`12px\`
- **\`article\`**: andar \`18px\` hawa, kone \`0px\`, zameen \`#e8d6f0\`
- **\`article span\`**: apni alag line (block), akshar \`14px\` bade
- **\`article strong\`**: akshar \`32px\` bade, line height \`1.2\`, saare digit barabar chaude
- **\`figure\`**: bachche saath-saath, sab neeche khade, beech mein \`10px\`, \`180px\` ooncha, bahar \`18px 0\` doori, andar \`18px\` hawa, padding aur border chaudai mein gine, kone \`18px\`, zameen \`#e8d6f0\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` ooncha, kone \`0px 0px 0 0\`, zameen \`#8a35a8\`
- \`760px\` chaudai se: **\`.app\`**: column \`196px 1fr\`, \`grid-template-rows: 1fr\`
- \`760px\` chaudai se: **\`nav\`**: bachche ek ke neeche ek (flex)` }, html: `<div class="app">
  <nav>
    <b>Drawing Room</b>
    <a class="on" href="#1">Today</a>
    <a href="#2">People</a>
    <a href="#3">Money</a>
  </nav>
  <main>
    <h1>Saturday is full again</h1>
    <section>
      <article>
        <span>Children</span>
        <strong>31</strong>
      </article>
      <article>
        <span>Free places</span>
        <strong>0</strong>
      </article>
      <article>
        <span>Pencils left</span>
        <strong>212</strong>
      </article>
    </section>
    <figure>
      <i style="--v: 90%">
      </i>
      <i style="--v: 37%">
      </i>
      <i style="--v: 79%">
      </i>
      <i style="--v: 56%">
      </i>
      <i style="--v: 34%">
      </i>
      <i style="--v: 81%">
      </i>
      <i style="--v: 33%">
      </i>
    </figure>
    <p>One child asked if grey is a real colour. The lesson took longer.</p>
  </main>
</div>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f7f1fa;\\n  color: #371645;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\nnav {\\n  display: flex;\\n  gap: 6px;\\n  padding: 14px;\\n  overflow-x: auto;\\n  background: #371645;\\n  color: #f7f1fa;\\n}\\nnav b {\\n  padding: 9px 12px;\\n}\\nnav a {\\n  padding: 9px 16px;\\n  border-radius: 0px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\nnav .on {\\n  background: #8a35a8;\\n  color: #ffffff;\\n}\\n.app main {\\n  padding: 22px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 28px;\\n  line-height: 1.15;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\\n  gap: 12px;\\n}\\narticle {\\n  padding: 18px;\\n  border-radius: 0px;\\n  background: #e8d6f0;\\n}\\narticle span {\\n  display: block;\\n  font-size: 14px;\\n}\\narticle strong {\\n  font-size: 32px;\\n  line-height: 1.2;\\n  font-variant-numeric: tabular-nums;\\n}\\nfigure {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 10px;\\n  height: 180px;\\n  margin: 18px 0;\\n  padding: 18px;\\n  box-sizing: border-box;\\n  border-radius: 18px;\\n  background: #e8d6f0;\\n}\\nfigure i {\\n  flex: 1;\\n  height: var(--v);\\n  border-radius: 0px 0px 0 0;\\n  background: #8a35a8;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 196px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n  nav {\\n    flex-direction: column;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #f7f1fa;
  color: #371645;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
nav {
  display: flex;
  gap: 6px;
  padding: 14px;
  overflow-x: auto;
  background: #371645;
  color: #f7f1fa;
}
nav b {
  padding: 9px 12px;
}
nav a {
  padding: 9px 16px;
  border-radius: 0px;
  color: inherit;
  text-decoration: none;
}
nav .on {
  background: #8a35a8;
  color: #ffffff;
}
.app main {
  padding: 22px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 28px;
  line-height: 1.15;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}
article {
  padding: 18px;
  border-radius: 0px;
  background: #e8d6f0;
}
article span {
  display: block;
  font-size: 14px;
}
article strong {
  font-size: 32px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
figure {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 180px;
  margin: 18px 0;
  padding: 18px;
  box-sizing: border-box;
  border-radius: 18px;
  background: #e8d6f0;
}
figure i {
  flex: 1;
  height: var(--v);
  border-radius: 0px 0px 0 0;
  background: #8a35a8;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 196px 1fr;
    grid-template-rows: 1fr;
  }
  nav {
    flex-direction: column;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`' } } },
    { h: { en: 'Oven: a bakery dashboard', hi: 'Oven: bakery ka dashboard' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf1eb\`, letters \`#4a2415\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: a grid, at least \`100dvh\` high, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: its children side by side, \`6px\` between them, \`14px\` air inside, \`overflow-x: auto\`, ground \`#4a2415\`, letters \`#fbf1eb\`
- **\`nav b\`**: \`9px 12px\` air inside
- **\`nav a\`**: \`9px 16px\` air inside, corners \`14px\`, letters in the colour of the parent, no underline
- **\`nav .on\`**: ground \`#b34a25\`, letters \`#ffffff\`
- **\`.app main\`**: \`23px\` air inside, at least \`0\` wide
- **\`h1\`**: outer distance \`0 0 18px\`, letters \`29px\` big, line height \`1.15\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`140px\` (\`auto-fit\`), \`12px\` between them
- **\`article\`**: \`18px\` air inside, corners \`24px\`, ground \`#f2d8ca\`
- **\`article span\`**: a line of its own (block), letters \`14px\` big
- **\`article strong\`**: letters \`33px\` big, line height \`1.2\`, all digits equally wide
- **\`figure\`**: its children side by side, all stand at the bottom, \`12px\` between them, \`185px\` high, outer distance \`18px 0\`, \`18px\` air inside, padding and border count into the width, corners \`18px\`, ground \`#f2d8ca\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` high, corners \`12px 12px 0 0\`, ground \`#b34a25\`
- From \`760px\` width on: **\`.app\`**: columns \`199px 1fr\`, \`grid-template-rows: 1fr\`
- From \`760px\` width on: **\`nav\`**: its children one below the other (flex)`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf1eb\`, akshar \`#4a2415\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: ek grid, kam se kam \`100dvh\` ooncha, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: bachche saath-saath, beech mein \`6px\`, andar \`14px\` hawa, \`overflow-x: auto\`, zameen \`#4a2415\`, akshar \`#fbf1eb\`
- **\`nav b\`**: andar \`9px 12px\` hawa
- **\`nav a\`**: andar \`9px 16px\` hawa, kone \`14px\`, akshar parent ke rang mein, underline nahi
- **\`nav .on\`**: zameen \`#b34a25\`, akshar \`#ffffff\`
- **\`.app main\`**: andar \`23px\` hawa, kam se kam \`0\` chauda
- **\`h1\`**: bahar \`0 0 18px\` doori, akshar \`29px\` bade, line height \`1.15\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`140px\` (\`auto-fit\`), beech mein \`12px\`
- **\`article\`**: andar \`18px\` hawa, kone \`24px\`, zameen \`#f2d8ca\`
- **\`article span\`**: apni alag line (block), akshar \`14px\` bade
- **\`article strong\`**: akshar \`33px\` bade, line height \`1.2\`, saare digit barabar chaude
- **\`figure\`**: bachche saath-saath, sab neeche khade, beech mein \`12px\`, \`185px\` ooncha, bahar \`18px 0\` doori, andar \`18px\` hawa, padding aur border chaudai mein gine, kone \`18px\`, zameen \`#f2d8ca\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` ooncha, kone \`12px 12px 0 0\`, zameen \`#b34a25\`
- \`760px\` chaudai se: **\`.app\`**: column \`199px 1fr\`, \`grid-template-rows: 1fr\`
- \`760px\` chaudai se: **\`nav\`**: bachche ek ke neeche ek (flex)` }, html: `<div class="app">
  <nav>
    <b>Oven</b>
    <a class="on" href="#1">Today</a>
    <a href="#2">People</a>
    <a href="#3">Money</a>
  </nav>
  <main>
    <h1>The croissants won</h1>
    <section>
      <article>
        <span>Loaves</span>
        <strong>140</strong>
      </article>
      <article>
        <span>Croissants</span>
        <strong>288</strong>
      </article>
      <article>
        <span>Sold out at</span>
        <strong>10:40</strong>
      </article>
    </section>
    <figure>
      <i style="--v: 97%">
      </i>
      <i style="--v: 44%">
      </i>
      <i style="--v: 86%">
      </i>
      <i style="--v: 63%">
      </i>
      <i style="--v: 41%">
      </i>
      <i style="--v: 88%">
      </i>
      <i style="--v: 40%">
      </i>
    </figure>
    <p>Bread went faster than on any Friday this year.</p>
  </main>
</div>`, starter: `body {

}
.app {

}
nav {

}
nav b {

}
nav a {

}
nav .on {

}
.app main {

}
h1 {

}
section {

}
article {

}
article span {

}
article strong {

}
figure {

}
figure i {

}
@media (min-width: 760px) {
  .app {

  }
  nav {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf1eb;\\n  color: #4a2415;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\nnav {\\n  display: flex;\\n  gap: 6px;\\n  padding: 14px;\\n  overflow-x: auto;\\n  background: #4a2415;\\n  color: #fbf1eb;\\n}\\nnav b {\\n  padding: 9px 12px;\\n}\\nnav a {\\n  padding: 9px 16px;\\n  border-radius: 14px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\nnav .on {\\n  background: #b34a25;\\n  color: #ffffff;\\n}\\n.app main {\\n  padding: 23px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 29px;\\n  line-height: 1.15;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\\n  gap: 12px;\\n}\\narticle {\\n  padding: 18px;\\n  border-radius: 24px;\\n  background: #f2d8ca;\\n}\\narticle span {\\n  display: block;\\n  font-size: 14px;\\n}\\narticle strong {\\n  font-size: 33px;\\n  line-height: 1.2;\\n  font-variant-numeric: tabular-nums;\\n}\\nfigure {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 12px;\\n  height: 185px;\\n  margin: 18px 0;\\n  padding: 18px;\\n  box-sizing: border-box;\\n  border-radius: 18px;\\n  background: #f2d8ca;\\n}\\nfigure i {\\n  flex: 1;\\n  height: var(--v);\\n  border-radius: 12px 12px 0 0;\\n  background: #b34a25;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 199px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n  nav {\\n    flex-direction: column;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #fbf1eb;
  color: #4a2415;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
nav {
  display: flex;
  gap: 6px;
  padding: 14px;
  overflow-x: auto;
  background: #4a2415;
  color: #fbf1eb;
}
nav b {
  padding: 9px 12px;
}
nav a {
  padding: 9px 16px;
  border-radius: 14px;
  color: inherit;
  text-decoration: none;
}
nav .on {
  background: #b34a25;
  color: #ffffff;
}
.app main {
  padding: 23px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 29px;
  line-height: 1.15;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}
article {
  padding: 18px;
  border-radius: 24px;
  background: #f2d8ca;
}
article span {
  display: block;
  font-size: 14px;
}
article strong {
  font-size: 33px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
figure {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 185px;
  margin: 18px 0;
  padding: 18px;
  box-sizing: border-box;
  border-radius: 18px;
  background: #f2d8ca;
}
figure i {
  flex: 1;
  height: var(--v);
  border-radius: 12px 12px 0 0;
  background: #b34a25;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 199px 1fr;
    grid-template-rows: 1fr;
  }
  nav {
    flex-direction: column;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`' } } },
    { h: { en: 'Orbit: a hotel dashboard', hi: 'Orbit: hotel ka dashboard' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0f1230\`, letters \`#e9ebff\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: a grid, at least \`100dvh\` high, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: its children side by side, \`6px\` between them, \`14px\` air inside, \`overflow-x: auto\`, ground \`#e9ebff\`, letters \`#0f1230\`
- **\`nav b\`**: \`9px 12px\` air inside
- **\`nav a\`**: \`9px 16px\` air inside, corners \`10px\`, letters in the colour of the parent, no underline
- **\`nav .on\`**: ground \`#8ea2ff\`, letters \`#0d1030\`
- **\`.app main\`**: \`24px\` air inside, at least \`0\` wide
- **\`h1\`**: outer distance \`0 0 18px\`, letters \`30px\` big, line height \`1.15\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`140px\` (\`auto-fit\`), \`12px\` between them
- **\`article\`**: \`18px\` air inside, corners \`18px\`, ground \`#1f2450\`
- **\`article span\`**: a line of its own (block), letters \`14px\` big
- **\`article strong\`**: letters \`34px\` big, line height \`1.2\`, all digits equally wide
- **\`figure\`**: its children side by side, all stand at the bottom, \`6px\` between them, \`190px\` high, outer distance \`18px 0\`, \`18px\` air inside, padding and border count into the width, corners \`18px\`, ground \`#1f2450\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` high, corners \`8px 8px 0 0\`, ground \`#8ea2ff\`
- From \`760px\` width on: **\`.app\`**: columns \`202px 1fr\`, \`grid-template-rows: 1fr\`
- From \`760px\` width on: **\`nav\`**: its children one below the other (flex)`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0f1230\`, akshar \`#e9ebff\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: ek grid, kam se kam \`100dvh\` ooncha, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: bachche saath-saath, beech mein \`6px\`, andar \`14px\` hawa, \`overflow-x: auto\`, zameen \`#e9ebff\`, akshar \`#0f1230\`
- **\`nav b\`**: andar \`9px 12px\` hawa
- **\`nav a\`**: andar \`9px 16px\` hawa, kone \`10px\`, akshar parent ke rang mein, underline nahi
- **\`nav .on\`**: zameen \`#8ea2ff\`, akshar \`#0d1030\`
- **\`.app main\`**: andar \`24px\` hawa, kam se kam \`0\` chauda
- **\`h1\`**: bahar \`0 0 18px\` doori, akshar \`30px\` bade, line height \`1.15\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`140px\` (\`auto-fit\`), beech mein \`12px\`
- **\`article\`**: andar \`18px\` hawa, kone \`18px\`, zameen \`#1f2450\`
- **\`article span\`**: apni alag line (block), akshar \`14px\` bade
- **\`article strong\`**: akshar \`34px\` bade, line height \`1.2\`, saare digit barabar chaude
- **\`figure\`**: bachche saath-saath, sab neeche khade, beech mein \`6px\`, \`190px\` ooncha, bahar \`18px 0\` doori, andar \`18px\` hawa, padding aur border chaudai mein gine, kone \`18px\`, zameen \`#1f2450\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` ooncha, kone \`8px 8px 0 0\`, zameen \`#8ea2ff\`
- \`760px\` chaudai se: **\`.app\`**: column \`202px 1fr\`, \`grid-template-rows: 1fr\`
- \`760px\` chaudai se: **\`nav\`**: bachche ek ke neeche ek (flex)` }, html: `<div class="app">
  <nav>
    <b>Orbit</b>
    <a class="on" href="#1">Today</a>
    <a href="#2">People</a>
    <a href="#3">Money</a>
  </nav>
  <main>
    <h1>Clear until four in the morning</h1>
    <section>
      <article>
        <span>Guests</span>
        <strong>4</strong>
      </article>
      <article>
        <span>Degrees</span>
        <strong>18</strong>
      </article>
      <article>
        <span>Stars</span>
        <strong>4,000</strong>
      </article>
    </section>
    <figure>
      <i style="--v: 24%">
      </i>
      <i style="--v: 51%">
      </i>
      <i style="--v: 93%">
      </i>
      <i style="--v: 70%">
      </i>
      <i style="--v: 48%">
      </i>
      <i style="--v: 95%">
      </i>
      <i style="--v: 47%">
      </i>
    </figure>
    <p>All four beds are taken, the fox came early.</p>
  </main>
</div>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #0f1230;\\n  color: #e9ebff;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\nnav {\\n  display: flex;\\n  gap: 6px;\\n  padding: 14px;\\n  overflow-x: auto;\\n  background: #e9ebff;\\n  color: #0f1230;\\n}\\nnav b {\\n  padding: 9px 12px;\\n}\\nnav a {\\n  padding: 9px 16px;\\n  border-radius: 10px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\nnav .on {\\n  background: #8ea2ff;\\n  color: #0d1030;\\n}\\n.app main {\\n  padding: 24px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 30px;\\n  line-height: 1.15;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\\n  gap: 12px;\\n}\\narticle {\\n  padding: 18px;\\n  border-radius: 18px;\\n  background: #1f2450;\\n}\\narticle span {\\n  display: block;\\n  font-size: 14px;\\n}\\narticle strong {\\n  font-size: 34px;\\n  line-height: 1.2;\\n  font-variant-numeric: tabular-nums;\\n}\\nfigure {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 6px;\\n  height: 190px;\\n  margin: 18px 0;\\n  padding: 18px;\\n  box-sizing: border-box;\\n  border-radius: 18px;\\n  background: #1f2450;\\n}\\nfigure i {\\n  flex: 1;\\n  height: var(--v);\\n  border-radius: 8px 8px 0 0;\\n  background: #8ea2ff;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 202px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n  nav {\\n    flex-direction: column;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #0f1230;
  color: #e9ebff;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
nav {
  display: flex;
  gap: 6px;
  padding: 14px;
  overflow-x: auto;
  background: #e9ebff;
  color: #0f1230;
}
nav b {
  padding: 9px 12px;
}
nav a {
  padding: 9px 16px;
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
}
nav .on {
  background: #8ea2ff;
  color: #0d1030;
}
.app main {
  padding: 24px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 30px;
  line-height: 1.15;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}
article {
  padding: 18px;
  border-radius: 18px;
  background: #1f2450;
}
article span {
  display: block;
  font-size: 14px;
}
article strong {
  font-size: 34px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
figure {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 190px;
  margin: 18px 0;
  padding: 18px;
  box-sizing: border-box;
  border-radius: 18px;
  background: #1f2450;
}
figure i {
  flex: 1;
  height: var(--v);
  border-radius: 8px 8px 0 0;
  background: #8ea2ff;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 202px 1fr;
    grid-template-rows: 1fr;
  }
  nav {
    flex-direction: column;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`' } } },
    { h: { en: 'Pantry: a kitchen dashboard', hi: 'Pantry: kitchen ka dashboard' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eefaf5\`, letters \`#0f3d36\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: a grid, at least \`100dvh\` high, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: its children side by side, \`6px\` between them, \`14px\` air inside, \`overflow-x: auto\`, ground \`#0f3d36\`, letters \`#eefaf5\`
- **\`nav b\`**: \`9px 12px\` air inside
- **\`nav a\`**: \`9px 16px\` air inside, ends round like a pill (\`99px\`), letters in the colour of the parent, no underline
- **\`nav .on\`**: ground \`#0f7f69\`, letters \`#ffffff\`
- **\`.app main\`**: \`25px\` air inside, at least \`0\` wide
- **\`h1\`**: outer distance \`0 0 18px\`, letters \`31px\` big, line height \`1.15\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`140px\` (\`auto-fit\`), \`12px\` between them
- **\`article\`**: \`18px\` air inside, corners \`6px\`, ground \`#cdeee2\`
- **\`article span\`**: a line of its own (block), letters \`14px\` big
- **\`article strong\`**: letters \`35px\` big, line height \`1.2\`, all digits equally wide
- **\`figure\`**: its children side by side, all stand at the bottom, \`8px\` between them, \`195px\` high, outer distance \`18px 0\`, \`18px\` air inside, padding and border count into the width, corners \`18px\`, ground \`#cdeee2\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` high, corners \`3px 3px 0 0\`, ground \`#0f7f69\`
- From \`760px\` width on: **\`.app\`**: columns \`205px 1fr\`, \`grid-template-rows: 1fr\`
- From \`760px\` width on: **\`nav\`**: its children one below the other (flex)`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eefaf5\`, akshar \`#0f3d36\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: ek grid, kam se kam \`100dvh\` ooncha, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: bachche saath-saath, beech mein \`6px\`, andar \`14px\` hawa, \`overflow-x: auto\`, zameen \`#0f3d36\`, akshar \`#eefaf5\`
- **\`nav b\`**: andar \`9px 12px\` hawa
- **\`nav a\`**: andar \`9px 16px\` hawa, dono sire capsule jaise gol (\`99px\`), akshar parent ke rang mein, underline nahi
- **\`nav .on\`**: zameen \`#0f7f69\`, akshar \`#ffffff\`
- **\`.app main\`**: andar \`25px\` hawa, kam se kam \`0\` chauda
- **\`h1\`**: bahar \`0 0 18px\` doori, akshar \`31px\` bade, line height \`1.15\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`140px\` (\`auto-fit\`), beech mein \`12px\`
- **\`article\`**: andar \`18px\` hawa, kone \`6px\`, zameen \`#cdeee2\`
- **\`article span\`**: apni alag line (block), akshar \`14px\` bade
- **\`article strong\`**: akshar \`35px\` bade, line height \`1.2\`, saare digit barabar chaude
- **\`figure\`**: bachche saath-saath, sab neeche khade, beech mein \`8px\`, \`195px\` ooncha, bahar \`18px 0\` doori, andar \`18px\` hawa, padding aur border chaudai mein gine, kone \`18px\`, zameen \`#cdeee2\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` ooncha, kone \`3px 3px 0 0\`, zameen \`#0f7f69\`
- \`760px\` chaudai se: **\`.app\`**: column \`205px 1fr\`, \`grid-template-rows: 1fr\`
- \`760px\` chaudai se: **\`nav\`**: bachche ek ke neeche ek (flex)` }, html: `<div class="app">
  <nav>
    <b>Pantry</b>
    <a class="on" href="#1">Today</a>
    <a href="#2">People</a>
    <a href="#3">Money</a>
  </nav>
  <main>
    <h1>You threw away nothing this week</h1>
    <section>
      <article>
        <span>Meals</span>
        <strong>9</strong>
      </article>
      <article>
        <span>Saved</span>
        <strong>₹640</strong>
      </article>
      <article>
        <span>Days without waste</span>
        <strong>7</strong>
      </article>
    </section>
    <figure>
      <i style="--v: 31%">
      </i>
      <i style="--v: 58%">
      </i>
      <i style="--v: 20%">
      </i>
      <i style="--v: 77%">
      </i>
      <i style="--v: 55%">
      </i>
      <i style="--v: 22%">
      </i>
      <i style="--v: 54%">
      </i>
    </figure>
    <p>The spinach was close. Very close.</p>
  </main>
</div>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #eefaf5;\\n  color: #0f3d36;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\nnav {\\n  display: flex;\\n  gap: 6px;\\n  padding: 14px;\\n  overflow-x: auto;\\n  background: #0f3d36;\\n  color: #eefaf5;\\n}\\nnav b {\\n  padding: 9px 12px;\\n}\\nnav a {\\n  padding: 9px 16px;\\n  border-radius: 99px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\nnav .on {\\n  background: #0f7f69;\\n  color: #ffffff;\\n}\\n.app main {\\n  padding: 25px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 31px;\\n  line-height: 1.15;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\\n  gap: 12px;\\n}\\narticle {\\n  padding: 18px;\\n  border-radius: 6px;\\n  background: #cdeee2;\\n}\\narticle span {\\n  display: block;\\n  font-size: 14px;\\n}\\narticle strong {\\n  font-size: 35px;\\n  line-height: 1.2;\\n  font-variant-numeric: tabular-nums;\\n}\\nfigure {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 8px;\\n  height: 195px;\\n  margin: 18px 0;\\n  padding: 18px;\\n  box-sizing: border-box;\\n  border-radius: 18px;\\n  background: #cdeee2;\\n}\\nfigure i {\\n  flex: 1;\\n  height: var(--v);\\n  border-radius: 3px 3px 0 0;\\n  background: #0f7f69;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 205px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n  nav {\\n    flex-direction: column;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #eefaf5;
  color: #0f3d36;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
nav {
  display: flex;
  gap: 6px;
  padding: 14px;
  overflow-x: auto;
  background: #0f3d36;
  color: #eefaf5;
}
nav b {
  padding: 9px 12px;
}
nav a {
  padding: 9px 16px;
  border-radius: 99px;
  color: inherit;
  text-decoration: none;
}
nav .on {
  background: #0f7f69;
  color: #ffffff;
}
.app main {
  padding: 25px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 31px;
  line-height: 1.15;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}
article {
  padding: 18px;
  border-radius: 6px;
  background: #cdeee2;
}
article span {
  display: block;
  font-size: 14px;
}
article strong {
  font-size: 35px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
figure {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 195px;
  margin: 18px 0;
  padding: 18px;
  box-sizing: border-box;
  border-radius: 18px;
  background: #cdeee2;
}
figure i {
  flex: 1;
  height: var(--v);
  border-radius: 3px 3px 0 0;
  background: #0f7f69;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 205px 1fr;
    grid-template-rows: 1fr;
  }
  nav {
    flex-direction: column;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`' } } },
    { h: { en: 'Library: a library dashboard', hi: 'Library: library ka dashboard' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0c1f1a\`, letters \`#e4f3ec\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: a grid, at least \`100dvh\` high, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: its children side by side, \`6px\` between them, \`14px\` air inside, \`overflow-x: auto\`, ground \`#e4f3ec\`, letters \`#0c1f1a\`
- **\`nav b\`**: \`9px 12px\` air inside
- **\`nav a\`**: \`9px 16px\` air inside, corners \`0px\`, letters in the colour of the parent, no underline
- **\`nav .on\`**: ground \`#5fd3a2\`, letters \`#06231a\`
- **\`.app main\`**: \`26px\` air inside, at least \`0\` wide
- **\`h1\`**: outer distance \`0 0 18px\`, letters \`32px\` big, line height \`1.15\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`140px\` (\`auto-fit\`), \`12px\` between them
- **\`article\`**: \`18px\` air inside, corners \`0px\`, ground \`#163530\`
- **\`article span\`**: a line of its own (block), letters \`14px\` big
- **\`article strong\`**: letters \`36px\` big, line height \`1.2\`, all digits equally wide
- **\`figure\`**: its children side by side, all stand at the bottom, \`10px\` between them, \`200px\` high, outer distance \`18px 0\`, \`18px\` air inside, padding and border count into the width, corners \`18px\`, ground \`#163530\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` high, corners \`0px 0px 0 0\`, ground \`#5fd3a2\`
- From \`760px\` width on: **\`.app\`**: columns \`208px 1fr\`, \`grid-template-rows: 1fr\`
- From \`760px\` width on: **\`nav\`**: its children one below the other (flex)`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0c1f1a\`, akshar \`#e4f3ec\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: ek grid, kam se kam \`100dvh\` ooncha, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: bachche saath-saath, beech mein \`6px\`, andar \`14px\` hawa, \`overflow-x: auto\`, zameen \`#e4f3ec\`, akshar \`#0c1f1a\`
- **\`nav b\`**: andar \`9px 12px\` hawa
- **\`nav a\`**: andar \`9px 16px\` hawa, kone \`0px\`, akshar parent ke rang mein, underline nahi
- **\`nav .on\`**: zameen \`#5fd3a2\`, akshar \`#06231a\`
- **\`.app main\`**: andar \`26px\` hawa, kam se kam \`0\` chauda
- **\`h1\`**: bahar \`0 0 18px\` doori, akshar \`32px\` bade, line height \`1.15\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`140px\` (\`auto-fit\`), beech mein \`12px\`
- **\`article\`**: andar \`18px\` hawa, kone \`0px\`, zameen \`#163530\`
- **\`article span\`**: apni alag line (block), akshar \`14px\` bade
- **\`article strong\`**: akshar \`36px\` bade, line height \`1.2\`, saare digit barabar chaude
- **\`figure\`**: bachche saath-saath, sab neeche khade, beech mein \`10px\`, \`200px\` ooncha, bahar \`18px 0\` doori, andar \`18px\` hawa, padding aur border chaudai mein gine, kone \`18px\`, zameen \`#163530\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` ooncha, kone \`0px 0px 0 0\`, zameen \`#5fd3a2\`
- \`760px\` chaudai se: **\`.app\`**: column \`208px 1fr\`, \`grid-template-rows: 1fr\`
- \`760px\` chaudai se: **\`nav\`**: bachche ek ke neeche ek (flex)` }, html: `<div class="app">
  <nav>
    <b>Library</b>
    <a class="on" href="#1">Today</a>
    <a href="#2">People</a>
    <a href="#3">Money</a>
  </nav>
  <main>
    <h1>Late books are coming home</h1>
    <section>
      <article>
        <span>Lent today</span>
        <strong>86</strong>
      </article>
      <article>
        <span>Returned</span>
        <strong>91</strong>
      </article>
      <article>
        <span>Oldest delay</span>
        <strong>28 y</strong>
      </article>
    </section>
    <figure>
      <i style="--v: 38%">
      </i>
      <i style="--v: 65%">
      </i>
      <i style="--v: 27%">
      </i>
      <i style="--v: 84%">
      </i>
      <i style="--v: 62%">
      </i>
      <i style="--v: 29%">
      </i>
      <i style="--v: 61%">
      </i>
    </figure>
    <p>Somebody returned one from 1998, with an apology.</p>
  </main>
</div>`, starter: `body {

}
.app {

}
nav {

}
nav b {

}
nav a {

}
nav .on {

}
.app main {

}
h1 {

}
section {

}
article {

}
article span {

}
article strong {

}
figure {

}
figure i {

}
@media (min-width: 760px) {
  .app {

  }
  nav {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #0c1f1a;\\n  color: #e4f3ec;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\nnav {\\n  display: flex;\\n  gap: 6px;\\n  padding: 14px;\\n  overflow-x: auto;\\n  background: #e4f3ec;\\n  color: #0c1f1a;\\n}\\nnav b {\\n  padding: 9px 12px;\\n}\\nnav a {\\n  padding: 9px 16px;\\n  border-radius: 0px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\nnav .on {\\n  background: #5fd3a2;\\n  color: #06231a;\\n}\\n.app main {\\n  padding: 26px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 32px;\\n  line-height: 1.15;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\\n  gap: 12px;\\n}\\narticle {\\n  padding: 18px;\\n  border-radius: 0px;\\n  background: #163530;\\n}\\narticle span {\\n  display: block;\\n  font-size: 14px;\\n}\\narticle strong {\\n  font-size: 36px;\\n  line-height: 1.2;\\n  font-variant-numeric: tabular-nums;\\n}\\nfigure {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 10px;\\n  height: 200px;\\n  margin: 18px 0;\\n  padding: 18px;\\n  box-sizing: border-box;\\n  border-radius: 18px;\\n  background: #163530;\\n}\\nfigure i {\\n  flex: 1;\\n  height: var(--v);\\n  border-radius: 0px 0px 0 0;\\n  background: #5fd3a2;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 208px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n  nav {\\n    flex-direction: column;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #0c1f1a;
  color: #e4f3ec;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
nav {
  display: flex;
  gap: 6px;
  padding: 14px;
  overflow-x: auto;
  background: #e4f3ec;
  color: #0c1f1a;
}
nav b {
  padding: 9px 12px;
}
nav a {
  padding: 9px 16px;
  border-radius: 0px;
  color: inherit;
  text-decoration: none;
}
nav .on {
  background: #5fd3a2;
  color: #06231a;
}
.app main {
  padding: 26px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 32px;
  line-height: 1.15;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}
article {
  padding: 18px;
  border-radius: 0px;
  background: #163530;
}
article span {
  display: block;
  font-size: 14px;
}
article strong {
  font-size: 36px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
figure {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 200px;
  margin: 18px 0;
  padding: 18px;
  box-sizing: border-box;
  border-radius: 18px;
  background: #163530;
}
figure i {
  flex: 1;
  height: var(--v);
  border-radius: 0px 0px 0 0;
  background: #5fd3a2;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 208px 1fr;
    grid-template-rows: 1fr;
  }
  nav {
    flex-direction: column;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`' } } },
    { h: { en: 'Harbour: a harbour dashboard', hi: 'Harbour: harbour ka dashboard' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf5ea\`, letters \`#3b2a1a\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: a grid, at least \`100dvh\` high, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: its children side by side, \`6px\` between them, \`14px\` air inside, \`overflow-x: auto\`, ground \`#3b2a1a\`, letters \`#fbf5ea\`
- **\`nav b\`**: \`9px 12px\` air inside
- **\`nav a\`**: \`9px 16px\` air inside, corners \`14px\`, letters in the colour of the parent, no underline
- **\`nav .on\`**: ground \`#a8501f\`, letters \`#ffffff\`
- **\`.app main\`**: \`27px\` air inside, at least \`0\` wide
- **\`h1\`**: outer distance \`0 0 18px\`, letters \`33px\` big, line height \`1.15\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`140px\` (\`auto-fit\`), \`12px\` between them
- **\`article\`**: \`18px\` air inside, corners \`24px\`, ground \`#f0e0c8\`
- **\`article span\`**: a line of its own (block), letters \`14px\` big
- **\`article strong\`**: letters \`37px\` big, line height \`1.2\`, all digits equally wide
- **\`figure\`**: its children side by side, all stand at the bottom, \`12px\` between them, \`205px\` high, outer distance \`18px 0\`, \`18px\` air inside, padding and border count into the width, corners \`18px\`, ground \`#f0e0c8\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` high, corners \`12px 12px 0 0\`, ground \`#a8501f\`
- From \`760px\` width on: **\`.app\`**: columns \`211px 1fr\`, \`grid-template-rows: 1fr\`
- From \`760px\` width on: **\`nav\`**: its children one below the other (flex)`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf5ea\`, akshar \`#3b2a1a\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: ek grid, kam se kam \`100dvh\` ooncha, \`grid-template-rows: auto 1fr\`
- **\`nav\`**: bachche saath-saath, beech mein \`6px\`, andar \`14px\` hawa, \`overflow-x: auto\`, zameen \`#3b2a1a\`, akshar \`#fbf5ea\`
- **\`nav b\`**: andar \`9px 12px\` hawa
- **\`nav a\`**: andar \`9px 16px\` hawa, kone \`14px\`, akshar parent ke rang mein, underline nahi
- **\`nav .on\`**: zameen \`#a8501f\`, akshar \`#ffffff\`
- **\`.app main\`**: andar \`27px\` hawa, kam se kam \`0\` chauda
- **\`h1\`**: bahar \`0 0 18px\` doori, akshar \`33px\` bade, line height \`1.15\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`140px\` (\`auto-fit\`), beech mein \`12px\`
- **\`article\`**: andar \`18px\` hawa, kone \`24px\`, zameen \`#f0e0c8\`
- **\`article span\`**: apni alag line (block), akshar \`14px\` bade
- **\`article strong\`**: akshar \`37px\` bade, line height \`1.2\`, saare digit barabar chaude
- **\`figure\`**: bachche saath-saath, sab neeche khade, beech mein \`12px\`, \`205px\` ooncha, bahar \`18px 0\` doori, andar \`18px\` hawa, padding aur border chaudai mein gine, kone \`18px\`, zameen \`#f0e0c8\`
- **\`figure i\`**: flex \`1\`, \`var(--v)\` ooncha, kone \`12px 12px 0 0\`, zameen \`#a8501f\`
- \`760px\` chaudai se: **\`.app\`**: column \`211px 1fr\`, \`grid-template-rows: 1fr\`
- \`760px\` chaudai se: **\`nav\`**: bachche ek ke neeche ek (flex)` }, html: `<div class="app">
  <nav>
    <b>Harbour</b>
    <a class="on" href="#1">Today</a>
    <a href="#2">People</a>
    <a href="#3">Money</a>
  </nav>
  <main>
    <h1>Two boats out, wind from the west</h1>
    <section>
      <article>
        <span>Boats out</span>
        <strong>2</strong>
      </article>
      <article>
        <span>Reserved</span>
        <strong>11</strong>
      </article>
      <article>
        <span>Life jackets</span>
        <strong>40</strong>
      </article>
    </section>
    <figure>
      <i style="--v: 45%">
      </i>
      <i style="--v: 72%">
      </i>
      <i style="--v: 34%">
      </i>
      <i style="--v: 91%">
      </i>
      <i style="--v: 69%">
      </i>
      <i style="--v: 36%">
      </i>
      <i style="--v: 68%">
      </i>
    </figure>
    <p>The sail boat is back at five, says the captain. So, at seven.</p>
  </main>
</div>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf5ea;\\n  color: #3b2a1a;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: grid;\\n  min-height: 100dvh;\\n  grid-template-rows: auto 1fr;\\n}\\nnav {\\n  display: flex;\\n  gap: 6px;\\n  padding: 14px;\\n  overflow-x: auto;\\n  background: #3b2a1a;\\n  color: #fbf5ea;\\n}\\nnav b {\\n  padding: 9px 12px;\\n}\\nnav a {\\n  padding: 9px 16px;\\n  border-radius: 14px;\\n  color: inherit;\\n  text-decoration: none;\\n}\\nnav .on {\\n  background: #a8501f;\\n  color: #ffffff;\\n}\\n.app main {\\n  padding: 27px;\\n  min-width: 0;\\n}\\nh1 {\\n  margin: 0 0 18px;\\n  font-size: 33px;\\n  line-height: 1.15;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\\n  gap: 12px;\\n}\\narticle {\\n  padding: 18px;\\n  border-radius: 24px;\\n  background: #f0e0c8;\\n}\\narticle span {\\n  display: block;\\n  font-size: 14px;\\n}\\narticle strong {\\n  font-size: 37px;\\n  line-height: 1.2;\\n  font-variant-numeric: tabular-nums;\\n}\\nfigure {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 12px;\\n  height: 205px;\\n  margin: 18px 0;\\n  padding: 18px;\\n  box-sizing: border-box;\\n  border-radius: 18px;\\n  background: #f0e0c8;\\n}\\nfigure i {\\n  flex: 1;\\n  height: var(--v);\\n  border-radius: 12px 12px 0 0;\\n  background: #a8501f;\\n}\\n@media (min-width: 760px) {\\n  .app {\\n    grid-template-columns: 211px 1fr;\\n    grid-template-rows: 1fr;\\n  }\\n  nav {\\n    flex-direction: column;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #fbf5ea;
  color: #3b2a1a;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr;
}
nav {
  display: flex;
  gap: 6px;
  padding: 14px;
  overflow-x: auto;
  background: #3b2a1a;
  color: #fbf5ea;
}
nav b {
  padding: 9px 12px;
}
nav a {
  padding: 9px 16px;
  border-radius: 14px;
  color: inherit;
  text-decoration: none;
}
nav .on {
  background: #a8501f;
  color: #ffffff;
}
.app main {
  padding: 27px;
  min-width: 0;
}
h1 {
  margin: 0 0 18px;
  font-size: 33px;
  line-height: 1.15;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}
article {
  padding: 18px;
  border-radius: 24px;
  background: #f0e0c8;
}
article span {
  display: block;
  font-size: 14px;
}
article strong {
  font-size: 37px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
figure {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 205px;
  margin: 18px 0;
  padding: 18px;
  box-sizing: border-box;
  border-radius: 18px;
  background: #f0e0c8;
}
figure i {
  flex: 1;
  height: var(--v);
  border-radius: 12px 12px 0 0;
  background: #a8501f;
}
@media (min-width: 760px) {
  .app {
    grid-template-columns: 211px 1fr;
    grid-template-rows: 1fr;
  }
  nav {
    flex-direction: column;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `min-height`, `grid-template-rows`, `gap`, `padding`, `overflow-x`, `border-radius`, `text-decoration`, `min-width`, `font-size`, `line-height`, `grid-template-columns`, `font-variant-numeric`, `align-items`, `height`, `box-sizing`, `flex`, `flex-direction`' } } },
  ],
};
