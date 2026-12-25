export default {
  id: 'master-position',
  title: { en: 'Master: Things on top of things', hi: 'Master: Cheezon ke upar cheezein' },
  blocks: [
    { en: `One skill, twenty times: **Things on top of things**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

The outer box gets \`position: relative\`, the thing on it \`position: absolute\` with \`top\`, \`right\`, \`bottom\`, \`left\`.`, hi: `Ek skill, bees baar: **Cheezon ke upar cheezein**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Bahar wale box ko \`position: relative\`, uspar rakhi cheez ko \`position: absolute\` aur \`top\`, \`right\`, \`bottom\`, \`left\`.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .photo { position: relative; width: 280px; }
  .photo img { width: 100%; }
  .photo b { position: absolute; top: 10px; right: 10px; background: #e2512f; color: white; }
</style>
<div class="photo"><img src="photos/cup.jpg" alt="Cup"><b>New</b></div>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/cup.jpg\` over the whole width and \`<b>New</b>\`
- the \`b\` lies on the photo: \`top: 10px; right: 10px\`
- ground \`#3d617d\`, letters \`white\`, padding \`6px 14px\`, corners \`99px\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/cup.jpg\` poori chaudai mein aur \`<b>New</b>\`
- \`b\` photo ke upar: \`top: 10px; right: 10px\`
- zameen \`#3d617d\`, akshar \`white\`, padding \`6px 14px\`, kone \`99px\`` }, starter: `<style>
  .photo { ___; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    ___;
    ___: 10px;
    right: 10px;
    padding: 6px 14px;
    background: #3d617d;
    color: white;
    border-radius: 99px;
  }
</style>
<div class="photo">
  <img src="photos/cup.jpg" alt="">
  <b>New</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/cup.jpg\\"]",".photo b=New",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 10px; right: 10px; padding: 6px 14px; background-color: #3d617d; color: white; border-radius: 99px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 10px;
    right: 10px;
    padding: 6px 14px;
    background: #3d617d;
    color: white;
    border-radius: 99px;
  }
</style>
<div class="photo">
  <img src="photos/cup.jpg" alt="">
  <b>New</b>
</div>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/sea.jpg\` over the whole width and \`<b>From ₹900</b>\`
- the \`b\` lies on the photo: \`bottom: 14px; left: 14px\`
- ground \`#007c91\`, letters \`white\`, padding \`6px 14px\`, corners \`8px\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/sea.jpg\` poori chaudai mein aur \`<b>From ₹900</b>\`
- \`b\` photo ke upar: \`bottom: 14px; left: 14px\`
- zameen \`#007c91\`, akshar \`white\`, padding \`6px 14px\`, kone \`8px\`` }, starter: `<style>
  .photo { ___; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    ___;
    ___: 14px;
    left: 14px;
    padding: 6px 14px;
    background: #007c91;
    color: white;
    border-radius: 8px;
  }
</style>
<div class="photo">
  <img src="photos/sea.jpg" alt="">
  <b>From ₹900</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/sea.jpg\\"]",".photo b=From ₹900",".photo{position: relative; width: 300px}",".photo b{position: absolute; bottom: 14px; left: 14px; padding: 6px 14px; background-color: #007c91; color: white; border-radius: 8px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    bottom: 14px;
    left: 14px;
    padding: 6px 14px;
    background: #007c91;
    color: white;
    border-radius: 8px;
  }
</style>
<div class="photo">
  <img src="photos/sea.jpg" alt="">
  <b>From ₹900</b>
</div>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/ring.jpg\` over the whole width and \`<b>Only one</b>\`
- the \`b\` lies on the photo: \`top: 16px; left: 16px\`
- ground \`#b77900\`, letters \`white\`, padding \`6px 14px\`, corners \`0px\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/ring.jpg\` poori chaudai mein aur \`<b>Only one</b>\`
- \`b\` photo ke upar: \`top: 16px; left: 16px\`
- zameen \`#b77900\`, akshar \`white\`, padding \`6px 14px\`, kone \`0px\`` }, starter: `<style>
  .photo { ___; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    ___;
    ___: 16px;
    left: 16px;
    padding: 6px 14px;
    background: #b77900;
    color: white;
    border-radius: 0px;
  }
</style>
<div class="photo">
  <img src="photos/ring.jpg" alt="">
  <b>Only one</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/ring.jpg\\"]",".photo b=Only one",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 16px; left: 16px; padding: 6px 14px; background-color: #b77900; color: white; border-radius: 0px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 16px;
    left: 16px;
    padding: 6px 14px;
    background: #b77900;
    color: white;
    border-radius: 0px;
  }
</style>
<div class="photo">
  <img src="photos/ring.jpg" alt="">
  <b>Only one</b>
</div>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/rocket.jpg\` over the whole width and \`<b>Live</b>\`
- the \`b\` lies on the photo: \`top: 12px; left: 12px\`
- ground \`#d02f66\`, letters \`white\`, padding \`6px 14px\`, corners \`20px\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/rocket.jpg\` poori chaudai mein aur \`<b>Live</b>\`
- \`b\` photo ke upar: \`top: 12px; left: 12px\`
- zameen \`#d02f66\`, akshar \`white\`, padding \`6px 14px\`, kone \`20px\`` }, starter: `<style>
  .photo { ___; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    ___;
    ___: 12px;
    left: 12px;
    padding: 6px 14px;
    background: #d02f66;
    color: white;
    border-radius: 20px;
  }
</style>
<div class="photo">
  <img src="photos/rocket.jpg" alt="">
  <b>Live</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/rocket.jpg\\"]",".photo b=Live",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 12px; left: 12px; padding: 6px 14px; background-color: #d02f66; color: white; border-radius: 20px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 6px 14px;
    background: #d02f66;
    color: white;
    border-radius: 20px;
  }
</style>
<div class="photo">
  <img src="photos/rocket.jpg" alt="">
  <b>Live</b>
</div>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/cat.jpg\` over the whole width and \`<b>Boss</b>\`
- the \`b\` lies on the photo: \`bottom: 0px; right: 0px\`
- ground \`#5c7f2e\`, letters \`white\`, padding \`6px 14px\`, corners \`12px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/cat.jpg\` poori chaudai mein aur \`<b>Boss</b>\`
- \`b\` photo ke upar: \`bottom: 0px; right: 0px\`
- zameen \`#5c7f2e\`, akshar \`white\`, padding \`6px 14px\`, kone \`12px\`` }, starter: `<style>

</style>
<div class="photo">
  <img src="photos/cat.jpg" alt="">
  <b>Boss</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/cat.jpg\\"]",".photo b=Boss",".photo{position: relative; width: 300px}",".photo b{position: absolute; bottom: 0px; right: 0px; padding: 6px 14px; background-color: #5c7f2e; color: white; border-radius: 12px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    bottom: 0px;
    right: 0px;
    padding: 6px 14px;
    background: #5c7f2e;
    color: white;
    border-radius: 12px;
  }
</style>
<div class="photo">
  <img src="photos/cat.jpg" alt="">
  <b>Boss</b>
</div>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/villa.jpg\` over the whole width and \`<b>Sold</b>\`
- the \`b\` lies on the photo: \`top: 0px; right: 20px\`
- ground \`#7a6a00\`, letters \`white\`, padding \`6px 14px\`, corners \`4px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/villa.jpg\` poori chaudai mein aur \`<b>Sold</b>\`
- \`b\` photo ke upar: \`top: 0px; right: 20px\`
- zameen \`#7a6a00\`, akshar \`white\`, padding \`6px 14px\`, kone \`4px\`` }, starter: `<style>

</style>
<div class="photo">
  <img src="photos/villa.jpg" alt="">
  <b>Sold</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/villa.jpg\\"]",".photo b=Sold",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 0px; right: 20px; padding: 6px 14px; background-color: #7a6a00; color: white; border-radius: 4px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 0px;
    right: 20px;
    padding: 6px 14px;
    background: #7a6a00;
    color: white;
    border-radius: 4px;
  }
</style>
<div class="photo">
  <img src="photos/villa.jpg" alt="">
  <b>Sold</b>
</div>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/watch.jpg\` over the whole width and \`<b>−20 %</b>\`
- the \`b\` lies on the photo: \`top: 18px; right: 18px\`
- ground \`#2f8f2f\`, letters \`white\`, padding \`6px 14px\`, corners \`50px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/watch.jpg\` poori chaudai mein aur \`<b>−20 %</b>\`
- \`b\` photo ke upar: \`top: 18px; right: 18px\`
- zameen \`#2f8f2f\`, akshar \`white\`, padding \`6px 14px\`, kone \`50px\`` }, starter: `<style>

</style>
<div class="photo">
  <img src="photos/watch.jpg" alt="">
  <b>−20 %</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/watch.jpg\\"]",".photo b=−20 %",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 18px; right: 18px; padding: 6px 14px; background-color: #2f8f2f; color: white; border-radius: 50px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 18px;
    right: 18px;
    padding: 6px 14px;
    background: #2f8f2f;
    color: white;
    border-radius: 50px;
  }
</style>
<div class="photo">
  <img src="photos/watch.jpg" alt="">
  <b>−20 %</b>
</div>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/guitar.jpg\` over the whole width and \`<b>Tonight</b>\`
- the \`b\` lies on the photo: \`bottom: 20px; left: 0px\`
- ground \`#12866a\`, letters \`white\`, padding \`6px 14px\`, corners \`6px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/guitar.jpg\` poori chaudai mein aur \`<b>Tonight</b>\`
- \`b\` photo ke upar: \`bottom: 20px; left: 0px\`
- zameen \`#12866a\`, akshar \`white\`, padding \`6px 14px\`, kone \`6px\`` }, starter: `<style>

</style>
<div class="photo">
  <img src="photos/guitar.jpg" alt="">
  <b>Tonight</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/guitar.jpg\\"]",".photo b=Tonight",".photo{position: relative; width: 300px}",".photo b{position: absolute; bottom: 20px; left: 0px; padding: 6px 14px; background-color: #12866a; color: white; border-radius: 6px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    bottom: 20px;
    left: 0px;
    padding: 6px 14px;
    background: #12866a;
    color: white;
    border-radius: 6px;
  }
</style>
<div class="photo">
  <img src="photos/guitar.jpg" alt="">
  <b>Tonight</b>
</div>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/strawberry.jpg\` over the whole width and \`<b>Fresh</b>\`
- the \`b\` lies on the photo: \`top: 8px; left: 8px\`
- ground \`#e2512f\`, letters \`white\`, padding \`6px 14px\`, corners \`30px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/strawberry.jpg\` poori chaudai mein aur \`<b>Fresh</b>\`
- \`b\` photo ke upar: \`top: 8px; left: 8px\`
- zameen \`#e2512f\`, akshar \`white\`, padding \`6px 14px\`, kone \`30px\`` }, starter: `<style>
  .photo { position: fix; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo > .b {
    position: absolut;
    top: 8px;
    left: 8px;
    padding: 6px 14px;
    background: #e2512f;
    color: white;
    border-radius: 30px;
  }
</style>
<div class="photo">
  <img src="photos/strawberry.jpg" alt="">
  <b>Fresh</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/strawberry.jpg\\"]",".photo b=Fresh",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 8px; left: 8px; padding: 6px 14px; background-color: #e2512f; color: white; border-radius: 30px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 8px;
    left: 8px;
    padding: 6px 14px;
    background: #e2512f;
    color: white;
    border-radius: 30px;
  }
</style>
<div class="photo">
  <img src="photos/strawberry.jpg" alt="">
  <b>Fresh</b>
</div>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/peaks.jpg\` over the whole width and \`<b>4,200 m</b>\`
- the \`b\` lies on the photo: \`bottom: 12px; right: 12px\`
- ground \`#a02f7a\`, letters \`white\`, padding \`6px 14px\`, corners \`10px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/peaks.jpg\` poori chaudai mein aur \`<b>4,200 m</b>\`
- \`b\` photo ke upar: \`bottom: 12px; right: 12px\`
- zameen \`#a02f7a\`, akshar \`white\`, padding \`6px 14px\`, kone \`10px\`` }, starter: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo > .b {
    position: absolute;
    bottom: 12px;
    right = 12px;
    padding: 6px 14px;
    background: "#a02f7a";
    color: white;
    border-radius: 10px;
  }
