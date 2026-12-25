export default {
  id: 'master-boxes',
  title: { en: 'Master: Boxes: inside, border, outside', hi: 'Master: Box: andar, border, bahar' },
  blocks: [
    { en: `One skill, twenty times: **Boxes: inside, border, outside**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`padding\` is air inside, \`border\` the line, \`border-radius\` the round corners, \`margin\` air outside. \`box-sizing: border-box\` makes \`width\` mean the whole box.`, hi: `Ek skill, bees baar: **Box: andar, border, bahar**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`padding\` andar ki hawa, \`border\` line, \`border-radius\` gol kone, \`margin\` bahar ki hawa. \`box-sizing: border-box\` se \`width\` poora box hota hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .box { padding: 20px; border: 2px solid #1d6fd1; border-radius: 14px; margin: 10px; }
</style>
<p class="box">A box</p>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a paragraph with the class \`box\` and the text \`Please knock\`
- width \`260px\` for the whole box (\`box-sizing: border-box\`), padding \`24px\`, margin \`10px\`
- border \`2px solid #12866a\`, corners \`14px\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- paragraph, class \`box\`, text \`Please knock\`
- poore box ki width \`260px\` (\`box-sizing: border-box\`), padding \`24px\`, margin \`10px\`
- border \`2px solid #12866a\`, kone \`14px\`` }, starter: `<style>
  .box {
    box-sizing: border-box;
    width: 260px;
    ___: 24px;
    ___: 2px solid #12866a;
    ___: 14px;
    ___: 10px;
  }
</style>
<p class="___">Please knock</p>`, test: 'return ck(["p.box=Please knock",".box{box-sizing: border-box; width: 260px; padding: 24px; border-radius: 14px; margin: 10px}",".box{border-top-width: 2px; border-top-style: solid; border-top-color: #12866a}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 260px;
    padding: 24px;
    border: 2px solid #12866a;
    border-radius: 14px;
    margin: 10px;
  }
</style>
<p class="box">Please knock</p>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a paragraph with the class \`box\` and the text \`Fresh paint\`
- width \`220px\` for the whole box (\`box-sizing: border-box\`), padding \`16px 32px\`, margin \`20px\`
- border \`4px dashed #ff9f5a\`, corners \`0px\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- paragraph, class \`box\`, text \`Fresh paint\`
- poore box ki width \`220px\` (\`box-sizing: border-box\`), padding \`16px 32px\`, margin \`20px\`
- border \`4px dashed #ff9f5a\`, kone \`0px\`` }, starter: `<style>
  .box {
    box-sizing: border-box;
    width: 220px;
    ___: 16px 32px;
    ___: 4px dashed #ff9f5a;
    ___: 0px;
    ___: 20px;
  }
</style>
<p class="___">Fresh paint</p>`, test: 'return ck(["p.box=Fresh paint",".box{box-sizing: border-box; width: 220px; padding: 16px 32px; border-radius: 0px; margin: 20px}",".box{border-top-width: 4px; border-top-style: dashed; border-top-color: #ff9f5a}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 220px;
    padding: 16px 32px;
    border: 4px dashed #ff9f5a;
    border-radius: 0px;
    margin: 20px;
  }
</style>
<p class="box">Fresh paint</p>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a paragraph with the class \`box\` and the text \`Your ticket\`
- width \`300px\` for the whole box (\`box-sizing: border-box\`), padding \`30px\`, margin \`12px\`
- border \`1px solid #c1121f\`, corners \`26px\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- paragraph, class \`box\`, text \`Your ticket\`
- poore box ki width \`300px\` (\`box-sizing: border-box\`), padding \`30px\`, margin \`12px\`
- border \`1px solid #c1121f\`, kone \`26px\`` }, starter: `<style>
  .box {
    box-sizing: border-box;
    width: 300px;
    ___: 30px;
    ___: 1px solid #c1121f;
    ___: 26px;
    ___: 12px;
  }
</style>
<p class="___">Your ticket</p>`, test: 'return ck(["p.box=Your ticket",".box{box-sizing: border-box; width: 300px; padding: 30px; border-radius: 26px; margin: 12px}",".box{border-top-width: 1px; border-top-style: solid; border-top-color: #c1121f}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 300px;
    padding: 30px;
    border: 1px solid #c1121f;
    border-radius: 26px;
    margin: 12px;
  }
