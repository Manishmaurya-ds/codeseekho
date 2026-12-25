export default {
  id: 'master-flex',
  title: { en: 'Master: Flex', hi: 'Master: Flex' },
  blocks: [
    { en: `One skill, twenty times: **Flex**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`flex-direction\` chooses row or column, \`justify-content\` moves things along it, \`align-items\` moves them across, \`gap\` is the distance.`, hi: `Ek skill, bees baar: **Flex**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`flex-direction\` row ya column, \`justify-content\` uske saath khiskata hai, \`align-items\` uske aar-paar, \`gap\` doori.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .line { display: flex; justify-content: center; align-items: center; gap: 10px; height: 150px; }
</style>
<div class="line"><b>One</b><b>Two</b></div>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`line\`, in it \`Tea\`, \`Rain\`, \`Book\`, each in a \`b\`
- flex, direction \`row\`, along it \`center\`, across it \`center\`, distance \`12px\`
- the box: height \`260px\`, ground \`#12121d\`; the \`b\`: padding \`12px 18px\`, ground \`#12866a\`, letters \`white\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`line\`, andar \`Tea\`, \`Rain\`, \`Book\`, har ek \`b\` mein
- flex, direction \`row\`, uske saath \`center\`, aar-paar \`center\`, doori \`12px\`
- box: height \`260px\`, zameen \`#12121d\`; \`b\`: padding \`12px 18px\`, zameen \`#12866a\`, akshar \`white\`` }, starter: `<style>
  .line {
    ___;
    ___: row;
    justify-content: ___;
    align-items: ___;
    gap: 12px;
    height: 260px;
    background: #12121d;
  }
  .line b { padding: 12px 18px; background: #12866a; color: white; }
</style>
<div class="line">
  <b>Tea</b>
  <b>Rain</b>
  <b>Book</b>
</div>`, test: 'return ck([".line > b*3",".line > b=Tea",".line > b=Rain",".line > b=Book",".line{display: flex; flex-direction: row; justify-content: center; align-items: center; row-gap: 12px; height: 260px; background-color: #12121d}",".line b{background-color: #12866a; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 12px;
    height: 260px;
    background: #12121d;
  }
  .line b { padding: 12px 18px; background: #12866a; color: white; }
</style>
<div class="line">
  <b>Tea</b>
  <b>Rain</b>
  <b>Book</b>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`line\`, in it \`Mon\`, \`Tue\`, \`Wed\`, each in a \`b\`
- flex, direction \`row\`, along it \`space-between\`, across it \`flex-start\`, distance \`0px\`
- the box: height \`260px\`, ground \`#2d132c\`; the \`b\`: padding \`12px 18px\`, ground \`#3d617d\`, letters \`white\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`line\`, andar \`Mon\`, \`Tue\`, \`Wed\`, har ek \`b\` mein
- flex, direction \`row\`, uske saath \`space-between\`, aar-paar \`flex-start\`, doori \`0px\`
- box: height \`260px\`, zameen \`#2d132c\`; \`b\`: padding \`12px 18px\`, zameen \`#3d617d\`, akshar \`white\`` }, starter: `<style>
  .line {
    ___;
    ___: row;
    justify-content: ___;
    align-items: ___;
    gap: 0px;
    height: 260px;
    background: #2d132c;
  }
  .line b { padding: 12px 18px; background: #3d617d; color: white; }
</style>
<div class="line">
  <b>Mon</b>
  <b>Tue</b>
  <b>Wed</b>
</div>`, test: 'return ck([".line > b*3",".line > b=Mon",".line > b=Tue",".line > b=Wed",".line{display: flex; flex-direction: row; justify-content: space-between; align-items: flex-start; row-gap: 0px; height: 260px; background-color: #2d132c}",".line b{background-color: #3d617d; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0px;
    height: 260px;
    background: #2d132c;
  }
  .line b { padding: 12px 18px; background: #3d617d; color: white; }
</style>
<div class="line">
  <b>Mon</b>
  <b>Tue</b>
  <b>Wed</b>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`line\`, in it \`Top\`, \`Middle\`, \`Foot\`, each in a \`b\`
- flex, direction \`column\`, along it \`space-between\`, across it \`stretch\`, distance \`0px\`
- the box: height \`260px\`, ground \`#0d3b3e\`; the \`b\`: padding \`12px 18px\`, ground \`#2f8f2f\`, letters \`white\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`line\`, andar \`Top\`, \`Middle\`, \`Foot\`, har ek \`b\` mein
- flex, direction \`column\`, uske saath \`space-between\`, aar-paar \`stretch\`, doori \`0px\`
- box: height \`260px\`, zameen \`#0d3b3e\`; \`b\`: padding \`12px 18px\`, zameen \`#2f8f2f\`, akshar \`white\`` }, starter: `<style>
  .line {
    ___;
    ___: column;
    justify-content: ___;
    align-items: ___;
    gap: 0px;
    height: 260px;
    background: #0d3b3e;
  }
  .line b { padding: 12px 18px; background: #2f8f2f; color: white; }
</style>
<div class="line">
  <b>Top</b>
  <b>Middle</b>
  <b>Foot</b>
</div>`, test: 'return ck([".line > b*3",".line > b=Top",".line > b=Middle",".line > b=Foot",".line{display: flex; flex-direction: column; justify-content: space-between; align-items: stretch; row-gap: 0px; height: 260px; background-color: #0d3b3e}",".line b{background-color: #2f8f2f; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: stretch;
    gap: 0px;
    height: 260px;
    background: #0d3b3e;
  }
  .line b { padding: 12px 18px; background: #2f8f2f; color: white; }
</style>
<div class="line">
  <b>Top</b>
  <b>Middle</b>
  <b>Foot</b>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`line\`, in it \`A\`, \`B\`, \`C\`, each in a \`b\`
- flex, direction \`row\`, along it \`flex-end\`, across it \`flex-end\`, distance \`8px\`
- the box: height \`260px\`, ground \`#eaf3fd\`; the \`b\`: padding \`12px 18px\`, ground \`#7044e0\`, letters \`white\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`line\`, andar \`A\`, \`B\`, \`C\`, har ek \`b\` mein
- flex, direction \`row\`, uske saath \`flex-end\`, aar-paar \`flex-end\`, doori \`8px\`
- box: height \`260px\`, zameen \`#eaf3fd\`; \`b\`: padding \`12px 18px\`, zameen \`#7044e0\`, akshar \`white\`` }, starter: `<style>
  .line {
    ___;
    ___: row;
    justify-content: ___;
    align-items: ___;
    gap: 8px;
    height: 260px;
    background: #eaf3fd;
  }
  .line b { padding: 12px 18px; background: #7044e0; color: white; }
</style>
<div class="line">
  <b>A</b>
  <b>B</b>
  <b>C</b>
</div>`, test: 'return ck([".line > b*3",".line > b=A",".line > b=B",".line > b=C",".line{display: flex; flex-direction: row; justify-content: flex-end; align-items: flex-end; row-gap: 8px; height: 260px; background-color: #eaf3fd}",".line b{background-color: #7044e0; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    align-items: flex-end;
    gap: 8px;
    height: 260px;
    background: #eaf3fd;
  }
  .line b { padding: 12px 18px; background: #7044e0; color: white; }
</style>
<div class="line">
  <b>A</b>
  <b>B</b>
  <b>C</b>
</div>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`line\`, in it \`Hop\`, \`Skip\`, \`Jump\`, each in a \`b\`
- flex, direction \`row\`, along it \`space-around\`, across it \`center\`, distance \`0px\`
- the box: height \`260px\`, ground \`#fdf6b2\`; the \`b\`: padding \`12px 18px\`, ground \`#7a6a00\`, letters \`white\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`line\`, andar \`Hop\`, \`Skip\`, \`Jump\`, har ek \`b\` mein
- flex, direction \`row\`, uske saath \`space-around\`, aar-paar \`center\`, doori \`0px\`
- box: height \`260px\`, zameen \`#fdf6b2\`; \`b\`: padding \`12px 18px\`, zameen \`#7a6a00\`, akshar \`white\`` }, starter: `<style>

</style>
<div class="line">
  <b>Hop</b>
  <b>Skip</b>
  <b>Jump</b>
</div>`, test: 'return ck([".line > b*3",".line > b=Hop",".line > b=Skip",".line > b=Jump",".line{display: flex; flex-direction: row; justify-content: space-around; align-items: center; row-gap: 0px; height: 260px; background-color: #fdf6b2}",".line b{background-color: #7a6a00; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    align-items: center;
    gap: 0px;
    height: 260px;
    background: #fdf6b2;
  }
  .line b { padding: 12px 18px; background: #7a6a00; color: white; }
</style>
<div class="line">
  <b>Hop</b>
  <b>Skip</b>
  <b>Jump</b>
</div>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`line\`, in it \`Yes\`, \`No\`, each in a \`b\`
- flex, direction \`column\`, along it \`center\`, across it \`center\`, distance \`20px\`
- the box: height \`260px\`, ground \`#fff0ec\`; the \`b\`: padding \`12px 18px\`, ground \`#1d6fd1\`, letters \`white\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`line\`, andar \`Yes\`, \`No\`, har ek \`b\` mein
- flex, direction \`column\`, uske saath \`center\`, aar-paar \`center\`, doori \`20px\`
- box: height \`260px\`, zameen \`#fff0ec\`; \`b\`: padding \`12px 18px\`, zameen \`#1d6fd1\`, akshar \`white\`` }, starter: `<style>

</style>
<div class="line">
  <b>Yes</b>
  <b>No</b>
</div>`, test: 'return ck([".line > b*2",".line > b=Yes",".line > b=No",".line{display: flex; flex-direction: column; justify-content: center; align-items: center; row-gap: 20px; height: 260px; background-color: #fff0ec}",".line b{background-color: #1d6fd1; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    height: 260px;
    background: #fff0ec;
  }
  .line b { padding: 12px 18px; background: #1d6fd1; color: white; }
</style>
<div class="line">
  <b>Yes</b>
  <b>No</b>
</div>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`line\`, in it \`One\`, \`Two\`, \`Three\`, each in a \`b\`
- flex, direction \`row-reverse\`, along it \`flex-start\`, across it \`center\`, distance \`10px\`
- the box: height \`260px\`, ground \`#fff7e0\`; the \`b\`: padding \`12px 18px\`, ground \`#5c7f2e\`, letters \`white\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`line\`, andar \`One\`, \`Two\`, \`Three\`, har ek \`b\` mein
- flex, direction \`row-reverse\`, uske saath \`flex-start\`, aar-paar \`center\`, doori \`10px\`
- box: height \`260px\`, zameen \`#fff7e0\`; \`b\`: padding \`12px 18px\`, zameen \`#5c7f2e\`, akshar \`white\`` }, starter: `<style>

</style>
<div class="line">
  <b>One</b>
  <b>Two</b>
  <b>Three</b>
</div>`, test: 'return ck([".line > b*3",".line > b=One",".line > b=Two",".line > b=Three",".line{display: flex; flex-direction: row-reverse; justify-content: flex-start; align-items: center; row-gap: 10px; height: 260px; background-color: #fff7e0}",".line b{background-color: #5c7f2e; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row-reverse;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
    height: 260px;
    background: #fff7e0;
  }
  .line b { padding: 12px 18px; background: #5c7f2e; color: white; }
</style>
<div class="line">
  <b>One</b>
  <b>Two</b>
  <b>Three</b>
</div>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`line\`, in it \`Salt\`, \`Oil\`, \`Acid\`, each in a \`b\`
- flex, direction \`row\`, along it \`space-evenly\`, across it \`flex-end\`, distance \`0px\`
- the box: height \`260px\`, ground \`#102a43\`; the \`b\`: padding \`12px 18px\`, ground \`#c1121f\`, letters \`white\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`line\`, andar \`Salt\`, \`Oil\`, \`Acid\`, har ek \`b\` mein
- flex, direction \`row\`, uske saath \`space-evenly\`, aar-paar \`flex-end\`, doori \`0px\`
- box: height \`260px\`, zameen \`#102a43\`; \`b\`: padding \`12px 18px\`, zameen \`#c1121f\`, akshar \`white\`` }, starter: `<style>

</style>
<div class="line">
  <b>Salt</b>
  <b>Oil</b>
  <b>Acid</b>
</div>`, test: 'return ck([".line > b*3",".line > b=Salt",".line > b=Oil",".line > b=Acid",".line{display: flex; flex-direction: row; justify-content: space-evenly; align-items: flex-end; row-gap: 0px; height: 260px; background-color: #102a43}",".line b{background-color: #c1121f; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    align-items: flex-end;
    gap: 0px;
    height: 260px;
    background: #102a43;
  }
  .line b { padding: 12px 18px; background: #c1121f; color: white; }
</style>
<div class="line">
  <b>Salt</b>
  <b>Oil</b>
  <b>Acid</b>
</div>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`line\`, in it \`Red\`, \`Green\`, \`Blue\`, each in a \`b\`
- flex, direction \`column\`, along it \`flex-start\`, across it \`flex-end\`, distance \`6px\`
- the box: height \`260px\`, ground \`#f4effe\`; the \`b\`: padding \`12px 18px\`, ground \`#d02f66\`, letters \`white\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`line\`, andar \`Red\`, \`Green\`, \`Blue\`, har ek \`b\` mein
- flex, direction \`column\`, uske saath \`flex-start\`, aar-paar \`flex-end\`, doori \`6px\`
- box: height \`260px\`, zameen \`#f4effe\`; \`b\`: padding \`12px 18px\`, zameen \`#d02f66\`, akshar \`white\`` }, starter: `<style>
  .line {
    display: flex;
    direction: column;
    justify-items: flex-start;
    align-content: flex-end;
    gap: 6px;
    height: 260px;
    background: #f4effe;
  }
  .line b { padding: 12px 18px; background: #d02f66; color: white; }
</style>
<div class="line">
  <b>Red</b>
  <b>Green</b>
  <b>Blue</b>
</div>`, test: 'return ck([".line > b*3",".line > b=Red",".line > b=Green",".line > b=Blue",".line{display: flex; flex-direction: column; justify-content: flex-start; align-items: flex-end; row-gap: 6px; height: 260px; background-color: #f4effe}",".line b{background-color: #d02f66; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-end;
    gap: 6px;
    height: 260px;
    background: #f4effe;
  }
  .line b { padding: 12px 18px; background: #d02f66; color: white; }
</style>
<div class="line">
  <b>Red</b>
  <b>Green</b>
  <b>Blue</b>
</div>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`line\`, in it \`Left\`, \`Right\`, each in a \`b\`
- flex, direction \`row\`, along it \`space-between\`, across it \`center\`, distance \`0px\`
- the box: height \`260px\`, ground \`#dff5d8\`; the \`b\`: padding \`12px 18px\`, ground \`#a02f7a\`, letters \`white\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`line\`, andar \`Left\`, \`Right\`, har ek \`b\` mein
- flex, direction \`row\`, uske saath \`space-between\`, aar-paar \`center\`, doori \`0px\`
- box: height \`260px\`, zameen \`#dff5d8\`; \`b\`: padding \`12px 18px\`, zameen \`#a02f7a\`, akshar \`white\`` }, starter: `<style>
  .lines {
    display: flex;
    flex-direction: row;
    justify-items: space-between;
    align-content: center;
    gap: 0px;
    height: 260px;
    background: #dff5d8;
  }
  .line b { padding: 12px 18px; background: #a02f7a; color: white; }
</style>
<div class="line">
  <b>Left</b>
  <b>Right</b>
</div>`, test: 'return ck([".line > b*2",".line > b=Left",".line > b=Right",".line{display: flex; flex-direction: row; justify-content: space-between; align-items: center; row-gap: 0px; height: 260px; background-color: #dff5d8}",".line b{background-color: #a02f7a; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 0px;
    height: 260px;
    background: #dff5d8;
  }
  .line b { padding: 12px 18px; background: #a02f7a; color: white; }
</style>
<div class="line">
  <b>Left</b>
  <b>Right</b>
</div>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`line\`, in it \`Ink\`, \`Paper\`, \`Glue\`, each in a \`b\`
- flex, direction \`row\`, along it \`center\`, across it \`stretch\`, distance \`16px\`
- the box: height \`260px\`, ground \`#ffe3d3\`; the \`b\`: padding \`12px 18px\`, ground \`#b77900\`, letters \`white\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`line\`, andar \`Ink\`, \`Paper\`, \`Glue\`, har ek \`b\` mein
- flex, direction \`row\`, uske saath \`center\`, aar-paar \`stretch\`, doori \`16px\`
- box: height \`260px\`, zameen \`#ffe3d3\`; \`b\`: padding \`12px 18px\`, zameen \`#b77900\`, akshar \`white\`` }, starter: `<style>
  .lines {
    display: block;
    flex-direction: row;
    justify-items: center;
    align-items: stretch;
    gap: 16px;
    height: 260px;
    background: #ffe3d3;
  }
  .line b { padding: 12px 18px; background: #b77900; color: white; }
</style>
<div class="line">
  <b>Ink</b>
  <b>Paper</b>
  <b>Glue</b>
</div>`, test: 'return ck([".line > b*3",".line > b=Ink",".line > b=Paper",".line > b=Glue",".line{display: flex; flex-direction: row; justify-content: center; align-items: stretch; row-gap: 16px; height: 260px; background-color: #ffe3d3}",".line b{background-color: #b77900; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: stretch;
    gap: 16px;
    height: 260px;
    background: #ffe3d3;
  }
  .line b { padding: 12px 18px; background: #b77900; color: white; }
</style>
<div class="line">
  <b>Ink</b>
  <b>Paper</b>
  <b>Glue</b>
</div>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`line\`, in it \`Up\`, \`Down\`, each in a \`b\`
- flex, direction \`column\`, along it \`flex-end\`, across it \`flex-start\`, distance \`14px\`
- the box: height \`260px\`, ground \`#1b2a49\`; the \`b\`: padding \`12px 18px\`, ground \`#e2512f\`, letters \`white\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`line\`, andar \`Up\`, \`Down\`, har ek \`b\` mein
- flex, direction \`column\`, uske saath \`flex-end\`, aar-paar \`flex-start\`, doori \`14px\`
- box: height \`260px\`, zameen \`#1b2a49\`; \`b\`: padding \`12px 18px\`, zameen \`#e2512f\`, akshar \`white\`` }, starter: `<style>
  .lines {
    display: flex;
    flex-direction: column;
    justify-items: flex-end;
    align-content: flex-start;
    gap: 14px;
    height: 260px;
    background: #1b2a49;
  }
  .line b { padding: 12px 18px; background: #e2512f; color: white; }
</style>
<div class="line">
  <b>Up</b>
  <b>Down</b>
</div>`, test: 'return ck([".line > b*2",".line > b=Up",".line > b=Down",".line{display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; row-gap: 14px; height: 260px; background-color: #1b2a49}",".line b{background-color: #e2512f; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    gap: 14px;
    height: 260px;
    background: #1b2a49;
  }
  .line b { padding: 12px 18px; background: #e2512f; color: white; }
</style>
<div class="line">
  <b>Up</b>
  <b>Down</b>
</div>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`line\`, in it \`Bus\`, \`Train\`, \`Boat\`, each in a \`b\`
- flex, direction \`column-reverse\`, along it \`flex-start\`, across it \`center\`, distance \`9px\`
- the box: height \`260px\`, ground \`#3a0f0f\`; the \`b\`: padding \`12px 18px\`, ground \`#007c91\`, letters \`white\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`line\`, andar \`Bus\`, \`Train\`, \`Boat\`, har ek \`b\` mein
- flex, direction \`column-reverse\`, uske saath \`flex-start\`, aar-paar \`center\`, doori \`9px\`
- box: height \`260px\`, zameen \`#3a0f0f\`; \`b\`: padding \`12px 18px\`, zameen \`#007c91\`, akshar \`white\`` }, starter: '', test: 'return ck([".line > b*3",".line > b=Bus",".line > b=Train",".line > b=Boat",".line{display: flex; flex-direction: column-reverse; justify-content: flex-start; align-items: center; row-gap: 9px; height: 260px; background-color: #3a0f0f}",".line b{background-color: #007c91; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-start;
    align-items: center;
    gap: 9px;
    height: 260px;
    background: #3a0f0f;
  }
  .line b { padding: 12px 18px; background: #007c91; color: white; }
</style>
<div class="line">
  <b>Bus</b>
  <b>Train</b>
  <b>Boat</b>
</div>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`line\`, in it \`Sun\`, \`Moon\`, each in a \`b\`
- flex, direction \`row\`, along it \`space-evenly\`, across it \`flex-start\`, distance \`0px\`
- the box: height \`260px\`, ground \`#eef1f4\`; the \`b\`: padding \`12px 18px\`, ground \`#12866a\`, letters \`white\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`line\`, andar \`Sun\`, \`Moon\`, har ek \`b\` mein
- flex, direction \`row\`, uske saath \`space-evenly\`, aar-paar \`flex-start\`, doori \`0px\`
- box: height \`260px\`, zameen \`#eef1f4\`; \`b\`: padding \`12px 18px\`, zameen \`#12866a\`, akshar \`white\`` }, starter: '', test: 'return ck([".line > b*2",".line > b=Sun",".line > b=Moon",".line{display: flex; flex-direction: row; justify-content: space-evenly; align-items: flex-start; row-gap: 0px; height: 260px; background-color: #eef1f4}",".line b{background-color: #12866a; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    align-items: flex-start;
    gap: 0px;
    height: 260px;
    background: #eef1f4;
  }
  .line b { padding: 12px 18px; background: #12866a; color: white; }
</style>
<div class="line">
  <b>Sun</b>
  <b>Moon</b>
</div>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`line\`, in it \`Do\`, \`Re\`, \`Mi\`, each in a \`b\`
- flex, direction \`row\`, along it \`flex-end\`, across it \`center\`, distance \`18px\`
- the box: height \`260px\`, ground \`#ffeff4\`; the \`b\`: padding \`12px 18px\`, ground \`#3d617d\`, letters \`white\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`line\`, andar \`Do\`, \`Re\`, \`Mi\`, har ek \`b\` mein
- flex, direction \`row\`, uske saath \`flex-end\`, aar-paar \`center\`, doori \`18px\`
- box: height \`260px\`, zameen \`#ffeff4\`; \`b\`: padding \`12px 18px\`, zameen \`#3d617d\`, akshar \`white\`` }, starter: '', test: 'return ck([".line > b*3",".line > b=Do",".line > b=Re",".line > b=Mi",".line{display: flex; flex-direction: row; justify-content: flex-end; align-items: center; row-gap: 18px; height: 260px; background-color: #ffeff4}",".line b{background-color: #3d617d; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    align-items: center;
    gap: 18px;
    height: 260px;
    background: #ffeff4;
  }
  .line b { padding: 12px 18px; background: #3d617d; color: white; }
</style>
<div class="line">
  <b>Do</b>
  <b>Re</b>
  <b>Mi</b>
</div>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`line\`, in it \`Cat\`, \`Dog\`, \`Goat\`, each in a \`b\`
- flex, direction \`column\`, along it \`space-around\`, across it \`center\`, distance \`0px\`
- the box: height \`260px\`, ground \`#fafafa\`; the \`b\`: padding \`12px 18px\`, ground \`#2f8f2f\`, letters \`white\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`line\`, andar \`Cat\`, \`Dog\`, \`Goat\`, har ek \`b\` mein
- flex, direction \`column\`, uske saath \`space-around\`, aar-paar \`center\`, doori \`0px\`
- box: height \`260px\`, zameen \`#fafafa\`; \`b\`: padding \`12px 18px\`, zameen \`#2f8f2f\`, akshar \`white\`` }, starter: '', test: 'return ck([".line > b*3",".line > b=Cat",".line > b=Dog",".line > b=Goat",".line{display: flex; flex-direction: column; justify-content: space-around; align-items: center; row-gap: 0px; height: 260px; background-color: #fafafa}",".line b{background-color: #2f8f2f; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: center;
    gap: 0px;
    height: 260px;
    background: #fafafa;
  }
  .line b { padding: 12px 18px; background: #2f8f2f; color: white; }
</style>
<div class="line">
  <b>Cat</b>
  <b>Dog</b>
  <b>Goat</b>
</div>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** `Now`, `Later` (each a `b`) in a `div` with the class `line`, `260px` high, ground `#231815`. They stand in a `row-reverse`, `center` along it and `flex-end` across it, gap `24px`. Each has padding `12px 18px`, ground `#7044e0` and `white` letters.', hi: '**Message (dukaan jo kal khul rahi hai):** `Now`, `Later` (har ek `b`) ek `div` mein, class `line`, `260px` oonchi, zameen `#231815`. `row-reverse` mein khade, saath `center`, aar-paar `flex-end`, gap `24px`. Har ek: padding `12px 18px`, zameen `#7044e0`, akshar `white`.' }, starter: '', test: 'return ck([".line > b*2",".line > b=Now",".line > b=Later",".line{display: flex; flex-direction: row-reverse; justify-content: center; align-items: flex-end; row-gap: 24px; height: 260px; background-color: #231815}",".line b{background-color: #7044e0; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row-reverse;
    justify-content: center;
    align-items: flex-end;
    gap: 24px;
    height: 260px;
    background: #231815;
  }
  .line b { padding: 12px 18px; background: #7044e0; color: white; }
</style>
<div class="line">
  <b>Now</b>
  <b>Later</b>
</div>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** `Milk`, `Honey` (each a `b`) in a `div` with the class `line`, `260px` high, ground `#e9f7f1`. They stand in a `column`, `center` along it and `flex-start` across it, gap `5px`. Each has padding `12px 18px`, ground `#7a6a00` and `white` letters.', hi: '**Message (Omar, aakhri minute par):** `Milk`, `Honey` (har ek `b`) ek `div` mein, class `line`, `260px` oonchi, zameen `#e9f7f1`. `column` mein khade, saath `center`, aar-paar `flex-start`, gap `5px`. Har ek: padding `12px 18px`, zameen `#7a6a00`, akshar `white`.' }, starter: '', test: 'return ck([".line > b*2",".line > b=Milk",".line > b=Honey",".line{display: flex; flex-direction: column; justify-content: center; align-items: flex-start; row-gap: 5px; height: 260px; background-color: #e9f7f1}",".line b{background-color: #7a6a00; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 5px;
    height: 260px;
    background: #e9f7f1;
  }
  .line b { padding: 12px 18px; background: #7a6a00; color: white; }
</style>
<div class="line">
  <b>Milk</b>
  <b>Honey</b>
</div>` } },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** `In`, `Out`, `Over` (each a `b`) in a `div` with the class `line`, `260px` high, ground `#e6fbff`. They stand in a `row`, `space-around` along it and `stretch` across it, gap `0px`. Each has padding `12px 18px`, ground `#1d6fd1` and `white` letters.', hi: '**Message (chaalis bachchon wali teacher):** `In`, `Out`, `Over` (har ek `b`) ek `div` mein, class `line`, `260px` oonchi, zameen `#e6fbff`. `row` mein khade, saath `space-around`, aar-paar `stretch`, gap `0px`. Har ek: padding `12px 18px`, zameen `#1d6fd1`, akshar `white`.' }, starter: '', test: 'return ck([".line > b*3",".line > b=In",".line > b=Out",".line > b=Over",".line{display: flex; flex-direction: row; justify-content: space-around; align-items: stretch; row-gap: 0px; height: 260px; background-color: #e6fbff}",".line b{background-color: #1d6fd1; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    align-items: stretch;
    gap: 0px;
    height: 260px;
    background: #e6fbff;
  }
  .line b { padding: 12px 18px; background: #1d6fd1; color: white; }
</style>
<div class="line">
  <b>In</b>
  <b>Out</b>
  <b>Over</b>
</div>` } },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** `Alpha`, `Beta`, `Gamma` (each a `b`) in a `div` with the class `line`, `260px` high, ground `#f2f0e6`. They stand in a `column`, `space-evenly` along it and `flex-end` across it, gap `0px`. Each has padding `12px 18px`, ground `#5c7f2e` and `white` letters.', hi: '**Message (Asha, jo bread banati hai):** `Alpha`, `Beta`, `Gamma` (har ek `b`) ek `div` mein, class `line`, `260px` oonchi, zameen `#f2f0e6`. `column` mein khade, saath `space-evenly`, aar-paar `flex-end`, gap `0px`. Har ek: padding `12px 18px`, zameen `#5c7f2e`, akshar `white`.' }, starter: '', test: 'return ck([".line > b*3",".line > b=Alpha",".line > b=Beta",".line > b=Gamma",".line{display: flex; flex-direction: column; justify-content: space-evenly; align-items: flex-end; row-gap: 0px; height: 260px; background-color: #f2f0e6}",".line b{background-color: #5c7f2e; color: white; padding: 12px 18px}"]);', solution: `<style>
  .line {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: flex-end;
    gap: 0px;
    height: 260px;
    background: #f2f0e6;
  }
  .line b { padding: 12px 18px; background: #5c7f2e; color: white; }
</style>
<div class="line">
  <b>Alpha</b>
  <b>Beta</b>
  <b>Gamma</b>
</div>` } },
  ],
};
