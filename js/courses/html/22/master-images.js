export default {
  id: 'master-images',
  title: { en: 'Master: Pictures with a caption', hi: 'Master: Caption wali pictures' },
  blocks: [
    { en: `One skill, twenty times: **Pictures with a caption**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`<figure>\` holds a picture and its \`<figcaption>\`. \`src\` is the file, \`alt\` says in words what you see, \`width\` how wide it is.`, hi: `Ek skill, bees baar: **Caption wali pictures**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`<figure>\` mein picture aur uska \`<figcaption>\`. \`src\` file, \`alt\` shabdon mein kya dikhta hai, \`width\` kitna chauda.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<figure>
  <img src="photos/sea.jpg" alt="Calm grey sea" width="260">
  <figcaption>Six in the morning</figcaption>
</figure>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`figure\` with the picture \`photos/cat.jpg\`, 240 wide
- for people who cannot see it: \`Cat with green eyes\`
- the caption \`The boss of the house\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`figure\` mein picture \`photos/cat.jpg\`, 240 chaudi
- jo dekh nahi sakte unke liye: \`Cat with green eyes\`
- caption \`The boss of the house\`` }, starter: `<___>
  <img ___="photos/cat.jpg" ___="Cat with green eyes" width="___">
  <___>The boss of the house</figcaption>
</figure>`, test: 'return ck(["figure img[src=\\"photos/cat.jpg\\"][alt=\\"Cat with green eyes\\"][width=\\"240\\"]","figure figcaption=The boss of the house"]);', solution: `<figure>
  <img src="photos/cat.jpg" alt="Cat with green eyes" width="240">
  <figcaption>The boss of the house</figcaption>
</figure>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`figure\` with the picture \`photos/croissant.jpg\`, 280 wide
- for people who cannot see it: \`Croissant on a wooden board\`
- the caption \`Butter, folded often\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`figure\` mein picture \`photos/croissant.jpg\`, 280 chaudi
- jo dekh nahi sakte unke liye: \`Croissant on a wooden board\`
- caption \`Butter, folded often\`` }, starter: `<___>
  <img ___="photos/croissant.jpg" ___="Croissant on a wooden board" width="___">
  <___>Butter, folded often</figcaption>
</figure>`, test: 'return ck(["figure img[src=\\"photos/croissant.jpg\\"][alt=\\"Croissant on a wooden board\\"][width=\\"280\\"]","figure figcaption=Butter, folded often"]);', solution: `<figure>
  <img src="photos/croissant.jpg" alt="Croissant on a wooden board" width="280">
  <figcaption>Butter, folded often</figcaption>
</figure>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`figure\` with the picture \`photos/peaks.jpg\`, 300 wide
- for people who cannot see it: \`Mountains with snow\`
- the caption \`Day four, no more road\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`figure\` mein picture \`photos/peaks.jpg\`, 300 chaudi
- jo dekh nahi sakte unke liye: \`Mountains with snow\`
- caption \`Day four, no more road\`` }, starter: `<___>
  <img ___="photos/peaks.jpg" ___="Mountains with snow" width="___">
  <___>Day four, no more road</figcaption>
</figure>`, test: 'return ck(["figure img[src=\\"photos/peaks.jpg\\"][alt=\\"Mountains with snow\\"][width=\\"300\\"]","figure figcaption=Day four, no more road"]);', solution: `<figure>
  <img src="photos/peaks.jpg" alt="Mountains with snow" width="300">
  <figcaption>Day four, no more road</figcaption>
</figure>` } },
    { exercise: { task: { en: `Fill the 5 gaps. When you are done, there is:

- a \`figure\` with the picture \`photos/guitar.jpg\`, 260 wide
- for people who cannot see it: \`Man with an electric guitar\`
- the caption \`Loud, louder, Friday\``, hi: `5 khaali jagah bharo. Ho jaaye to page par:

- \`figure\` mein picture \`photos/guitar.jpg\`, 260 chaudi
- jo dekh nahi sakte unke liye: \`Man with an electric guitar\`
- caption \`Loud, louder, Friday\`` }, starter: `<___>
  <img ___="photos/guitar.jpg" ___="Man with an electric guitar" width="___">
  <___>Loud, louder, Friday</figcaption>
</figure>`, test: 'return ck(["figure img[src=\\"photos/guitar.jpg\\"][alt=\\"Man with an electric guitar\\"][width=\\"260\\"]","figure figcaption=Loud, louder, Friday"]);', solution: `<figure>
  <img src="photos/guitar.jpg" alt="Man with an electric guitar" width="260">
  <figcaption>Loud, louder, Friday</figcaption>
</figure>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`figure\` with the picture \`photos/strawberry.jpg\`, 220 wide
- for people who cannot see it: \`Bowl of strawberries\`
- the caption \`Gone in ten minutes\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`figure\` mein picture \`photos/strawberry.jpg\`, 220 chaudi
- jo dekh nahi sakte unke liye: \`Bowl of strawberries\`
- caption \`Gone in ten minutes\`` }, starter: `<figure>

</figure>`, test: 'return ck(["figure img[src=\\"photos/strawberry.jpg\\"][alt=\\"Bowl of strawberries\\"][width=\\"220\\"]","figure figcaption=Gone in ten minutes"]);', solution: `<figure>
  <img src="photos/strawberry.jpg" alt="Bowl of strawberries" width="220">
  <figcaption>Gone in ten minutes</figcaption>
</figure>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`figure\` with the picture \`photos/city.jpg\`, 300 wide
- for people who cannot see it: \`Crossing from above\`
- the caption \`Everybody is late\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`figure\` mein picture \`photos/city.jpg\`, 300 chaudi
- jo dekh nahi sakte unke liye: \`Crossing from above\`
- caption \`Everybody is late\`` }, starter: `<figure>

</figure>`, test: 'return ck(["figure img[src=\\"photos/city.jpg\\"][alt=\\"Crossing from above\\"][width=\\"300\\"]","figure figcaption=Everybody is late"]);', solution: `<figure>
  <img src="photos/city.jpg" alt="Crossing from above" width="300">
  <figcaption>Everybody is late</figcaption>
</figure>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`figure\` with the picture \`photos/moon.jpg\`, 200 wide
- for people who cannot see it: \`Full moon\`
- the caption \`It was closer that night\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`figure\` mein picture \`photos/moon.jpg\`, 200 chaudi
- jo dekh nahi sakte unke liye: \`Full moon\`
- caption \`It was closer that night\`` }, starter: `<figure>

</figure>`, test: 'return ck(["figure img[src=\\"photos/moon.jpg\\"][alt=\\"Full moon\\"][width=\\"200\\"]","figure figcaption=It was closer that night"]);', solution: `<figure>
  <img src="photos/moon.jpg" alt="Full moon" width="200">
  <figcaption>It was closer that night</figcaption>
</figure>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`figure\` with the picture \`photos/desk.jpg\`, 280 wide
- for people who cannot see it: \`Desk with a laptop\`
- the caption \`Where the book was written\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`figure\` mein picture \`photos/desk.jpg\`, 280 chaudi
- jo dekh nahi sakte unke liye: \`Desk with a laptop\`
- caption \`Where the book was written\`` }, starter: `<figure>

</figure>`, test: 'return ck(["figure img[src=\\"photos/desk.jpg\\"][alt=\\"Desk with a laptop\\"][width=\\"280\\"]","figure figcaption=Where the book was written"]);', solution: `<figure>
  <img src="photos/desk.jpg" alt="Desk with a laptop" width="280">
  <figcaption>Where the book was written</figcaption>
</figure>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`figure\` with the picture \`photos/cup.jpg\`, 240 wide
- for people who cannot see it: \`Cup of tea on a dark table\`
- the caption \`The third one today\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`figure\` mein picture \`photos/cup.jpg\`, 240 chaudi
- jo dekh nahi sakte unke liye: \`Cup of tea on a dark table\`
- caption \`The third one today\`` }, starter: `<figure>
  <img scr="photos/cup" alt:"Cup of tea on a dark table" width="240">
  <figcaption>The third one today</figcaption>
</figure>`, test: 'return ck(["figure img[src=\\"photos/cup.jpg\\"][alt=\\"Cup of tea on a dark table\\"][width=\\"240\\"]","figure figcaption=The third one today"]);', solution: `<figure>
  <img src="photos/cup.jpg" alt="Cup of tea on a dark table" width="240">
  <figcaption>The third one today</figcaption>
</figure>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`figure\` with the picture \`photos/rocket.jpg\`, 180 wide
- for people who cannot see it: \`Rocket on its launch pad\`
- the caption \`Two minutes before noise\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`figure\` mein picture \`photos/rocket.jpg\`, 180 chaudi
- jo dekh nahi sakte unke liye: \`Rocket on its launch pad\`
- caption \`Two minutes before noise\`` }, starter: `<figure>
  <img src="photo/rocket" alt="Rocket on its launch pad" width="180">
  <figcaption>Two minutes before noise</caption>
</figure>`, test: 'return ck(["figure img[src=\\"photos/rocket.jpg\\"][alt=\\"Rocket on its launch pad\\"][width=\\"180\\"]","figure figcaption=Two minutes before noise"]);', solution: `<figure>
  <img src="photos/rocket.jpg" alt="Rocket on its launch pad" width="180">
  <figcaption>Two minutes before noise</figcaption>
</figure>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`figure\` with the picture \`photos/forest.jpg\`, 300 wide
- for people who cannot see it: \`Path through a forest\`
- the caption \`Left is the longer way\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`figure\` mein picture \`photos/forest.jpg\`, 300 chaudi
- jo dekh nahi sakte unke liye: \`Path through a forest\`
- caption \`Left is the longer way\`` }, starter: `<figure>
  <image scr="photos/forest.jpg" alt="Path through a forest" width="300">
  <figcaption>Left is the longer way</caption>
</figure>`, test: 'return ck(["figure img[src=\\"photos/forest.jpg\\"][alt=\\"Path through a forest\\"][width=\\"300\\"]","figure figcaption=Left is the longer way"]);', solution: `<figure>
  <img src="photos/forest.jpg" alt="Path through a forest" width="300">
  <figcaption>Left is the longer way</figcaption>
</figure>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`figure\` with the picture \`photos/tools.jpg\`, 280 wide
- for people who cannot see it: \`Tools on a wall\`
- the caption \`Every hammer has a name\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`figure\` mein picture \`photos/tools.jpg\`, 280 chaudi
- jo dekh nahi sakte unke liye: \`Tools on a wall\`
- caption \`Every hammer has a name\`` }, starter: `<figure>
  <img scr="photos/tools" alt:"Tools on a wall" width="280">
  <figcaption>Every hammer has a name</figcaption>
</figure>`, test: 'return ck(["figure img[src=\\"photos/tools.jpg\\"][alt=\\"Tools on a wall\\"][width=\\"280\\"]","figure figcaption=Every hammer has a name"]);', solution: `<figure>
  <img src="photos/tools.jpg" alt="Tools on a wall" width="280">
  <figcaption>Every hammer has a name</figcaption>
</figure>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`figure\` with the picture \`photos/stars.jpg\`, 260 wide
- for people who cannot see it: \`Stars and galaxies\`
- the caption \`All this is old light\``, hi: `Page khaali hai. Ye banao:

- \`figure\` mein picture \`photos/stars.jpg\`, 260 chaudi
- jo dekh nahi sakte unke liye: \`Stars and galaxies\`
- caption \`All this is old light\`` }, starter: '', test: 'return ck(["figure img[src=\\"photos/stars.jpg\\"][alt=\\"Stars and galaxies\\"][width=\\"260\\"]","figure figcaption=All this is old light"]);', solution: `<figure>
  <img src="photos/stars.jpg" alt="Stars and galaxies" width="260">
  <figcaption>All this is old light</figcaption>
</figure>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`figure\` with the picture \`photos/telephone.jpg\`, 200 wide
- for people who cannot see it: \`Old telephone\`
- the caption \`It still rings\``, hi: `Page khaali hai. Ye banao:

- \`figure\` mein picture \`photos/telephone.jpg\`, 200 chaudi
- jo dekh nahi sakte unke liye: \`Old telephone\`
- caption \`It still rings\`` }, starter: '', test: 'return ck(["figure img[src=\\"photos/telephone.jpg\\"][alt=\\"Old telephone\\"][width=\\"200\\"]","figure figcaption=It still rings"]);', solution: `<figure>
  <img src="photos/telephone.jpg" alt="Old telephone" width="200">
  <figcaption>It still rings</figcaption>
</figure>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`figure\` with the picture \`photos/larch.jpg\`, 300 wide
- for people who cannot see it: \`Yellow trees in autumn\`
- the caption \`October did this\``, hi: `Page khaali hai. Ye banao:

- \`figure\` mein picture \`photos/larch.jpg\`, 300 chaudi
- jo dekh nahi sakte unke liye: \`Yellow trees in autumn\`
- caption \`October did this\`` }, starter: '', test: 'return ck(["figure img[src=\\"photos/larch.jpg\\"][alt=\\"Yellow trees in autumn\\"][width=\\"300\\"]","figure figcaption=October did this"]);', solution: `<figure>
  <img src="photos/larch.jpg" alt="Yellow trees in autumn" width="300">
  <figcaption>October did this</figcaption>
</figure>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`figure\` with the picture \`photos/blueberry.jpg\`, 220 wide
- for people who cannot see it: \`Blueberries\`
- the caption \`One kilo, one pie\``, hi: `Page khaali hai. Ye banao:

- \`figure\` mein picture \`photos/blueberry.jpg\`, 220 chaudi
- jo dekh nahi sakte unke liye: \`Blueberries\`
- caption \`One kilo, one pie\`` }, starter: '', test: 'return ck(["figure img[src=\\"photos/blueberry.jpg\\"][alt=\\"Blueberries\\"][width=\\"220\\"]","figure figcaption=One kilo, one pie"]);', solution: `<figure>
  <img src="photos/blueberry.jpg" alt="Blueberries" width="220">
  <figcaption>One kilo, one pie</figcaption>
</figure>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** Put my photo `photos/pencils.jpg` on the page, 260 wide, with the caption `Do not touch the red one`. My aunt is blind; her phone should read `Pencils in many colours`.', hi: '**Message (Omar, aakhri minute par):** Meri photo `photos/pencils.jpg` lagao, 260 chaudi, caption `Do not touch the red one`. Meri mausi dekh nahi sakti; unka phone `Pencils in many colours` padhe.' }, starter: '', test: 'return ck(["figure img[src=\\"photos/pencils.jpg\\"][alt=\\"Pencils in many colours\\"][width=\\"260\\"]","figure figcaption=Do not touch the red one"]);', solution: `<figure>
  <img src="photos/pencils.jpg" alt="Pencils in many colours" width="260">
  <figcaption>Do not touch the red one</figcaption>