</style>
<div class="photo">
  <img src="photos/peaks.jpg" alt="">
  <b>4,200 m</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/peaks.jpg\\"]",".photo b=4,200 m",".photo{position: relative; width: 300px}",".photo b{position: absolute; bottom: 12px; right: 12px; padding: 6px 14px; background-color: #a02f7a; color: white; border-radius: 10px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    bottom: 12px;
    right: 12px;
    padding: 6px 14px;
    background: #a02f7a;
    color: white;
    border-radius: 10px;
  }
</style>
<div class="photo">
  <img src="photos/peaks.jpg" alt="">
  <b>4,200 m</b>
</div>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/headphones.jpg\` over the whole width and \`<b>Quiet</b>\`
- the \`b\` lies on the photo: \`top: 24px; right: 0px\`
- ground \`#c1121f\`, letters \`white\`, padding \`6px 14px\`, corners \`0px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/headphones.jpg\` poori chaudai mein aur \`<b>Quiet</b>\`
- \`b\` photo ke upar: \`top: 24px; right: 0px\`
- zameen \`#c1121f\`, akshar \`white\`, padding \`6px 14px\`, kone \`0px\`` }, starter: `<style>
  .photo { position: fix; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolut;
    top: 24px;
    right: 0px;
    padding: 6px 14px;
    background: "#c1121f";
    color: white;
    border-radius: 0px;
  }
</style>
<div class="photo">
  <img src="photos/headphones.jpg" alt="">
  <b>Quiet</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/headphones.jpg\\"]",".photo b=Quiet",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 24px; right: 0px; padding: 6px 14px; background-color: #c1121f; color: white; border-radius: 0px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 24px;
    right: 0px;
    padding: 6px 14px;
    background: #c1121f;
    color: white;
    border-radius: 0px;
  }
</style>
<div class="photo">
  <img src="photos/headphones.jpg" alt="">
  <b>Quiet</b>
</div>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/city.jpg\` over the whole width and \`<b>7:42</b>\`
- the \`b\` lies on the photo: \`bottom: 10px; left: 10px\`
- ground \`#1d6fd1\`, letters \`white\`, padding \`6px 14px\`, corners \`16px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/city.jpg\` poori chaudai mein aur \`<b>7:42</b>\`
- \`b\` photo ke upar: \`bottom: 10px; left: 10px\`
- zameen \`#1d6fd1\`, akshar \`white\`, padding \`6px 14px\`, kone \`16px\`` }, starter: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo > .b {
    position: absolut;
    bottom: 10px;
    left = 10px;
    padding: 6px 14px;
    background: #1d6fd1;
    color: white;
    border-radius: 16px;
  }