</style>
<p class="box">Your ticket</p>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a paragraph with the class \`box\` and the text \`Read me first\`
- width \`240px\` for the whole box (\`box-sizing: border-box\`), padding \`20px\`, margin \`16px\`
- border \`6px double #d02f66\`, corners \`8px\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- paragraph, class \`box\`, text \`Read me first\`
- poore box ki width \`240px\` (\`box-sizing: border-box\`), padding \`20px\`, margin \`16px\`
- border \`6px double #d02f66\`, kone \`8px\`` }, starter: `<style>
  .box {
    box-sizing: border-box;
    width: 240px;
    ___: 20px;
    ___: 6px double #d02f66;
    ___: 8px;
    ___: 16px;
  }
</style>
<p class="___">Read me first</p>`, test: 'return ck(["p.box=Read me first",".box{box-sizing: border-box; width: 240px; padding: 20px; border-radius: 8px; margin: 16px}",".box{border-top-width: 6px; border-top-style: double; border-top-color: #d02f66}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 240px;
    padding: 20px;
    border: 6px double #d02f66;
    border-radius: 8px;
    margin: 16px;
  }
</style>
<p class="box">Read me first</p>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a paragraph with the class \`box\` and the text \`Quiet, exam\`
- width \`280px\` for the whole box (\`box-sizing: border-box\`), padding \`28px 20px\`, margin \`8px\`
- border \`3px solid #3d617d\`, corners \`50px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- paragraph, class \`box\`, text \`Quiet, exam\`
- poore box ki width \`280px\` (\`box-sizing: border-box\`), padding \`28px 20px\`, margin \`8px\`
- border \`3px solid #3d617d\`, kone \`50px\`` }, starter: `<style>

</style>
<p class="box">Quiet, exam</p>`, test: 'return ck(["p.box=Quiet, exam",".box{box-sizing: border-box; width: 280px; padding: 28px 20px; border-radius: 50px; margin: 8px}",".box{border-top-width: 3px; border-top-style: solid; border-top-color: #3d617d}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 280px;
    padding: 28px 20px;
    border: 3px solid #3d617d;
    border-radius: 50px;
    margin: 8px;
  }
</style>
<p class="box">Quiet, exam</p>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a paragraph with the class \`box\` and the text \`Free seat\`
- width \`200px\` for the whole box (\`box-sizing: border-box\`), padding \`18px\`, margin \`24px\`
- border \`2px dotted #ffb703\`, corners \`12px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- paragraph, class \`box\`, text \`Free seat\`
- poore box ki width \`200px\` (\`box-sizing: border-box\`), padding \`18px\`, margin \`24px\`
- border \`2px dotted #ffb703\`, kone \`12px\`` }, starter: `<style>

</style>
<p class="box">Free seat</p>`, test: 'return ck(["p.box=Free seat",".box{box-sizing: border-box; width: 200px; padding: 18px; border-radius: 12px; margin: 24px}",".box{border-top-width: 2px; border-top-style: dotted; border-top-color: #ffb703}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 200px;
    padding: 18px;
    border: 2px dotted #ffb703;
    border-radius: 12px;
    margin: 24px;
  }
</style>
<p class="box">Free seat</p>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a paragraph with the class \`box\` and the text \`Do not feed\`
- width \`250px\` for the whole box (\`box-sizing: border-box\`), padding \`22px 26px\`, margin \`14px\`
- border \`5px solid #ffcf5c\`, corners \`4px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- paragraph, class \`box\`, text \`Do not feed\`
- poore box ki width \`250px\` (\`box-sizing: border-box\`), padding \`22px 26px\`, margin \`14px\`
- border \`5px solid #ffcf5c\`, kone \`4px\`` }, starter: `<style>

</style>
<p class="box">Do not feed</p>`, test: 'return ck(["p.box=Do not feed",".box{box-sizing: border-box; width: 250px; padding: 22px 26px; border-radius: 4px; margin: 14px}",".box{border-top-width: 5px; border-top-style: solid; border-top-color: #ffcf5c}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 250px;
    padding: 22px 26px;
    border: 5px solid #ffcf5c;
    border-radius: 4px;
    margin: 14px;
  }
