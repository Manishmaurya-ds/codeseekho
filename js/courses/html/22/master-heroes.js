export default {
  id: 'master-heroes',
  title: { en: 'Master: First screens with a photo', hi: 'Master: Photo wali pehli screen' },
  blocks: [
    { en: `One skill, twenty times: **First screens with a photo**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

The photo lies behind the text as a \`background\`, with a dark gradient over it, so white letters can be read. \`min-height\` gives it size.`, hi: `Ek skill, bees baar: **Photo wali pehli screen**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Photo text ke peeche \`background\` ban kar, uspar gehra gradient, taaki safed akshar padhe jaayen. \`min-height\` size deta hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .hero { min-height: 260px; padding: 30px; color: white; background: linear-gradient(#0008, #0008), url(photos/sea.jpg) center / cover; }
</style>
<div class="hero"><h1>Slow boats</h1></div>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`section\` with the class \`hero\`: \`Above the last road\` (h1) and a link \`Walk with us\` to \`#go\`
- behind it \`photos/peaks.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`420px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: end\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`section\`, class \`hero\`: \`Above the last road\` (h1) aur link \`Walk with us\`, \`#go\` par
- peeche \`photos/peaks.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`420px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: end\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>
  .hero {
    ___: 420px;
    display: grid;
    ___: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: ___(#0007, #0007), ___(photos/peaks.jpg) center / ___;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Above the last road</h1>
  <a href="#go">Walk with us</a>
</section>`, test: `return ck([".hero h1=Above the last road",".hero a[href=\\"#go\\"]=Walk with us",".hero{min-height: 420px; display: grid; align-content: end; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /peaks\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/peaks.jpg.","Background: photos/peaks.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 420px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/peaks.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Above the last road</h1>
  <a href="#go">Walk with us</a>
</section>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`section\` with the class \`hero\`: \`Four mornings on the water\` (h1) and a link \`See the route\` to \`#go\`
- behind it \`photos/sea.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`460px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: center\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`section\`, class \`hero\`: \`Four mornings on the water\` (h1) aur link \`See the route\`, \`#go\` par
- peeche \`photos/sea.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`460px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: center\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>
  .hero {
    ___: 460px;
    display: grid;
    ___: center;
    justify-items: start;
    padding: 30px;
    color: white;
    background: ___(#0007, #0007), ___(photos/sea.jpg) center / ___;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Four mornings on the water</h1>
  <a href="#go">See the route</a>
</section>`, test: `return ck([".hero h1=Four mornings on the water",".hero a[href=\\"#go\\"]=See the route",".hero{min-height: 460px; display: grid; align-content: center; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /sea\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/sea.jpg.","Background: photos/sea.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 460px;
    display: grid;
    align-content: center;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/sea.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Four mornings on the water</h1>
  <a href="#go">See the route</a>
</section>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`section\` with the class \`hero\`: \`The path knows the way\` (h1) and a link \`Take the map\` to \`#go\`
- behind it \`photos/forest.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`400px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: start\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`section\`, class \`hero\`: \`The path knows the way\` (h1) aur link \`Take the map\`, \`#go\` par
- peeche \`photos/forest.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`400px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: start\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>
  .hero {
    ___: 400px;
    display: grid;
    ___: start;
    justify-items: start;
    padding: 30px;
    color: white;
    background: ___(#0007, #0007), ___(photos/forest.jpg) center / ___;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>The path knows the way</h1>
  <a href="#go">Take the map</a>
</section>`, test: `return ck([".hero h1=The path knows the way",".hero a[href=\\"#go\\"]=Take the map",".hero{min-height: 400px; display: grid; align-content: start; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /forest\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/forest.jpg.","Background: photos/forest.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 400px;
    display: grid;
    align-content: start;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/forest.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>The path knows the way</h1>
  <a href="#go">Take the map</a>
</section>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`section\` with the class \`hero\`: \`Everybody is late\` (h1) and a link \`Slow down\` to \`#go\`
- behind it \`photos/city.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`440px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: end\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`section\`, class \`hero\`: \`Everybody is late\` (h1) aur link \`Slow down\`, \`#go\` par
- peeche \`photos/city.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`440px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: end\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>
  .hero {
    ___: 440px;
    display: grid;
    ___: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: ___(#0007, #0007), ___(photos/city.jpg) center / ___;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Everybody is late</h1>
  <a href="#go">Slow down</a>
</section>`, test: `return ck([".hero h1=Everybody is late",".hero a[href=\\"#go\\"]=Slow down",".hero{min-height: 440px; display: grid; align-content: end; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /city\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/city.jpg.","Background: photos/city.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 440px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/city.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Everybody is late</h1>
  <a href="#go">Slow down</a>
</section>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`section\` with the class \`hero\`: \`Sleep like a stone\` (h1) and a link \`Find a bed\` to \`#go\`
- behind it \`photos/room.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`480px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: center\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`section\`, class \`hero\`: \`Sleep like a stone\` (h1) aur link \`Find a bed\`, \`#go\` par
- peeche \`photos/room.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`480px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: center\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>

</style>
<section class="hero">
  <h1>Sleep like a stone</h1>
  <a href="#go">Find a bed</a>
</section>`, test: `return ck([".hero h1=Sleep like a stone",".hero a[href=\\"#go\\"]=Find a bed",".hero{min-height: 480px; display: grid; align-content: center; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /room\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/room.jpg.","Background: photos/room.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 480px;
    display: grid;
    align-content: center;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/room.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Sleep like a stone</h1>
  <a href="#go">Find a bed</a>
</section>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`section\` with the class \`hero\`: \`Loud, louder, Friday\` (h1) and a link \`Get a ticket\` to \`#go\`
- behind it \`photos/guitar.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`420px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: end\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`section\`, class \`hero\`: \`Loud, louder, Friday\` (h1) aur link \`Get a ticket\`, \`#go\` par
- peeche \`photos/guitar.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`420px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: end\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>

</style>
<section class="hero">
  <h1>Loud, louder, Friday</h1>
  <a href="#go">Get a ticket</a>
</section>`, test: `return ck([".hero h1=Loud, louder, Friday",".hero a[href=\\"#go\\"]=Get a ticket",".hero{min-height: 420px; display: grid; align-content: end; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /guitar\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/guitar.jpg.","Background: photos/guitar.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 420px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/guitar.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Loud, louder, Friday</h1>
  <a href="#go">Get a ticket</a>
</section>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`section\` with the class \`hero\`: \`Look up tonight\` (h1) and a link \`Join the walk\` to \`#go\`
- behind it \`photos/stars.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`500px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: center\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`section\`, class \`hero\`: \`Look up tonight\` (h1) aur link \`Join the walk\`, \`#go\` par
- peeche \`photos/stars.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`500px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: center\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>

</style>
<section class="hero">
  <h1>Look up tonight</h1>
  <a href="#go">Join the walk</a>
</section>`, test: `return ck([".hero h1=Look up tonight",".hero a[href=\\"#go\\"]=Join the walk",".hero{min-height: 500px; display: grid; align-content: center; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /stars\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/stars.jpg.","Background: photos/stars.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 500px;
    display: grid;
    align-content: center;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/stars.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Look up tonight</h1>
  <a href="#go">Join the walk</a>
</section>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`section\` with the class \`hero\`: \`Sit down, stay long\` (h1) and a link \`See the menu\` to \`#go\`
- behind it \`photos/cafe.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`380px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: end\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`section\`, class \`hero\`: \`Sit down, stay long\` (h1) aur link \`See the menu\`, \`#go\` par
- peeche \`photos/cafe.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`380px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: end\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>

</style>
<section class="hero">
  <h1>Sit down, stay long</h1>
  <a href="#go">See the menu</a>
</section>`, test: `return ck([".hero h1=Sit down, stay long",".hero a[href=\\"#go\\"]=See the menu",".hero{min-height: 380px; display: grid; align-content: end; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /cafe\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/cafe.jpg.","Background: photos/cafe.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 380px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/cafe.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Sit down, stay long</h1>
  <a href="#go">See the menu</a>
</section>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`section\` with the class \`hero\`: \`Eight cups, one table\` (h1) and a link \`Taste them\` to \`#go\`
- behind it \`photos/coffee.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`430px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: start\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`section\`, class \`hero\`: \`Eight cups, one table\` (h1) aur link \`Taste them\`, \`#go\` par
- peeche \`photos/coffee.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`430px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: start\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>
  .hero {
    min-hight: 430px;
    display: grid;
    align-content: start;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/coffee.jpg center / cover;
  }
  .hero.a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Eight cups, one table</h1>
  <a href="#go">Taste them</a>
</section>`, test: `return ck([".hero h1=Eight cups, one table",".hero a[href=\\"#go\\"]=Taste them",".hero{min-height: 430px; display: grid; align-content: start; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /coffee\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/coffee.jpg.","Background: photos/coffee.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 430px;
    display: grid;
    align-content: start;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/coffee.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Eight cups, one table</h1>
  <a href="#go">Taste them</a>
</section>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`section\` with the class \`hero\`: \`The house at the end\` (h1) and a link \`Ask for a week\` to \`#go\`
- behind it \`photos/villa.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`470px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: end\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`section\`, class \`hero\`: \`The house at the end\` (h1) aur link \`Ask for a week\`, \`#go\` par
- peeche \`photos/villa.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`470px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: end\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>
  .hero, {
    min-height: 470px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007) url(photos/villa.jpg center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>The house at the end</h1>
  <a href="#go">Ask for a week</a>
</section>`, test: `return ck([".hero h1=The house at the end",".hero a[href=\\"#go\\"]=Ask for a week",".hero{min-height: 470px; display: grid; align-content: end; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /villa\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/villa.jpg.","Background: photos/villa.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 470px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/villa.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>The house at the end</h1>
  <a href="#go">Ask for a week</a>
</section>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`section\` with the class \`hero\`: \`Rain on seven hills\` (h1) and a link \`Take boots\` to \`#go\`
- behind it \`photos/hills.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`410px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: center\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`section\`, class \`hero\`: \`Rain on seven hills\` (h1) aur link \`Take boots\`, \`#go\` par
- peeche \`photos/hills.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`410px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: center\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>
  .hero, {
    min-hight: 410px;
    display: grid;
    align-content: center;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/hills.jpg) center / cover;
  }
  .hero.a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Rain on seven hills</h1>
  <a href="#go">Take boots</a>
</section>`, test: `return ck([".hero h1=Rain on seven hills",".hero a[href=\\"#go\\"]=Take boots",".hero{min-height: 410px; display: grid; align-content: center; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /hills\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/hills.jpg.","Background: photos/hills.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 410px;
    display: grid;
    align-content: center;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/hills.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Rain on seven hills</h1>
  <a href="#go">Take boots</a>
</section>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`section\` with the class \`hero\`: \`A desk by the window\` (h1) and a link \`Try a day\` to \`#go\`
- behind it \`photos/workspace.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`390px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: start\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`section\`, class \`hero\`: \`A desk by the window\` (h1) aur link \`Try a day\`, \`#go\` par
- peeche \`photos/workspace.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`390px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: start\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: `<style>
  .hero {
    min-height: 390px;
    display: grid;
    align-content: start;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007) url(photos/workspace.jpg center / cover;
  }
  .hero.a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>A desk by the window</h1>
  <a href="#go">Try a day</a>
</section>`, test: `return ck([".hero h1=A desk by the window",".hero a[href=\\"#go\\"]=Try a day",".hero{min-height: 390px; display: grid; align-content: start; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /workspace\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/workspace.jpg.","Background: photos/workspace.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 390px;
    display: grid;
    align-content: start;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/workspace.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>A desk by the window</h1>
  <a href="#go">Try a day</a>
</section>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`section\` with the class \`hero\`: \`Food of my aunt\` (h1) and a link \`Read a page\` to \`#go\`
- behind it \`photos/cookbook.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`450px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: end\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Page khaali hai. Ye banao:

- \`section\`, class \`hero\`: \`Food of my aunt\` (h1) aur link \`Read a page\`, \`#go\` par
- peeche \`photos/cookbook.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`450px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: end\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: '', test: `return ck([".hero h1=Food of my aunt",".hero a[href=\\"#go\\"]=Read a page",".hero{min-height: 450px; display: grid; align-content: end; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /cookbook\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/cookbook.jpg.","Background: photos/cookbook.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 450px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/cookbook.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Food of my aunt</h1>
  <a href="#go">Read a page</a>
</section>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`section\` with the class \`hero\`: \`It was closer that night\` (h1) and a link \`See more\` to \`#go\`
- behind it \`photos/moon.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`520px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: center\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Page khaali hai. Ye banao:

- \`section\`, class \`hero\`: \`It was closer that night\` (h1) aur link \`See more\`, \`#go\` par
- peeche \`photos/moon.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`520px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: center\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: '', test: `return ck([".hero h1=It was closer that night",".hero a[href=\\"#go\\"]=See more",".hero{min-height: 520px; display: grid; align-content: center; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /moon\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/moon.jpg.","Background: photos/moon.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 520px;
    display: grid;
    align-content: center;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/moon.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>It was closer that night</h1>
  <a href="#go">See more</a>
</section>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`section\` with the class \`hero\`: \`Butter, folded often\` (h1) and a link \`What is warm\` to \`#go\`
- behind it \`photos/croissant.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`400px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: end\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Page khaali hai. Ye banao:

- \`section\`, class \`hero\`: \`Butter, folded often\` (h1) aur link \`What is warm\`, \`#go\` par
- peeche \`photos/croissant.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`400px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: end\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: '', test: `return ck([".hero h1=Butter, folded often",".hero a[href=\\"#go\\"]=What is warm",".hero{min-height: 400px; display: grid; align-content: end; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /croissant\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/croissant.jpg.","Background: photos/croissant.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 400px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/croissant.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Butter, folded often</h1>
  <a href="#go">What is warm</a>
</section>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`section\` with the class \`hero\`: \`Finish the book here\` (h1) and a link \`Book a week\` to \`#go\`
- behind it \`photos/desk.jpg\`, in the middle, as \`cover\`, with a gradient from \`#0007\` to \`#0007\` over it
- at least \`440px\` high, padding \`30px\`, letters \`white\`, grid with \`align-content: start\` and \`justify-items: start\`
- the link: ground \`white\`, letters \`black\`, padding \`14px 26px\``, hi: `Page khaali hai. Ye banao:

- \`section\`, class \`hero\`: \`Finish the book here\` (h1) aur link \`Book a week\`, \`#go\` par
- peeche \`photos/desk.jpg\`, beech mein, \`cover\`, uspar \`#0007\` se \`#0007\` ka gradient
- kam se kam \`440px\` oonchi, padding \`30px\`, akshar \`white\`, grid, \`align-content: start\` aur \`justify-items: start\`
- link: zameen \`white\`, akshar \`black\`, padding \`14px 26px\`` }, starter: '', test: `return ck([".hero h1=Finish the book here",".hero a[href=\\"#go\\"]=Book a week",".hero{min-height: 440px; display: grid; align-content: start; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /desk\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/desk.jpg.","Background: photos/desk.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 440px;
    display: grid;
    align-content: start;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/desk.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Finish the book here</h1>
  <a href="#go">Book a week</a>
</section>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from your little brother):** First screen (`section`, class `hero`): my photo `photos/tools.jpg` fills it (`cover`, middle), a gradient `#0007` to `#0007` makes it darker. At least `460px` high, padding `30px`, `white` letters. Title `Everything can be fixed` (h1), below it a link `Bring it in` to `#go`: `white`, `black` letters, padding `14px 26px`. Use grid, `align-content: center`, `justify-items: start`.', hi: '**Message (Tumhara chhota bhai):** Pehli screen (`section`, class `hero`): meri photo `photos/tools.jpg` use bhare (`cover`, beech mein), `#0007` se `#0007` ka gradient use gehra kare. Kam se kam `460px` oonchi, padding `30px`, akshar `white`. Title `Everything can be fixed` (h1), neeche link `Bring it in`, `#go` par: `white`, akshar `black`, padding `14px 26px`. Grid, `align-content: center`, `justify-items: start`.' }, starter: '', test: `return ck([".hero h1=Everything can be fixed",".hero a[href=\\"#go\\"]=Bring it in",".hero{min-height: 460px; display: grid; align-content: center; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /tools\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/tools.jpg.","Background: photos/tools.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 460px;
    display: grid;
    align-content: center;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/tools.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Everything can be fixed</h1>
  <a href="#go">Bring it in</a>
</section>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** First screen (`section`, class `hero`): my photo `photos/larch.jpg` fills it (`cover`, middle), a gradient `#0007` to `#0007` makes it darker. At least `420px` high, padding `30px`, `white` letters. Title `October did this` (h1), below it a link `Walk in it` to `#go`: `white`, `black` letters, padding `14px 26px`. Use grid, `align-content: end`, `justify-items: start`.', hi: '**Message (raat ki naav ka captain):** Pehli screen (`section`, class `hero`): meri photo `photos/larch.jpg` use bhare (`cover`, beech mein), `#0007` se `#0007` ka gradient use gehra kare. Kam se kam `420px` oonchi, padding `30px`, akshar `white`. Title `October did this` (h1), neeche link `Walk in it`, `#go` par: `white`, akshar `black`, padding `14px 26px`. Grid, `align-content: end`, `justify-items: start`.' }, starter: '', test: `return ck([".hero h1=October did this",".hero a[href=\\"#go\\"]=Walk in it",".hero{min-height: 420px; display: grid; align-content: end; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /larch\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/larch.jpg.","Background: photos/larch.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 420px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/larch.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>October did this</h1>
  <a href="#go">Walk in it</a>
</section>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** First screen (`section`, class `hero`): my photo `photos/watch.jpg` fills it (`cover`, middle), a gradient `#0007` to `#0007` makes it darker. At least `490px` high, padding `30px`, `white` letters. Title `Time, made by hand` (h1), below it a link `Look inside` to `#go`: `white`, `black` letters, padding `14px 26px`. Use grid, `align-content: start`, `justify-items: start`.', hi: '**Message (dukaan jo kal khul rahi hai):** Pehli screen (`section`, class `hero`): meri photo `photos/watch.jpg` use bhare (`cover`, beech mein), `#0007` se `#0007` ka gradient use gehra kare. Kam se kam `490px` oonchi, padding `30px`, akshar `white`. Title `Time, made by hand` (h1), neeche link `Look inside`, `#go` par: `white`, akshar `black`, padding `14px 26px`. Grid, `align-content: start`, `justify-items: start`.' }, starter: '', test: `return ck([".hero h1=Time, made by hand",".hero a[href=\\"#go\\"]=Look inside",".hero{min-height: 490px; display: grid; align-content: start; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /watch\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/watch.jpg.","Background: photos/watch.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 490px;
    display: grid;
    align-content: start;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/watch.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Time, made by hand</h1>
  <a href="#go">Look inside</a>
</section>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** First screen (`section`, class `hero`): my photo `photos/spacewalk.jpg` fills it (`cover`, middle), a gradient `#0007` to `#0007` makes it darker. At least `510px` high, padding `30px`, `white` letters. Title `Work with a view` (h1), below it a link `Send your letter` to `#go`: `white`, `black` letters, padding `14px 26px`. Use grid, `align-content: end`, `justify-items: start`.', hi: '**Message (Omar, aakhri minute par):** Pehli screen (`section`, class `hero`): meri photo `photos/spacewalk.jpg` use bhare (`cover`, beech mein), `#0007` se `#0007` ka gradient use gehra kare. Kam se kam `510px` oonchi, padding `30px`, akshar `white`. Title `Work with a view` (h1), neeche link `Send your letter`, `#go` par: `white`, akshar `black`, padding `14px 26px`. Grid, `align-content: end`, `justify-items: start`.' }, starter: '', test: `return ck([".hero h1=Work with a view",".hero a[href=\\"#go\\"]=Send your letter",".hero{min-height: 510px; display: grid; align-content: end; justify-items: start; padding: 30px; color: white; background-size: auto, cover}",["js:/gradient/.test(getComputedStyle($('.hero')).backgroundImage) && /spacewalk\\\\.jpg/.test(getComputedStyle($('.hero')).backgroundImage)","The background should be a gradient over photos/spacewalk.jpg.","Background: photos/spacewalk.jpg ke upar gradient ho."],".hero a{background-color: white; color: black; padding: 14px 26px}"]);`, solution: `<style>
  .hero {
    min-height: 510px;
    display: grid;
    align-content: end;
    justify-items: start;
    padding: 30px;
    color: white;
    background: linear-gradient(#0007, #0007), url(photos/spacewalk.jpg) center / cover;
  }
  .hero a { padding: 14px 26px; background: white; color: black; }
</style>
<section class="hero">
  <h1>Work with a view</h1>
  <a href="#go">Send your letter</a>
</section>` } },
  ],
};