</style>
<div class="photo">
  <img src="photos/city.jpg" alt="">
  <b>7:42</b>
</div>`, test: 'return ck([".photo img[src=\\"photos/city.jpg\\"]",".photo b=7:42",".photo{position: relative; width: 300px}",".photo b{position: absolute; bottom: 10px; left: 10px; padding: 6px 14px; background-color: #1d6fd1; color: white; border-radius: 16px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    bottom: 10px;
    left: 10px;
    padding: 6px 14px;
    background: #1d6fd1;
    color: white;
    border-radius: 16px;
  }
</style>
<div class="photo">
  <img src="photos/city.jpg" alt="">
  <b>7:42</b>
</div>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/coffee.jpg\` over the whole width and \`<b>8 cups</b>\`
- the \`b\` lies on the photo: \`top: 6px; right: 6px\`
- ground \`#7044e0\`, letters \`white\`, padding \`6px 14px\`, corners \`24px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/coffee.jpg\` poori chaudai mein aur \`<b>8 cups</b>\`
- \`b\` photo ke upar: \`top: 6px; right: 6px\`
- zameen \`#7044e0\`, akshar \`white\`, padding \`6px 14px\`, kone \`24px\`` }, starter: '', test: 'return ck([".photo img[src=\\"photos/coffee.jpg\\"]",".photo b=8 cups",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 6px; right: 6px; padding: 6px 14px; background-color: #7044e0; color: white; border-radius: 24px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 6px;
    right: 6px;
    padding: 6px 14px;
    background: #7044e0;
    color: white;
    border-radius: 24px;
  }
