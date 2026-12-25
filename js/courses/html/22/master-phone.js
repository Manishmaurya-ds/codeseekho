export default {
  id: 'master-phone',
  title: { en: 'Master: One page for phone and computer', hi: 'Master: Phone aur computer dono ke liye ek page' },
  blocks: [
    { en: `One skill, twenty times: **One page for phone and computer**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

First write the page for a phone: one column. Then add a \`@media (min-width: …)\` with what changes when there is more room.`, hi: `Ek skill, bees baar: **Phone aur computer dono ke liye ek page**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Pehle phone ke liye likho: ek column. Phir \`@media (min-width: …)\` mein wo jo zyada jagah par badalta hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .shelf { display: grid; gap: 12px; }
  @media (min-width: 700px) {
    .shelf { grid-template-columns: 1fr 1fr; }
  }
</style>
<div class="shelf"><p>One</p><p>Two</p></div>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Tea\`, \`Rain\`, \`Boat\`, \`Moon\`
- \`.shelf\` for everybody: grid, distance \`12px\`, letters \`18px\`
- from a width of \`600px\` on: 2 equal columns (\`repeat(2, 1fr)\`), letters \`24px\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`shelf\`, chaar paragraph: \`Tea\`, \`Rain\`, \`Boat\`, \`Moon\`
- \`.shelf\` sabke liye: grid, doori \`12px\`, akshar \`18px\`
- \`600px\` chaudai se: 2 barabar column (\`repeat(2, 1fr)\`), akshar \`24px\`` }, starter: `<style>
  .shelf { display: grid; gap: 12px; font-size: 18px; }
  .shelf p { margin: 0; padding: 20px; background: #fff7e0; color: #423000; }
  ___ (___: 600px) {
    .shelf { ___: repeat(2, 1fr); font-size: ___; }
  }
</style>
<div class="shelf">
  <p>Tea</p>
  <p>Rain</p>
  <p>Boat</p>
  <p>Moon</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Tea",".shelf > p=Rain",".shelf > p=Boat",".shelf > p=Moon","rule:.shelf{font-size: 18px; column-gap: 12px; display: grid}","@(min-width: 600px)|.shelf{grid-template-columns: repeat(2, 1fr); font-size: 24px}"]);', solution: `<style>
  .shelf { display: grid; gap: 12px; font-size: 18px; }
  .shelf p { margin: 0; padding: 20px; background: #fff7e0; color: #423000; }
  @media (min-width: 600px) {
    .shelf { grid-template-columns: repeat(2, 1fr); font-size: 24px; }
  }
</style>
<div class="shelf">
  <p>Tea</p>
  <p>Rain</p>
  <p>Boat</p>
  <p>Moon</p>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Rooms\`, \`Food\`, \`Way\`, \`Price\`
- \`.shelf\` for everybody: grid, distance \`16px\`, letters \`17px\`
- from a width of \`700px\` on: 3 equal columns (\`repeat(3, 1fr)\`), letters \`20px\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`shelf\`, chaar paragraph: \`Rooms\`, \`Food\`, \`Way\`, \`Price\`
- \`.shelf\` sabke liye: grid, doori \`16px\`, akshar \`17px\`
- \`700px\` chaudai se: 3 barabar column (\`repeat(3, 1fr)\`), akshar \`20px\`` }, starter: `<style>
  .shelf { display: grid; gap: 16px; font-size: 17px; }
  .shelf p { margin: 0; padding: 20px; background: #fff0ec; color: #4c1f15; }
  ___ (___: 700px) {
    .shelf { ___: repeat(3, 1fr); font-size: ___; }
  }
</style>
<div class="shelf">
  <p>Rooms</p>
  <p>Food</p>
  <p>Way</p>
  <p>Price</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Rooms",".shelf > p=Food",".shelf > p=Way",".shelf > p=Price","rule:.shelf{font-size: 17px; column-gap: 16px; display: grid}","@(min-width: 700px)|.shelf{grid-template-columns: repeat(3, 1fr); font-size: 20px}"]);', solution: `<style>
  .shelf { display: grid; gap: 16px; font-size: 17px; }
  .shelf p { margin: 0; padding: 20px; background: #fff0ec; color: #4c1f15; }
  @media (min-width: 700px) {
    .shelf { grid-template-columns: repeat(3, 1fr); font-size: 20px; }
  }
</style>
<div class="shelf">
  <p>Rooms</p>
  <p>Food</p>
  <p>Way</p>
  <p>Price</p>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Ira\`, \`Omar\`, \`Asha\`, \`Kabir\`
- \`.shelf\` for everybody: grid, distance \`10px\`, letters \`16px\`
- from a width of \`800px\` on: 4 equal columns (\`repeat(4, 1fr)\`), letters \`18px\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`shelf\`, chaar paragraph: \`Ira\`, \`Omar\`, \`Asha\`, \`Kabir\`
- \`.shelf\` sabke liye: grid, doori \`10px\`, akshar \`16px\`
- \`800px\` chaudai se: 4 barabar column (\`repeat(4, 1fr)\`), akshar \`18px\`` }, starter: `<style>
  .shelf { display: grid; gap: 10px; font-size: 16px; }
  .shelf p { margin: 0; padding: 20px; background: #fdf6b2; color: #3d3a00; }
  ___ (___: 800px) {
    .shelf { ___: repeat(4, 1fr); font-size: ___; }
  }
</style>
<div class="shelf">
  <p>Ira</p>
  <p>Omar</p>
  <p>Asha</p>
  <p>Kabir</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Ira",".shelf > p=Omar",".shelf > p=Asha",".shelf > p=Kabir","rule:.shelf{font-size: 16px; column-gap: 10px; display: grid}","@(min-width: 800px)|.shelf{grid-template-columns: repeat(4, 1fr); font-size: 18px}"]);', solution: `<style>
  .shelf { display: grid; gap: 10px; font-size: 16px; }
  .shelf p { margin: 0; padding: 20px; background: #fdf6b2; color: #3d3a00; }
  @media (min-width: 800px) {
    .shelf { grid-template-columns: repeat(4, 1fr); font-size: 18px; }
  }
</style>
<div class="shelf">
  <p>Ira</p>
  <p>Omar</p>
  <p>Asha</p>
  <p>Kabir</p>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Red\`, \`Mint\`, \`Sand\`, \`Ink\`
- \`.shelf\` for everybody: grid, distance \`20px\`, letters \`18px\`
- from a width of \`640px\` on: 2 equal columns (\`repeat(2, 1fr)\`), letters \`22px\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`shelf\`, chaar paragraph: \`Red\`, \`Mint\`, \`Sand\`, \`Ink\`
- \`.shelf\` sabke liye: grid, doori \`20px\`, akshar \`18px\`
- \`640px\` chaudai se: 2 barabar column (\`repeat(2, 1fr)\`), akshar \`22px\`` }, starter: `<style>
  .shelf { display: grid; gap: 20px; font-size: 18px; }
  .shelf p { margin: 0; padding: 20px; background: #eaf3fd; color: #10304f; }
  ___ (___: 640px) {
    .shelf { ___: repeat(2, 1fr); font-size: ___; }
  }
</style>
<div class="shelf">
  <p>Red</p>
  <p>Mint</p>
  <p>Sand</p>
  <p>Ink</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Red",".shelf > p=Mint",".shelf > p=Sand",".shelf > p=Ink","rule:.shelf{font-size: 18px; column-gap: 20px; display: grid}","@(min-width: 640px)|.shelf{grid-template-columns: repeat(2, 1fr); font-size: 22px}"]);', solution: `<style>
  .shelf { display: grid; gap: 20px; font-size: 18px; }
  .shelf p { margin: 0; padding: 20px; background: #eaf3fd; color: #10304f; }
  @media (min-width: 640px) {
    .shelf { grid-template-columns: repeat(2, 1fr); font-size: 22px; }
  }
</style>
<div class="shelf">
  <p>Red</p>
  <p>Mint</p>
  <p>Sand</p>
  <p>Ink</p>
</div>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Maps\`, \`Birds\`, \`Songs\`, \`Games\`
- \`.shelf\` for everybody: grid, distance \`14px\`, letters \`16px\`
- from a width of \`900px\` on: 3 equal columns (\`repeat(3, 1fr)\`), letters \`21px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`shelf\`, chaar paragraph: \`Maps\`, \`Birds\`, \`Songs\`, \`Games\`
- \`.shelf\` sabke liye: grid, doori \`14px\`, akshar \`16px\`
- \`900px\` chaudai se: 3 barabar column (\`repeat(3, 1fr)\`), akshar \`21px\`` }, starter: `<style>

</style>
<div class="shelf">
  <p>Maps</p>
  <p>Birds</p>
  <p>Songs</p>
  <p>Games</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Maps",".shelf > p=Birds",".shelf > p=Songs",".shelf > p=Games","rule:.shelf{font-size: 16px; column-gap: 14px; display: grid}","@(min-width: 900px)|.shelf{grid-template-columns: repeat(3, 1fr); font-size: 21px}"]);', solution: `<style>
  .shelf { display: grid; gap: 14px; font-size: 16px; }
  .shelf p { margin: 0; padding: 20px; background: #0d3b3e; color: #e6f5f2; }
  @media (min-width: 900px) {
    .shelf { grid-template-columns: repeat(3, 1fr); font-size: 21px; }
  }
</style>
<div class="shelf">
  <p>Maps</p>
  <p>Birds</p>
  <p>Songs</p>
  <p>Games</p>
</div>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Tea\`, \`Rain\`, \`Boat\`, \`Moon\`
- \`.shelf\` for everybody: grid, distance \`18px\`, letters \`17px\`
- from a width of \`720px\` on: 2 equal columns (\`repeat(2, 1fr)\`), letters \`26px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`shelf\`, chaar paragraph: \`Tea\`, \`Rain\`, \`Boat\`, \`Moon\`
- \`.shelf\` sabke liye: grid, doori \`18px\`, akshar \`17px\`
- \`720px\` chaudai se: 2 barabar column (\`repeat(2, 1fr)\`), akshar \`26px\`` }, starter: `<style>

</style>
<div class="shelf">
  <p>Tea</p>
  <p>Rain</p>
  <p>Boat</p>
  <p>Moon</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Tea",".shelf > p=Rain",".shelf > p=Boat",".shelf > p=Moon","rule:.shelf{font-size: 17px; column-gap: 18px; display: grid}","@(min-width: 720px)|.shelf{grid-template-columns: repeat(2, 1fr); font-size: 26px}"]);', solution: `<style>
  .shelf { display: grid; gap: 18px; font-size: 17px; }
  .shelf p { margin: 0; padding: 20px; background: #2d132c; color: #ffe8f0; }
  @media (min-width: 720px) {
    .shelf { grid-template-columns: repeat(2, 1fr); font-size: 26px; }
  }
</style>
<div class="shelf">
  <p>Tea</p>
  <p>Rain</p>
  <p>Boat</p>
  <p>Moon</p>
</div>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Rooms\`, \`Food\`, \`Way\`, \`Price\`
- \`.shelf\` for everybody: grid, distance \`8px\`, letters \`15px\`
- from a width of \`1000px\` on: 4 equal columns (\`repeat(4, 1fr)\`), letters \`17px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`shelf\`, chaar paragraph: \`Rooms\`, \`Food\`, \`Way\`, \`Price\`
- \`.shelf\` sabke liye: grid, doori \`8px\`, akshar \`15px\`
- \`1000px\` chaudai se: 4 barabar column (\`repeat(4, 1fr)\`), akshar \`17px\`` }, starter: `<style>

</style>
<div class="shelf">
  <p>Rooms</p>
  <p>Food</p>
  <p>Way</p>
  <p>Price</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Rooms",".shelf > p=Food",".shelf > p=Way",".shelf > p=Price","rule:.shelf{font-size: 15px; column-gap: 8px; display: grid}","@(min-width: 1000px)|.shelf{grid-template-columns: repeat(4, 1fr); font-size: 17px}"]);', solution: `<style>
  .shelf { display: grid; gap: 8px; font-size: 15px; }
  .shelf p { margin: 0; padding: 20px; background: #12121d; color: #eceaf6; }
  @media (min-width: 1000px) {
    .shelf { grid-template-columns: repeat(4, 1fr); font-size: 17px; }
  }
</style>
<div class="shelf">
  <p>Rooms</p>
  <p>Food</p>
  <p>Way</p>
  <p>Price</p>
</div>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Ira\`, \`Omar\`, \`Asha\`, \`Kabir\`
- \`.shelf\` for everybody: grid, distance \`12px\`, letters \`18px\`
- from a width of \`680px\` on: 3 equal columns (\`repeat(3, 1fr)\`), letters \`20px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`shelf\`, chaar paragraph: \`Ira\`, \`Omar\`, \`Asha\`, \`Kabir\`
- \`.shelf\` sabke liye: grid, doori \`12px\`, akshar \`18px\`
- \`680px\` chaudai se: 3 barabar column (\`repeat(3, 1fr)\`), akshar \`20px\`` }, starter: `<style>

</style>
<div class="shelf">
  <p>Ira</p>
  <p>Omar</p>
  <p>Asha</p>
  <p>Kabir</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Ira",".shelf > p=Omar",".shelf > p=Asha",".shelf > p=Kabir","rule:.shelf{font-size: 18px; column-gap: 12px; display: grid}","@(min-width: 680px)|.shelf{grid-template-columns: repeat(3, 1fr); font-size: 20px}"]);', solution: `<style>
  .shelf { display: grid; gap: 12px; font-size: 18px; }
  .shelf p { margin: 0; padding: 20px; background: #f2f0e6; color: #26331d; }
  @media (min-width: 680px) {
    .shelf { grid-template-columns: repeat(3, 1fr); font-size: 20px; }
  }
</style>
<div class="shelf">
  <p>Ira</p>
  <p>Omar</p>
  <p>Asha</p>
  <p>Kabir</p>
</div>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Red\`, \`Mint\`, \`Sand\`, \`Ink\`
- \`.shelf\` for everybody: grid, distance \`24px\`, letters \`16px\`
- from a width of \`760px\` on: 2 equal columns (\`repeat(2, 1fr)\`), letters \`23px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`shelf\`, chaar paragraph: \`Red\`, \`Mint\`, \`Sand\`, \`Ink\`
- \`.shelf\` sabke liye: grid, doori \`24px\`, akshar \`16px\`
- \`760px\` chaudai se: 2 barabar column (\`repeat(2, 1fr)\`), akshar \`23px\`` }, starter: `<style>
  .shelf { display: gird; gap: 24px; font-size: 16px; }
  .shelf p { margin: 0; padding: 20px; background: #e6fbff; color: #08404a; }
  @screen min-width: 760px {
    .shelf { grid-template-columns: repeat(2, 1fr); font-size: 23px; }
  }
</style>
<div class="shelf">
  <p>Red</p>
  <p>Mint</p>
  <p>Sand</p>
  <p>Ink</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Red",".shelf > p=Mint",".shelf > p=Sand",".shelf > p=Ink","rule:.shelf{font-size: 16px; column-gap: 24px; display: grid}","@(min-width: 760px)|.shelf{grid-template-columns: repeat(2, 1fr); font-size: 23px}"]);', solution: `<style>
  .shelf { display: grid; gap: 24px; font-size: 16px; }
  .shelf p { margin: 0; padding: 20px; background: #e6fbff; color: #08404a; }
  @media (min-width: 760px) {
    .shelf { grid-template-columns: repeat(2, 1fr); font-size: 23px; }
  }
</style>
<div class="shelf">
  <p>Red</p>
  <p>Mint</p>
  <p>Sand</p>
  <p>Ink</p>
</div>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Maps\`, \`Birds\`, \`Songs\`, \`Games\`
- \`.shelf\` for everybody: grid, distance \`15px\`, letters \`17px\`
- from a width of \`840px\` on: 3 equal columns (\`repeat(3, 1fr)\`), letters \`19px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`shelf\`, chaar paragraph: \`Maps\`, \`Birds\`, \`Songs\`, \`Games\`
- \`.shelf\` sabke liye: grid, doori \`15px\`, akshar \`17px\`
- \`840px\` chaudai se: 3 barabar column (\`repeat(3, 1fr)\`), akshar \`19px\`` }, starter: `<style>
  .shelf { display: grid; gap: 15px; font-size: 17px; }
  .shelf p { margin: 0; padding: 20px; background: #e9f7f1; color: #0f3d33; }
  @media width: 840px {
    .shelf { grid-template-columns: repeat(1fr, 3); font-size: 19px; }
  }
</style>
<div class="shelf">
  <p>Maps</p>
  <p>Birds</p>
  <p>Songs</p>
  <p>Games</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Maps",".shelf > p=Birds",".shelf > p=Songs",".shelf > p=Games","rule:.shelf{font-size: 17px; column-gap: 15px; display: grid}","@(min-width: 840px)|.shelf{grid-template-columns: repeat(3, 1fr); font-size: 19px}"]);', solution: `<style>
  .shelf { display: grid; gap: 15px; font-size: 17px; }
  .shelf p { margin: 0; padding: 20px; background: #e9f7f1; color: #0f3d33; }
  @media (min-width: 840px) {
    .shelf { grid-template-columns: repeat(3, 1fr); font-size: 19px; }
  }
</style>
<div class="shelf">
  <p>Maps</p>
  <p>Birds</p>
  <p>Songs</p>
  <p>Games</p>
</div>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Tea\`, \`Rain\`, \`Boat\`, \`Moon\`
- \`.shelf\` for everybody: grid, distance \`10px\`, letters \`19px\`
- from a width of \`620px\` on: 2 equal columns (\`repeat(2, 1fr)\`), letters \`25px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`shelf\`, chaar paragraph: \`Tea\`, \`Rain\`, \`Boat\`, \`Moon\`
- \`.shelf\` sabke liye: grid, doori \`10px\`, akshar \`19px\`
- \`620px\` chaudai se: 2 barabar column (\`repeat(2, 1fr)\`), akshar \`25px\`` }, starter: `<style>
  .shelf { display: gird; gap: 10px; font-size: 19px; }
  .shelf p { margin: 0; padding: 20px; background: #231815; color: #f8e9d8; }
  @screen (min-width: 620px) {
    .shelf { grid-template-columns: repeat(1fr, 2); font-size: 25px; }
  }
</style>
<div class="shelf">
  <p>Tea</p>
  <p>Rain</p>
  <p>Boat</p>
  <p>Moon</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Tea",".shelf > p=Rain",".shelf > p=Boat",".shelf > p=Moon","rule:.shelf{font-size: 19px; column-gap: 10px; display: grid}","@(min-width: 620px)|.shelf{grid-template-columns: repeat(2, 1fr); font-size: 25px}"]);', solution: `<style>
  .shelf { display: grid; gap: 10px; font-size: 19px; }
  .shelf p { margin: 0; padding: 20px; background: #231815; color: #f8e9d8; }
  @media (min-width: 620px) {
    .shelf { grid-template-columns: repeat(2, 1fr); font-size: 25px; }
  }
</style>
<div class="shelf">
  <p>Tea</p>
  <p>Rain</p>
  <p>Boat</p>
  <p>Moon</p>
</div>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Rooms\`, \`Food\`, \`Way\`, \`Price\`
- \`.shelf\` for everybody: grid, distance \`20px\`, letters \`16px\`
- from a width of \`960px\` on: 4 equal columns (\`repeat(4, 1fr)\`), letters \`20px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`shelf\`, chaar paragraph: \`Rooms\`, \`Food\`, \`Way\`, \`Price\`
- \`.shelf\` sabke liye: grid, doori \`20px\`, akshar \`16px\`
- \`960px\` chaudai se: 4 barabar column (\`repeat(4, 1fr)\`), akshar \`20px\`` }, starter: `<style>
  .shelf { display: grid; gap: 20px; font-size: 16px; }
  .shelf p { margin: 0; padding: 20px; background: #fafafa; color: #111111; }
  @screen width: 960px {
    .shelf { grid-template-columns: repeat(4, 1fr); font-size: 20px; }
  }
</style>
<div class="shelf">
  <p>Rooms</p>
  <p>Food</p>
  <p>Way</p>
  <p>Price</p>
</div>`, test: 'return ck([".shelf > p*4",".shelf > p=Rooms",".shelf > p=Food",".shelf > p=Way",".shelf > p=Price","rule:.shelf{font-size: 16px; column-gap: 20px; display: grid}","@(min-width: 960px)|.shelf{grid-template-columns: repeat(4, 1fr); font-size: 20px}"]);', solution: `<style>
  .shelf { display: grid; gap: 20px; font-size: 16px; }
  .shelf p { margin: 0; padding: 20px; background: #fafafa; color: #111111; }
  @media (min-width: 960px) {
    .shelf { grid-template-columns: repeat(4, 1fr); font-size: 20px; }
  }
</style>
<div class="shelf">
  <p>Rooms</p>
  <p>Food</p>
  <p>Way</p>
  <p>Price</p>
</div>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Ira\`, \`Omar\`, \`Asha\`, \`Kabir\`
- \`.shelf\` for everybody: grid, distance \`22px\`, letters \`15px\`
- from a width of \`740px\` on: 3 equal columns (\`repeat(3, 1fr)\`), letters \`18px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`shelf\`, chaar paragraph: \`Ira\`, \`Omar\`, \`Asha\`, \`Kabir\`
- \`.shelf\` sabke liye: grid, doori \`22px\`, akshar \`15px\`
- \`740px\` chaudai se: 3 barabar column (\`repeat(3, 1fr)\`), akshar \`18px\`` }, starter: '', test: 'return ck([".shelf > p*4",".shelf > p=Ira",".shelf > p=Omar",".shelf > p=Asha",".shelf > p=Kabir","rule:.shelf{font-size: 15px; column-gap: 22px; display: grid}","@(min-width: 740px)|.shelf{grid-template-columns: repeat(3, 1fr); font-size: 18px}"]);', solution: `<style>
  .shelf { display: grid; gap: 22px; font-size: 15px; }
  .shelf p { margin: 0; padding: 20px; background: #ffeff4; color: #551631; }
  @media (min-width: 740px) {
    .shelf { grid-template-columns: repeat(3, 1fr); font-size: 18px; }
  }
</style>
<div class="shelf">
  <p>Ira</p>
  <p>Omar</p>
  <p>Asha</p>
  <p>Kabir</p>
</div>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Red\`, \`Mint\`, \`Sand\`, \`Ink\`
- \`.shelf\` for everybody: grid, distance \`16px\`, letters \`18px\`
- from a width of \`800px\` on: 2 equal columns (\`repeat(2, 1fr)\`), letters \`28px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`shelf\`, chaar paragraph: \`Red\`, \`Mint\`, \`Sand\`, \`Ink\`
- \`.shelf\` sabke liye: grid, doori \`16px\`, akshar \`18px\`
- \`800px\` chaudai se: 2 barabar column (\`repeat(2, 1fr)\`), akshar \`28px\`` }, starter: '', test: 'return ck([".shelf > p*4",".shelf > p=Red",".shelf > p=Mint",".shelf > p=Sand",".shelf > p=Ink","rule:.shelf{font-size: 18px; column-gap: 16px; display: grid}","@(min-width: 800px)|.shelf{grid-template-columns: repeat(2, 1fr); font-size: 28px}"]);', solution: `<style>
  .shelf { display: grid; gap: 16px; font-size: 18px; }
  .shelf p { margin: 0; padding: 20px; background: #eef1f4; color: #1e2a35; }
  @media (min-width: 800px) {
    .shelf { grid-template-columns: repeat(2, 1fr); font-size: 28px; }
  }
</style>
<div class="shelf">
  <p>Red</p>
  <p>Mint</p>
  <p>Sand</p>
  <p>Ink</p>
</div>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Maps\`, \`Birds\`, \`Songs\`, \`Games\`
- \`.shelf\` for everybody: grid, distance \`9px\`, letters \`17px\`
- from a width of \`660px\` on: 3 equal columns (\`repeat(3, 1fr)\`), letters \`21px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`shelf\`, chaar paragraph: \`Maps\`, \`Birds\`, \`Songs\`, \`Games\`
- \`.shelf\` sabke liye: grid, doori \`9px\`, akshar \`17px\`
- \`660px\` chaudai se: 3 barabar column (\`repeat(3, 1fr)\`), akshar \`21px\`` }, starter: '', test: 'return ck([".shelf > p*4",".shelf > p=Maps",".shelf > p=Birds",".shelf > p=Songs",".shelf > p=Games","rule:.shelf{font-size: 17px; column-gap: 9px; display: grid}","@(min-width: 660px)|.shelf{grid-template-columns: repeat(3, 1fr); font-size: 21px}"]);', solution: `<style>
  .shelf { display: grid; gap: 9px; font-size: 17px; }
  .shelf p { margin: 0; padding: 20px; background: #3a0f0f; color: #ffe9d6; }
  @media (min-width: 660px) {
    .shelf { grid-template-columns: repeat(3, 1fr); font-size: 21px; }
  }
</style>
<div class="shelf">
  <p>Maps</p>
  <p>Birds</p>
  <p>Songs</p>
  <p>Games</p>
</div>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`shelf\` and four paragraphs: \`Tea\`, \`Rain\`, \`Boat\`, \`Moon\`
- \`.shelf\` for everybody: grid, distance \`12px\`, letters \`16px\`
- from a width of \`1100px\` on: 5 equal columns (\`repeat(5, 1fr)\`), letters \`18px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`shelf\`, chaar paragraph: \`Tea\`, \`Rain\`, \`Boat\`, \`Moon\`
- \`.shelf\` sabke liye: grid, doori \`12px\`, akshar \`16px\`
- \`1100px\` chaudai se: 5 barabar column (\`repeat(5, 1fr)\`), akshar \`18px\`` }, starter: '', test: 'return ck([".shelf > p*4",".shelf > p=Tea",".shelf > p=Rain",".shelf > p=Boat",".shelf > p=Moon","rule:.shelf{font-size: 16px; column-gap: 12px; display: grid}","@(min-width: 1100px)|.shelf{grid-template-columns: repeat(5, 1fr); font-size: 18px}"]);', solution: `<style>
  .shelf { display: grid; gap: 12px; font-size: 16px; }
  .shelf p { margin: 0; padding: 20px; background: #1b2a49; color: #f5efe0; }
  @media (min-width: 1100px) {
    .shelf { grid-template-columns: repeat(5, 1fr); font-size: 18px; }
  }
</style>
<div class="shelf">
  <p>Tea</p>
  <p>Rain</p>
  <p>Boat</p>
  <p>Moon</p>
</div>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** On the phone my four things (`Rooms`, `Food`, `Way`, `Price`, each a `p` in a `div` with the class `shelf`) stand below each other: grid, distance `13px`, letters `20px`. When the screen is at least `780px` wide, I want `repeat(2, 1fr)` and letters of `27px`.', hi: '**Message (Omar, aakhri minute par):** Phone par meri chaar cheezein (`Rooms`, `Food`, `Way`, `Price`, har ek `p`, `div` mein, class `shelf`) ek ke neeche ek: grid, doori `13px`, akshar `20px`. Screen kam se kam `780px` chaudi ho to `repeat(2, 1fr)` aur akshar `27px`.' }, starter: '', test: 'return ck([".shelf > p*4",".shelf > p=Rooms",".shelf > p=Food",".shelf > p=Way",".shelf > p=Price","rule:.shelf{font-size: 20px; column-gap: 13px; display: grid}","@(min-width: 780px)|.shelf{grid-template-columns: repeat(2, 1fr); font-size: 27px}"]);', solution: `<style>
  .shelf { display: grid; gap: 13px; font-size: 20px; }
  .shelf p { margin: 0; padding: 20px; background: #ffe3d3; color: #40203b; }
  @media (min-width: 780px) {
    .shelf { grid-template-columns: repeat(2, 1fr); font-size: 27px; }
  }
</style>
<div class="shelf">
  <p>Rooms</p>
  <p>Food</p>
  <p>Way</p>
  <p>Price</p>
</div>` } },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** On the phone my four things (`Ira`, `Omar`, `Asha`, `Kabir`, each a `p` in a `div` with the class `shelf`) stand below each other: grid, distance `11px`, letters `15px`. When the screen is at least `700px` wide, I want `repeat(4, 1fr)` and letters of `16px`.', hi: '**Message (chaalis bachchon wali teacher):** Phone par meri chaar cheezein (`Ira`, `Omar`, `Asha`, `Kabir`, har ek `p`, `div` mein, class `shelf`) ek ke neeche ek: grid, doori `11px`, akshar `15px`. Screen kam se kam `700px` chaudi ho to `repeat(4, 1fr)` aur akshar `16px`.' }, starter: '', test: 'return ck([".shelf > p*4",".shelf > p=Ira",".shelf > p=Omar",".shelf > p=Asha",".shelf > p=Kabir","rule:.shelf{font-size: 15px; column-gap: 11px; display: grid}","@(min-width: 700px)|.shelf{grid-template-columns: repeat(4, 1fr); font-size: 16px}"]);', solution: `<style>
  .shelf { display: grid; gap: 11px; font-size: 15px; }
  .shelf p { margin: 0; padding: 20px; background: #dff5d8; color: #1f3d1a; }
  @media (min-width: 700px) {
    .shelf { grid-template-columns: repeat(4, 1fr); font-size: 16px; }
  }
</style>
<div class="shelf">
  <p>Ira</p>
  <p>Omar</p>
  <p>Asha</p>
  <p>Kabir</p>
</div>` } },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** On the phone my four things (`Red`, `Mint`, `Sand`, `Ink`, each a `p` in a `div` with the class `shelf`) stand below each other: grid, distance `25px`, letters `18px`. When the screen is at least `880px` wide, I want `repeat(3, 1fr)` and letters of `22px`.', hi: '**Message (Asha, jo bread banati hai):** Phone par meri chaar cheezein (`Red`, `Mint`, `Sand`, `Ink`, har ek `p`, `div` mein, class `shelf`) ek ke neeche ek: grid, doori `25px`, akshar `18px`. Screen kam se kam `880px` chaudi ho to `repeat(3, 1fr)` aur akshar `22px`.' }, starter: '', test: 'return ck([".shelf > p*4",".shelf > p=Red",".shelf > p=Mint",".shelf > p=Sand",".shelf > p=Ink","rule:.shelf{font-size: 18px; column-gap: 25px; display: grid}","@(min-width: 880px)|.shelf{grid-template-columns: repeat(3, 1fr); font-size: 22px}"]);', solution: `<style>
  .shelf { display: grid; gap: 25px; font-size: 18px; }
  .shelf p { margin: 0; padding: 20px; background: #f4effe; color: #2f1b5c; }
  @media (min-width: 880px) {
    .shelf { grid-template-columns: repeat(3, 1fr); font-size: 22px; }
  }
</style>
<div class="shelf">
  <p>Red</p>
  <p>Mint</p>
  <p>Sand</p>
  <p>Ink</p>
</div>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** On the phone my four things (`Maps`, `Birds`, `Songs`, `Games`, each a `p` in a `div` with the class `shelf`) stand below each other: grid, distance `14px`, letters `16px`. When the screen is at least `1200px` wide, I want `repeat(6, 1fr)` and letters of `20px`.', hi: '**Message (museum wale Mr Bose):** Phone par meri chaar cheezein (`Maps`, `Birds`, `Songs`, `Games`, har ek `p`, `div` mein, class `shelf`) ek ke neeche ek: grid, doori `14px`, akshar `16px`. Screen kam se kam `1200px` chaudi ho to `repeat(6, 1fr)` aur akshar `20px`.' }, starter: '', test: 'return ck([".shelf > p*4",".shelf > p=Maps",".shelf > p=Birds",".shelf > p=Songs",".shelf > p=Games","rule:.shelf{font-size: 16px; column-gap: 14px; display: grid}","@(min-width: 1200px)|.shelf{grid-template-columns: repeat(6, 1fr); font-size: 20px}"]);', solution: `<style>
  .shelf { display: grid; gap: 14px; font-size: 16px; }
  .shelf p { margin: 0; padding: 20px; background: #102a43; color: #d9e8f5; }
  @media (min-width: 1200px) {
    .shelf { grid-template-columns: repeat(6, 1fr); font-size: 20px; }
  }
</style>
<div class="shelf">
  <p>Maps</p>
  <p>Birds</p>
  <p>Songs</p>
  <p>Games</p>
</div>` } },
  ],
};