</style>
<p class="box">Do not feed</p>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a paragraph with the class \`box\` and the text \`Secret menu\`
- width \`290px\` for the whole box (\`box-sizing: border-box\`), padding \`36px\`, margin \`18px\`
- border \`1px dashed #a02f7a\`, corners \`20px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- paragraph, class \`box\`, text \`Secret menu\`
- poore box ki width \`290px\` (\`box-sizing: border-box\`), padding \`36px\`, margin \`18px\`
- border \`1px dashed #a02f7a\`, kone \`20px\`` }, starter: `<style>

</style>
<p class="box">Secret menu</p>`, test: 'return ck(["p.box=Secret menu",".box{box-sizing: border-box; width: 290px; padding: 36px; border-radius: 20px; margin: 18px}",".box{border-top-width: 1px; border-top-style: dashed; border-top-color: #a02f7a}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 290px;
    padding: 36px;
    border: 1px dashed #a02f7a;
    border-radius: 20px;
    margin: 18px;
  }
</style>
<p class="box">Secret menu</p>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a paragraph with the class \`box\` and the text \`Wet floor\`
- width \`210px\` for the whole box (\`box-sizing: border-box\`), padding \`14px 28px\`, margin \`10px\`
- border \`8px solid #2f8f2f\`, corners \`5px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- paragraph, class \`box\`, text \`Wet floor\`
- poore box ki width \`210px\` (\`box-sizing: border-box\`), padding \`14px 28px\`, margin \`10px\`
- border \`8px solid #2f8f2f\`, kone \`5px\`` }, starter: `<style>
  .box {
    box-sizing: border-box;
    width: 210px;
    paddding: 14px 28px;
    border: 8px solid #2f8f2f;
    radius: 5px;
    margin: 10 px;
  }
</style>
<p class="box">Wet floor</p>`, test: 'return ck(["p.box=Wet floor",".box{box-sizing: border-box; width: 210px; padding: 14px 28px; border-radius: 5px; margin: 10px}",".box{border-top-width: 8px; border-top-style: solid; border-top-color: #2f8f2f}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 210px;
    padding: 14px 28px;
    border: 8px solid #2f8f2f;
    border-radius: 5px;
    margin: 10px;
  }
</style>
<p class="box">Wet floor</p>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a paragraph with the class \`box\` and the text \`Lost cat\`
- width \`270px\` for the whole box (\`box-sizing: border-box\`), padding \`26px\`, margin \`22px\`
- border \`2px solid #7044e0\`, corners \`30px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- paragraph, class \`box\`, text \`Lost cat\`
- poore box ki width \`270px\` (\`box-sizing: border-box\`), padding \`26px\`, margin \`22px\`
- border \`2px solid #7044e0\`, kone \`30px\`` }, starter: `<style>
  box {
    box-sizing: border-box;
    width: 270px;
    padding: 26px;
    border = 2px solid #7044e0;
    border-radius: 30px;
    margin: 22 px;
  }
</style>
<p class="box">Lost cat</p>`, test: 'return ck(["p.box=Lost cat",".box{box-sizing: border-box; width: 270px; padding: 26px; border-radius: 30px; margin: 22px}",".box{border-top-width: 2px; border-top-style: solid; border-top-color: #7044e0}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 270px;
    padding: 26px;
    border: 2px solid #7044e0;
    border-radius: 30px;
    margin: 22px;
  }
</style>
<p class="box">Lost cat</p>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a paragraph with the class \`box\` and the text \`Only one bite\`
- width \`310px\` for the whole box (\`box-sizing: border-box\`), padding \`20px 40px\`, margin \`6px\`
- border \`3px dotted #4cc3ff\`, corners \`16px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- paragraph, class \`box\`, text \`Only one bite\`
- poore box ki width \`310px\` (\`box-sizing: border-box\`), padding \`20px 40px\`, margin \`6px\`
- border \`3px dotted #4cc3ff\`, kone \`16px\`` }, starter: `<style>
  box {
    box-sizing: border-box;
    width: 310px;
    paddding: 20px 40px;
    border: 3px dotted #4cc3ff;
    radius: 16px;
    margin: 6px;
  }
</style>
<p class="box">Only one bite</p>`, test: 'return ck(["p.box=Only one bite",".box{box-sizing: border-box; width: 310px; padding: 20px 40px; border-radius: 16px; margin: 6px}",".box{border-top-width: 3px; border-top-style: dotted; border-top-color: #4cc3ff}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 310px;
    padding: 20px 40px;
    border: 3px dotted #4cc3ff;
    border-radius: 16px;
    margin: 6px;
  }