</style>
<div class="photo">
  <img src="photos/coffee.jpg" alt="">
  <b>8 cups</b>
</div>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/cookbook.jpg\` over the whole width and \`<b>Page 42</b>\`
- the \`b\` lies on the photo: \`bottom: 18px; right: 18px\`
- ground \`#3d617d\`, letters \`white\`, padding \`6px 14px\`, corners \`3px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/cookbook.jpg\` poori chaudai mein aur \`<b>Page 42</b>\`
- \`b\` photo ke upar: \`bottom: 18px; right: 18px\`
- zameen \`#3d617d\`, akshar \`white\`, padding \`6px 14px\`, kone \`3px\`` }, starter: '', test: 'return ck([".photo img[src=\\"photos/cookbook.jpg\\"]",".photo b=Page 42",".photo{position: relative; width: 300px}",".photo b{position: absolute; bottom: 18px; right: 18px; padding: 6px 14px; background-color: #3d617d; color: white; border-radius: 3px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    bottom: 18px;
    right: 18px;
    padding: 6px 14px;
    background: #3d617d;
    color: white;
    border-radius: 3px;
  }
</style>
<div class="photo">
  <img src="photos/cookbook.jpg" alt="">
  <b>Page 42</b>
</div>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/desk.jpg\` over the whole width and \`<b>Free</b>\`
- the \`b\` lies on the photo: \`top: 15px; left: 0px\`
- ground \`#007c91\`, letters \`white\`, padding \`6px 14px\`, corners \`14px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/desk.jpg\` poori chaudai mein aur \`<b>Free</b>\`
- \`b\` photo ke upar: \`top: 15px; left: 0px\`
- zameen \`#007c91\`, akshar \`white\`, padding \`6px 14px\`, kone \`14px\`` }, starter: '', test: 'return ck([".photo img[src=\\"photos/desk.jpg\\"]",".photo b=Free",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 15px; left: 0px; padding: 6px 14px; background-color: #007c91; color: white; border-radius: 14px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 15px;
    left: 0px;
    padding: 6px 14px;
    background: #007c91;
    color: white;
    border-radius: 14px;
  }
