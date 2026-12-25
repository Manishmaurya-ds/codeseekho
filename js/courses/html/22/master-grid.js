export default {
  id: 'master-grid',
  title: { en: 'Master: Grid', hi: 'Master: Grid' },
  blocks: [
    { en: `One skill, twenty times: **Grid**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`grid-template-columns\` says how many columns and how wide: \`1fr 1fr\`, \`repeat(3, 1fr)\`, \`200px 1fr\`. \`grid-column: span 2\` makes one thing two columns wide.`, hi: `Ek skill, bees baar: **Grid**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`grid-template-columns\` batata hai kitne column aur kitne chaude: \`1fr 1fr\`, \`repeat(3, 1fr)\`, \`200px 1fr\`. \`grid-column: span 2\` ek cheez ko do column chaudi karta hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .wall { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .wall b:first-child { grid-column: span 2; }
</style>
<div class="wall"><b>Big</b><b>B</b><b>C</b><b>D</b></div>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Hall\`, \`Bar\`, \`Stage\`, \`Door\`, \`Roof\`
- grid with the columns \`repeat(3, 1fr)\`, distance \`10px\`, each row (\`grid-auto-rows\`) \`80px\`, ground \`#f2f0e6\`
- the fields: ground \`#7044e0\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 2\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Hall\`, \`Bar\`, \`Stage\`, \`Door\`, \`Roof\`
- grid, columns \`repeat(3, 1fr)\`, doori \`10px\`, har row (\`grid-auto-rows\`) \`80px\`, zameen \`#f2f0e6\`
- khaane: zameen \`#7044e0\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 2\`` }, starter: `<style>
  .wall {
    ___;
    ___: repeat(3, 1fr);
    ___: 10px;
    grid-auto-rows: 80px;
    background: #f2f0e6;
  }
  .wall b { background: #7044e0; color: white; padding: 10px; }
  .wall b:first-child { grid-column: ___; }
</style>
<div class="wall">
  <b>Hall</b>
  <b>Bar</b>
  <b>Stage</b>
  <b>Door</b>
  <b>Roof</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Hall",".wall > b=Bar",".wall > b=Stage",".wall > b=Door",".wall > b=Roof",".wall{display: grid; column-gap: 10px; grid-auto-rows: 80px; background-color: #f2f0e6}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = 'repeat(3, 1fr)'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: repeat(3, 1fr)",".wall ko grid-template-columns: repeat(3, 1fr) chahiye"],".wall b{background-color: #7044e0; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 2}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    grid-auto-rows: 80px;
    background: #f2f0e6;
  }
  .wall b { background: #7044e0; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 2; }
</style>
<div class="wall">
  <b>Hall</b>
  <b>Bar</b>
  <b>Stage</b>
  <b>Door</b>
  <b>Roof</b>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Mango\`, \`Lemon\`, \`Plum\`, \`Fig\`, \`Kiwi\`
- grid with the columns \`1fr 1fr\`, distance \`20px\`, each row (\`grid-auto-rows\`) \`60px\`, ground \`#f4effe\`
- the fields: ground \`#c1121f\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 2\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Mango\`, \`Lemon\`, \`Plum\`, \`Fig\`, \`Kiwi\`
- grid, columns \`1fr 1fr\`, doori \`20px\`, har row (\`grid-auto-rows\`) \`60px\`, zameen \`#f4effe\`
- khaane: zameen \`#c1121f\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 2\`` }, starter: `<style>
  .wall {
    ___;
    ___: 1fr 1fr;
    ___: 20px;
    grid-auto-rows: 60px;
    background: #f4effe;
  }
  .wall b { background: #c1121f; color: white; padding: 10px; }
  .wall b:first-child { grid-column: ___; }
</style>
<div class="wall">
  <b>Mango</b>
  <b>Lemon</b>
  <b>Plum</b>
  <b>Fig</b>
  <b>Kiwi</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Mango",".wall > b=Lemon",".wall > b=Plum",".wall > b=Fig",".wall > b=Kiwi",".wall{display: grid; column-gap: 20px; grid-auto-rows: 60px; background-color: #f4effe}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '1fr 1fr'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 1fr 1fr",".wall ko grid-template-columns: 1fr 1fr chahiye"],".wall b{background-color: #c1121f; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 2}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    grid-auto-rows: 60px;
    background: #f4effe;
  }
  .wall b { background: #c1121f; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 2; }
</style>
<div class="wall">
  <b>Mango</b>
  <b>Lemon</b>
  <b>Plum</b>
  <b>Fig</b>
  <b>Kiwi</b>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`North\`, \`East\`, \`South\`, \`West\`, \`Home\`
- grid with the columns \`repeat(4, 1fr)\`, distance \`6px\`, each row (\`grid-auto-rows\`) \`70px\`, ground \`#e9f7f1\`
- the fields: ground \`#e2512f\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 2\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`North\`, \`East\`, \`South\`, \`West\`, \`Home\`
- grid, columns \`repeat(4, 1fr)\`, doori \`6px\`, har row (\`grid-auto-rows\`) \`70px\`, zameen \`#e9f7f1\`
- khaane: zameen \`#e2512f\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 2\`` }, starter: `<style>
  .wall {
    ___;
    ___: repeat(4, 1fr);
    ___: 6px;
    grid-auto-rows: 70px;
    background: #e9f7f1;
  }
  .wall b { background: #e2512f; color: white; padding: 10px; }
  .wall b:first-child { grid-column: ___; }
</style>
<div class="wall">
  <b>North</b>
  <b>East</b>
  <b>South</b>
  <b>West</b>
  <b>Home</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=North",".wall > b=East",".wall > b=South",".wall > b=West",".wall > b=Home",".wall{display: grid; column-gap: 6px; grid-auto-rows: 70px; background-color: #e9f7f1}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = 'repeat(4, 1fr)'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: repeat(4, 1fr)",".wall ko grid-template-columns: repeat(4, 1fr) chahiye"],".wall b{background-color: #e2512f; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 2}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
    grid-auto-rows: 70px;
    background: #e9f7f1;
  }
  .wall b { background: #e2512f; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 2; }
</style>
<div class="wall">
  <b>North</b>
  <b>East</b>
  <b>South</b>
  <b>West</b>
  <b>Home</b>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Page\`, \`Ink\`, \`Pen\`, \`Desk\`, \`Lamp\`
- grid with the columns \`2fr 1fr\`, distance \`14px\`, each row (\`grid-auto-rows\`) \`90px\`, ground \`#fff7e0\`
- the fields: ground \`#2f8f2f\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 1\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Page\`, \`Ink\`, \`Pen\`, \`Desk\`, \`Lamp\`
- grid, columns \`2fr 1fr\`, doori \`14px\`, har row (\`grid-auto-rows\`) \`90px\`, zameen \`#fff7e0\`
- khaane: zameen \`#2f8f2f\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 1\`` }, starter: `<style>
  .wall {
    ___;
    ___: 2fr 1fr;
    ___: 14px;
    grid-auto-rows: 90px;
    background: #fff7e0;
  }
  .wall b { background: #2f8f2f; color: white; padding: 10px; }
  .wall b:first-child { grid-column: ___; }
</style>
<div class="wall">
  <b>Page</b>
  <b>Ink</b>
  <b>Pen</b>
  <b>Desk</b>
  <b>Lamp</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Page",".wall > b=Ink",".wall > b=Pen",".wall > b=Desk",".wall > b=Lamp",".wall{display: grid; column-gap: 14px; grid-auto-rows: 90px; background-color: #fff7e0}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '2fr 1fr'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 2fr 1fr",".wall ko grid-template-columns: 2fr 1fr chahiye"],".wall b{background-color: #2f8f2f; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 1}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 14px;
    grid-auto-rows: 90px;
    background: #fff7e0;
  }
  .wall b { background: #2f8f2f; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 1; }
</style>
<div class="wall">
  <b>Page</b>
  <b>Ink</b>
  <b>Pen</b>
  <b>Desk</b>
  <b>Lamp</b>
</div>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Oak\`, \`Pine\`, \`Teak\`, \`Elm\`, \`Ash\`
- grid with the columns \`100px 1fr\`, distance \`12px\`, each row (\`grid-auto-rows\`) \`50px\`, ground \`#fafafa\`
- the fields: ground \`#5c7f2e\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 2\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Oak\`, \`Pine\`, \`Teak\`, \`Elm\`, \`Ash\`
- grid, columns \`100px 1fr\`, doori \`12px\`, har row (\`grid-auto-rows\`) \`50px\`, zameen \`#fafafa\`
- khaane: zameen \`#5c7f2e\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 2\`` }, starter: `<style>

</style>
<div class="wall">
  <b>Oak</b>
  <b>Pine</b>
  <b>Teak</b>
  <b>Elm</b>
  <b>Ash</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Oak",".wall > b=Pine",".wall > b=Teak",".wall > b=Elm",".wall > b=Ash",".wall{display: grid; column-gap: 12px; grid-auto-rows: 50px; background-color: #fafafa}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '100px 1fr'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 100px 1fr",".wall ko grid-template-columns: 100px 1fr chahiye"],".wall b{background-color: #5c7f2e; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 2}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 100px 1fr;
    gap: 12px;
    grid-auto-rows: 50px;
    background: #fafafa;
  }
  .wall b { background: #5c7f2e; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 2; }
</style>
<div class="wall">
  <b>Oak</b>
  <b>Pine</b>
  <b>Teak</b>
  <b>Elm</b>
  <b>Ash</b>
</div>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Hall\`, \`Bar\`, \`Stage\`, \`Door\`, \`Roof\`
- grid with the columns \`repeat(3, 1fr)\`, distance \`0px\`, each row (\`grid-auto-rows\`) \`100px\`, ground \`#fdf6b2\`
- the fields: ground \`#b77900\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 3\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Hall\`, \`Bar\`, \`Stage\`, \`Door\`, \`Roof\`
- grid, columns \`repeat(3, 1fr)\`, doori \`0px\`, har row (\`grid-auto-rows\`) \`100px\`, zameen \`#fdf6b2\`
- khaane: zameen \`#b77900\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 3\`` }, starter: `<style>

</style>
<div class="wall">
  <b>Hall</b>
  <b>Bar</b>
  <b>Stage</b>
  <b>Door</b>
  <b>Roof</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Hall",".wall > b=Bar",".wall > b=Stage",".wall > b=Door",".wall > b=Roof",".wall{display: grid; column-gap: 0px; grid-auto-rows: 100px; background-color: #fdf6b2}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = 'repeat(3, 1fr)'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: repeat(3, 1fr)",".wall ko grid-template-columns: repeat(3, 1fr) chahiye"],".wall b{background-color: #b77900; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 3}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0px;
    grid-auto-rows: 100px;
    background: #fdf6b2;
  }
  .wall b { background: #b77900; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 3; }
</style>
<div class="wall">
  <b>Hall</b>
  <b>Bar</b>
  <b>Stage</b>
  <b>Door</b>
  <b>Roof</b>
</div>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Mango\`, \`Lemon\`, \`Plum\`, \`Fig\`, \`Kiwi\`
- grid with the columns \`1fr 3fr\`, distance \`8px\`, each row (\`grid-auto-rows\`) \`75px\`, ground \`#eef1f4\`
- the fields: ground \`#3d617d\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 1\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Mango\`, \`Lemon\`, \`Plum\`, \`Fig\`, \`Kiwi\`
- grid, columns \`1fr 3fr\`, doori \`8px\`, har row (\`grid-auto-rows\`) \`75px\`, zameen \`#eef1f4\`
- khaane: zameen \`#3d617d\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 1\`` }, starter: `<style>

</style>
<div class="wall">
  <b>Mango</b>
  <b>Lemon</b>
  <b>Plum</b>
  <b>Fig</b>
  <b>Kiwi</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Mango",".wall > b=Lemon",".wall > b=Plum",".wall > b=Fig",".wall > b=Kiwi",".wall{display: grid; column-gap: 8px; grid-auto-rows: 75px; background-color: #eef1f4}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '1fr 3fr'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 1fr 3fr",".wall ko grid-template-columns: 1fr 3fr chahiye"],".wall b{background-color: #3d617d; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 1}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 1fr 3fr;
    gap: 8px;
    grid-auto-rows: 75px;
    background: #eef1f4;
  }
  .wall b { background: #3d617d; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 1; }
</style>
<div class="wall">
  <b>Mango</b>
  <b>Lemon</b>
  <b>Plum</b>
  <b>Fig</b>
  <b>Kiwi</b>
</div>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`North\`, \`East\`, \`South\`, \`West\`, \`Home\`
- grid with the columns \`repeat(2, 1fr)\`, distance \`24px\`, each row (\`grid-auto-rows\`) \`110px\`, ground \`#0d3b3e\`
- the fields: ground \`#1d6fd1\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 1\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`North\`, \`East\`, \`South\`, \`West\`, \`Home\`
- grid, columns \`repeat(2, 1fr)\`, doori \`24px\`, har row (\`grid-auto-rows\`) \`110px\`, zameen \`#0d3b3e\`
- khaane: zameen \`#1d6fd1\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 1\`` }, starter: `<style>

</style>
<div class="wall">
  <b>North</b>
  <b>East</b>
  <b>South</b>
  <b>West</b>
  <b>Home</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=North",".wall > b=East",".wall > b=South",".wall > b=West",".wall > b=Home",".wall{display: grid; column-gap: 24px; grid-auto-rows: 110px; background-color: #0d3b3e}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = 'repeat(2, 1fr)'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: repeat(2, 1fr)",".wall ko grid-template-columns: repeat(2, 1fr) chahiye"],".wall b{background-color: #1d6fd1; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 1}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    grid-auto-rows: 110px;
    background: #0d3b3e;
  }
  .wall b { background: #1d6fd1; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 1; }
</style>
<div class="wall">
  <b>North</b>
  <b>East</b>
  <b>South</b>
  <b>West</b>
  <b>Home</b>
</div>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Page\`, \`Ink\`, \`Pen\`, \`Desk\`, \`Lamp\`
- grid with the columns \`1fr 2fr 1fr\`, distance \`10px\`, each row (\`grid-auto-rows\`) \`65px\`, ground \`#1b2a49\`
- the fields: ground \`#a02f7a\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 3\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Page\`, \`Ink\`, \`Pen\`, \`Desk\`, \`Lamp\`
- grid, columns \`1fr 2fr 1fr\`, doori \`10px\`, har row (\`grid-auto-rows\`) \`65px\`, zameen \`#1b2a49\`
- khaane: zameen \`#a02f7a\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 3\`` }, starter: `<style>
  wall {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
    gap 10px;
    grid-auto-rows: 65px;
    background: #1b2a49;
  }
  .wall b { background: #a02f7a; color: white; padding: 10px; }
  .wall b:first { grid-column: span 3; }
</style>
<div class="wall">
  <b>Page</b>
  <b>Ink</b>
  <b>Pen</b>
  <b>Desk</b>
  <b>Lamp</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Page",".wall > b=Ink",".wall > b=Pen",".wall > b=Desk",".wall > b=Lamp",".wall{display: grid; column-gap: 10px; grid-auto-rows: 65px; background-color: #1b2a49}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '1fr 2fr 1fr'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 1fr 2fr 1fr",".wall ko grid-template-columns: 1fr 2fr 1fr chahiye"],".wall b{background-color: #a02f7a; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 3}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
    gap: 10px;
    grid-auto-rows: 65px;
    background: #1b2a49;
  }
  .wall b { background: #a02f7a; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 3; }
</style>
<div class="wall">
  <b>Page</b>
  <b>Ink</b>
  <b>Pen</b>
  <b>Desk</b>
  <b>Lamp</b>
</div>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Oak\`, \`Pine\`, \`Teak\`, \`Elm\`, \`Ash\`
- grid with the columns \`repeat(5, 1fr)\`, distance \`4px\`, each row (\`grid-auto-rows\`) \`85px\`, ground \`#12121d\`
- the fields: ground \`#12866a\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 3\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Oak\`, \`Pine\`, \`Teak\`, \`Elm\`, \`Ash\`
- grid, columns \`repeat(5, 1fr)\`, doori \`4px\`, har row (\`grid-auto-rows\`) \`85px\`, zameen \`#12121d\`
- khaane: zameen \`#12866a\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 3\`` }, starter: `<style>
  wall {
    display: table;
    grid-columns: repeat(5, 1fr);
    gap: 4px;
    grid-auto-rows: 85px;
    background: #12121d;
  }
  .wall b { background: #12866a; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 3; }
</style>
<div class="wall">
  <b>Oak</b>
  <b>Pine</b>
  <b>Teak</b>
  <b>Elm</b>
  <b>Ash</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Oak",".wall > b=Pine",".wall > b=Teak",".wall > b=Elm",".wall > b=Ash",".wall{display: grid; column-gap: 4px; grid-auto-rows: 85px; background-color: #12121d}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = 'repeat(5, 1fr)'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: repeat(5, 1fr)",".wall ko grid-template-columns: repeat(5, 1fr) chahiye"],".wall b{background-color: #12866a; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 3}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 4px;
    grid-auto-rows: 85px;
    background: #12121d;
  }
  .wall b { background: #12866a; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 3; }
</style>
<div class="wall">
  <b>Oak</b>
  <b>Pine</b>
  <b>Teak</b>
  <b>Elm</b>
  <b>Ash</b>
</div>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Hall\`, \`Bar\`, \`Stage\`, \`Door\`, \`Roof\`
- grid with the columns \`1fr 80px\`, distance \`16px\`, each row (\`grid-auto-rows\`) \`55px\`, ground \`#dff5d8\`
- the fields: ground \`#7a6a00\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 2\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Hall\`, \`Bar\`, \`Stage\`, \`Door\`, \`Roof\`
- grid, columns \`1fr 80px\`, doori \`16px\`, har row (\`grid-auto-rows\`) \`55px\`, zameen \`#dff5d8\`
- khaane: zameen \`#7a6a00\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 2\`` }, starter: `<style>
  .wall {
    display: grid;
    grid-columns: 1fr 80px;
    gap 16px;
    grid-auto-rows: 55px;
    background: #dff5d8;
  }
  .wall b { background: #7a6a00; color: white; padding: 10px; }
  .wall b:first { grid-column: span 2; }
</style>
<div class="wall">
  <b>Hall</b>
  <b>Bar</b>
  <b>Stage</b>
  <b>Door</b>
  <b>Roof</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Hall",".wall > b=Bar",".wall > b=Stage",".wall > b=Door",".wall > b=Roof",".wall{display: grid; column-gap: 16px; grid-auto-rows: 55px; background-color: #dff5d8}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '1fr 80px'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 1fr 80px",".wall ko grid-template-columns: 1fr 80px chahiye"],".wall b{background-color: #7a6a00; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 2}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 1fr 80px;
    gap: 16px;
    grid-auto-rows: 55px;
    background: #dff5d8;
  }
  .wall b { background: #7a6a00; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 2; }
</style>
<div class="wall">
  <b>Hall</b>
  <b>Bar</b>
  <b>Stage</b>
  <b>Door</b>
  <b>Roof</b>
</div>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Mango\`, \`Lemon\`, \`Plum\`, \`Fig\`, \`Kiwi\`
- grid with the columns \`repeat(3, 1fr)\`, distance \`18px\`, each row (\`grid-auto-rows\`) \`95px\`, ground \`#e6fbff\`
- the fields: ground \`#d02f66\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 1\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Mango\`, \`Lemon\`, \`Plum\`, \`Fig\`, \`Kiwi\`
- grid, columns \`repeat(3, 1fr)\`, doori \`18px\`, har row (\`grid-auto-rows\`) \`95px\`, zameen \`#e6fbff\`
- khaane: zameen \`#d02f66\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 1\`` }, starter: `<style>
  wall {
    display: table;
    grid-template-columns: repeat(3, 1fr);
    gap 18px;
    grid-auto-rows: 95px;
    background: #e6fbff;
  }
  .wall b { background: #d02f66; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 1; }
</style>
<div class="wall">
  <b>Mango</b>
  <b>Lemon</b>
  <b>Plum</b>
  <b>Fig</b>
  <b>Kiwi</b>
</div>`, test: `return ck([".wall > b*5",".wall > b=Mango",".wall > b=Lemon",".wall > b=Plum",".wall > b=Fig",".wall > b=Kiwi",".wall{display: grid; column-gap: 18px; grid-auto-rows: 95px; background-color: #e6fbff}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = 'repeat(3, 1fr)'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: repeat(3, 1fr)",".wall ko grid-template-columns: repeat(3, 1fr) chahiye"],".wall b{background-color: #d02f66; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 1}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    grid-auto-rows: 95px;
    background: #e6fbff;
  }
  .wall b { background: #d02f66; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 1; }
</style>
<div class="wall">
  <b>Mango</b>
  <b>Lemon</b>
  <b>Plum</b>
  <b>Fig</b>
  <b>Kiwi</b>
</div>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`North\`, \`East\`, \`South\`, \`West\`, \`Home\`
- grid with the columns \`60px 1fr 60px\`, distance \`9px\`, each row (\`grid-auto-rows\`) \`45px\`, ground \`#102a43\`
- the fields: ground \`#007c91\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 3\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`North\`, \`East\`, \`South\`, \`West\`, \`Home\`
- grid, columns \`60px 1fr 60px\`, doori \`9px\`, har row (\`grid-auto-rows\`) \`45px\`, zameen \`#102a43\`
- khaane: zameen \`#007c91\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 3\`` }, starter: '', test: `return ck([".wall > b*5",".wall > b=North",".wall > b=East",".wall > b=South",".wall > b=West",".wall > b=Home",".wall{display: grid; column-gap: 9px; grid-auto-rows: 45px; background-color: #102a43}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '60px 1fr 60px'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 60px 1fr 60px",".wall ko grid-template-columns: 60px 1fr 60px chahiye"],".wall b{background-color: #007c91; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 3}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 60px 1fr 60px;
    gap: 9px;
    grid-auto-rows: 45px;
    background: #102a43;
  }
  .wall b { background: #007c91; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 3; }
</style>
<div class="wall">
  <b>North</b>
  <b>East</b>
  <b>South</b>
  <b>West</b>
  <b>Home</b>
</div>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Page\`, \`Ink\`, \`Pen\`, \`Desk\`, \`Lamp\`
- grid with the columns \`repeat(4, 1fr)\`, distance \`12px\`, each row (\`grid-auto-rows\`) \`60px\`, ground \`#231815\`
- the fields: ground \`#7044e0\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 4\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Page\`, \`Ink\`, \`Pen\`, \`Desk\`, \`Lamp\`
- grid, columns \`repeat(4, 1fr)\`, doori \`12px\`, har row (\`grid-auto-rows\`) \`60px\`, zameen \`#231815\`
- khaane: zameen \`#7044e0\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 4\`` }, starter: '', test: `return ck([".wall > b*5",".wall > b=Page",".wall > b=Ink",".wall > b=Pen",".wall > b=Desk",".wall > b=Lamp",".wall{display: grid; column-gap: 12px; grid-auto-rows: 60px; background-color: #231815}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = 'repeat(4, 1fr)'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: repeat(4, 1fr)",".wall ko grid-template-columns: repeat(4, 1fr) chahiye"],".wall b{background-color: #7044e0; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 4}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    grid-auto-rows: 60px;
    background: #231815;
  }
  .wall b { background: #7044e0; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 4; }
</style>
<div class="wall">
  <b>Page</b>
  <b>Ink</b>
  <b>Pen</b>
  <b>Desk</b>
  <b>Lamp</b>
</div>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Oak\`, \`Pine\`, \`Teak\`, \`Elm\`, \`Ash\`
- grid with the columns \`3fr 2fr\`, distance \`22px\`, each row (\`grid-auto-rows\`) \`80px\`, ground \`#fff0ec\`
- the fields: ground \`#c1121f\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 2\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Oak\`, \`Pine\`, \`Teak\`, \`Elm\`, \`Ash\`
- grid, columns \`3fr 2fr\`, doori \`22px\`, har row (\`grid-auto-rows\`) \`80px\`, zameen \`#fff0ec\`
- khaane: zameen \`#c1121f\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 2\`` }, starter: '', test: `return ck([".wall > b*5",".wall > b=Oak",".wall > b=Pine",".wall > b=Teak",".wall > b=Elm",".wall > b=Ash",".wall{display: grid; column-gap: 22px; grid-auto-rows: 80px; background-color: #fff0ec}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '3fr 2fr'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 3fr 2fr",".wall ko grid-template-columns: 3fr 2fr chahiye"],".wall b{background-color: #c1121f; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 2}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: 22px;
    grid-auto-rows: 80px;
    background: #fff0ec;
  }
  .wall b { background: #c1121f; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 2; }
</style>
<div class="wall">
  <b>Oak</b>
  <b>Pine</b>
  <b>Teak</b>
  <b>Elm</b>
  <b>Ash</b>
</div>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`wall\`, in it five \`b\`: \`Hall\`, \`Bar\`, \`Stage\`, \`Door\`, \`Roof\`
- grid with the columns \`repeat(2, 1fr)\`, distance \`5px\`, each row (\`grid-auto-rows\`) \`120px\`, ground \`#ffeff4\`
- the fields: ground \`#e2512f\`, letters \`white\`, padding \`10px\`; the first one \`grid-column: span 2\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`wall\`, andar paanch \`b\`: \`Hall\`, \`Bar\`, \`Stage\`, \`Door\`, \`Roof\`
- grid, columns \`repeat(2, 1fr)\`, doori \`5px\`, har row (\`grid-auto-rows\`) \`120px\`, zameen \`#ffeff4\`
- khaane: zameen \`#e2512f\`, akshar \`white\`, padding \`10px\`; pehla \`grid-column: span 2\`` }, starter: '', test: `return ck([".wall > b*5",".wall > b=Hall",".wall > b=Bar",".wall > b=Stage",".wall > b=Door",".wall > b=Roof",".wall{display: grid; column-gap: 5px; grid-auto-rows: 120px; background-color: #ffeff4}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = 'repeat(2, 1fr)'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: repeat(2, 1fr)",".wall ko grid-template-columns: repeat(2, 1fr) chahiye"],".wall b{background-color: #e2512f; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 2}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 5px;
    grid-auto-rows: 120px;
    background: #ffeff4;
  }
  .wall b { background: #e2512f; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 2; }
</style>
<div class="wall">
  <b>Hall</b>
  <b>Bar</b>
  <b>Stage</b>
  <b>Door</b>
  <b>Roof</b>
</div>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** Five fields (`b`) in a wall (`div`, class `wall`): `Mango`, `Lemon`, `Plum`, `Fig`, `Kiwi`. Columns `1fr 1fr 2fr`, rows `70px` (`grid-auto-rows`), distance `15px`, ground `#eaf3fd`. The fields are `#2f8f2f` with `white` letters and padding `10px`. The first field: `span 2`.', hi: '**Message (Asha, jo bread banati hai):** Paanch khaane (`b`) deewar mein (`div`, class `wall`): `Mango`, `Lemon`, `Plum`, `Fig`, `Kiwi`. Columns `1fr 1fr 2fr`, rows `70px` (`grid-auto-rows`), doori `15px`, zameen `#eaf3fd`. Khaane `#2f8f2f`, akshar `white`, padding `10px`. Pehla khaana: `span 2`.' }, starter: '', test: `return ck([".wall > b*5",".wall > b=Mango",".wall > b=Lemon",".wall > b=Plum",".wall > b=Fig",".wall > b=Kiwi",".wall{display: grid; column-gap: 15px; grid-auto-rows: 70px; background-color: #eaf3fd}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '1fr 1fr 2fr'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 1fr 1fr 2fr",".wall ko grid-template-columns: 1fr 1fr 2fr chahiye"],".wall b{background-color: #2f8f2f; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 2}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 1fr 1fr 2fr;
    gap: 15px;
    grid-auto-rows: 70px;
    background: #eaf3fd;
  }
  .wall b { background: #2f8f2f; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 2; }
</style>
<div class="wall">
  <b>Mango</b>
  <b>Lemon</b>
  <b>Plum</b>
  <b>Fig</b>
  <b>Kiwi</b>
</div>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** Five fields (`b`) in a wall (`div`, class `wall`): `North`, `East`, `South`, `West`, `Home`. Columns `120px 1fr`, rows `90px` (`grid-auto-rows`), distance `7px`, ground `#3a0f0f`. The fields are `#5c7f2e` with `white` letters and padding `10px`. The first field: `span 1`.', hi: '**Message (museum wale Mr Bose):** Paanch khaane (`b`) deewar mein (`div`, class `wall`): `North`, `East`, `South`, `West`, `Home`. Columns `120px 1fr`, rows `90px` (`grid-auto-rows`), doori `7px`, zameen `#3a0f0f`. Khaane `#5c7f2e`, akshar `white`, padding `10px`. Pehla khaana: `span 1`.' }, starter: '', test: `return ck([".wall > b*5",".wall > b=North",".wall > b=East",".wall > b=South",".wall > b=West",".wall > b=Home",".wall{display: grid; column-gap: 7px; grid-auto-rows: 90px; background-color: #3a0f0f}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '120px 1fr'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 120px 1fr",".wall ko grid-template-columns: 120px 1fr chahiye"],".wall b{background-color: #5c7f2e; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 1}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 7px;
    grid-auto-rows: 90px;
    background: #3a0f0f;
  }
  .wall b { background: #5c7f2e; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 1; }
</style>
<div class="wall">
  <b>North</b>
  <b>East</b>
  <b>South</b>
  <b>West</b>
  <b>Home</b>
</div>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** Five fields (`b`) in a wall (`div`, class `wall`): `Page`, `Ink`, `Pen`, `Desk`, `Lamp`. Columns `repeat(6, 1fr)`, rows `50px` (`grid-auto-rows`), distance `3px`, ground `#2d132c`. The fields are `#b77900` with `white` letters and padding `10px`. The first field: `span 3`.', hi: '**Message (Farida, football coach):** Paanch khaane (`b`) deewar mein (`div`, class `wall`): `Page`, `Ink`, `Pen`, `Desk`, `Lamp`. Columns `repeat(6, 1fr)`, rows `50px` (`grid-auto-rows`), doori `3px`, zameen `#2d132c`. Khaane `#b77900`, akshar `white`, padding `10px`. Pehla khaana: `span 3`.' }, starter: '', test: `return ck([".wall > b*5",".wall > b=Page",".wall > b=Ink",".wall > b=Pen",".wall > b=Desk",".wall > b=Lamp",".wall{display: grid; column-gap: 3px; grid-auto-rows: 50px; background-color: #2d132c}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = 'repeat(6, 1fr)'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: repeat(6, 1fr)",".wall ko grid-template-columns: repeat(6, 1fr) chahiye"],".wall b{background-color: #b77900; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 3}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 3px;
    grid-auto-rows: 50px;
    background: #2d132c;
  }
  .wall b { background: #b77900; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 3; }
</style>
<div class="wall">
  <b>Page</b>
  <b>Ink</b>
  <b>Pen</b>
  <b>Desk</b>
  <b>Lamp</b>
</div>` } },
    { exercise: { task: { en: '**Message (from your little brother):** Five fields (`b`) in a wall (`div`, class `wall`): `Oak`, `Pine`, `Teak`, `Elm`, `Ash`. Columns `2fr 1fr 1fr`, rows `105px` (`grid-auto-rows`), distance `11px`, ground `#ffe3d3`. The fields are `#3d617d` with `white` letters and padding `10px`. The first field: `span 1`.', hi: '**Message (Tumhara chhota bhai):** Paanch khaane (`b`) deewar mein (`div`, class `wall`): `Oak`, `Pine`, `Teak`, `Elm`, `Ash`. Columns `2fr 1fr 1fr`, rows `105px` (`grid-auto-rows`), doori `11px`, zameen `#ffe3d3`. Khaane `#3d617d`, akshar `white`, padding `10px`. Pehla khaana: `span 1`.' }, starter: '', test: `return ck([".wall > b*5",".wall > b=Oak",".wall > b=Pine",".wall > b=Teak",".wall > b=Elm",".wall > b=Ash",".wall{display: grid; column-gap: 11px; grid-auto-rows: 105px; background-color: #ffe3d3}",["js:(() => { const w = $('.wall'), g = () => getComputedStyle(w).gridTemplateColumns, a = g(); w.style.gridTemplateColumns = '2fr 1fr 1fr'; const b = g(); w.style.gridTemplateColumns = ''; return a === b; })()",".wall needs grid-template-columns: 2fr 1fr 1fr",".wall ko grid-template-columns: 2fr 1fr 1fr chahiye"],".wall b{background-color: #3d617d; color: white; padding: 10px}",".wall b:first-child{grid-column-start: span 1}"]);`, solution: `<style>
  .wall {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 11px;
    grid-auto-rows: 105px;
    background: #ffe3d3;
  }
  .wall b { background: #3d617d; color: white; padding: 10px; }
  .wall b:first-child { grid-column: span 1; }
</style>
<div class="wall">
  <b>Oak</b>
  <b>Pine</b>
  <b>Teak</b>
  <b>Elm</b>
  <b>Ash</b>
</div>` } },
  ],
};
