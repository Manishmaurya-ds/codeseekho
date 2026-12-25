export default {
  id: 'master-buttons',
  title: { en: 'Master: Buttons', hi: 'Master: Buttons' },
  blocks: [
    { en: `One skill, twenty times: **Buttons**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

Take the border away, give it air, a colour, round corners. \`:hover\` says what happens under the mouse.`, hi: `Ek skill, bees baar: **Buttons**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Border hatao, hawa do, rang do, gol kone do. \`:hover\` batata hai mouse ke neeche kya ho.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  button { padding: 14px 28px; border: 0; border-radius: 10px; background: #1d6fd1; color: white; }
  button:hover { background: #10304f; }
</style>
<button>Go</button>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a button \`Buy now\`, padding \`14px 28px\`, no border, corners \`10px\`
- ground \`#1d6fd1\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- button \`Buy now\`, padding \`14px 28px\`, bina border, kone \`10px\`
- zameen \`#1d6fd1\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>
  button {
    ___: 14px 28px;
    border: ___;
    ___: 10px;
    background: ___;
    color: white;
  }
  ___ { background: #1b2333; }
</style>
<button>Buy now</button>`, test: 'return ck(["button=Buy now","button{padding: 14px 28px; border-top-width: 0px; border-radius: 10px; background-color: #1d6fd1; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 14px 28px;
    border: 0;
    border-radius: 10px;
    background: #1d6fd1;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Buy now</button>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a button \`Join the boat\`, padding \`18px 40px\`, no border, corners \`99px\`
- ground \`#7044e0\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- button \`Join the boat\`, padding \`18px 40px\`, bina border, kone \`99px\`
- zameen \`#7044e0\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>
  button {
    ___: 18px 40px;
    border: ___;
    ___: 99px;
    background: ___;
    color: white;
  }
  ___ { background: #1b2333; }
</style>
<button>Join the boat</button>`, test: 'return ck(["button=Join the boat","button{padding: 18px 40px; border-top-width: 0px; border-radius: 99px; background-color: #7044e0; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 18px 40px;
    border: 0;
    border-radius: 99px;
    background: #7044e0;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Join the boat</button>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a button \`Send it\`, padding \`12px 24px\`, no border, corners \`0px\`
- ground \`#3d617d\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- button \`Send it\`, padding \`12px 24px\`, bina border, kone \`0px\`
- zameen \`#3d617d\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>
  button {
    ___: 12px 24px;
    border: ___;
    ___: 0px;
    background: ___;
    color: white;
  }
  ___ { background: #1b2333; }
</style>
<button>Send it</button>`, test: 'return ck(["button=Send it","button{padding: 12px 24px; border-top-width: 0px; border-radius: 0px; background-color: #3d617d; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 12px 24px;
    border: 0;
    border-radius: 0px;
    background: #3d617d;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Send it</button>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a button \`Play\`, padding \`20px 50px\`, no border, corners \`16px\`
- ground \`#007c91\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- button \`Play\`, padding \`20px 50px\`, bina border, kone \`16px\`
- zameen \`#007c91\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>
  button {
    ___: 20px 50px;
    border: ___;
    ___: 16px;
    background: ___;
    color: white;
  }
  ___ { background: #1b2333; }
</style>
<button>Play</button>`, test: 'return ck(["button=Play","button{padding: 20px 50px; border-top-width: 0px; border-radius: 16px; background-color: #007c91; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 20px 50px;
    border: 0;
    border-radius: 16px;
    background: #007c91;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Play</button>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a button \`Save my seat\`, padding \`16px 30px\`, no border, corners \`8px\`
- ground \`#b77900\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- button \`Save my seat\`, padding \`16px 30px\`, bina border, kone \`8px\`
- zameen \`#b77900\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>

</style>
<button>Save my seat</button>`, test: 'return ck(["button=Save my seat","button{padding: 16px 30px; border-top-width: 0px; border-radius: 8px; background-color: #b77900; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 16px 30px;
    border: 0;
    border-radius: 8px;
    background: #b77900;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Save my seat</button>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a button \`Taste one\`, padding \`15px 36px\`, no border, corners \`40px\`
- ground \`#d02f66\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- button \`Taste one\`, padding \`15px 36px\`, bina border, kone \`40px\`
- zameen \`#d02f66\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>

</style>
<button>Taste one</button>`, test: 'return ck(["button=Taste one","button{padding: 15px 36px; border-top-width: 0px; border-radius: 40px; background-color: #d02f66; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 15px 36px;
    border: 0;
    border-radius: 40px;
    background: #d02f66;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Taste one</button>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a button \`Read chapter one\`, padding \`14px 22px\`, no border, corners \`4px\`
- ground \`#5c7f2e\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- button \`Read chapter one\`, padding \`14px 22px\`, bina border, kone \`4px\`
- zameen \`#5c7f2e\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>

</style>
<button>Read chapter one</button>`, test: 'return ck(["button=Read chapter one","button{padding: 14px 22px; border-top-width: 0px; border-radius: 4px; background-color: #5c7f2e; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 14px 22px;
    border: 0;
    border-radius: 4px;
    background: #5c7f2e;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Read chapter one</button>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a button \`Call the owl\`, padding \`18px 34px\`, no border, corners \`20px\`
- ground \`#7a6a00\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- button \`Call the owl\`, padding \`18px 34px\`, bina border, kone \`20px\`
- zameen \`#7a6a00\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>

</style>
<button>Call the owl</button>`, test: 'return ck(["button=Call the owl","button{padding: 18px 34px; border-top-width: 0px; border-radius: 20px; background-color: #7a6a00; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 18px 34px;
    border: 0;
    border-radius: 20px;
    background: #7a6a00;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Call the owl</button>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a button \`Add to bag\`, padding \`13px 26px\`, no border, corners \`12px\`
- ground \`#2f8f2f\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- button \`Add to bag\`, padding \`13px 26px\`, bina border, kone \`12px\`
- zameen \`#2f8f2f\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>
  #button {
    padding: 13px, 26px;
    border: 0;
    border-round: 12px;
    background: #2f8f2f;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Add to bag</button>`, test: 'return ck(["button=Add to bag","button{padding: 13px 26px; border-top-width: 0px; border-radius: 12px; background-color: #2f8f2f; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 13px 26px;
    border: 0;
    border-radius: 12px;
    background: #2f8f2f;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Add to bag</button>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a button \`Yes, please\`, padding \`17px 44px\`, no border, corners \`30px\`
- ground \`#12866a\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- button \`Yes, please\`, padding \`17px 44px\`, bina border, kone \`30px\`
- zameen \`#12866a\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>
  #button {
    padding: 17px 44px;
    border: 0;
    border-radius: 30px;
    background-colour: #12866a;
    color: white;
  }
  button hover { background: #1b2333; }
</style>
<button>Yes, please</button>`, test: 'return ck(["button=Yes, please","button{padding: 17px 44px; border-top-width: 0px; border-radius: 30px; background-color: #12866a; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 17px 44px;
    border: 0;
    border-radius: 30px;
    background: #12866a;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Yes, please</button>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a button \`Start the timer\`, padding \`16px 24px\`, no border, corners \`6px\`
- ground \`#e2512f\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- button \`Start the timer\`, padding \`16px 24px\`, bina border, kone \`6px\`
- zameen \`#e2512f\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>
  button {
    padding: 16px, 24px;
    border: 0;
    border-round: 6px;
    background-colour: #e2512f;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Start the timer</button>`, test: 'return ck(["button=Start the timer","button{padding: 16px 24px; border-top-width: 0px; border-radius: 6px; background-color: #e2512f; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 16px 24px;
    border: 0;
    border-radius: 6px;
    background: #e2512f;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Start the timer</button>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a button \`Show the map\`, padding \`12px 32px\`, no border, corners \`18px\`
- ground \`#a02f7a\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- button \`Show the map\`, padding \`12px 32px\`, bina border, kone \`18px\`
- zameen \`#a02f7a\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: `<style>
  #button {
    padding: 12px 32px;
    border: 0;
    border-round: 18px;
    background: #a02f7a;
    color: white;
  }
  button hover { background: #1b2333; }
</style>
<button>Show the map</button>`, test: 'return ck(["button=Show the map","button{padding: 12px 32px; border-top-width: 0px; border-radius: 18px; background-color: #a02f7a; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 12px 32px;
    border: 0;
    border-radius: 18px;
    background: #a02f7a;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Show the map</button>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a button \`Try it for a week\`, padding \`19px 38px\`, no border, corners \`14px\`
- ground \`#c1121f\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Page khaali hai. Ye banao:

- button \`Try it for a week\`, padding \`19px 38px\`, bina border, kone \`14px\`
- zameen \`#c1121f\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: '', test: 'return ck(["button=Try it for a week","button{padding: 19px 38px; border-top-width: 0px; border-radius: 14px; background-color: #c1121f; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 19px 38px;
    border: 0;
    border-radius: 14px;
    background: #c1121f;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Try it for a week</button>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a button \`Log in\`, padding \`11px 22px\`, no border, corners \`9px\`
- ground \`#1d6fd1\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Page khaali hai. Ye banao:

- button \`Log in\`, padding \`11px 22px\`, bina border, kone \`9px\`
- zameen \`#1d6fd1\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: '', test: 'return ck(["button=Log in","button{padding: 11px 22px; border-top-width: 0px; border-radius: 9px; background-color: #1d6fd1; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 11px 22px;
    border: 0;
    border-radius: 9px;
    background: #1d6fd1;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Log in</button>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a button \`Give a coffee\`, padding \`16px 40px\`, no border, corners \`50px\`
- ground \`#7044e0\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Page khaali hai. Ye banao:

- button \`Give a coffee\`, padding \`16px 40px\`, bina border, kone \`50px\`
- zameen \`#7044e0\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: '', test: 'return ck(["button=Give a coffee","button{padding: 16px 40px; border-top-width: 0px; border-radius: 50px; background-color: #7044e0; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 16px 40px;
    border: 0;
    border-radius: 50px;
    background: #7044e0;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Give a coffee</button>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a button \`Next question\`, padding \`15px 25px\`, no border, corners \`3px\`
- ground \`#3d617d\`, letters \`white\`
- under the mouse (\`button:hover\`) the ground is \`#1b2333\``, hi: `Page khaali hai. Ye banao:

- button \`Next question\`, padding \`15px 25px\`, bina border, kone \`3px\`
- zameen \`#3d617d\`, akshar \`white\`
- mouse ke neeche (\`button:hover\`) zameen \`#1b2333\`` }, starter: '', test: 'return ck(["button=Next question","button{padding: 15px 25px; border-top-width: 0px; border-radius: 3px; background-color: #3d617d; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 15px 25px;
    border: 0;
    border-radius: 3px;
    background: #3d617d;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Next question</button>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** One button, `Find a bed`: `#007c91` with `white` letters, no border, air `14px 34px`, corners `22px`. When the mouse is on it, `#1b2333`.', hi: '**Message (raat ki naav ka captain):** Ek button, `Find a bed`: `#007c91`, akshar `white`, bina border, hawa `14px 34px`, kone `22px`. Mouse aane par `#1b2333`.' }, starter: '', test: 'return ck(["button=Find a bed","button{padding: 14px 34px; border-top-width: 0px; border-radius: 22px; background-color: #007c91; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 14px 34px;
    border: 0;
    border-radius: 22px;
    background: #007c91;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Find a bed</button>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** One button, `Turn it up`: `#b77900` with `white` letters, no border, air `21px 42px`, corners `0px`. When the mouse is on it, `#1b2333`.', hi: '**Message (dukaan jo kal khul rahi hai):** Ek button, `Turn it up`: `#b77900`, akshar `white`, bina border, hawa `21px 42px`, kone `0px`. Mouse aane par `#1b2333`.' }, starter: '', test: 'return ck(["button=Turn it up","button{padding: 21px 42px; border-top-width: 0px; border-radius: 0px; background-color: #b77900; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 21px 42px;
    border: 0;
    border-radius: 0px;
    background: #b77900;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Turn it up</button>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** One button, `Write to us`: `#d02f66` with `white` letters, no border, air `13px 30px`, corners `15px`. When the mouse is on it, `#1b2333`.', hi: '**Message (Omar, aakhri minute par):** Ek button, `Write to us`: `#d02f66`, akshar `white`, bina border, hawa `13px 30px`, kone `15px`. Mouse aane par `#1b2333`.' }, starter: '', test: 'return ck(["button=Write to us","button{padding: 13px 30px; border-top-width: 0px; border-radius: 15px; background-color: #d02f66; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 13px 30px;
    border: 0;
    border-radius: 15px;
    background: #d02f66;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>Write to us</button>` } },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** One button, `One more`: `#5c7f2e` with `white` letters, no border, air `18px 28px`, corners `60px`. When the mouse is on it, `#1b2333`.', hi: '**Message (chaalis bachchon wali teacher):** Ek button, `One more`: `#5c7f2e`, akshar `white`, bina border, hawa `18px 28px`, kone `60px`. Mouse aane par `#1b2333`.' }, starter: '', test: 'return ck(["button=One more","button{padding: 18px 28px; border-top-width: 0px; border-radius: 60px; background-color: #5c7f2e; color: white}","rule:button:hover{background-color: #1b2333}"]);', solution: `<style>
  button {
    padding: 18px 28px;
    border: 0;
    border-radius: 60px;
    background: #5c7f2e;
    color: white;
  }
  button:hover { background: #1b2333; }
</style>
<button>One more</button>` } },
  ],
};