</figure>` } },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** Put my photo `photos/villa.jpg` on the page, 300 wide, with the caption `The house at the end`. My aunt is blind; her phone should read `White house with a pool`.', hi: '**Message (chaalis bachchon wali teacher):** Meri photo `photos/villa.jpg` lagao, 300 chaudi, caption `The house at the end`. Meri mausi dekh nahi sakti; unka phone `White house with a pool` padhe.' }, starter: '', test: 'return ck(["figure img[src=\\"photos/villa.jpg\\"][alt=\\"White house with a pool\\"][width=\\"300\\"]","figure figcaption=The house at the end"]);', solution: `<figure>
  <img src="photos/villa.jpg" alt="White house with a pool" width="300">
  <figcaption>The house at the end</figcaption>
</figure>` } },
    { exercise: { task: { en: `**Message (from Asha, who bakes bread):** Put my photo \`photos/cameras.jpg\` on the page, 280 wide, with the caption \`Grandfather's eyes\`. My aunt is blind; her phone should read \`Old cameras\`.`, hi: `**Message (Asha, jo bread banati hai):** Meri photo \`photos/cameras.jpg\` lagao, 280 chaudi, caption \`Grandfather's eyes\`. Meri mausi dekh nahi sakti; unka phone \`Old cameras\` padhe.` }, starter: '', test: `return ck(["figure img[src=\\"photos/cameras.jpg\\"][alt=\\"Old cameras\\"][width=\\"280\\"]","figure figcaption=Grandfather's eyes"]);`, solution: `<figure>
  <img src="photos/cameras.jpg" alt="Old cameras" width="280">
  <figcaption>Grandfather's eyes</figcaption>
</figure>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** Put my photo `photos/headphones.jpg` on the page, 240 wide, with the caption `Silence, please`. My aunt is blind; her phone should read `Black headphones`.', hi: '**Message (museum wale Mr Bose):** Meri photo `photos/headphones.jpg` lagao, 240 chaudi, caption `Silence, please`. Meri mausi dekh nahi sakti; unka phone `Black headphones` padhe.' }, starter: '', test: 'return ck(["figure img[src=\\"photos/headphones.jpg\\"][alt=\\"Black headphones\\"][width=\\"240\\"]","figure figcaption=Silence, please"]);', solution: `<figure>
  <img src="photos/headphones.jpg" alt="Black headphones" width="240">
  <figcaption>Silence, please</figcaption>
</figure>` } },
  ],
};
