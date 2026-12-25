export default {
  id: 'master-gradients',
  title: { en: 'Master: Gradients and shadows', hi: 'Master: Gradient aur shadow' },
  blocks: [
    { en: `One skill, twenty times: **Gradients and shadows**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`linear-gradient(angle, colour, colour)\` runs from one colour into the other. \`box-shadow: right down blur colour\` puts a shadow under the box.`, hi: `Ek skill, bees baar: **Gradient aur shadow**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`linear-gradient(kon, rang, rang)\` ek rang se doosre mein jaata hai. \`box-shadow: right neeche dhundhla rang\` box ke neeche shadow deta hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .panel { height: 160px; background: linear-gradient(135deg, #ff7e5f, #feb47b); box-shadow: 0 20px 40px #ff7e5f66; }
</style>
<div class="panel"></div>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a \`div\` with the class \`panel\` and the text \`Peach\` in \`#1b1b1b\`, 200px high
- background: a gradient at \`135deg\` from \`#ff7e5f\` to \`#feb47b\`
- shadow \`0px 20px 40px #feb47b\`, corners \`26px\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`panel\`, text \`Peach\` \`#1b1b1b\` mein, 200px oonchi
- background: gradient, \`135deg\`, \`#ff7e5f\` se \`#feb47b\`
- shadow \`0px 20px 40px #feb47b\`, kone \`26px\`` }, starter: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: ___(135deg, #ff7e5f, ___);
    ___: 0px 20px 40px #feb47b;
    border-radius: 26px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Peach</div>`, test: 'return ck([".panel=Peach",".panel{background-image: linear-gradient(135deg, #ff7e5f, #feb47b); box-shadow: 0px 20px 40px #feb47b; border-radius: 26px; height: 200px; color: #1b1b1b}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #ff7e5f, #feb47b);
    box-shadow: 0px 20px 40px #feb47b;
    border-radius: 26px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Peach</div>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a \`div\` with the class \`panel\` and the text \`Deep sea\` in \`white\`, 200px high
- background: a gradient at \`180deg\` from \`#0f6fa8\` to \`#06283d\`
- shadow \`0px 10px 30px #06283d\`, corners \`12px\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`panel\`, text \`Deep sea\` \`white\` mein, 200px oonchi
- background: gradient, \`180deg\`, \`#0f6fa8\` se \`#06283d\`
- shadow \`0px 10px 30px #06283d\`, kone \`12px\`` }, starter: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: ___(180deg, #0f6fa8, ___);
    ___: 0px 10px 30px #06283d;
    border-radius: 12px;
    color: white;
  }
</style>
<div class="panel">Deep sea</div>`, test: 'return ck([".panel=Deep sea",".panel{background-image: linear-gradient(180deg, #0f6fa8, #06283d); box-shadow: 0px 10px 30px #06283d; border-radius: 12px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(180deg, #0f6fa8, #06283d);
    box-shadow: 0px 10px 30px #06283d;
    border-radius: 12px;
    color: white;
  }
</style>
<div class="panel">Deep sea</div>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a \`div\` with the class \`panel\` and the text \`Orchid\` in \`white\`, 200px high
- background: a gradient at \`90deg\` from \`#a044ff\` to \`#6a3093\`
- shadow \`0px 16px 50px #6a3093\`, corners \`40px\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`panel\`, text \`Orchid\` \`white\` mein, 200px oonchi
- background: gradient, \`90deg\`, \`#a044ff\` se \`#6a3093\`
- shadow \`0px 16px 50px #6a3093\`, kone \`40px\`` }, starter: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: ___(90deg, #a044ff, ___);
    ___: 0px 16px 50px #6a3093;
    border-radius: 40px;
    color: white;
  }
</style>
<div class="panel">Orchid</div>`, test: 'return ck([".panel=Orchid",".panel{background-image: linear-gradient(90deg, #a044ff, #6a3093); box-shadow: 0px 16px 50px #6a3093; border-radius: 40px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(90deg, #a044ff, #6a3093);
    box-shadow: 0px 16px 50px #6a3093;
    border-radius: 40px;
    color: white;
  }
</style>
<div class="panel">Orchid</div>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a \`div\` with the class \`panel\` and the text \`Lime\` in \`#1b1b1b\`, 200px high
- background: a gradient at \`45deg\` from \`#a8e063\` to \`#56ab2f\`
- shadow \`4px 4px 0px #56ab2f\`, corners \`0px\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`panel\`, text \`Lime\` \`#1b1b1b\` mein, 200px oonchi
- background: gradient, \`45deg\`, \`#a8e063\` se \`#56ab2f\`
- shadow \`4px 4px 0px #56ab2f\`, kone \`0px\`` }, starter: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: ___(45deg, #a8e063, ___);
    ___: 4px 4px 0px #56ab2f;
    border-radius: 0px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Lime</div>`, test: 'return ck([".panel=Lime",".panel{background-image: linear-gradient(45deg, #a8e063, #56ab2f); box-shadow: 4px 4px 0px #56ab2f; border-radius: 0px; height: 200px; color: #1b1b1b}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(45deg, #a8e063, #56ab2f);
    box-shadow: 4px 4px 0px #56ab2f;
    border-radius: 0px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Lime</div>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`panel\` and the text \`Dusk\` in \`white\`, 200px high
- background: a gradient at \`160deg\` from \`#355c7d\` to \`#c06c84\`
- shadow \`0px 24px 60px #c06c84\`, corners \`20px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`panel\`, text \`Dusk\` \`white\` mein, 200px oonchi
- background: gradient, \`160deg\`, \`#355c7d\` se \`#c06c84\`
- shadow \`0px 24px 60px #c06c84\`, kone \`20px\`` }, starter: `<style>

</style>
<div class="panel">Dusk</div>`, test: 'return ck([".panel=Dusk",".panel{background-image: linear-gradient(160deg, #355c7d, #c06c84); box-shadow: 0px 24px 60px #c06c84; border-radius: 20px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(160deg, #355c7d, #c06c84);
    box-shadow: 0px 24px 60px #c06c84;
    border-radius: 20px;
    color: white;
  }