</style>
<p class="box">Only one bite</p>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a paragraph with the class \`box\` and the text \`Tea in ten minutes\`
- width \`320px\` for the whole box (\`box-sizing: border-box\`), padding \`32px\`, margin \`15px\`
- border \`4px solid #b77900\`, corners \`99px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- paragraph, class \`box\`, text \`Tea in ten minutes\`
- poore box ki width \`320px\` (\`box-sizing: border-box\`), padding \`32px\`, margin \`15px\`
- border \`4px solid #b77900\`, kone \`99px\`` }, starter: `<style>
  .box {
    box-sizing: border-box;
    width: 320px;
    padding: 32px;
    border = 4px solid #b77900;
    radius: 99px;
    margin: 15 px;
  }
</style>
<p class="box">Tea in ten minutes</p>`, test: 'return ck(["p.box=Tea in ten minutes",".box{box-sizing: border-box; width: 320px; padding: 32px; border-radius: 99px; margin: 15px}",".box{border-top-width: 4px; border-top-style: solid; border-top-color: #b77900}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 320px;
    padding: 32px;
    border: 4px solid #b77900;
    border-radius: 99px;
    margin: 15px;
  }
</style>
<p class="box">Tea in ten minutes</p>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a paragraph with the class \`box\` and the text \`Slow lift\`
- width \`180px\` for the whole box (\`box-sizing: border-box\`), padding \`12px 24px\`, margin \`30px\`
- border \`1px solid #e2512f\`, corners \`6px\``, hi: `Page khaali hai. Ye banao:

- paragraph, class \`box\`, text \`Slow lift\`
- poore box ki width \`180px\` (\`box-sizing: border-box\`), padding \`12px 24px\`, margin \`30px\`
- border \`1px solid #e2512f\`, kone \`6px\`` }, starter: '', test: 'return ck(["p.box=Slow lift",".box{box-sizing: border-box; width: 180px; padding: 12px 24px; border-radius: 6px; margin: 30px}",".box{border-top-width: 1px; border-top-style: solid; border-top-color: #e2512f}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 180px;
    padding: 12px 24px;
    border: 1px solid #e2512f;
    border-radius: 6px;
    margin: 30px;
  }
</style>
<p class="box">Slow lift</p>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a paragraph with the class \`box\` and the text \`Wash your hands\`
- width \`230px\` for the whole box (\`box-sizing: border-box\`), padding \`24px 18px\`, margin \`12px\`
- border \`2px dashed #7a6a00\`, corners \`24px\``, hi: `Page khaali hai. Ye banao:

- paragraph, class \`box\`, text \`Wash your hands\`
- poore box ki width \`230px\` (\`box-sizing: border-box\`), padding \`24px 18px\`, margin \`12px\`
- border \`2px dashed #7a6a00\`, kone \`24px\`` }, starter: '', test: 'return ck(["p.box=Wash your hands",".box{box-sizing: border-box; width: 230px; padding: 24px 18px; border-radius: 24px; margin: 12px}",".box{border-top-width: 2px; border-top-style: dashed; border-top-color: #7a6a00}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 230px;
    padding: 24px 18px;
    border: 2px dashed #7a6a00;
    border-radius: 24px;
    margin: 12px;
  }
</style>
<p class="box">Wash your hands</p>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a paragraph with the class \`box\` and the text \`Bell is broken\`
- width \`260px\` for the whole box (\`box-sizing: border-box\`), padding \`40px\`, margin \`9px\`
- border \`5px double #1d6fd1\`, corners \`10px\``, hi: `Page khaali hai. Ye banao:

- paragraph, class \`box\`, text \`Bell is broken\`
- poore box ki width \`260px\` (\`box-sizing: border-box\`), padding \`40px\`, margin \`9px\`
- border \`5px double #1d6fd1\`, kone \`10px\`` }, starter: '', test: 'return ck(["p.box=Bell is broken",".box{box-sizing: border-box; width: 260px; padding: 40px; border-radius: 10px; margin: 9px}",".box{border-top-width: 5px; border-top-style: double; border-top-color: #1d6fd1}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 260px;
    padding: 40px;
    border: 5px double #1d6fd1;
    border-radius: 10px;
    margin: 9px;
  }
</style>
<p class="box">Bell is broken</p>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a paragraph with the class \`box\` and the text \`Last piece\`
- width \`240px\` for the whole box (\`box-sizing: border-box\`), padding \`15px 30px\`, margin \`25px\`
- border \`3px solid #5fe0c0\`, corners \`40px\``, hi: `Page khaali hai. Ye banao:

- paragraph, class \`box\`, text \`Last piece\`
- poore box ki width \`240px\` (\`box-sizing: border-box\`), padding \`15px 30px\`, margin \`25px\`
- border \`3px solid #5fe0c0\`, kone \`40px\`` }, starter: '', test: 'return ck(["p.box=Last piece",".box{box-sizing: border-box; width: 240px; padding: 15px 30px; border-radius: 40px; margin: 25px}",".box{border-top-width: 3px; border-top-style: solid; border-top-color: #5fe0c0}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 240px;
    padding: 15px 30px;
    border: 3px solid #5fe0c0;
    border-radius: 40px;
    margin: 25px;
  }
