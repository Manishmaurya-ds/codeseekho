export default {
  id: 'master-click',
  title: { en: 'Master: JavaScript: something happens on a click', hi: 'Master: JavaScript: click par kuch ho' },
  blocks: [
    { en: `One skill, twenty times: **JavaScript: something happens on a click**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

Find the things with \`document.getElementById\`, then \`button.onclick = () => { … }\`. Inside stands what happens.`, hi: `Ek skill, bees baar: **JavaScript: click par kuch ho**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Cheezein \`document.getElementById\` se dhoondho, phir \`button.onclick = () => { … }\`. Andar wo jo hona hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<p id="say">Hello</p>
<button id="go">Click</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = 'Thank you';
  };
</script>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a paragraph \`The door is closed\` with the id \`say\`, a button \`Open\` with the id \`go\`
- on a click the text becomes \`The door is open\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- paragraph \`The door is closed\`, id \`say\`, button \`Open\`, id \`go\`
- click par text \`The door is open\` ban jaaye` }, starter: `<p id="say">The door is closed</p>
<button id="go">Open</button>
<script>
  const say = document.___('say');
  document.getElementById('go').___ = () => {
    say.___ = 'The door is open';
  };
</script>`, test: `return ck(["p#say","button#go=Open",["js:($('#say').textContent.trim() === 'The door is closed' && $('#go').click(), $('#say').textContent.trim() === 'The door is open')","After the click: the text becomes The door is open.","Click ke baad: text The door is open ban jaaye."]]);`, solution: `<p id="say">The door is closed</p>
<button id="go">Open</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = 'The door is open';
  };
</script>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a paragraph \`Lamp\` with the id \`say\`, a button \`Switch\` with the id \`go\`
- on a click the paragraph gets the class \`on\`, the next click takes it away again`, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- paragraph \`Lamp\`, id \`say\`, button \`Switch\`, id \`go\`
- click par paragraph ko class \`on\` mile, agla click use hataye` }, starter: `<p id="say">Lamp</p>
<button id="go">Switch</button>
<script>
  const say = document.___('say');
  document.getElementById('go').___ = () => {
    say.___.toggle('on');
  };
</script>`, test: `return ck(["p#say","button#go=Switch",["js:($('#say').textContent.trim() === 'Lamp' && $('#go').click(), $('#say').matches('.on') && ($('#go').click(), !$('#say').matches('.on')))","After the click: the paragraph gets the class on, the next click takes it away again.","Click ke baad: paragraph ko class on mile, agla click use hataye."]]);`, solution: `<p id="say">Lamp</p>
<button id="go">Switch</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.classList.toggle('on');
  };
</script>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a paragraph \`This is a secret\` with the id \`say\`, a button \`Forget it\` with the id \`go\`
- on a click the paragraph disappears`, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- paragraph \`This is a secret\`, id \`say\`, button \`Forget it\`, id \`go\`
- click par paragraph gayab ho jaaye` }, starter: `<p id="say">This is a secret</p>
<button id="go">Forget it</button>
<script>
  const say = document.___('say');
  document.getElementById('go').___ = () => {
    say.___ = true;
  };
</script>`, test: `return ck(["p#say","button#go=Forget it",["js:($('#say').textContent.trim() === 'This is a secret' && $('#go').click(), $('#say').hidden || getComputedStyle($('#say')).display === 'none')","After the click: the paragraph disappears.","Click ke baad: paragraph gayab ho jaaye."]]);`, solution: `<p id="say">This is a secret</p>
<button id="go">Forget it</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.hidden = true;
  };
</script>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- a paragraph \`Asleep\` with the id \`say\`, a button \`Wake up\` with the id \`go\`
- on a click the text becomes \`Good morning\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- paragraph \`Asleep\`, id \`say\`, button \`Wake up\`, id \`go\`
- click par text \`Good morning\` ban jaaye` }, starter: `<p id="say">Asleep</p>
<button id="go">Wake up</button>
<script>
  const say = document.___('say');
  document.getElementById('go').___ = () => {
    say.___ = 'Good morning';
  };
</script>`, test: `return ck(["p#say","button#go=Wake up",["js:($('#say').textContent.trim() === 'Asleep' && $('#go').click(), $('#say').textContent.trim() === 'Good morning')","After the click: the text becomes Good morning.","Click ke baad: text Good morning ban jaaye."]]);`, solution: `<p id="say">Asleep</p>
<button id="go">Wake up</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = 'Good morning';
  };
</script>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a paragraph \`Favourite\` with the id \`say\`, a button \`Mark it\` with the id \`go\`
- on a click the paragraph gets the class \`star\`, the next click takes it away again`, hi: `Jo nahi hai wo likho. Ant mein page par:

- paragraph \`Favourite\`, id \`say\`, button \`Mark it\`, id \`go\`
- click par paragraph ko class \`star\` mile, agla click use hataye` }, starter: `<p id="say">Favourite</p>
<button id="go">Mark it</button>
<script>

</script>`, test: `return ck(["p#say","button#go=Mark it",["js:($('#say').textContent.trim() === 'Favourite' && $('#go').click(), $('#say').matches('.star') && ($('#go').click(), !$('#say').matches('.star')))","After the click: the paragraph gets the class star, the next click takes it away again.","Click ke baad: paragraph ko class star mile, agla click use hataye."]]);`, solution: `<p id="say">Favourite</p>
<button id="go">Mark it</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.classList.toggle('star');
  };
</script>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a paragraph \`0\` with the id \`say\`, a button \`Plus one\` with the id \`go\`
- on a click the number goes up by 1, with every click`, hi: `Jo nahi hai wo likho. Ant mein page par:

- paragraph \`0\`, id \`say\`, button \`Plus one\`, id \`go\`
- click par number har click par 1 zyada ho` }, starter: `<p id="say">0</p>
<button id="go">Plus one</button>
<script>

</script>`, test: `return ck(["p#say","button#go=Plus one",["js:($('#say').textContent.trim() === '0' && $('#go').click(), $('#say').textContent.trim() === '1' && ($('#go').click(), $('#say').textContent.trim() === '2'))","After the click: the number goes up by 1, with every click.","Click ke baad: number har click par 1 zyada ho."]]);`, solution: `<p id="say">0</p>
<button id="go">Plus one</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = Number(say.textContent) + 1;
  };
</script>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a paragraph \`Look at me\` with the id \`say\`, a button \`Make it red\` with the id \`go\`
- on a click the letters become \`#d02f66\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- paragraph \`Look at me\`, id \`say\`, button \`Make it red\`, id \`go\`
- click par akshar \`#d02f66\` ho jaayen` }, starter: `<p id="say">Look at me</p>
<button id="go">Make it red</button>
<script>

</script>`, test: `return ck(["p#say","button#go=Make it red",["js:($('#say').textContent.trim() === 'Look at me' && $('#go').click(), getComputedStyle($('#say')).color === 'rgb(208, 47, 102)')","After the click: the letters become #d02f66.","Click ke baad: akshar #d02f66 ho jaayen."]]);`, solution: `<p id="say">Look at me</p>
<button id="go">Make it red</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.style.color = '#d02f66';
  };
</script>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a paragraph \`Old news\` with the id \`say\`, a button \`Throw away\` with the id \`go\`
- on a click the paragraph disappears`, hi: `Jo nahi hai wo likho. Ant mein page par:

- paragraph \`Old news\`, id \`say\`, button \`Throw away\`, id \`go\`
- click par paragraph gayab ho jaaye` }, starter: `<p id="say">Old news</p>
<button id="go">Throw away</button>
<script>

</script>`, test: `return ck(["p#say","button#go=Throw away",["js:($('#say').textContent.trim() === 'Old news' && $('#go').click(), $('#say').hidden || getComputedStyle($('#say')).display === 'none')","After the click: the paragraph disappears.","Click ke baad: paragraph gayab ho jaaye."]]);`, solution: `<p id="say">Old news</p>
<button id="go">Throw away</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.hidden = true;
  };
</script>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a paragraph \`Loading\` with the id \`say\`, a button \`Finish\` with the id \`go\`
- on a click the text becomes \`Done\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- paragraph \`Loading\`, id \`say\`, button \`Finish\`, id \`go\`
- click par text \`Done\` ban jaaye` }, starter: `<p id="say">Loading</p>
<button id="go">Finish</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onClick = {
    say.textcontent = 'Done';
  };
</script>`, test: `return ck(["p#say","button#go=Finish",["js:($('#say').textContent.trim() === 'Loading' && $('#go').click(), $('#say').textContent.trim() === 'Done')","After the click: the text becomes Done.","Click ke baad: text Done ban jaaye."]]);`, solution: `<p id="say">Loading</p>
<button id="go">Finish</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = 'Done';
  };
</script>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a paragraph \`Row seven\` with the id \`say\`, a button \`Take the seat\` with the id \`go\`
- on a click the paragraph gets the class \`mine\`, the next click takes it away again`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- paragraph \`Row seven\`, id \`say\`, button \`Take the seat\`, id \`go\`
- click par paragraph ko class \`mine\` mile, agla click use hataye` }, starter: `<p id="say">Row seven</p>
<button id="go">Take the seat</button>
<script>
  const say = document.getElementById('#say');
  document.getElementById('go').onclick = () => {
    say.classlist.toggle('mine');
  }};
</script>`, test: `return ck(["p#say","button#go=Take the seat",["js:($('#say').textContent.trim() === 'Row seven' && $('#go').click(), $('#say').matches('.mine') && ($('#go').click(), !$('#say').matches('.mine')))","After the click: the paragraph gets the class mine, the next click takes it away again.","Click ke baad: paragraph ko class mine mile, agla click use hataye."]]);`, solution: `<p id="say">Row seven</p>
<button id="go">Take the seat</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.classList.toggle('mine');
  };
</script>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a paragraph \`10\` with the id \`say\`, a button \`Plus ten\` with the id \`go\`
- on a click the number goes up by 10, with every click`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- paragraph \`10\`, id \`say\`, button \`Plus ten\`, id \`go\`
- click par number har click par 10 zyada ho` }, starter: `<p id="say">10</p>
<button id="go">Plus ten</button>
<script>
  const say = document.getElementById('#say');
  document.getElementById('go').onClick = {
    say.textContent = Number(say.textContent) + 10;
  };
</script>`, test: `return ck(["p#say","button#go=Plus ten",["js:($('#say').textContent.trim() === '10' && $('#go').click(), $('#say').textContent.trim() === '20' && ($('#go').click(), $('#say').textContent.trim() === '30'))","After the click: the number goes up by 10, with every click.","Click ke baad: number har click par 10 zyada ho."]]);`, solution: `<p id="say">10</p>
<button id="go">Plus ten</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = Number(say.textContent) + 10;
  };
</script>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a paragraph \`Sea\` with the id \`say\`, a button \`Make it blue\` with the id \`go\`
- on a click the letters become \`#1d6fd1\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- paragraph \`Sea\`, id \`say\`, button \`Make it blue\`, id \`go\`
- click par akshar \`#1d6fd1\` ho jaayen` }, starter: `<p id="say">Sea</p>
<button id="go">Make it blue</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = {
    say.styles.color = '#1d6fd1';
  }};
</script>`, test: `return ck(["p#say","button#go=Make it blue",["js:($('#say').textContent.trim() === 'Sea' && $('#go').click(), getComputedStyle($('#say')).color === 'rgb(29, 111, 209)')","After the click: the letters become #1d6fd1.","Click ke baad: akshar #1d6fd1 ho jaayen."]]);`, solution: `<p id="say">Sea</p>
<button id="go">Make it blue</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.style.color = '#1d6fd1';
  };
</script>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a paragraph \`Banner with too many words\` with the id \`say\`, a button \`No, thank you\` with the id \`go\`
- on a click the paragraph disappears`, hi: `Page khaali hai. Ye banao:

- paragraph \`Banner with too many words\`, id \`say\`, button \`No, thank you\`, id \`go\`
- click par paragraph gayab ho jaaye` }, starter: '', test: `return ck(["p#say","button#go=No, thank you",["js:($('#say').textContent.trim() === 'Banner with too many words' && $('#go').click(), $('#say').hidden || getComputedStyle($('#say')).display === 'none')","After the click: the paragraph disappears.","Click ke baad: paragraph gayab ho jaaye."]]);`, solution: `<p id="say">Banner with too many words</p>
<button id="go">No, thank you</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.hidden = true;
  };
</script>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a paragraph \`Tails\` with the id \`say\`, a button \`Flip the coin\` with the id \`go\`
- on a click the text becomes \`Heads\``, hi: `Page khaali hai. Ye banao:

- paragraph \`Tails\`, id \`say\`, button \`Flip the coin\`, id \`go\`
- click par text \`Heads\` ban jaaye` }, starter: '', test: `return ck(["p#say","button#go=Flip the coin",["js:($('#say').textContent.trim() === 'Tails' && $('#go').click(), $('#say').textContent.trim() === 'Heads')","After the click: the text becomes Heads.","Click ke baad: text Heads ban jaaye."]]);`, solution: `<p id="say">Tails</p>
<button id="go">Flip the coin</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = 'Heads';
  };
</script>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a paragraph \`Menu\` with the id \`say\`, a button \`Unfold\` with the id \`go\`
- on a click the paragraph gets the class \`open\`, the next click takes it away again`, hi: `Page khaali hai. Ye banao:

- paragraph \`Menu\`, id \`say\`, button \`Unfold\`, id \`go\`
- click par paragraph ko class \`open\` mile, agla click use hataye` }, starter: '', test: `return ck(["p#say","button#go=Unfold",["js:($('#say').textContent.trim() === 'Menu' && $('#go').click(), $('#say').matches('.open') && ($('#go').click(), !$('#say').matches('.open')))","After the click: the paragraph gets the class open, the next click takes it away again.","Click ke baad: paragraph ko class open mile, agla click use hataye."]]);`, solution: `<p id="say">Menu</p>
<button id="go">Unfold</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.classList.toggle('open');
  };
</script>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a paragraph \`100\` with the id \`say\`, a button \`Minus one\` with the id \`go\`
- on a click the number goes down by 1, with every click`, hi: `Page khaali hai. Ye banao:

- paragraph \`100\`, id \`say\`, button \`Minus one\`, id \`go\`
- click par number har click par 1 kam ho` }, starter: '', test: `return ck(["p#say","button#go=Minus one",["js:($('#say').textContent.trim() === '100' && $('#go').click(), $('#say').textContent.trim() === '99' && ($('#go').click(), $('#say').textContent.trim() === '98'))","After the click: the number goes down by 1, with every click.","Click ke baad: number har click par 1 kam ho."]]);`, solution: `<p id="say">100</p>
<button id="go">Minus one</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = Number(say.textContent) - 1;
  };
</script>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from your little brother):** There is a `p` with the id `say`: `Forest`. And a button (id `go`): `Make it green`. When I click it, the letters become `#2f8f2f`.', hi: '**Message (Tumhara chhota bhai):** Ek `p`, id `say`: `Forest`. Aur button (id `go`): `Make it green`. Click karun to akshar `#2f8f2f` ho jaayen.' }, starter: '', test: `return ck(["p#say","button#go=Make it green",["js:($('#say').textContent.trim() === 'Forest' && $('#go').click(), getComputedStyle($('#say')).color === 'rgb(47, 143, 47)')","After the click: the letters become #2f8f2f.","Click ke baad: akshar #2f8f2f ho jaayen."]]);`, solution: `<p id="say">Forest</p>
<button id="go">Make it green</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.style.color = '#2f8f2f';
  };