</style>
<div class="photo">
  <img src="photos/desk.jpg" alt="">
  <b>Free</b>
</div>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`photo\`, \`300px\` wide, in it \`photos/larch.jpg\` over the whole width and \`<b>October</b>\`
- the \`b\` lies on the photo: \`bottom: 0px; left: 0px\`
- ground \`#b77900\`, letters \`white\`, padding \`6px 14px\`, corners \`0px\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`photo\`, \`300px\` chauda, andar \`photos/larch.jpg\` poori chaudai mein aur \`<b>October</b>\`
- \`b\` photo ke upar: \`bottom: 0px; left: 0px\`
- zameen \`#b77900\`, akshar \`white\`, padding \`6px 14px\`, kone \`0px\`` }, starter: '', test: 'return ck([".photo img[src=\\"photos/larch.jpg\\"]",".photo b=October",".photo{position: relative; width: 300px}",".photo b{position: absolute; bottom: 0px; left: 0px; padding: 6px 14px; background-color: #b77900; color: white; border-radius: 0px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    bottom: 0px;
    left: 0px;
    padding: 6px 14px;
    background: #b77900;
    color: white;
    border-radius: 0px;
  }
</style>
<div class="photo">
  <img src="photos/larch.jpg" alt="">
  <b>October</b>
