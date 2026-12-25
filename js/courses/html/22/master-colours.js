export default {
  id: 'master-colours',
  title: { en: 'Master: Colours', hi: 'Master: Rang' },
  blocks: [
    { en: `One skill, twenty times: **Colours**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`background\` is the ground, \`color\` are the letters. Dark letters on a light ground or the other way round, and one accent colour for the title.`, hi: `Ek skill, bees baar: **Rang**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`background\` zameen, \`color\` akshar. Halki zameen par gehre akshar ya ulta, aur title ke liye ek accent rang.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  body { background: #fff7e0; color: #423000; }
  h1 { color: #b77900; }
</style>
<h1>Honey</h1>
<p>From forty hives.</p>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- the page: ground \`#fff7e0\`, letters \`#423000\`
- the title \`Honey market\` (h1) in \`#b77900\`
- a paragraph \`From forty hives on the hill.\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- page: zameen \`#fff7e0\`, akshar \`#423000\`
- title \`Honey market\` (h1) \`#b77900\` mein
- paragraph \`From forty hives on the hill.\`` }, starter: `<style>
  body { ___: #fff7e0; color: ___; }
  h1 { ___; }
</style>
<h1>Honey market</h1>
<p>From forty hives on the hill.</p>`, test: 'return ck(["body{background-color: #fff7e0; color: #423000}","h1{color: #b77900}","h1=Honey market","p=From forty hives on the hill."]);', solution: `<style>
  body { background: #fff7e0; color: #423000; }
  h1 { color: #b77900; }
</style>
<h1>Honey market</h1>
<p>From forty hives on the hill.</p>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- the page: ground \`#eaf3fd\`, letters \`#10304f\`
- the title \`Blue hour\` (h1) in \`#1d6fd1\`
- a paragraph \`The best light of the day.\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- page: zameen \`#eaf3fd\`, akshar \`#10304f\`
- title \`Blue hour\` (h1) \`#1d6fd1\` mein
- paragraph \`The best light of the day.\`` }, starter: `<style>
  body { ___: #eaf3fd; color: ___; }
  h1 { ___; }
</style>
<h1>Blue hour</h1>
<p>The best light of the day.</p>`, test: 'return ck(["body{background-color: #eaf3fd; color: #10304f}","h1{color: #1d6fd1}","h1=Blue hour","p=The best light of the day."]);', solution: `<style>
  body { background: #eaf3fd; color: #10304f; }
  h1 { color: #1d6fd1; }
</style>
<h1>Blue hour</h1>
<p>The best light of the day.</p>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- the page: ground \`#12121d\`, letters \`#eceaf6\`
- the title \`Midnight radio\` (h1) in \`#8d7bff\`
- a paragraph \`Voices for people who cannot sleep.\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- page: zameen \`#12121d\`, akshar \`#eceaf6\`
- title \`Midnight radio\` (h1) \`#8d7bff\` mein
- paragraph \`Voices for people who cannot sleep.\`` }, starter: `<style>
  body { ___: #12121d; color: ___; }
  h1 { ___; }
</style>
<h1>Midnight radio</h1>
<p>Voices for people who cannot sleep.</p>`, test: 'return ck(["body{background-color: #12121d; color: #eceaf6}","h1{color: #8d7bff}","h1=Midnight radio","p=Voices for people who cannot sleep."]);', solution: `<style>
  body { background: #12121d; color: #eceaf6; }
  h1 { color: #8d7bff; }
</style>
<h1>Midnight radio</h1>
<p>Voices for people who cannot sleep.</p>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- the page: ground \`#e9f7f1\`, letters \`#0f3d33\`
- the title \`Mint tea\` (h1) in \`#12866a\`
- a paragraph \`Cold, with ice and a leaf.\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- page: zameen \`#e9f7f1\`, akshar \`#0f3d33\`
- title \`Mint tea\` (h1) \`#12866a\` mein
- paragraph \`Cold, with ice and a leaf.\`` }, starter: `<style>
  body { ___: #e9f7f1; color: ___; }
  h1 { ___; }
</style>
<h1>Mint tea</h1>
<p>Cold, with ice and a leaf.</p>`, test: 'return ck(["body{background-color: #e9f7f1; color: #0f3d33}","h1{color: #12866a}","h1=Mint tea","p=Cold, with ice and a leaf."]);', solution: `<style>
  body { background: #e9f7f1; color: #0f3d33; }
  h1 { color: #12866a; }
</style>
<h1>Mint tea</h1>
<p>Cold, with ice and a leaf.</p>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the page: ground \`#ffeff4\`, letters \`#551631\`
- the title \`Rose garden\` (h1) in \`#d02f66\`
- a paragraph \`Open when they bloom.\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- page: zameen \`#ffeff4\`, akshar \`#551631\`
- title \`Rose garden\` (h1) \`#d02f66\` mein
- paragraph \`Open when they bloom.\`` }, starter: `<style>

</style>
<h1>Rose garden</h1>
<p>Open when they bloom.</p>`, test: 'return ck(["body{background-color: #ffeff4; color: #551631}","h1{color: #d02f66}","h1=Rose garden","p=Open when they bloom."]);', solution: `<style>
  body { background: #ffeff4; color: #551631; }
  h1 { color: #d02f66; }
</style>
<h1>Rose garden</h1>
<p>Open when they bloom.</p>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the page: ground \`#1b2a49\`, letters \`#f5efe0\`
- the title \`Harbour lights\` (h1) in \`#ffcf5c\`
- a paragraph \`Count the ships.\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- page: zameen \`#1b2a49\`, akshar \`#f5efe0\`
- title \`Harbour lights\` (h1) \`#ffcf5c\` mein
- paragraph \`Count the ships.\`` }, starter: `<style>

</style>
<h1>Harbour lights</h1>
<p>Count the ships.</p>`, test: 'return ck(["body{background-color: #1b2a49; color: #f5efe0}","h1{color: #ffcf5c}","h1=Harbour lights","p=Count the ships."]);', solution: `<style>
  body { background: #1b2a49; color: #f5efe0; }
  h1 { color: #ffcf5c; }
</style>
<h1>Harbour lights</h1>
<p>Count the ships.</p>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the page: ground \`#f4effe\`, letters \`#2f1b5c\`
- the title \`Lilac days\` (h1) in \`#7044e0\`
- a paragraph \`Two weeks in spring.\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- page: zameen \`#f4effe\`, akshar \`#2f1b5c\`
- title \`Lilac days\` (h1) \`#7044e0\` mein
- paragraph \`Two weeks in spring.\`` }, starter: `<style>

</style>
<h1>Lilac days</h1>
<p>Two weeks in spring.</p>`, test: 'return ck(["body{background-color: #f4effe; color: #2f1b5c}","h1{color: #7044e0}","h1=Lilac days","p=Two weeks in spring."]);', solution: `<style>
  body { background: #f4effe; color: #2f1b5c; }
  h1 { color: #7044e0; }
</style>
<h1>Lilac days</h1>
<p>Two weeks in spring.</p>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- the page: ground \`#fff0ec\`, letters \`#4c1f15\`
- the title \`Chilli club\` (h1) in \`#e2512f\`
- a paragraph \`Bring milk.\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- page: zameen \`#fff0ec\`, akshar \`#4c1f15\`
- title \`Chilli club\` (h1) \`#e2512f\` mein
- paragraph \`Bring milk.\`` }, starter: `<style>

</style>
<h1>Chilli club</h1>
<p>Bring milk.</p>`, test: 'return ck(["body{background-color: #fff0ec; color: #4c1f15}","h1{color: #e2512f}","h1=Chilli club","p=Bring milk."]);', solution: `<style>
  body { background: #fff0ec; color: #4c1f15; }
  h1 { color: #e2512f; }
</style>
<h1>Chilli club</h1>
<p>Bring milk.</p>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the page: ground \`#0d3b3e\`, letters \`#e6f5f2\`
- the title \`Deep water\` (h1) in \`#5fe0c0\`
- a paragraph \`Twelve metres and no phone.\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- page: zameen \`#0d3b3e\`, akshar \`#e6f5f2\`
- title \`Deep water\` (h1) \`#5fe0c0\` mein
- paragraph \`Twelve metres and no phone.\`` }, starter: `<style>
  body { backround: #0d3b3e, color: #e6f5f2; }
  .h1 { color: #5fe0c0; }
</style>
<h1>Deep water</h1>
<p>Twelve metres and no phone.</p>`, test: 'return ck(["body{background-color: #0d3b3e; color: #e6f5f2}","h1{color: #5fe0c0}","h1=Deep water","p=Twelve metres and no phone."]);', solution: `<style>
  body { background: #0d3b3e; color: #e6f5f2; }
  h1 { color: #5fe0c0; }
</style>
<h1>Deep water</h1>
<p>Twelve metres and no phone.</p>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the page: ground \`#f2f0e6\`, letters \`#26331d\`
- the title \`Olive press\` (h1) in \`#5c7f2e\`
- a paragraph \`First oil in November.\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- page: zameen \`#f2f0e6\`, akshar \`#26331d\`
- title \`Olive press\` (h1) \`#5c7f2e\` mein
- paragraph \`First oil in November.\`` }, starter: `<style>
  body { backround: #f2f0e6; color: #26331d; }
  .h1 { color: 5c7f2e; }
</style>
<h1>Olive press</h1>
<p>First oil in November.</p>`, test: 'return ck(["body{background-color: #f2f0e6; color: #26331d}","h1{color: #5c7f2e}","h1=Olive press","p=First oil in November."]);', solution: `<style>
  body { background: #f2f0e6; color: #26331d; }
  h1 { color: #5c7f2e; }
</style>
<h1>Olive press</h1>
<p>First oil in November.</p>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the page: ground \`#231815\`, letters \`#f8e9d8\`
- the title \`Campfire\` (h1) in \`#ff9f5a\`
- a paragraph \`Stories after nine.\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- page: zameen \`#231815\`, akshar \`#f8e9d8\`
- title \`Campfire\` (h1) \`#ff9f5a\` mein
- paragraph \`Stories after nine.\`` }, starter: `<style>
  body { backround: #231815, color: #f8e9d8; }
  .h1 { color: #ff9f5a; }
</style>
<h1>Campfire</h1>
<p>Stories after nine.</p>`, test: 'return ck(["body{background-color: #231815; color: #f8e9d8}","h1{color: #ff9f5a}","h1=Campfire","p=Stories after nine."]);', solution: `<style>
  body { background: #231815; color: #f8e9d8; }
  h1 { color: #ff9f5a; }
</style>
<h1>Campfire</h1>
<p>Stories after nine.</p>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- the page: ground \`#eef1f4\`, letters \`#1e2a35\`
- the title \`Cloudy morning\` (h1) in \`#3d617d\`
- a paragraph \`Stay in bed, says the sky.\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- page: zameen \`#eef1f4\`, akshar \`#1e2a35\`
- title \`Cloudy morning\` (h1) \`#3d617d\` mein
- paragraph \`Stay in bed, says the sky.\`` }, starter: `<style>
  body { backround: #eef1f4; color: #1e2a35; }
  .h1 { color: 3d617d; }
</style>
<h1>Cloudy morning</h1>
<p>Stay in bed, says the sky.</p>`, test: 'return ck(["body{background-color: #eef1f4; color: #1e2a35}","h1{color: #3d617d}","h1=Cloudy morning","p=Stay in bed, says the sky."]);', solution: `<style>
  body { background: #eef1f4; color: #1e2a35; }
  h1 { color: #3d617d; }
</style>
<h1>Cloudy morning</h1>
<p>Stay in bed, says the sky.</p>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the page: ground \`#ffe3d3\`, letters \`#40203b\`
- the title \`Sunset bus\` (h1) in \`#a02f7a\`
- a paragraph \`Last seat on the left.\``, hi: `Page khaali hai. Ye banao:

- page: zameen \`#ffe3d3\`, akshar \`#40203b\`
- title \`Sunset bus\` (h1) \`#a02f7a\` mein
- paragraph \`Last seat on the left.\`` }, starter: '', test: 'return ck(["body{background-color: #ffe3d3; color: #40203b}","h1{color: #a02f7a}","h1=Sunset bus","p=Last seat on the left."]);', solution: `<style>
  body { background: #ffe3d3; color: #40203b; }
  h1 { color: #a02f7a; }
</style>
<h1>Sunset bus</h1>
<p>Last seat on the left.</p>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the page: ground \`#102a43\`, letters \`#d9e8f5\`
- the title \`Night sky\` (h1) in \`#4cc3ff\`
- a paragraph \`Look up for ten minutes.\``, hi: `Page khaali hai. Ye banao:

- page: zameen \`#102a43\`, akshar \`#d9e8f5\`
- title \`Night sky\` (h1) \`#4cc3ff\` mein
- paragraph \`Look up for ten minutes.\`` }, starter: '', test: 'return ck(["body{background-color: #102a43; color: #d9e8f5}","h1{color: #4cc3ff}","h1=Night sky","p=Look up for ten minutes."]);', solution: `<style>
  body { background: #102a43; color: #d9e8f5; }
  h1 { color: #4cc3ff; }
</style>
<h1>Night sky</h1>
<p>Look up for ten minutes.</p>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the page: ground \`#fdf6b2\`, letters \`#3d3a00\`
- the title \`Lemon stand\` (h1) in \`#7a6a00\`
- a paragraph \`One glass, one smile.\``, hi: `Page khaali hai. Ye banao:

- page: zameen \`#fdf6b2\`, akshar \`#3d3a00\`
- title \`Lemon stand\` (h1) \`#7a6a00\` mein
- paragraph \`One glass, one smile.\`` }, starter: '', test: 'return ck(["body{background-color: #fdf6b2; color: #3d3a00}","h1{color: #7a6a00}","h1=Lemon stand","p=One glass, one smile."]);', solution: `<style>
  body { background: #fdf6b2; color: #3d3a00; }
  h1 { color: #7a6a00; }
</style>
<h1>Lemon stand</h1>
<p>One glass, one smile.</p>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- the page: ground \`#2d132c\`, letters \`#ffe8f0\`
- the title \`Plum jam\` (h1) in \`#ff6f91\`
- a paragraph \`Eleven jars left.\``, hi: `Page khaali hai. Ye banao:

- page: zameen \`#2d132c\`, akshar \`#ffe8f0\`
- title \`Plum jam\` (h1) \`#ff6f91\` mein
- paragraph \`Eleven jars left.\`` }, starter: '', test: 'return ck(["body{background-color: #2d132c; color: #ffe8f0}","h1{color: #ff6f91}","h1=Plum jam","p=Eleven jars left."]);', solution: `<style>
  body { background: #2d132c; color: #ffe8f0; }
  h1 { color: #ff6f91; }
</style>
<h1>Plum jam</h1>
<p>Eleven jars left.</p>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** I have three colours: `#e6fbff` for the ground, `#08404a` for the letters, `#007c91` only for the title. Title (h1): `Ice lake`. Paragraph: `Do not walk on it yet.`.', hi: '**Message (Asha, jo bread banati hai):** Mere teen rang: zameen `#e6fbff`, akshar `#08404a`, aur `#007c91` sirf title ke liye. Title (h1): `Ice lake`. Paragraph: `Do not walk on it yet.`.' }, starter: '', test: 'return ck(["body{background-color: #e6fbff; color: #08404a}","h1{color: #007c91}","h1=Ice lake","p=Do not walk on it yet."]);', solution: `<style>
  body { background: #e6fbff; color: #08404a; }
  h1 { color: #007c91; }
</style>
<h1>Ice lake</h1>
<p>Do not walk on it yet.</p>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** I have three colours: `#fafafa` for the ground, `#111111` for the letters, `#c1121f` only for the title. Title (h1): `Black and white`. Paragraph: `And one red word.`.', hi: '**Message (museum wale Mr Bose):** Mere teen rang: zameen `#fafafa`, akshar `#111111`, aur `#c1121f` sirf title ke liye. Title (h1): `Black and white`. Paragraph: `And one red word.`.' }, starter: '', test: 'return ck(["body{background-color: #fafafa; color: #111111}","h1{color: #c1121f}","h1=Black and white","p=And one red word."]);', solution: `<style>
  body { background: #fafafa; color: #111111; }
  h1 { color: #c1121f; }
</style>
<h1>Black and white</h1>
<p>And one red word.</p>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** I have three colours: `#3a0f0f` for the ground, `#ffe9d6` for the letters, `#ffb703` only for the title. Title (h1): `Lava lamp`. Paragraph: `Our oldest thing.`.', hi: '**Message (Farida, football coach):** Mere teen rang: zameen `#3a0f0f`, akshar `#ffe9d6`, aur `#ffb703` sirf title ke liye. Title (h1): `Lava lamp`. Paragraph: `Our oldest thing.`.' }, starter: '', test: 'return ck(["body{background-color: #3a0f0f; color: #ffe9d6}","h1{color: #ffb703}","h1=Lava lamp","p=Our oldest thing."]);', solution: `<style>
  body { background: #3a0f0f; color: #ffe9d6; }
  h1 { color: #ffb703; }
</style>
<h1>Lava lamp</h1>
<p>Our oldest thing.</p>` } },
    { exercise: { task: { en: '**Message (from your little brother):** I have three colours: `#dff5d8` for the ground, `#1f3d1a` for the letters, `#2f8f2f` only for the title. Title (h1): `Frog pond`. Paragraph: `Loud from March to June.`.', hi: '**Message (Tumhara chhota bhai):** Mere teen rang: zameen `#dff5d8`, akshar `#1f3d1a`, aur `#2f8f2f` sirf title ke liye. Title (h1): `Frog pond`. Paragraph: `Loud from March to June.`.' }, starter: '', test: 'return ck(["body{background-color: #dff5d8; color: #1f3d1a}","h1{color: #2f8f2f}","h1=Frog pond","p=Loud from March to June."]);', solution: `<style>
  body { background: #dff5d8; color: #1f3d1a; }
  h1 { color: #2f8f2f; }
</style>
<h1>Frog pond</h1>
<p>Loud from March to June.</p>` } },
  ],
};
