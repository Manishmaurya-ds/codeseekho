export default {
  id: 'master-cards',
  title: { en: 'Master: Cards with a photo', hi: 'Master: Photo wale cards' },
  blocks: [
    { en: `One skill, twenty times: **Cards with a photo**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

A box with \`overflow: hidden\`, so the photo gets the round corners too. The photo: \`width: 100%\`, a height, \`object-fit: cover\`.`, hi: `Ek skill, bees baar: **Photo wale cards**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Box par \`overflow: hidden\`, taaki photo ke kone bhi gol hon. Photo: \`width: 100%\`, height, \`object-fit: cover\`.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .card { width: 260px; border-radius: 20px; overflow: hidden; background: #fff7e0; }
  .card img { width: 100%; height: 150px; object-fit: cover; }
</style>
<div class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Tea</h3></div>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- \`.card\`: width \`260px\`, corners \`20px\`, ground \`#fff0ec\`, letters \`#4c1f15\`, nothing looks out at the corners
- the photo \`photos/croissant.jpg\` (alt \`Croissant\`) as wide as the card, \`170px\` high, cut and not pressed
- \`h3\`: \`Butter croissant\`, below it \`p\`: \`₹120\` in \`#e2512f\`, weight \`700\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`.card\`: width \`260px\`, kone \`20px\`, zameen \`#fff0ec\`, akshar \`#4c1f15\`, konon se kuch bahar na jhaanke
- photo \`photos/croissant.jpg\` (alt \`Croissant\`) card jitni chaudi, \`170px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Butter croissant\`, neeche \`p\`: \`₹120\`, \`#e2512f\` mein, weight \`700\`` }, starter: `<style>
  .card { width: 260px; border-radius: 20px; ___: hidden; background: #fff0ec; color: #4c1f15; }
  .card img { display: block; width: ___; height: 170px; ___: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #e2512f; ___: 700; }
</style>
<div class="card">
  <img src="photos/croissant.jpg" alt="Croissant">
  <h3>Butter croissant</h3>
  <p>₹120</p>
</div>`, test: 'return ck([".card img[src=\\"photos/croissant.jpg\\"][alt=\\"Croissant\\"]",".card h3=Butter croissant",".card p=₹120",".card{width: 260px; border-radius: 20px; overflow-x: hidden; background-color: #fff0ec; color: #4c1f15}",".card img{height: 170px; width: 260px; object-fit: cover}",".card p{color: #e2512f; font-weight: 700}"]);', solution: `<style>
  .card { width: 260px; border-radius: 20px; overflow: hidden; background: #fff0ec; color: #4c1f15; }
  .card img { display: block; width: 100%; height: 170px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #e2512f; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/croissant.jpg" alt="Croissant">
  <h3>Butter croissant</h3>
  <p>₹120</p>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- \`.card\`: width \`280px\`, corners \`8px\`, ground \`#e6fbff\`, letters \`#08404a\`, nothing looks out at the corners
- the photo \`photos/watch.jpg\` (alt \`Watch\`) as wide as the card, \`200px\` high, cut and not pressed
- \`h3\`: \`Meridian one\`, below it \`p\`: \`₹24,000\` in \`#007c91\`, weight \`700\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`.card\`: width \`280px\`, kone \`8px\`, zameen \`#e6fbff\`, akshar \`#08404a\`, konon se kuch bahar na jhaanke
- photo \`photos/watch.jpg\` (alt \`Watch\`) card jitni chaudi, \`200px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Meridian one\`, neeche \`p\`: \`₹24,000\`, \`#007c91\` mein, weight \`700\`` }, starter: `<style>
  .card { width: 280px; border-radius: 8px; ___: hidden; background: #e6fbff; color: #08404a; }
  .card img { display: block; width: ___; height: 200px; ___: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #007c91; ___: 700; }
</style>
<div class="card">
  <img src="photos/watch.jpg" alt="Watch">
  <h3>Meridian one</h3>
  <p>₹24,000</p>
</div>`, test: 'return ck([".card img[src=\\"photos/watch.jpg\\"][alt=\\"Watch\\"]",".card h3=Meridian one",".card p=₹24,000",".card{width: 280px; border-radius: 8px; overflow-x: hidden; background-color: #e6fbff; color: #08404a}",".card img{height: 200px; width: 280px; object-fit: cover}",".card p{color: #007c91; font-weight: 700}"]);', solution: `<style>
  .card { width: 280px; border-radius: 8px; overflow: hidden; background: #e6fbff; color: #08404a; }
  .card img { display: block; width: 100%; height: 200px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #007c91; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/watch.jpg" alt="Watch">
  <h3>Meridian one</h3>
  <p>₹24,000</p>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- \`.card\`: width \`300px\`, corners \`26px\`, ground \`#1b2a49\`, letters \`#f5efe0\`, nothing looks out at the corners
- the photo \`photos/sea.jpg\` (alt \`Sea\`) as wide as the card, \`160px\` high, cut and not pressed
- \`h3\`: \`Three nights by the sea\`, below it \`p\`: \`₹9,800\` in \`#ffcf5c\`, weight \`700\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`.card\`: width \`300px\`, kone \`26px\`, zameen \`#1b2a49\`, akshar \`#f5efe0\`, konon se kuch bahar na jhaanke
- photo \`photos/sea.jpg\` (alt \`Sea\`) card jitni chaudi, \`160px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Three nights by the sea\`, neeche \`p\`: \`₹9,800\`, \`#ffcf5c\` mein, weight \`700\`` }, starter: `<style>
  .card { width: 300px; border-radius: 26px; ___: hidden; background: #1b2a49; color: #f5efe0; }
  .card img { display: block; width: ___; height: 160px; ___: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #ffcf5c; ___: 700; }
</style>
<div class="card">
  <img src="photos/sea.jpg" alt="Sea">
  <h3>Three nights by the sea</h3>
  <p>₹9,800</p>
</div>`, test: 'return ck([".card img[src=\\"photos/sea.jpg\\"][alt=\\"Sea\\"]",".card h3=Three nights by the sea",".card p=₹9,800",".card{width: 300px; border-radius: 26px; overflow-x: hidden; background-color: #1b2a49; color: #f5efe0}",".card img{height: 160px; width: 300px; object-fit: cover}",".card p{color: #ffcf5c; font-weight: 700}"]);', solution: `<style>
  .card { width: 300px; border-radius: 26px; overflow: hidden; background: #1b2a49; color: #f5efe0; }
  .card img { display: block; width: 100%; height: 160px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #ffcf5c; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/sea.jpg" alt="Sea">
  <h3>Three nights by the sea</h3>
  <p>₹9,800</p>
</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- \`.card\`: width \`250px\`, corners \`12px\`, ground \`#fdf6b2\`, letters \`#3d3a00\`, nothing looks out at the corners
- the photo \`photos/cookbook.jpg\` (alt \`Cookbook\`) as wide as the card, \`190px\` high, cut and not pressed
- \`h3\`: \`Food of my aunt\`, below it \`p\`: \`₹640\` in \`#7a6a00\`, weight \`700\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`.card\`: width \`250px\`, kone \`12px\`, zameen \`#fdf6b2\`, akshar \`#3d3a00\`, konon se kuch bahar na jhaanke
- photo \`photos/cookbook.jpg\` (alt \`Cookbook\`) card jitni chaudi, \`190px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Food of my aunt\`, neeche \`p\`: \`₹640\`, \`#7a6a00\` mein, weight \`700\`` }, starter: `<style>
  .card { width: 250px; border-radius: 12px; ___: hidden; background: #fdf6b2; color: #3d3a00; }
  .card img { display: block; width: ___; height: 190px; ___: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #7a6a00; ___: 700; }
</style>
<div class="card">
  <img src="photos/cookbook.jpg" alt="Cookbook">
  <h3>Food of my aunt</h3>
  <p>₹640</p>
</div>`, test: 'return ck([".card img[src=\\"photos/cookbook.jpg\\"][alt=\\"Cookbook\\"]",".card h3=Food of my aunt",".card p=₹640",".card{width: 250px; border-radius: 12px; overflow-x: hidden; background-color: #fdf6b2; color: #3d3a00}",".card img{height: 190px; width: 250px; object-fit: cover}",".card p{color: #7a6a00; font-weight: 700}"]);', solution: `<style>
  .card { width: 250px; border-radius: 12px; overflow: hidden; background: #fdf6b2; color: #3d3a00; }
  .card img { display: block; width: 100%; height: 190px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #7a6a00; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/cookbook.jpg" alt="Cookbook">
  <h3>Food of my aunt</h3>
  <p>₹640</p>
</div>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`.card\`: width \`270px\`, corners \`30px\`, ground \`#e9f7f1\`, letters \`#0f3d33\`, nothing looks out at the corners
- the photo \`photos/guitar.jpg\` (alt \`Guitar\`) as wide as the card, \`180px\` high, cut and not pressed
- \`h3\`: \`First lesson free\`, below it \`p\`: \`₹0\` in \`#12866a\`, weight \`700\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`.card\`: width \`270px\`, kone \`30px\`, zameen \`#e9f7f1\`, akshar \`#0f3d33\`, konon se kuch bahar na jhaanke
- photo \`photos/guitar.jpg\` (alt \`Guitar\`) card jitni chaudi, \`180px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`First lesson free\`, neeche \`p\`: \`₹0\`, \`#12866a\` mein, weight \`700\`` }, starter: `<style>

</style>
<div class="card">
  <img src="photos/guitar.jpg" alt="Guitar">
  <h3>First lesson free</h3>
  <p>₹0</p>
</div>`, test: 'return ck([".card img[src=\\"photos/guitar.jpg\\"][alt=\\"Guitar\\"]",".card h3=First lesson free",".card p=₹0",".card{width: 270px; border-radius: 30px; overflow-x: hidden; background-color: #e9f7f1; color: #0f3d33}",".card img{height: 180px; width: 270px; object-fit: cover}",".card p{color: #12866a; font-weight: 700}"]);', solution: `<style>
  .card { width: 270px; border-radius: 30px; overflow: hidden; background: #e9f7f1; color: #0f3d33; }
  .card img { display: block; width: 100%; height: 180px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #12866a; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/guitar.jpg" alt="Guitar">
  <h3>First lesson free</h3>
  <p>₹0</p>
</div>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`.card\`: width \`240px\`, corners \`16px\`, ground \`#ffe3d3\`, letters \`#40203b\`, nothing looks out at the corners
- the photo \`photos/serum.jpg\` (alt \`Serum\`) as wide as the card, \`210px\` high, cut and not pressed
- \`h3\`: \`Rose and rice water\`, below it \`p\`: \`₹900\` in \`#a02f7a\`, weight \`700\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`.card\`: width \`240px\`, kone \`16px\`, zameen \`#ffe3d3\`, akshar \`#40203b\`, konon se kuch bahar na jhaanke
- photo \`photos/serum.jpg\` (alt \`Serum\`) card jitni chaudi, \`210px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Rose and rice water\`, neeche \`p\`: \`₹900\`, \`#a02f7a\` mein, weight \`700\`` }, starter: `<style>

</style>
<div class="card">
  <img src="photos/serum.jpg" alt="Serum">
  <h3>Rose and rice water</h3>
  <p>₹900</p>
</div>`, test: 'return ck([".card img[src=\\"photos/serum.jpg\\"][alt=\\"Serum\\"]",".card h3=Rose and rice water",".card p=₹900",".card{width: 240px; border-radius: 16px; overflow-x: hidden; background-color: #ffe3d3; color: #40203b}",".card img{height: 210px; width: 240px; object-fit: cover}",".card p{color: #a02f7a; font-weight: 700}"]);', solution: `<style>
  .card { width: 240px; border-radius: 16px; overflow: hidden; background: #ffe3d3; color: #40203b; }
  .card img { display: block; width: 100%; height: 210px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #a02f7a; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/serum.jpg" alt="Serum">
  <h3>Rose and rice water</h3>
  <p>₹900</p>
</div>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`.card\`: width \`290px\`, corners \`0px\`, ground \`#eaf3fd\`, letters \`#10304f\`, nothing looks out at the corners
- the photo \`photos/peaks.jpg\` (alt \`Mountains\`) as wide as the card, \`170px\` high, cut and not pressed
- \`h3\`: \`Seven days, two passes\`, below it \`p\`: \`₹31,000\` in \`#1d6fd1\`, weight \`700\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`.card\`: width \`290px\`, kone \`0px\`, zameen \`#eaf3fd\`, akshar \`#10304f\`, konon se kuch bahar na jhaanke
- photo \`photos/peaks.jpg\` (alt \`Mountains\`) card jitni chaudi, \`170px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Seven days, two passes\`, neeche \`p\`: \`₹31,000\`, \`#1d6fd1\` mein, weight \`700\`` }, starter: `<style>

</style>
<div class="card">
  <img src="photos/peaks.jpg" alt="Mountains">
  <h3>Seven days, two passes</h3>
  <p>₹31,000</p>
</div>`, test: 'return ck([".card img[src=\\"photos/peaks.jpg\\"][alt=\\"Mountains\\"]",".card h3=Seven days, two passes",".card p=₹31,000",".card{width: 290px; border-radius: 0px; overflow-x: hidden; background-color: #eaf3fd; color: #10304f}",".card img{height: 170px; width: 290px; object-fit: cover}",".card p{color: #1d6fd1; font-weight: 700}"]);', solution: `<style>
  .card { width: 290px; border-radius: 0px; overflow: hidden; background: #eaf3fd; color: #10304f; }
  .card img { display: block; width: 100%; height: 170px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #1d6fd1; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/peaks.jpg" alt="Mountains">
  <h3>Seven days, two passes</h3>
  <p>₹31,000</p>
</div>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`.card\`: width \`260px\`, corners \`22px\`, ground \`#231815\`, letters \`#f8e9d8\`, nothing looks out at the corners
- the photo \`photos/pencils.jpg\` (alt \`Pencils\`) as wide as the card, \`150px\` high, cut and not pressed
- \`h3\`: \`Forty-eight colours\`, below it \`p\`: \`₹1,150\` in \`#ff9f5a\`, weight \`700\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`.card\`: width \`260px\`, kone \`22px\`, zameen \`#231815\`, akshar \`#f8e9d8\`, konon se kuch bahar na jhaanke
- photo \`photos/pencils.jpg\` (alt \`Pencils\`) card jitni chaudi, \`150px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Forty-eight colours\`, neeche \`p\`: \`₹1,150\`, \`#ff9f5a\` mein, weight \`700\`` }, starter: `<style>

</style>
<div class="card">
  <img src="photos/pencils.jpg" alt="Pencils">
  <h3>Forty-eight colours</h3>
  <p>₹1,150</p>
</div>`, test: 'return ck([".card img[src=\\"photos/pencils.jpg\\"][alt=\\"Pencils\\"]",".card h3=Forty-eight colours",".card p=₹1,150",".card{width: 260px; border-radius: 22px; overflow-x: hidden; background-color: #231815; color: #f8e9d8}",".card img{height: 150px; width: 260px; object-fit: cover}",".card p{color: #ff9f5a; font-weight: 700}"]);', solution: `<style>
  .card { width: 260px; border-radius: 22px; overflow: hidden; background: #231815; color: #f8e9d8; }
  .card img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #ff9f5a; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/pencils.jpg" alt="Pencils">
  <h3>Forty-eight colours</h3>
  <p>₹1,150</p>
</div>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`.card\`: width \`280px\`, corners \`18px\`, ground \`#dff5d8\`, letters \`#1f3d1a\`, nothing looks out at the corners
- the photo \`photos/headphones.jpg\` (alt \`Headphones\`) as wide as the card, \`220px\` high, cut and not pressed
- \`h3\`: \`Quiet cans\`, below it \`p\`: \`₹6,500\` in \`#2f8f2f\`, weight \`700\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`.card\`: width \`280px\`, kone \`18px\`, zameen \`#dff5d8\`, akshar \`#1f3d1a\`, konon se kuch bahar na jhaanke
- photo \`photos/headphones.jpg\` (alt \`Headphones\`) card jitni chaudi, \`220px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Quiet cans\`, neeche \`p\`: \`₹6,500\`, \`#2f8f2f\` mein, weight \`700\`` }, starter: `<style>
  .card { width: 280px; border-radius: 18px: overflow: none; background: #dff5d8; color: #1f3d1a; }
  .card > .img { display: block; width: 100%; height: 220px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #2f8f2f; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/headphones.jpg" alt="Headphones">
  <h3>Quiet cans</h3>
  <p>₹6,500</p>
</div>`, test: 'return ck([".card img[src=\\"photos/headphones.jpg\\"][alt=\\"Headphones\\"]",".card h3=Quiet cans",".card p=₹6,500",".card{width: 280px; border-radius: 18px; overflow-x: hidden; background-color: #dff5d8; color: #1f3d1a}",".card img{height: 220px; width: 280px; object-fit: cover}",".card p{color: #2f8f2f; font-weight: 700}"]);', solution: `<style>
  .card { width: 280px; border-radius: 18px; overflow: hidden; background: #dff5d8; color: #1f3d1a; }
  .card img { display: block; width: 100%; height: 220px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #2f8f2f; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/headphones.jpg" alt="Headphones">
  <h3>Quiet cans</h3>
  <p>₹6,500</p>
</div>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`.card\`: width \`250px\`, corners \`40px\`, ground \`#0d3b3e\`, letters \`#e6f5f2\`, nothing looks out at the corners
- the photo \`photos/strawberry.jpg\` (alt \`Strawberries\`) as wide as the card, \`180px\` high, cut and not pressed
- \`h3\`: \`Jam course\`, below it \`p\`: \`₹700\` in \`#5fe0c0\`, weight \`700\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`.card\`: width \`250px\`, kone \`40px\`, zameen \`#0d3b3e\`, akshar \`#e6f5f2\`, konon se kuch bahar na jhaanke
- photo \`photos/strawberry.jpg\` (alt \`Strawberries\`) card jitni chaudi, \`180px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Jam course\`, neeche \`p\`: \`₹700\`, \`#5fe0c0\` mein, weight \`700\`` }, starter: `<style>
  .card { width: 250px; border-radius: 40px; overflow: hidden; background: #0d3b3e; color: #e6f5f2; }
  .card > .img { display: block; width: 100%; height: 180px image-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #5fe0c0; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/strawberry.jpg" alt="Strawberries">
  <h3>Jam course</h3>
  <p>₹700</p>
</div>`, test: 'return ck([".card img[src=\\"photos/strawberry.jpg\\"][alt=\\"Strawberries\\"]",".card h3=Jam course",".card p=₹700",".card{width: 250px; border-radius: 40px; overflow-x: hidden; background-color: #0d3b3e; color: #e6f5f2}",".card img{height: 180px; width: 250px; object-fit: cover}",".card p{color: #5fe0c0; font-weight: 700}"]);', solution: `<style>
  .card { width: 250px; border-radius: 40px; overflow: hidden; background: #0d3b3e; color: #e6f5f2; }
  .card img { display: block; width: 100%; height: 180px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #5fe0c0; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/strawberry.jpg" alt="Strawberries">
  <h3>Jam course</h3>
  <p>₹700</p>
</div>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`.card\`: width \`230px\`, corners \`10px\`, ground \`#fafafa\`, letters \`#111111\`, nothing looks out at the corners
- the photo \`photos/telephone.jpg\` (alt \`Telephone\`) as wide as the card, \`190px\` high, cut and not pressed
- \`h3\`: \`Rings like in 1960\`, below it \`p\`: \`₹3,200\` in \`#c1121f\`, weight \`700\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`.card\`: width \`230px\`, kone \`10px\`, zameen \`#fafafa\`, akshar \`#111111\`, konon se kuch bahar na jhaanke
- photo \`photos/telephone.jpg\` (alt \`Telephone\`) card jitni chaudi, \`190px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Rings like in 1960\`, neeche \`p\`: \`₹3,200\`, \`#c1121f\` mein, weight \`700\`` }, starter: `<style>
  .card { width: 230px; border-radius: 10px: overflow: none; background: #fafafa; color: #111111; }
  .card img { display: block; width: 100%; height: 190px object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #c1121f; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/telephone.jpg" alt="Telephone">
  <h3>Rings like in 1960</h3>
  <p>₹3,200</p>
</div>`, test: 'return ck([".card img[src=\\"photos/telephone.jpg\\"][alt=\\"Telephone\\"]",".card h3=Rings like in 1960",".card p=₹3,200",".card{width: 230px; border-radius: 10px; overflow-x: hidden; background-color: #fafafa; color: #111111}",".card img{height: 190px; width: 230px; object-fit: cover}",".card p{color: #c1121f; font-weight: 700}"]);', solution: `<style>
  .card { width: 230px; border-radius: 10px; overflow: hidden; background: #fafafa; color: #111111; }
  .card img { display: block; width: 100%; height: 190px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #c1121f; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/telephone.jpg" alt="Telephone">
  <h3>Rings like in 1960</h3>
  <p>₹3,200</p>
</div>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`.card\`: width \`300px\`, corners \`24px\`, ground \`#f4effe\`, letters \`#2f1b5c\`, nothing looks out at the corners
- the photo \`photos/coffee.jpg\` (alt \`Coffee cups\`) as wide as the card, \`170px\` high, cut and not pressed
- \`h3\`: \`Eight friends, eight cups\`, below it \`p\`: \`₹800\` in \`#7044e0\`, weight \`700\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`.card\`: width \`300px\`, kone \`24px\`, zameen \`#f4effe\`, akshar \`#2f1b5c\`, konon se kuch bahar na jhaanke
- photo \`photos/coffee.jpg\` (alt \`Coffee cups\`) card jitni chaudi, \`170px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Eight friends, eight cups\`, neeche \`p\`: \`₹800\`, \`#7044e0\` mein, weight \`700\`` }, starter: `<style>
  .card { width: 300px; border-radius: 24px; overflow: none; background: #f4effe; color: #2f1b5c; }
  .card > .img { display: block; width: 100%; height: 170px; image-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #7044e0; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/coffee.jpg" alt="Coffee cups">
  <h3>Eight friends, eight cups</h3>
  <p>₹800</p>
</div>`, test: 'return ck([".card img[src=\\"photos/coffee.jpg\\"][alt=\\"Coffee cups\\"]",".card h3=Eight friends, eight cups",".card p=₹800",".card{width: 300px; border-radius: 24px; overflow-x: hidden; background-color: #f4effe; color: #2f1b5c}",".card img{height: 170px; width: 300px; object-fit: cover}",".card p{color: #7044e0; font-weight: 700}"]);', solution: `<style>
  .card { width: 300px; border-radius: 24px; overflow: hidden; background: #f4effe; color: #2f1b5c; }
  .card img { display: block; width: 100%; height: 170px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #7044e0; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/coffee.jpg" alt="Coffee cups">
  <h3>Eight friends, eight cups</h3>
  <p>₹800</p>
</div>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`.card\`: width \`260px\`, corners \`14px\`, ground \`#2d132c\`, letters \`#ffe8f0\`, nothing looks out at the corners
- the photo \`photos/ring.jpg\` (alt \`Ring\`) as wide as the card, \`200px\` high, cut and not pressed
- \`h3\`: \`Moon ring\`, below it \`p\`: \`₹18,400\` in \`#ff6f91\`, weight \`700\``, hi: `Page khaali hai. Ye banao:

- \`.card\`: width \`260px\`, kone \`14px\`, zameen \`#2d132c\`, akshar \`#ffe8f0\`, konon se kuch bahar na jhaanke
- photo \`photos/ring.jpg\` (alt \`Ring\`) card jitni chaudi, \`200px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Moon ring\`, neeche \`p\`: \`₹18,400\`, \`#ff6f91\` mein, weight \`700\`` }, starter: '', test: 'return ck([".card img[src=\\"photos/ring.jpg\\"][alt=\\"Ring\\"]",".card h3=Moon ring",".card p=₹18,400",".card{width: 260px; border-radius: 14px; overflow-x: hidden; background-color: #2d132c; color: #ffe8f0}",".card img{height: 200px; width: 260px; object-fit: cover}",".card p{color: #ff6f91; font-weight: 700}"]);', solution: `<style>
  .card { width: 260px; border-radius: 14px; overflow: hidden; background: #2d132c; color: #ffe8f0; }
  .card img { display: block; width: 100%; height: 200px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #ff6f91; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/ring.jpg" alt="Ring">
  <h3>Moon ring</h3>
  <p>₹18,400</p>
</div>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`.card\`: width \`240px\`, corners \`28px\`, ground \`#ffeff4\`, letters \`#551631\`, nothing looks out at the corners
- the photo \`photos/rocket.jpg\` (alt \`Rocket\`) as wide as the card, \`230px\` high, cut and not pressed
- \`h3\`: \`Seat 1A\`, below it \`p\`: \`Sold out\` in \`#d02f66\`, weight \`700\``, hi: `Page khaali hai. Ye banao:

- \`.card\`: width \`240px\`, kone \`28px\`, zameen \`#ffeff4\`, akshar \`#551631\`, konon se kuch bahar na jhaanke
- photo \`photos/rocket.jpg\` (alt \`Rocket\`) card jitni chaudi, \`230px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Seat 1A\`, neeche \`p\`: \`Sold out\`, \`#d02f66\` mein, weight \`700\`` }, starter: '', test: 'return ck([".card img[src=\\"photos/rocket.jpg\\"][alt=\\"Rocket\\"]",".card h3=Seat 1A",".card p=Sold out",".card{width: 240px; border-radius: 28px; overflow-x: hidden; background-color: #ffeff4; color: #551631}",".card img{height: 230px; width: 240px; object-fit: cover}",".card p{color: #d02f66; font-weight: 700}"]);', solution: `<style>
  .card { width: 240px; border-radius: 28px; overflow: hidden; background: #ffeff4; color: #551631; }
  .card img { display: block; width: 100%; height: 230px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #d02f66; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/rocket.jpg" alt="Rocket">
  <h3>Seat 1A</h3>
  <p>Sold out</p>
</div>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`.card\`: width \`270px\`, corners \`6px\`, ground \`#102a43\`, letters \`#d9e8f5\`, nothing looks out at the corners
- the photo \`photos/larch.jpg\` (alt \`Autumn trees\`) as wide as the card, \`160px\` high, cut and not pressed
- \`h3\`: \`October walk\`, below it \`p\`: \`₹450\` in \`#4cc3ff\`, weight \`700\``, hi: `Page khaali hai. Ye banao:

- \`.card\`: width \`270px\`, kone \`6px\`, zameen \`#102a43\`, akshar \`#d9e8f5\`, konon se kuch bahar na jhaanke
- photo \`photos/larch.jpg\` (alt \`Autumn trees\`) card jitni chaudi, \`160px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`October walk\`, neeche \`p\`: \`₹450\`, \`#4cc3ff\` mein, weight \`700\`` }, starter: '', test: 'return ck([".card img[src=\\"photos/larch.jpg\\"][alt=\\"Autumn trees\\"]",".card h3=October walk",".card p=₹450",".card{width: 270px; border-radius: 6px; overflow-x: hidden; background-color: #102a43; color: #d9e8f5}",".card img{height: 160px; width: 270px; object-fit: cover}",".card p{color: #4cc3ff; font-weight: 700}"]);', solution: `<style>
  .card { width: 270px; border-radius: 6px; overflow: hidden; background: #102a43; color: #d9e8f5; }
  .card img { display: block; width: 100%; height: 160px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #4cc3ff; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/larch.jpg" alt="Autumn trees">
  <h3>October walk</h3>
  <p>₹450</p>
</div>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`.card\`: width \`280px\`, corners \`32px\`, ground \`#12121d\`, letters \`#eceaf6\`, nothing looks out at the corners
- the photo \`photos/cat.jpg\` (alt \`Cat\`) as wide as the card, \`210px\` high, cut and not pressed
- \`h3\`: \`Sofa wanted\`, below it \`p\`: \`A tin a day\` in \`#8d7bff\`, weight \`700\``, hi: `Page khaali hai. Ye banao:

- \`.card\`: width \`280px\`, kone \`32px\`, zameen \`#12121d\`, akshar \`#eceaf6\`, konon se kuch bahar na jhaanke
- photo \`photos/cat.jpg\` (alt \`Cat\`) card jitni chaudi, \`210px\` oonchi, kati hui, dabi hui nahi
- \`h3\`: \`Sofa wanted\`, neeche \`p\`: \`A tin a day\`, \`#8d7bff\` mein, weight \`700\`` }, starter: '', test: 'return ck([".card img[src=\\"photos/cat.jpg\\"][alt=\\"Cat\\"]",".card h3=Sofa wanted",".card p=A tin a day",".card{width: 280px; border-radius: 32px; overflow-x: hidden; background-color: #12121d; color: #eceaf6}",".card img{height: 210px; width: 280px; object-fit: cover}",".card p{color: #8d7bff; font-weight: 700}"]);', solution: `<style>
  .card { width: 280px; border-radius: 32px; overflow: hidden; background: #12121d; color: #eceaf6; }
  .card img { display: block; width: 100%; height: 210px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #8d7bff; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/cat.jpg" alt="Cat">
  <h3>Sofa wanted</h3>
  <p>A tin a day</p>
</div>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** A card (`div`, class `card`), `290px` wide, corners `15px` (the photo too!), ground `#eef1f4`, letters `#1e2a35`. On top `photos/desk.jpg` (alt `Desk`), over the whole width, `150px` high, do not press it flat. Then `Desk for a week` as h3 and `₹2,400` as p, in `#3d617d` and `700` fat.', hi: '**Message (chaalis bachchon wali teacher):** Card (`div`, class `card`), `290px` chauda, kone `15px` (photo ke bhi!), zameen `#eef1f4`, akshar `#1e2a35`. Upar `photos/desk.jpg` (alt `Desk`), poori chaudai, `150px` oonchi, dabao mat. Phir `Desk for a week` h3 mein aur `₹2,400` p mein, `#3d617d` aur `700` moti.' }, starter: '', test: 'return ck([".card img[src=\\"photos/desk.jpg\\"][alt=\\"Desk\\"]",".card h3=Desk for a week",".card p=₹2,400",".card{width: 290px; border-radius: 15px; overflow-x: hidden; background-color: #eef1f4; color: #1e2a35}",".card img{height: 150px; width: 290px; object-fit: cover}",".card p{color: #3d617d; font-weight: 700}"]);', solution: `<style>
  .card { width: 290px; border-radius: 15px; overflow: hidden; background: #eef1f4; color: #1e2a35; }
  .card img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #3d617d; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/desk.jpg" alt="Desk">
  <h3>Desk for a week</h3>
  <p>₹2,400</p>
</div>` } },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** A card (`div`, class `card`), `250px` wide, corners `2px` (the photo too!), ground `#fff7e0`, letters `#423000`. On top `photos/perfume.jpg` (alt `Perfume`), over the whole width, `220px` high, do not press it flat. Then `Rain on stone` as h3 and `₹4,100` as p, in `#b77900` and `700` fat.', hi: '**Message (Asha, jo bread banati hai):** Card (`div`, class `card`), `250px` chauda, kone `2px` (photo ke bhi!), zameen `#fff7e0`, akshar `#423000`. Upar `photos/perfume.jpg` (alt `Perfume`), poori chaudai, `220px` oonchi, dabao mat. Phir `Rain on stone` h3 mein aur `₹4,100` p mein, `#b77900` aur `700` moti.' }, starter: '', test: 'return ck([".card img[src=\\"photos/perfume.jpg\\"][alt=\\"Perfume\\"]",".card h3=Rain on stone",".card p=₹4,100",".card{width: 250px; border-radius: 2px; overflow-x: hidden; background-color: #fff7e0; color: #423000}",".card img{height: 220px; width: 250px; object-fit: cover}",".card p{color: #b77900; font-weight: 700}"]);', solution: `<style>
  .card { width: 250px; border-radius: 2px; overflow: hidden; background: #fff7e0; color: #423000; }
  .card img { display: block; width: 100%; height: 220px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #b77900; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/perfume.jpg" alt="Perfume">
  <h3>Rain on stone</h3>
  <p>₹4,100</p>
</div>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** A card (`div`, class `card`), `300px` wide, corners `36px` (the photo too!), ground `#f2f0e6`, letters `#26331d`. On top `photos/villa.jpg` (alt `Villa`), over the whole width, `180px` high, do not press it flat. Then `House at the end` as h3 and `₹14,000` as p, in `#5c7f2e` and `700` fat.', hi: '**Message (museum wale Mr Bose):** Card (`div`, class `card`), `300px` chauda, kone `36px` (photo ke bhi!), zameen `#f2f0e6`, akshar `#26331d`. Upar `photos/villa.jpg` (alt `Villa`), poori chaudai, `180px` oonchi, dabao mat. Phir `House at the end` h3 mein aur `₹14,000` p mein, `#5c7f2e` aur `700` moti.' }, starter: '', test: 'return ck([".card img[src=\\"photos/villa.jpg\\"][alt=\\"Villa\\"]",".card h3=House at the end",".card p=₹14,000",".card{width: 300px; border-radius: 36px; overflow-x: hidden; background-color: #f2f0e6; color: #26331d}",".card img{height: 180px; width: 300px; object-fit: cover}",".card p{color: #5c7f2e; font-weight: 700}"]);', solution: `<style>
  .card { width: 300px; border-radius: 36px; overflow: hidden; background: #f2f0e6; color: #26331d; }
  .card img { display: block; width: 100%; height: 180px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #5c7f2e; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/villa.jpg" alt="Villa">
  <h3>House at the end</h3>
  <p>₹14,000</p>
</div>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** A card (`div`, class `card`), `260px` wide, corners `12px` (the photo too!), ground `#3a0f0f`, letters `#ffe9d6`. On top `photos/tools.jpg` (alt `Tools`), over the whole width, `170px` high, do not press it flat. Then `Borrow a drill` as h3 and `₹60` as p, in `#ffb703` and `700` fat.', hi: '**Message (Farida, football coach):** Card (`div`, class `card`), `260px` chauda, kone `12px` (photo ke bhi!), zameen `#3a0f0f`, akshar `#ffe9d6`. Upar `photos/tools.jpg` (alt `Tools`), poori chaudai, `170px` oonchi, dabao mat. Phir `Borrow a drill` h3 mein aur `₹60` p mein, `#ffb703` aur `700` moti.' }, starter: '', test: 'return ck([".card img[src=\\"photos/tools.jpg\\"][alt=\\"Tools\\"]",".card h3=Borrow a drill",".card p=₹60",".card{width: 260px; border-radius: 12px; overflow-x: hidden; background-color: #3a0f0f; color: #ffe9d6}",".card img{height: 170px; width: 260px; object-fit: cover}",".card p{color: #ffb703; font-weight: 700}"]);', solution: `<style>
  .card { width: 260px; border-radius: 12px; overflow: hidden; background: #3a0f0f; color: #ffe9d6; }
  .card img { display: block; width: 100%; height: 170px; object-fit: cover; }
  .card h3, .card p { margin: 16px; }
  .card p { color: #ffb703; font-weight: 700; }
</style>
<div class="card">
  <img src="photos/tools.jpg" alt="Tools">
  <h3>Borrow a drill</h3>
  <p>₹60</p>
</div>` } },
  ],
};
