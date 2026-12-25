export default {
  id: 'master-lists',
  title: { en: 'Master: Lists', hi: 'Master: Lists' },
  blocks: [
    { en: `One skill, twenty times: **Lists**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`<ul>\` has points, \`<ol>\` has numbers. Each line is an \`<li>\`. \`start="5"\` begins at five, \`type="A"\` counts with letters, \`reversed\` counts down.`, hi: `Ek skill, bees baar: **Lists**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`<ul>\` mein point, \`<ol>\` mein number. Har line \`<li>\`. \`start="5"\` paanch se shuru, \`type="A"\` akshar se ginta hai, \`reversed\` ulta.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<h2>Pack</h2>
<ul>
  <li>Socks</li>
  <li>Book</li>
</ul>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 2 gaps. When you are done, there is:

- a heading \`h2\`: \`To buy\`
- a list with points: \`Milk\`, \`Matches\`, \`One lemon\``, hi: `2 khaali jagah bharo. Ho jaaye to page par:

- heading \`h2\`: \`To buy\`
- point wali list: \`Milk\`, \`Matches\`, \`One lemon\`` }, starter: `<h2>To buy</h2>
<___>
  <___>Milk</li>
  <li>Matches</li>
  <li>One lemon</li>
</ul>`, test: 'return ck(["h2=To buy","ul > li*3","ul > li=Milk","ul > li=Matches","ul > li=One lemon"]);', solution: `<h2>To buy</h2>
<ul>
  <li>Milk</li>
  <li>Matches</li>
  <li>One lemon</li>
</ul>` } },
    { exercise: { task: { en: `Fill the 2 gaps. When you are done, there is:

- a heading \`h2\`: \`How to make tea\`
- a list with numbers: \`Boil water\`, \`Wait\`, \`Drink\``, hi: `2 khaali jagah bharo. Ho jaaye to page par:

- heading \`h2\`: \`How to make tea\`
- number wali list: \`Boil water\`, \`Wait\`, \`Drink\`` }, starter: `<h2>How to make tea</h2>
<___>
  <___>Boil water</li>
  <li>Wait</li>
  <li>Drink</li>
</ol>`, test: 'return ck(["h2=How to make tea","ol > li*3","ol > li=Boil water","ol > li=Wait","ol > li=Drink"]);', solution: `<h2>How to make tea</h2>
<ol>
  <li>Boil water</li>
  <li>Wait</li>
  <li>Drink</li>
</ol>` } },
    { exercise: { task: { en: `Fill the 2 gaps. When you are done, there is:

- a heading \`h2\`: \`In my bag\`
- a list with points: \`Keys\`, \`Half a sandwich\`, \`A stone\``, hi: `2 khaali jagah bharo. Ho jaaye to page par:

- heading \`h2\`: \`In my bag\`
- point wali list: \`Keys\`, \`Half a sandwich\`, \`A stone\`` }, starter: `<h2>In my bag</h2>
<___>
  <___>Keys</li>
  <li>Half a sandwich</li>
  <li>A stone</li>
</ul>`, test: 'return ck(["h2=In my bag","ul > li*3","ul > li=Keys","ul > li=Half a sandwich","ul > li=A stone"]);', solution: `<h2>In my bag</h2>
<ul>
  <li>Keys</li>
  <li>Half a sandwich</li>
  <li>A stone</li>
</ul>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a heading \`h2\`: \`Winners, from place four\`
- a list with numbers that starts at 4: \`Ira\`, \`Omar\`, \`Kabir\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- heading \`h2\`: \`Winners, from place four\`
- number wali list jo 4 se shuru ho: \`Ira\`, \`Omar\`, \`Kabir\`` }, starter: `<h2>Winners, from place four</h2>
<___ ___>
  <___>Ira</li>
  <li>Omar</li>
  <li>Kabir</li>
</ol>`, test: 'return ck(["h2=Winners, from place four","ol[start=\\"4\\"] > li*3","ol > li=Ira","ol > li=Omar","ol > li=Kabir"]);', solution: `<h2>Winners, from place four</h2>
<ol start="4">
  <li>Ira</li>
  <li>Omar</li>
  <li>Kabir</li>
</ol>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a heading \`h2\`: \`Pick an answer\`
- a list that counts with \`type="A"\`: \`Rain\`, \`Snow\`, \`Both\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- heading \`h2\`: \`Pick an answer\`
- list jo \`type="A"\` se gine: \`Rain\`, \`Snow\`, \`Both\`` }, starter: `<h2>Pick an answer</h2>
<ol type="A">

</ol>`, test: 'return ck(["h2=Pick an answer","ol[type=\\"A\\"] > li*3","ol > li=Rain","ol > li=Snow","ol > li=Both"]);', solution: `<h2>Pick an answer</h2>
<ol type="A">
  <li>Rain</li>
  <li>Snow</li>
  <li>Both</li>
</ol>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a heading \`h2\`: \`Things that hum\`
- a list with points: \`Bees\`, \`Fridges\`, \`Uncle Raj\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- heading \`h2\`: \`Things that hum\`
- point wali list: \`Bees\`, \`Fridges\`, \`Uncle Raj\`` }, starter: `<h2>Things that hum</h2>
<ul>

</ul>`, test: 'return ck(["h2=Things that hum","ul > li*3","ul > li=Bees","ul > li=Fridges","ul > li=Uncle Raj"]);', solution: `<h2>Things that hum</h2>
<ul>
  <li>Bees</li>
  <li>Fridges</li>
  <li>Uncle Raj</li>
</ul>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a heading \`h2\`: \`Countdown\`
- a list with numbers that counts down: \`Three\`, \`Two\`, \`One\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- heading \`h2\`: \`Countdown\`
- number wali list jo ulta gine: \`Three\`, \`Two\`, \`One\`` }, starter: `<h2>Countdown</h2>
<ol reversed>

</ol>`, test: 'return ck(["h2=Countdown","ol[reversed] > li*3","ol > li=Three","ol > li=Two","ol > li=One"]);', solution: `<h2>Countdown</h2>
<ol reversed>
  <li>Three</li>
  <li>Two</li>
  <li>One</li>
</ol>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a heading \`h2\`: \`Before you sleep\`
- a list with numbers: \`Lock the door\`, \`Look at the moon\`, \`Forget the phone\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- heading \`h2\`: \`Before you sleep\`
- number wali list: \`Lock the door\`, \`Look at the moon\`, \`Forget the phone\`` }, starter: `<h2>Before you sleep</h2>
<ol>

</ol>`, test: 'return ck(["h2=Before you sleep","ol > li*3","ol > li=Lock the door","ol > li=Look at the moon","ol > li=Forget the phone"]);', solution: `<h2>Before you sleep</h2>
<ol>
  <li>Lock the door</li>
  <li>Look at the moon</li>
  <li>Forget the phone</li>
</ol>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a heading \`h2\`: \`Colours of the shop\`
- a list with points: \`Mint\`, \`Coral\`, \`Night blue\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- heading \`h2\`: \`Colours of the shop\`
- point wali list: \`Mint\`, \`Coral\`, \`Night blue\`` }, starter: `<h2>Colours of the shop<h2>
<ol>
  <il>Mint</li>
  <li>Coral</li>
  <li>Night blue</li>
</ul>`, test: 'return ck(["h2=Colours of the shop","ul > li*3","ul > li=Mint","ul > li=Coral","ul > li=Night blue"]);', solution: `<h2>Colours of the shop</h2>
<ul>
  <li>Mint</li>
  <li>Coral</li>
  <li>Night blue</li>
</ul>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a heading \`h2\`: \`Parts of the play\`
- a list that counts with \`type="i"\`: \`The letter\`, \`The storm\`, \`The dance\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- heading \`h2\`: \`Parts of the play\`
- list jo \`type="i"\` se gine: \`The letter\`, \`The storm\`, \`The dance\`` }, starter: `<h2>Parts of the play<h2>
<ol type="i">
  <il>The letter</li>
  <li>The storm</li>
  <li>The dance</ol>
</li>`, test: 'return ck(["h2=Parts of the play","ol[type=\\"i\\"] > li*3","ol > li=The letter","ol > li=The storm","ol > li=The dance"]);', solution: `<h2>Parts of the play</h2>
<ol type="i">
  <li>The letter</li>
  <li>The storm</li>
  <li>The dance</li>
</ol>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a heading \`h2\`: \`Page ten to twelve\`
- a list with numbers that starts at 10: \`Maps\`, \`Boats\`, \`Birds\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- heading \`h2\`: \`Page ten to twelve\`
- number wali list jo 10 se shuru ho: \`Maps\`, \`Boats\`, \`Birds\`` }, starter: `<h2>Page ten to twelve<h2>
<ul>
  <li>Maps</li>
  <li>Boats</li>
  <li>Birds</li>
</ol>`, test: 'return ck(["h2=Page ten to twelve","ol[start=\\"10\\"] > li*3","ol > li=Maps","ol > li=Boats","ol > li=Birds"]);', solution: `<h2>Page ten to twelve</h2>
<ol start="10">
  <li>Maps</li>
  <li>Boats</li>
  <li>Birds</li>
</ol>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a heading \`h2\`: \`We do not have\`
- a list with points: \`Plastic cups\`, \`Loud music\`, \`Bad moods\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- heading \`h2\`: \`We do not have\`
- point wali list: \`Plastic cups\`, \`Loud music\`, \`Bad moods\`` }, starter: `<h2>We do not have<h2>
<ul>
  <il>Plastic cups</li>
  <li>Loud music</li>
  <li>Bad moods</ul>
</li>`, test: 'return ck(["h2=We do not have","ul > li*3","ul > li=Plastic cups","ul > li=Loud music","ul > li=Bad moods"]);', solution: `<h2>We do not have</h2>
<ul>
  <li>Plastic cups</li>
  <li>Loud music</li>
  <li>Bad moods</li>
</ul>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a heading \`h2\`: \`First day at work\`
- a list with numbers: \`Find the kitchen\`, \`Learn six names\`, \`Go home on time\``, hi: `Page khaali hai. Ye banao:

- heading \`h2\`: \`First day at work\`
- number wali list: \`Find the kitchen\`, \`Learn six names\`, \`Go home on time\`` }, starter: '', test: 'return ck(["h2=First day at work","ol > li*3","ol > li=Find the kitchen","ol > li=Learn six names","ol > li=Go home on time"]);', solution: `<h2>First day at work</h2>
<ol>
  <li>Find the kitchen</li>
  <li>Learn six names</li>
  <li>Go home on time</li>
</ol>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a heading \`h2\`: \`Vote for a name\`
- a list that counts with \`type="a"\`: \`Pepper\`, \`Biscuit\`, \`Sir Barks\``, hi: `Page khaali hai. Ye banao:

- heading \`h2\`: \`Vote for a name\`
- list jo \`type="a"\` se gine: \`Pepper\`, \`Biscuit\`, \`Sir Barks\`` }, starter: '', test: 'return ck(["h2=Vote for a name","ol[type=\\"a\\"] > li*3","ol > li=Pepper","ol > li=Biscuit","ol > li=Sir Barks"]);', solution: `<h2>Vote for a name</h2>
<ol type="a">
  <li>Pepper</li>
  <li>Biscuit</li>
  <li>Sir Barks</li>
</ol>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a heading \`h2\`: \`For the picnic\`
- a list with points: \`Blanket\`, \`Mangoes\`, \`A long knife\`, \`Friends\``, hi: `Page khaali hai. Ye banao:

- heading \`h2\`: \`For the picnic\`
- point wali list: \`Blanket\`, \`Mangoes\`, \`A long knife\`, \`Friends\`` }, starter: '', test: 'return ck(["h2=For the picnic","ul > li*4","ul > li=Blanket","ul > li=Mangoes","ul > li=A long knife","ul > li=Friends"]);', solution: `<h2>For the picnic</h2>
<ul>
  <li>Blanket</li>
  <li>Mangoes</li>
  <li>A long knife</li>
  <li>Friends</li>
</ul>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a heading \`h2\`: \`Worst jokes of the week\`
- a list with numbers that counts down: \`The horse\`, \`The lift\`, \`The fish\``, hi: `Page khaali hai. Ye banao:

- heading \`h2\`: \`Worst jokes of the week\`
- number wali list jo ulta gine: \`The horse\`, \`The lift\`, \`The fish\`` }, starter: '', test: 'return ck(["h2=Worst jokes of the week","ol[reversed] > li*3","ol > li=The horse","ol > li=The lift","ol > li=The fish"]);', solution: `<h2>Worst jokes of the week</h2>
<ol reversed>
  <li>The horse</li>
  <li>The lift</li>
  <li>The fish</li>
</ol>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** Title (h2): `Rooms on the second floor`. Under it a list with numbers that starts at 21, in this order: `Rose`, `Lotus`, `Jasmine`.', hi: '**Message (museum wale Mr Bose):** Title (h2): `Rooms on the second floor`. Neeche number wali list jo 21 se shuru ho, isi order mein: `Rose`, `Lotus`, `Jasmine`.' }, starter: '', test: 'return ck(["h2=Rooms on the second floor","ol[start=\\"21\\"] > li*3","ol > li=Rose","ol > li=Lotus","ol > li=Jasmine"]);', solution: `<h2>Rooms on the second floor</h2>
<ol start="21">
  <li>Rose</li>
  <li>Lotus</li>
  <li>Jasmine</li>