</style>
<div class="panel">Dusk</div>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`panel\` and the text \`Butter\` in \`#1b1b1b\`, 200px high
- background: a gradient at \`120deg\` from \`#fceabb\` to \`#f8b500\`
- shadow \`0px 8px 20px #f8b500\`, corners \`16px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`panel\`, text \`Butter\` \`#1b1b1b\` mein, 200px oonchi
- background: gradient, \`120deg\`, \`#fceabb\` se \`#f8b500\`
- shadow \`0px 8px 20px #f8b500\`, kone \`16px\`` }, starter: `<style>

</style>
<div class="panel">Butter</div>`, test: 'return ck([".panel=Butter",".panel{background-image: linear-gradient(120deg, #fceabb, #f8b500); box-shadow: 0px 8px 20px #f8b500; border-radius: 16px; height: 200px; color: #1b1b1b}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(120deg, #fceabb, #f8b500);
    box-shadow: 0px 8px 20px #f8b500;
    border-radius: 16px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Butter</div>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`panel\` and the text \`Night train\` in \`white\`, 200px high
- background: a gradient at \`200deg\` from \`#232526\` to \`#414345\`
- shadow \`8px 8px 0px #414345\`, corners \`6px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`panel\`, text \`Night train\` \`white\` mein, 200px oonchi
- background: gradient, \`200deg\`, \`#232526\` se \`#414345\`
- shadow \`8px 8px 0px #414345\`, kone \`6px\`` }, starter: `<style>

</style>
<div class="panel">Night train</div>`, test: 'return ck([".panel=Night train",".panel{background-image: linear-gradient(200deg, #232526, #414345); box-shadow: 8px 8px 0px #414345; border-radius: 6px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(200deg, #232526, #414345);
    box-shadow: 8px 8px 0px #414345;
    border-radius: 6px;
    color: white;
  }
