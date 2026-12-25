export default {
  id: 'master-text',
  title: { en: 'Master: Headings and text', hi: 'Master: Headings aur text' },
  blocks: [
    { en: `One skill, twenty times: **Headings and text**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`<h1>\` is the big title, \`<p>\` a paragraph, \`<strong>\` is important, \`<em>\` is said with a stress.`, hi: `Ek skill, bees baar: **Headings aur text**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`<h1>\` bada title, \`<p>\` paragraph, \`<strong>\` zaroori, \`<em>\` zor dekar.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<h1>Tea</h1>
<p>Boil it <strong>twice</strong>, never <em>three</em> times.</p>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a big heading \`Night market\`
- a paragraph \`Open until two o'clock and nobody is ever really tired.\`
- \`two o'clock\` is important, \`really\` is said with a stress`, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- badi heading \`Night market\`
- paragraph \`Open until two o'clock and nobody is ever really tired.\`
- \`two o'clock\` zaroori hai, \`really\` par zor hai` }, starter: `<___>Night market</h1>
<p>Open until <___>two o'clock</strong> and nobody is ever <em>really</___> tired.</p>`, test: `return ck(["h1=Night market","p=Open until two o'clock and nobody is ever really tired.","p strong=two o'clock","p em=really"]);`, solution: `<h1>Night market</h1>
<p>Open until <strong>two o'clock</strong> and nobody is ever <em>really</em> tired.</p>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a big heading \`The old bridge\`
- a paragraph \`Please walk slowly because it is very old.\`
- \`slowly\` is important, \`very\` is said with a stress`, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- badi heading \`The old bridge\`
- paragraph \`Please walk slowly because it is very old.\`
- \`slowly\` zaroori hai, \`very\` par zor hai` }, starter: `<___>The old bridge</h1>
<p>Please walk <___>slowly</strong> because it is <em>very</___> old.</p>`, test: 'return ck(["h1=The old bridge","p=Please walk slowly because it is very old.","p strong=slowly","p em=very"]);', solution: `<h1>The old bridge</h1>
<p>Please walk <strong>slowly</strong> because it is <em>very</em> old.</p>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a big heading \`Lost umbrella\`
- a paragraph \`It is red and it answers to Gerald.\`
- \`red\` is important, \`Gerald\` is said with a stress`, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- badi heading \`Lost umbrella\`
- paragraph \`It is red and it answers to Gerald.\`
- \`red\` zaroori hai, \`Gerald\` par zor hai` }, starter: `<___>Lost umbrella</h1>
<p>It is <___>red</strong> and it answers to <em>Gerald</___>.</p>`, test: 'return ck(["h1=Lost umbrella","p=It is red and it answers to Gerald.","p strong=red","p em=Gerald"]);', solution: `<h1>Lost umbrella</h1>
<p>It is <strong>red</strong> and it answers to <em>Gerald</em>.</p>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a big heading \`Monday soup\`
- a paragraph \`Today with carrots and a little too much pepper.\`
- \`carrots\` is important, \`too much\` is said with a stress`, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- badi heading \`Monday soup\`
- paragraph \`Today with carrots and a little too much pepper.\`
- \`carrots\` zaroori hai, \`too much\` par zor hai` }, starter: `<___>Monday soup</h1>
<p>Today with <___>carrots</strong> and a little <em>too much</___> pepper.</p>`, test: 'return ck(["h1=Monday soup","p=Today with carrots and a little too much pepper.","p strong=carrots","p em=too much"]);', solution: `<h1>Monday soup</h1>
<p>Today with <strong>carrots</strong> and a little <em>too much</em> pepper.</p>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a big heading \`Swimming pool\`
- a paragraph \`Shower first, then jump, then shout.\`
- \`first\` is important, \`shout\` is said with a stress`, hi: `Jo nahi hai wo likho. Ant mein page par:

- badi heading \`Swimming pool\`
- paragraph \`Shower first, then jump, then shout.\`
- \`first\` zaroori hai, \`shout\` par zor hai` }, starter: `<h1>Swimming pool</h1>
`, test: 'return ck(["h1=Swimming pool","p=Shower first, then jump, then shout.","p strong=first","p em=shout"]);', solution: `<h1>Swimming pool</h1>
<p>Shower <strong>first</strong>, then jump, then <em>shout</em>.</p>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a big heading \`Train to Pune\`
- a paragraph \`Leaves from platform four and never waits.\`
- \`four\` is important, \`never\` is said with a stress`, hi: `Jo nahi hai wo likho. Ant mein page par:

- badi heading \`Train to Pune\`
- paragraph \`Leaves from platform four and never waits.\`
- \`four\` zaroori hai, \`never\` par zor hai` }, starter: `<h1>Train to Pune</h1>
`, test: 'return ck(["h1=Train to Pune","p=Leaves from platform four and never waits.","p strong=four","p em=never"]);', solution: `<h1>Train to Pune</h1>
<p>Leaves from platform <strong>four</strong> and <em>never</em> waits.</p>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a big heading \`New library\`
- a paragraph \`Forty thousand books, and one of them is yours.\`
- \`thousand\` is important, \`yours\` is said with a stress`, hi: `Jo nahi hai wo likho. Ant mein page par:

- badi heading \`New library\`
- paragraph \`Forty thousand books, and one of them is yours.\`
- \`thousand\` zaroori hai, \`yours\` par zor hai` }, starter: `<h1>New library</h1>
`, test: 'return ck(["h1=New library","p=Forty thousand books, and one of them is yours.","p strong=thousand","p em=yours"]);', solution: `<h1>New library</h1>
<p>Forty <strong>thousand</strong> books, and one of them is <em>yours</em>.</p>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a big heading \`Dog school\`
- a paragraph \`No biting. That is for dogs and for owners.\`
- \`biting\` is important, \`and\` is said with a stress`, hi: `Jo nahi hai wo likho. Ant mein page par:

- badi heading \`Dog school\`
- paragraph \`No biting. That is for dogs and for owners.\`
- \`biting\` zaroori hai, \`and\` par zor hai` }, starter: `<h1>Dog school</h1>
`, test: 'return ck(["h1=Dog school","p=No biting. That is for dogs and for owners.","p strong=biting","p em=and"]);', solution: `<h1>Dog school</h1>
<p>No <strong>biting</strong>. That is for dogs <em>and</em> for owners.</p>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a big heading \`Garden rules\`
- a paragraph \`Water in the morning, not at noon.\`
- \`morning\` is important, \`noon\` is said with a stress`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- badi heading \`Garden rules\`
- paragraph \`Water in the morning, not at noon.\`
- \`morning\` zaroori hai, \`noon\` par zor hai` }, starter: `<hl>Garden rules</h1>
<p>Water in the <strong>morning<strong>, not at <em>noon<em>.</p>`, test: 'return ck(["h1=Garden rules","p=Water in the morning, not at noon.","p strong=morning","p em=noon"]);', solution: `<h1>Garden rules</h1>
<p>Water in the <strong>morning</strong>, not at <em>noon</em>.</p>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a big heading \`Paint is wet\`
- a paragraph \`Do not touch. We mean you, Kabir.\`
- \`touch\` is important, \`you\` is said with a stress`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- badi heading \`Paint is wet\`
- paragraph \`Do not touch. We mean you, Kabir.\`
- \`touch\` zaroori hai, \`you\` par zor hai` }, starter: `<hl>Paint is wet</h1>
<pDo not <strong>touch</strong>. We mean <em>you<em>, Kabir.</p>`, test: 'return ck(["h1=Paint is wet","p=Do not touch. We mean you, Kabir.","p strong=touch","p em=you"]);', solution: `<h1>Paint is wet</h1>
<p>Do not <strong>touch</strong>. We mean <em>you</em>, Kabir.</p>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a big heading \`The big quiz\`
- a paragraph \`Bring a pencil and a friend who knows things.\`
- \`pencil\` is important, \`knows\` is said with a stress`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- badi heading \`The big quiz\`
- paragraph \`Bring a pencil and a friend who knows things.\`
- \`pencil\` zaroori hai, \`knows\` par zor hai` }, starter: `<hl>The big quiz</h1>
<p>Bring a <strong>pencil<strong> and a friend who <em>knows<em> things.</p>`, test: 'return ck(["h1=The big quiz","p=Bring a pencil and a friend who knows things.","p strong=pencil","p em=knows"]);', solution: `<h1>The big quiz</h1>
<p>Bring a <strong>pencil</strong> and a friend who <em>knows</em> things.</p>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a big heading \`Mountain hut\`
- a paragraph \`Soup is free, the view costs nothing as well.\`
- \`free\` is important, \`nothing\` is said with a stress`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- badi heading \`Mountain hut\`
- paragraph \`Soup is free, the view costs nothing as well.\`
- \`free\` zaroori hai, \`nothing\` par zor hai` }, starter: `<hl>Mountain hut</h1>
<pSoup is <strong>free</strong>, the view costs <em>nothing<em> as well.</p>`, test: 'return ck(["h1=Mountain hut","p=Soup is free, the view costs nothing as well.","p strong=free","p em=nothing"]);', solution: `<h1>Mountain hut</h1>
<p>Soup is <strong>free</strong>, the view costs <em>nothing</em> as well.</p>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a big heading \`Rain today\`
- a paragraph \`Take the yellow boots and both umbrellas.\`
- \`yellow\` is important, \`both\` is said with a stress`, hi: `Page khaali hai. Ye banao:

- badi heading \`Rain today\`
- paragraph \`Take the yellow boots and both umbrellas.\`
- \`yellow\` zaroori hai, \`both\` par zor hai` }, starter: '', test: 'return ck(["h1=Rain today","p=Take the yellow boots and both umbrellas.","p strong=yellow","p em=both"]);', solution: `<h1>Rain today</h1>
<p>Take the <strong>yellow</strong> boots and <em>both</em> umbrellas.</p>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a big heading \`Bread course\`
- a paragraph \`Dough needs time and you need patience.\`
- \`time\` is important, \`patience\` is said with a stress`, hi: `Page khaali hai. Ye banao:

- badi heading \`Bread course\`
- paragraph \`Dough needs time and you need patience.\`
- \`time\` zaroori hai, \`patience\` par zor hai` }, starter: '', test: 'return ck(["h1=Bread course","p=Dough needs time and you need patience.","p strong=time","p em=patience"]);', solution: `<h1>Bread course</h1>
<p>Dough needs <strong>time</strong> and you need <em>patience</em>.</p>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a big heading \`The last bus\`
- a paragraph \`Goes at 23:40 and it is always full.\`
- \`23:40\` is important, \`always\` is said with a stress`, hi: `Page khaali hai. Ye banao:

- badi heading \`The last bus\`
- paragraph \`Goes at 23:40 and it is always full.\`
- \`23:40\` zaroori hai, \`always\` par zor hai` }, starter: '', test: 'return ck(["h1=The last bus","p=Goes at 23:40 and it is always full.","p strong=23:40","p em=always"]);', solution: `<h1>The last bus</h1>
<p>Goes at <strong>23:40</strong> and it is <em>always</em> full.</p>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a big heading \`Chess evening\`
- a paragraph \`Beginners are welcome, masters are careful.\`
- \`welcome\` is important, \`careful\` is said with a stress`, hi: `Page khaali hai. Ye banao:

- badi heading \`Chess evening\`
- paragraph \`Beginners are welcome, masters are careful.\`
- \`welcome\` zaroori hai, \`careful\` par zor hai` }, starter: '', test: 'return ck(["h1=Chess evening","p=Beginners are welcome, masters are careful.","p strong=welcome","p em=careful"]);', solution: `<h1>Chess evening</h1>
<p>Beginners are <strong>welcome</strong>, masters are <em>careful</em>.</p>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** I need a title `Piano for sale` and below it one paragraph: `One key is silent, all others are loud.`. People must not miss the word `silent`, and please say `loud` with a stress.', hi: '**Message (Asha, jo bread banati hai):** Title `Piano for sale` chahiye aur neeche ek paragraph: `One key is silent, all others are loud.`. Shabd `silent` koi miss na kare, aur `loud` par zor ho.' }, starter: '', test: 'return ck(["h1=Piano for sale","p=One key is silent, all others are loud.","p strong=silent","p em=loud"]);', solution: `<h1>Piano for sale</h1>
<p>One key is <strong>silent</strong>, all others are <em>loud</em>.</p>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** I need a title `Bee keeping` and below it one paragraph: `Bees feel fear, so be calm.`. People must not miss the word `fear`, and please say `calm` with a stress.', hi: '**Message (museum wale Mr Bose):** Title `Bee keeping` chahiye aur neeche ek paragraph: `Bees feel fear, so be calm.`. Shabd `fear` koi miss na kare, aur `calm` par zor ho.' }, starter: '', test: 'return ck(["h1=Bee keeping","p=Bees feel fear, so be calm.","p strong=fear","p em=calm"]);', solution: `<h1>Bee keeping</h1>
<p>Bees feel <strong>fear</strong>, so be <em>calm</em>.</p>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** I need a title `Kite festival` and below it one paragraph: `Hold the string tight and look up.`. People must not miss the word `tight`, and please say `up` with a stress.', hi: '**Message (Farida, football coach):** Title `Kite festival` chahiye aur neeche ek paragraph: `Hold the string tight and look up.`. Shabd `tight` koi miss na kare, aur `up` par zor ho.' }, starter: '', test: 'return ck(["h1=Kite festival","p=Hold the string tight and look up.","p strong=tight","p em=up"]);', solution: `<h1>Kite festival</h1>
<p>Hold the string <strong>tight</strong> and look <em>up</em>.</p>` } },
    { exercise: { task: { en: '**Message (from your little brother):** I need a title `Repair shop` and below it one paragraph: `We fix everything, only not hearts.`. People must not miss the word `everything`, and please say `hearts` with a stress.', hi: '**Message (Tumhara chhota bhai):** Title `Repair shop` chahiye aur neeche ek paragraph: `We fix everything, only not hearts.`. Shabd `everything` koi miss na kare, aur `hearts` par zor ho.' }, starter: '', test: 'return ck(["h1=Repair shop","p=We fix everything, only not hearts.","p strong=everything","p em=hearts"]);', solution: `<h1>Repair shop</h1>
<p>We fix <strong>everything</strong>, only not <em>hearts</em>.</p>` } },
  ],
};