</style>
<p class="box">Last piece</p>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** A sign for the door: `Look up` in a `p` with the class `box`. All in all `190px` wide (count padding and border in, so `border-box`), `50px 20px` air inside, `11px` outside, line `2px solid #ff6f91`, corners `0px`.', hi: '**Message (Omar, aakhri minute par):** Darwaze ka sign: `Look up`, `p` mein, class `box`. Kul `190px` chauda (padding aur border ginkar, yaani `border-box`), andar `50px 20px`, bahar `11px`, line `2px solid #ff6f91`, kone `0px`.' }, starter: '', test: 'return ck(["p.box=Look up",".box{box-sizing: border-box; width: 190px; padding: 50px 20px; border-radius: 0px; margin: 11px}",".box{border-top-width: 2px; border-top-style: solid; border-top-color: #ff6f91}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 190px;
    padding: 50px 20px;
    border: 2px solid #ff6f91;
    border-radius: 0px;
    margin: 11px;
  }
</style>
<p class="box">Look up</p>` } },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** A sign for the door: `Mind the step` in a `p` with the class `box`. All in all `250px` wide (count padding and border in, so `border-box`), `18px 22px` air inside, `13px` outside, line `7px solid #8d7bff`, corners `18px`.', hi: '**Message (chaalis bachchon wali teacher):** Darwaze ka sign: `Mind the step`, `p` mein, class `box`. Kul `250px` chauda (padding aur border ginkar, yaani `border-box`), andar `18px 22px`, bahar `13px`, line `7px solid #8d7bff`, kone `18px`.' }, starter: '', test: 'return ck(["p.box=Mind the step",".box{box-sizing: border-box; width: 250px; padding: 18px 22px; border-radius: 18px; margin: 13px}",".box{border-top-width: 7px; border-top-style: solid; border-top-color: #8d7bff}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 250px;
    padding: 18px 22px;
    border: 7px solid #8d7bff;
    border-radius: 18px;
    margin: 13px;
  }
</style>
<p class="box">Mind the step</p>` } },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** A sign for the door: `Back at five` in a `p` with the class `box`. All in all `220px` wide (count padding and border in, so `border-box`), `29px` air inside, `17px` outside, line `1px dotted #5c7f2e`, corners `15px`.', hi: '**Message (Asha, jo bread banati hai):** Darwaze ka sign: `Back at five`, `p` mein, class `box`. Kul `220px` chauda (padding aur border ginkar, yaani `border-box`), andar `29px`, bahar `17px`, line `1px dotted #5c7f2e`, kone `15px`.' }, starter: '', test: 'return ck(["p.box=Back at five",".box{box-sizing: border-box; width: 220px; padding: 29px; border-radius: 15px; margin: 17px}",".box{border-top-width: 1px; border-top-style: dotted; border-top-color: #5c7f2e}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 220px;
    padding: 29px;
    border: 1px dotted #5c7f2e;
    border-radius: 15px;
    margin: 17px;
  }
</style>
<p class="box">Back at five</p>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** A sign for the door: `Take a number` in a `p` with the class `box`. All in all `280px` wide (count padding and border in, so `border-box`), `21px 35px` air inside, `19px` outside, line `4px solid #007c91`, corners `28px`.', hi: '**Message (museum wale Mr Bose):** Darwaze ka sign: `Take a number`, `p` mein, class `box`. Kul `280px` chauda (padding aur border ginkar, yaani `border-box`), andar `21px 35px`, bahar `19px`, line `4px solid #007c91`, kone `28px`.' }, starter: '', test: 'return ck(["p.box=Take a number",".box{box-sizing: border-box; width: 280px; padding: 21px 35px; border-radius: 28px; margin: 19px}",".box{border-top-width: 4px; border-top-style: solid; border-top-color: #007c91}"]);', solution: `<style>
  .box {
    box-sizing: border-box;
    width: 280px;
    padding: 21px 35px;
    border: 4px solid #007c91;
    border-radius: 28px;
    margin: 19px;
  }
</style>
<p class="box">Take a number</p>` } },
  ],
};