</style>
<div class="panel">Night train</div>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`panel\` and the text \`Candy\` in \`#1b1b1b\`, 200px high
- background: a gradient at \`60deg\` from \`#ff9a9e\` to \`#fad0c4\`
- shadow \`0px 12px 36px #fad0c4\`, corners \`50px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`panel\`, text \`Candy\` \`#1b1b1b\` mein, 200px oonchi
- background: gradient, \`60deg\`, \`#ff9a9e\` se \`#fad0c4\`
- shadow \`0px 12px 36px #fad0c4\`, kone \`50px\`` }, starter: `<style>

</style>
<div class="panel">Candy</div>`, test: 'return ck([".panel=Candy",".panel{background-image: linear-gradient(60deg, #ff9a9e, #fad0c4); box-shadow: 0px 12px 36px #fad0c4; border-radius: 50px; height: 200px; color: #1b1b1b}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(60deg, #ff9a9e, #fad0c4);
    box-shadow: 0px 12px 36px #fad0c4;
    border-radius: 50px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Candy</div>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`panel\` and the text \`Ice\` in \`#1b1b1b\`, 200px high
- background: a gradient at \`0deg\` from \`#e0eafc\` to \`#cfdef3\`
- shadow \`0px 2px 8px #cfdef3\`, corners \`18px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`panel\`, text \`Ice\` \`#1b1b1b\` mein, 200px oonchi
- background: gradient, \`0deg\`, \`#e0eafc\` se \`#cfdef3\`
- shadow \`0px 2px 8px #cfdef3\`, kone \`18px\`` }, starter: `<style>
  .Panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(0deg, #e0eafc, #cfdef3);
    shadow: 0px 2px 8px #cfdef3;
    border-radius = 18px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Ice</div>`, test: 'return ck([".panel=Ice",".panel{background-image: linear-gradient(0deg, #e0eafc, #cfdef3); box-shadow: 0px 2px 8px #cfdef3; border-radius: 18px; height: 200px; color: #1b1b1b}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(0deg, #e0eafc, #cfdef3);
    box-shadow: 0px 2px 8px #cfdef3;
    border-radius: 18px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Ice</div>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`panel\` and the text \`Ember\` in \`white\`, 200px high
- background: a gradient at \`75deg\` from \`#cb2d3e\` to \`#ef473a\`
- shadow \`0px 30px 70px #ef473a\`, corners \`30px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`panel\`, text \`Ember\` \`white\` mein, 200px oonchi
- background: gradient, \`75deg\`, \`#cb2d3e\` se \`#ef473a\`
- shadow \`0px 30px 70px #ef473a\`, kone \`30px\`` }, starter: `<style>
  .Panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: gradient(75deg #cb2d3e, #ef473a);
    box-shadow: 0px 30px 70px #ef473a;
    border-radius: 30px;
    color: white;
  }
</style>
<div class="panel">Ember</div>`, test: 'return ck([".panel=Ember",".panel{background-image: linear-gradient(75deg, #cb2d3e, #ef473a); box-shadow: 0px 30px 70px #ef473a; border-radius: 30px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(75deg, #cb2d3e, #ef473a);
    box-shadow: 0px 30px 70px #ef473a;
    border-radius: 30px;
    color: white;
  }
</style>
<div class="panel">Ember</div>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`panel\` and the text \`Moss\` in \`white\`, 200px high
- background: a gradient at \`150deg\` from \`#134e5e\` to \`#71b280\`
- shadow \`0px 14px 28px #71b280\`, corners \`14px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`panel\`, text \`Moss\` \`white\` mein, 200px oonchi
- background: gradient, \`150deg\`, \`#134e5e\` se \`#71b280\`
- shadow \`0px 14px 28px #71b280\`, kone \`14px\`` }, starter: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(150deg #134e5e, #71b280);
    shadow: 0px 14px 28px #71b280;
    border-radius = 14px;
    color: white;
  }