</script>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** There is a `p` with the id `say`: `The last biscuit`. And a button (id `go`): `Eat it`. When I click it, the paragraph disappears.', hi: '**Message (raat ki naav ka captain):** Ek `p`, id `say`: `The last biscuit`. Aur button (id `go`): `Eat it`. Click karun to paragraph gayab ho jaaye.' }, starter: '', test: `return ck(["p#say","button#go=Eat it",["js:($('#say').textContent.trim() === 'The last biscuit' && $('#go').click(), $('#say').hidden || getComputedStyle($('#say')).display === 'none')","After the click: the paragraph disappears.","Click ke baad: paragraph gayab ho jaaye."]]);`, solution: `<p id="say">The last biscuit</p>
<button id="go">Eat it</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.hidden = true;
  };
</script>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** There is a `p` with the id `say`: `Three, two, one`. And a button (id `go`): `Launch`. When I click it, the text becomes `We have a lift-off`.', hi: '**Message (dukaan jo kal khul rahi hai):** Ek `p`, id `say`: `Three, two, one`. Aur button (id `go`): `Launch`. Click karun to text `We have a lift-off` ban jaaye.' }, starter: '', test: `return ck(["p#say","button#go=Launch",["js:($('#say').textContent.trim() === 'Three, two, one' && $('#go').click(), $('#say').textContent.trim() === 'We have a lift-off')","After the click: the text becomes We have a lift-off.","Click ke baad: text We have a lift-off ban jaaye."]]);`, solution: `<p id="say">Three, two, one</p>
<button id="go">Launch</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = 'We have a lift-off';
  };
</script>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** There is a `p` with the id `say`: `5`. And a button (id `go`): `Plus five`. When I click it, the number goes up by 5, with every click.', hi: '**Message (Omar, aakhri minute par):** Ek `p`, id `say`: `5`. Aur button (id `go`): `Plus five`. Click karun to number har click par 5 zyada ho.' }, starter: '', test: `return ck(["p#say","button#go=Plus five",["js:($('#say').textContent.trim() === '5' && $('#go').click(), $('#say').textContent.trim() === '10' && ($('#go').click(), $('#say').textContent.trim() === '15'))","After the click: the number goes up by 5, with every click.","Click ke baad: number har click par 5 zyada ho."]]);`, solution: `<p id="say">5</p>
<button id="go">Plus five</button>
<script>
  const say = document.getElementById('say');
  document.getElementById('go').onclick = () => {
    say.textContent = Number(say.textContent) + 5;
  };
</script>` } },
  ],
};