</ol>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** Title (h2): `What the cat knows`. Under it a list with points, in this order: `Doors`, `Naps`, `The sound of a tin`.', hi: '**Message (Farida, football coach):** Title (h2): `What the cat knows`. Neeche point wali list, isi order mein: `Doors`, `Naps`, `The sound of a tin`.' }, starter: '', test: 'return ck(["h2=What the cat knows","ul > li*3","ul > li=Doors","ul > li=Naps","ul > li=The sound of a tin"]);', solution: `<h2>What the cat knows</h2>
<ul>
  <li>Doors</li>
  <li>Naps</li>
  <li>The sound of a tin</li>
</ul>` } },
    { exercise: { task: { en: '**Message (from your little brother):** Title (h2): `Plant a tree`. Under it a list with numbers, in this order: `Dig`, `Set it in`, `Water it`, `Come back in ten years`.', hi: '**Message (Tumhara chhota bhai):** Title (h2): `Plant a tree`. Neeche number wali list, isi order mein: `Dig`, `Set it in`, `Water it`, `Come back in ten years`.' }, starter: '', test: 'return ck(["h2=Plant a tree","ol > li*4","ol > li=Dig","ol > li=Set it in","ol > li=Water it","ol > li=Come back in ten years"]);', solution: `<h2>Plant a tree</h2>
<ol>
  <li>Dig</li>
  <li>Set it in</li>
  <li>Water it</li>
  <li>Come back in ten years</li>
</ol>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** Title (h2): `Rows with free seats`. Under it a list that counts with `type="A"`, in this order: `Near the stage`, `In the middle`, `Close to the door`.', hi: '**Message (raat ki naav ka captain):** Title (h2): `Rows with free seats`. Neeche list jo `type="A"` se gine, isi order mein: `Near the stage`, `In the middle`, `Close to the door`.' }, starter: '', test: 'return ck(["h2=Rows with free seats","ol[type=\\"A\\"] > li*3","ol > li=Near the stage","ol > li=In the middle","ol > li=Close to the door"]);', solution: `<h2>Rows with free seats</h2>
<ol type="A">
  <li>Near the stage</li>
  <li>In the middle</li>
  <li>Close to the door</li>
</ol>` } },
  ],
};