</style>
<div class="panel">Moss</div>`, test: 'return ck([".panel=Moss",".panel{background-image: linear-gradient(150deg, #134e5e, #71b280); box-shadow: 0px 14px 28px #71b280; border-radius: 14px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(150deg, #134e5e, #71b280);
    box-shadow: 0px 14px 28px #71b280;
    border-radius: 14px;
    color: white;
  }
</style>
<div class="panel">Moss</div>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`panel\` and the text \`Lagoon\` in \`white\`, 200px high
- background: a gradient at \`110deg\` from \`#43cea2\` to \`#185a9d\`
- shadow \`10px 10px 0px #185a9d\`, corners \`22px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`panel\`, text \`Lagoon\` \`white\` mein, 200px oonchi
- background: gradient, \`110deg\`, \`#43cea2\` se \`#185a9d\`
- shadow \`10px 10px 0px #185a9d\`, kone \`22px\`` }, starter: `<style>
  .Panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: gradient(110deg, #43cea2, #185a9d);
    box-shadow: 10px 10px 0px #185a9d;
    border-radius = 22px;
    color: white;
  }
</style>
<div class="panel">Lagoon</div>`, test: 'return ck([".panel=Lagoon",".panel{background-image: linear-gradient(110deg, #43cea2, #185a9d); box-shadow: 10px 10px 0px #185a9d; border-radius: 22px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(110deg, #43cea2, #185a9d);
    box-shadow: 10px 10px 0px #185a9d;
    border-radius: 22px;
    color: white;
  }
</style>
<div class="panel">Lagoon</div>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`panel\` and the text \`Plum\` in \`white\`, 200px high
- background: a gradient at \`270deg\` from \`#41295a\` to \`#2f0743\`
- shadow \`0px 18px 44px #2f0743\`, corners \`34px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`panel\`, text \`Plum\` \`white\` mein, 200px oonchi
- background: gradient, \`270deg\`, \`#41295a\` se \`#2f0743\`
- shadow \`0px 18px 44px #2f0743\`, kone \`34px\`` }, starter: '', test: 'return ck([".panel=Plum",".panel{background-image: linear-gradient(270deg, #41295a, #2f0743); box-shadow: 0px 18px 44px #2f0743; border-radius: 34px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(270deg, #41295a, #2f0743);
    box-shadow: 0px 18px 44px #2f0743;
    border-radius: 34px;
    color: white;
  }
</style>
<div class="panel">Plum</div>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`panel\` and the text \`Sand\` in \`#1b1b1b\`, 200px high
- background: a gradient at \`30deg\` from \`#ede574\` to \`#e1f5c4\`
- shadow \`0px 6px 18px #e1f5c4\`, corners \`8px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`panel\`, text \`Sand\` \`#1b1b1b\` mein, 200px oonchi
- background: gradient, \`30deg\`, \`#ede574\` se \`#e1f5c4\`
- shadow \`0px 6px 18px #e1f5c4\`, kone \`8px\`` }, starter: '', test: 'return ck([".panel=Sand",".panel{background-image: linear-gradient(30deg, #ede574, #e1f5c4); box-shadow: 0px 6px 18px #e1f5c4; border-radius: 8px; height: 200px; color: #1b1b1b}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(30deg, #ede574, #e1f5c4);
    box-shadow: 0px 6px 18px #e1f5c4;
    border-radius: 8px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Sand</div>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`panel\` and the text \`Flamingo\` in \`#1b1b1b\`, 200px high
- background: a gradient at \`140deg\` from \`#ee9ca7\` to \`#ffdde1\`
- shadow \`0px 22px 48px #ffdde1\`, corners \`60px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`panel\`, text \`Flamingo\` \`#1b1b1b\` mein, 200px oonchi
- background: gradient, \`140deg\`, \`#ee9ca7\` se \`#ffdde1\`
- shadow \`0px 22px 48px #ffdde1\`, kone \`60px\`` }, starter: '', test: 'return ck([".panel=Flamingo",".panel{background-image: linear-gradient(140deg, #ee9ca7, #ffdde1); box-shadow: 0px 22px 48px #ffdde1; border-radius: 60px; height: 200px; color: #1b1b1b}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(140deg, #ee9ca7, #ffdde1);
    box-shadow: 0px 22px 48px #ffdde1;
    border-radius: 60px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Flamingo</div>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`panel\` and the text \`Storm\` in \`white\`, 200px high
- background: a gradient at \`190deg\` from \`#4b79a1\` to \`#283e51\`
- shadow \`6px 12px 0px #283e51\`, corners \`10px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`panel\`, text \`Storm\` \`white\` mein, 200px oonchi
- background: gradient, \`190deg\`, \`#4b79a1\` se \`#283e51\`
- shadow \`6px 12px 0px #283e51\`, kone \`10px\`` }, starter: '', test: 'return ck([".panel=Storm",".panel{background-image: linear-gradient(190deg, #4b79a1, #283e51); box-shadow: 6px 12px 0px #283e51; border-radius: 10px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(190deg, #4b79a1, #283e51);
    box-shadow: 6px 12px 0px #283e51;
    border-radius: 10px;
    color: white;
  }