</div>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** On my photo `photos/moon.jpg` (in a `div` with the class `photo`, `300px` wide, the photo fills the width) I want a small label `Full` (a `b`) at `top: 20px; right: 20px`. It is `#d02f66` with `white` letters, padding `6px 14px`, corners `60px`.', hi: '**Message (museum wale Mr Bose):** Meri photo `photos/moon.jpg` par (`div` mein, class `photo`, `300px` chauda, photo poori chaudai bhare) chhota label `Full` (`b`) `top: 20px; right: 20px` par. `#d02f66`, akshar `white`, padding `6px 14px`, kone `60px`.' }, starter: '', test: 'return ck([".photo img[src=\\"photos/moon.jpg\\"]",".photo b=Full",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 20px; right: 20px; padding: 6px 14px; background-color: #d02f66; color: white; border-radius: 60px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 20px;
    right: 20px;
    padding: 6px 14px;
    background: #d02f66;
    color: white;
    border-radius: 60px;
  }
</style>
<div class="photo">
  <img src="photos/moon.jpg" alt="">
  <b>Full</b>
</div>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** On my photo `photos/croissant.jpg` (in a `div` with the class `photo`, `300px` wide, the photo fills the width) I want a small label `Warm` (a `b`) at `bottom: 16px; left: 16px`. It is `#5c7f2e` with `white` letters, padding `6px 14px`, corners `18px`.', hi: '**Message (Farida, football coach):** Meri photo `photos/croissant.jpg` par (`div` mein, class `photo`, `300px` chauda, photo poori chaudai bhare) chhota label `Warm` (`b`) `bottom: 16px; left: 16px` par. `#5c7f2e`, akshar `white`, padding `6px 14px`, kone `18px`.' }, starter: '', test: 'return ck([".photo img[src=\\"photos/croissant.jpg\\"]",".photo b=Warm",".photo{position: relative; width: 300px}",".photo b{position: absolute; bottom: 16px; left: 16px; padding: 6px 14px; background-color: #5c7f2e; color: white; border-radius: 18px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    bottom: 16px;
    left: 16px;
    padding: 6px 14px;
    background: #5c7f2e;
    color: white;
    border-radius: 18px;
  }
</style>
<div class="photo">
  <img src="photos/croissant.jpg" alt="">
  <b>Warm</b>
</div>` } },
    { exercise: { task: { en: '**Message (from your little brother):** On my photo `photos/tools.jpg` (in a `div` with the class `photo`, `300px` wide, the photo fills the width) I want a small label `To borrow` (a `b`) at `top: 0px; left: 0px`. It is `#7a6a00` with `white` letters, padding `6px 14px`, corners `9px`.', hi: '**Message (Tumhara chhota bhai):** Meri photo `photos/tools.jpg` par (`div` mein, class `photo`, `300px` chauda, photo poori chaudai bhare) chhota label `To borrow` (`b`) `top: 0px; left: 0px` par. `#7a6a00`, akshar `white`, padding `6px 14px`, kone `9px`.' }, starter: '', test: 'return ck([".photo img[src=\\"photos/tools.jpg\\"]",".photo b=To borrow",".photo{position: relative; width: 300px}",".photo b{position: absolute; top: 0px; left: 0px; padding: 6px 14px; background-color: #7a6a00; color: white; border-radius: 9px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    top: 0px;
    left: 0px;
    padding: 6px 14px;
    background: #7a6a00;
    color: white;
    border-radius: 9px;
  }
</style>
<div class="photo">
  <img src="photos/tools.jpg" alt="">
  <b>To borrow</b>
</div>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** On my photo `photos/serum.jpg` (in a `div` with the class `photo`, `300px` wide, the photo fills the width) I want a small label `Rose` (a `b`) at `bottom: 22px; right: 10px`. It is `#2f8f2f` with `white` letters, padding `6px 14px`, corners `40px`.', hi: '**Message (raat ki naav ka captain):** Meri photo `photos/serum.jpg` par (`div` mein, class `photo`, `300px` chauda, photo poori chaudai bhare) chhota label `Rose` (`b`) `bottom: 22px; right: 10px` par. `#2f8f2f`, akshar `white`, padding `6px 14px`, kone `40px`.' }, starter: '', test: 'return ck([".photo img[src=\\"photos/serum.jpg\\"]",".photo b=Rose",".photo{position: relative; width: 300px}",".photo b{position: absolute; bottom: 22px; right: 10px; padding: 6px 14px; background-color: #2f8f2f; color: white; border-radius: 40px}"]);', solution: `<style>
  .photo { position: relative; width: 300px; }
  .photo img { display: block; width: 100%; }
  .photo b {
    position: absolute;
    bottom: 22px;
    right: 10px;
    padding: 6px 14px;
    background: #2f8f2f;
    color: white;
    border-radius: 40px;
  }
</style>
<div class="photo">
  <img src="photos/serum.jpg" alt="">
  <b>Rose</b>
</div>` } },
  ],
};