</style>
<div class="panel">Storm</div>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** A panel (`div`, class `panel`) with the text `Mango` in `#1b1b1b`, `200px` high: the colour runs at `100deg` from `#ffb347` to `#ffcc33`. Shadow `0px 20px 50px #ffcc33`, corners `28px`.', hi: '**Message (museum wale Mr Bose):** Panel (`div`, class `panel`), text `Mango` `#1b1b1b` mein, `200px` oonchi: rang `100deg` par `#ffb347` se `#ffcc33` tak. Shadow `0px 20px 50px #ffcc33`, kone `28px`.' }, starter: '', test: 'return ck([".panel=Mango",".panel{background-image: linear-gradient(100deg, #ffb347, #ffcc33); box-shadow: 0px 20px 50px #ffcc33; border-radius: 28px; height: 200px; color: #1b1b1b}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(100deg, #ffb347, #ffcc33);
    box-shadow: 0px 20px 50px #ffcc33;
    border-radius: 28px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Mango</div>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** A panel (`div`, class `panel`) with the text `Ink` in `white`, `200px` high: the colour runs at `225deg` from `#000428` to `#004e92`. Shadow `0px 26px 64px #004e92`, corners `24px`.', hi: '**Message (Farida, football coach):** Panel (`div`, class `panel`), text `Ink` `white` mein, `200px` oonchi: rang `225deg` par `#000428` se `#004e92` tak. Shadow `0px 26px 64px #004e92`, kone `24px`.' }, starter: '', test: 'return ck([".panel=Ink",".panel{background-image: linear-gradient(225deg, #000428, #004e92); box-shadow: 0px 26px 64px #004e92; border-radius: 24px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(225deg, #000428, #004e92);
    box-shadow: 0px 26px 64px #004e92;
    border-radius: 24px;
    color: white;
  }
</style>
<div class="panel">Ink</div>` } },
    { exercise: { task: { en: '**Message (from your little brother):** A panel (`div`, class `panel`) with the text `Melon` in `#1b1b1b`, `200px` high: the colour runs at `80deg` from `#ff6e7f` to `#bfe9ff`. Shadow `0px 10px 26px #bfe9ff`, corners `44px`.', hi: '**Message (Tumhara chhota bhai):** Panel (`div`, class `panel`), text `Melon` `#1b1b1b` mein, `200px` oonchi: rang `80deg` par `#ff6e7f` se `#bfe9ff` tak. Shadow `0px 10px 26px #bfe9ff`, kone `44px`.' }, starter: '', test: 'return ck([".panel=Melon",".panel{background-image: linear-gradient(80deg, #ff6e7f, #bfe9ff); box-shadow: 0px 10px 26px #bfe9ff; border-radius: 44px; height: 200px; color: #1b1b1b}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(80deg, #ff6e7f, #bfe9ff);
    box-shadow: 0px 10px 26px #bfe9ff;
    border-radius: 44px;
    color: #1b1b1b;
  }
</style>
<div class="panel">Melon</div>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** A panel (`div`, class `panel`) with the text `Copper` in `white`, `200px` high: the colour runs at `170deg` from `#b79891` to `#94716b`. Shadow `5px 5px 0px #94716b`, corners `2px`.', hi: '**Message (raat ki naav ka captain):** Panel (`div`, class `panel`), text `Copper` `white` mein, `200px` oonchi: rang `170deg` par `#b79891` se `#94716b` tak. Shadow `5px 5px 0px #94716b`, kone `2px`.' }, starter: '', test: 'return ck([".panel=Copper",".panel{background-image: linear-gradient(170deg, #b79891, #94716b); box-shadow: 5px 5px 0px #94716b; border-radius: 2px; height: 200px; color: white}"]);', solution: `<style>
  .panel {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(170deg, #b79891, #94716b);
    box-shadow: 5px 5px 0px #94716b;
    border-radius: 2px;
    color: white;
  }
</style>
<div class="panel">Copper</div>` } },
  ],
};
