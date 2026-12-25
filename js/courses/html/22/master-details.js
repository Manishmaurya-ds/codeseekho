export default {
  id: 'master-details',
  title: { en: 'Master: Things that open without a script', hi: 'Master: Bina script ke khulne wali cheezein' },
  blocks: [
    { en: `One skill, twenty times: **Things that open without a script**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`<details>\` opens and closes by itself. The line you click is the \`<summary>\`. \`open\` means: open from the start. The same \`name\` means: only one at a time.`, hi: `Ek skill, bees baar: **Bina script ke khulne wali cheezein**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`<details>\` khud khulta-band hota hai. Click wali line \`<summary>\`. \`open\` yaani shuru se khula. Same \`name\` yaani ek baar mein ek.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<details open>
  <summary>When do you open?</summary>
  <p>At seven.</p>
</details>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- two \`details\`, both with the name \`help\`
- \`Can I bring my dog?\` with the paragraph \`Yes, and its friends.\`
- \`What about cats?\` with the paragraph \`They decide themselves.\`
- the first one is open at the start`, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- do \`details\`, dono ka name \`help\`
- \`Can I bring my dog?\`, paragraph \`Yes, and its friends.\`
- \`What about cats?\`, paragraph \`They decide themselves.\`
- shuru mein pehla khula` }, starter: `<___ name="help" ___>
  <___>Can I bring my dog?</summary>
  <p>Yes, and its friends.</p>
</details>
<details name="help">
  <summary>What about cats?</summary>
  <p>They decide themselves.</p>
</details>`, test: `return ck(["details[name=\\"help\\"]*2","details summary=Can I bring my dog?","details summary=What about cats?","details p=Yes, and its friends.","details p=They decide themselves.",["js:doc.querySelectorAll('details')[0].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 1 should be open at the start.","Shuru mein sirf sawaal 1 khula ho."]]);`, solution: `<details name="help" open>
  <summary>Can I bring my dog?</summary>
  <p>Yes, and its friends.</p>
</details>
<details name="help">
  <summary>What about cats?</summary>
  <p>They decide themselves.</p>
</details>` } },
    { exercise: { task: { en: `Fill the 2 gaps. When you are done, there is:

- two \`details\`, both with the name \`faq\`
- \`How long does it take?\` with the paragraph \`Two teas.\`
- \`And with milk?\` with the paragraph \`Two and a half.\`
- both closed at the start`, hi: `2 khaali jagah bharo. Ho jaaye to page par:

- do \`details\`, dono ka name \`faq\`
- \`How long does it take?\`, paragraph \`Two teas.\`
- \`And with milk?\`, paragraph \`Two and a half.\`
- shuru mein dono band` }, starter: `<___ name="faq">
  <___>How long does it take?</summary>
  <p>Two teas.</p>
</details>
<details name="faq">
  <summary>And with milk?</summary>
  <p>Two and a half.</p>
</details>`, test: 'return ck(["details[name=\\"faq\\"]*2","details summary=How long does it take?","details summary=And with milk?","details p=Two teas.","details p=Two and a half.","!details[open]"]);', solution: `<details name="faq">
  <summary>How long does it take?</summary>
  <p>Two teas.</p>
</details>
<details name="faq">
  <summary>And with milk?</summary>
  <p>Two and a half.</p>
</details>` } },
    { exercise: { task: { en: `Fill the 2 gaps. When you are done, there is:

- two \`details\`, both with the name \`ask\`
- \`Who made the tower?\` with the paragraph \`Eleven people and a goat.\`
- \`Can I climb it?\` with the paragraph \`Until six o'clock.\`
- both closed at the start`, hi: `2 khaali jagah bharo. Ho jaaye to page par:

- do \`details\`, dono ka name \`ask\`
- \`Who made the tower?\`, paragraph \`Eleven people and a goat.\`
- \`Can I climb it?\`, paragraph \`Until six o'clock.\`
- shuru mein dono band` }, starter: `<___ name="ask">
  <___>Who made the tower?</summary>
  <p>Eleven people and a goat.</p>
</details>
<details name="ask">
  <summary>Can I climb it?</summary>
  <p>Until six o'clock.</p>
</details>`, test: `return ck(["details[name=\\"ask\\"]*2","details summary=Who made the tower?","details summary=Can I climb it?","details p=Eleven people and a goat.","details p=Until six o'clock.","!details[open]"]);`, solution: `<details name="ask">
  <summary>Who made the tower?</summary>
  <p>Eleven people and a goat.</p>
</details>
<details name="ask">
  <summary>Can I climb it?</summary>
  <p>Until six o'clock.</p>
</details>` } },
    { exercise: { task: { en: `Fill the 2 gaps. When you are done, there is:

- two \`details\`, both with the name \`help\`
- \`Is it really free?\` with the paragraph \`Yes.\`
- \`Why?\` with the paragraph \`Somebody paid before you.\`
- the second one is open at the start`, hi: `2 khaali jagah bharo. Ho jaaye to page par:

- do \`details\`, dono ka name \`help\`
- \`Is it really free?\`, paragraph \`Yes.\`
- \`Why?\`, paragraph \`Somebody paid before you.\`
- shuru mein doosra khula` }, starter: `<___ name="help">
  <___>Is it really free?</summary>
  <p>Yes.</p>
</details>
<details name="help" open>
  <summary>Why?</summary>
  <p>Somebody paid before you.</p>
</details>`, test: `return ck(["details[name=\\"help\\"]*2","details summary=Is it really free?","details summary=Why?","details p=Yes.","details p=Somebody paid before you.",["js:doc.querySelectorAll('details')[1].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 2 should be open at the start.","Shuru mein sirf sawaal 2 khula ho."]]);`, solution: `<details name="help">
  <summary>Is it really free?</summary>
  <p>Yes.</p>
</details>
<details name="help" open>
  <summary>Why?</summary>
  <p>Somebody paid before you.</p>
</details>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- two \`details\`, both with the name \`faq\`
- \`Where is the key?\` with the paragraph \`Under the blue stone.\`
- \`Which stone?\` with the paragraph \`You will see it.\`
- the first one is open at the start`, hi: `Jo nahi hai wo likho. Ant mein page par:

- do \`details\`, dono ka name \`faq\`
- \`Where is the key?\`, paragraph \`Under the blue stone.\`
- \`Which stone?\`, paragraph \`You will see it.\`
- shuru mein pehla khula` }, starter: `<details name="faq" open>
  <summary>Where is the key?</summary>
  <p>Under the blue stone.</p>
</details>
`, test: `return ck(["details[name=\\"faq\\"]*2","details summary=Where is the key?","details summary=Which stone?","details p=Under the blue stone.","details p=You will see it.",["js:doc.querySelectorAll('details')[0].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 1 should be open at the start.","Shuru mein sirf sawaal 1 khula ho."]]);`, solution: `<details name="faq" open>
  <summary>Where is the key?</summary>
  <p>Under the blue stone.</p>
</details>
<details name="faq">
  <summary>Which stone?</summary>
  <p>You will see it.</p>
</details>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- two \`details\`, both with the name \`ask\`
- \`Do you ship to Leh?\` with the paragraph \`In summer.\`
- \`And in winter?\` with the paragraph \`We write letters.\`
- both closed at the start`, hi: `Jo nahi hai wo likho. Ant mein page par:

- do \`details\`, dono ka name \`ask\`
- \`Do you ship to Leh?\`, paragraph \`In summer.\`
- \`And in winter?\`, paragraph \`We write letters.\`
- shuru mein dono band` }, starter: `<details name="ask">
  <summary>Do you ship to Leh?</summary>
  <p>In summer.</p>
</details>
`, test: 'return ck(["details[name=\\"ask\\"]*2","details summary=Do you ship to Leh?","details summary=And in winter?","details p=In summer.","details p=We write letters.","!details[open]"]);', solution: `<details name="ask">
  <summary>Do you ship to Leh?</summary>
  <p>In summer.</p>
</details>
<details name="ask">
  <summary>And in winter?</summary>
  <p>We write letters.</p>
</details>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- two \`details\`, both with the name \`help\`
- \`What is a loop?\` with the paragraph \`A thing that comes back.\`
- \`What is a thing that comes back?\` with the paragraph \`A loop.\`
- the second one is open at the start`, hi: `Jo nahi hai wo likho. Ant mein page par:

- do \`details\`, dono ka name \`help\`
- \`What is a loop?\`, paragraph \`A thing that comes back.\`
- \`What is a thing that comes back?\`, paragraph \`A loop.\`
- shuru mein doosra khula` }, starter: `<details name="help">
  <summary>What is a loop?</summary>
  <p>A thing that comes back.</p>
</details>
`, test: `return ck(["details[name=\\"help\\"]*2","details summary=What is a loop?","details summary=What is a thing that comes back?","details p=A thing that comes back.","details p=A loop.",["js:doc.querySelectorAll('details')[1].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 2 should be open at the start.","Shuru mein sirf sawaal 2 khula ho."]]);`, solution: `<details name="help">
  <summary>What is a loop?</summary>
  <p>A thing that comes back.</p>
</details>
<details name="help" open>
  <summary>What is a thing that comes back?</summary>
  <p>A loop.</p>
</details>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- two \`details\`, both with the name \`faq\`
- \`Can I pay later?\` with the paragraph \`Tomorrow is fine.\`
- \`And next year?\` with the paragraph \`Nice try.\`
- the first one is open at the start`, hi: `Jo nahi hai wo likho. Ant mein page par:

- do \`details\`, dono ka name \`faq\`
- \`Can I pay later?\`, paragraph \`Tomorrow is fine.\`
- \`And next year?\`, paragraph \`Nice try.\`
- shuru mein pehla khula` }, starter: `<details name="faq" open>
  <summary>Can I pay later?</summary>
  <p>Tomorrow is fine.</p>
</details>
`, test: `return ck(["details[name=\\"faq\\"]*2","details summary=Can I pay later?","details summary=And next year?","details p=Tomorrow is fine.","details p=Nice try.",["js:doc.querySelectorAll('details')[0].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 1 should be open at the start.","Shuru mein sirf sawaal 1 khula ho."]]);`, solution: `<details name="faq" open>
  <summary>Can I pay later?</summary>
  <p>Tomorrow is fine.</p>
</details>
<details name="faq">
  <summary>And next year?</summary>
  <p>Nice try.</p>
</details>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- two \`details\`, both with the name \`ask\`
- \`Is the water cold?\` with the paragraph \`Yes.\`
- \`How cold?\` with the paragraph \`You will sing.\`
- both closed at the start`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- do \`details\`, dono ka name \`ask\`
- \`Is the water cold?\`, paragraph \`Yes.\`
- \`How cold?\`, paragraph \`You will sing.\`
- shuru mein dono band` }, starter: `<details name="ask">
  <sumary>Is the water cold?<summary>
  <p>Yes.</p>

<details name="ask">
  <summary>How cold?</summary>
  <p>You will sing.</p>
</details>`, test: 'return ck(["details[name=\\"ask\\"]*2","details summary=Is the water cold?","details summary=How cold?","details p=Yes.","details p=You will sing.","!details[open]"]);', solution: `<details name="ask">
  <summary>Is the water cold?</summary>
  <p>Yes.</p>
</details>
<details name="ask">
  <summary>How cold?</summary>
  <p>You will sing.</p>
</details>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- two \`details\`, both with the name \`help\`
- \`Who feeds the birds?\` with the paragraph \`Mrs Rao.\`
- \`And on Sunday?\` with the paragraph \`Mr Rao.\`
- the first one is open at the start`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- do \`details\`, dono ka name \`help\`
- \`Who feeds the birds?\`, paragraph \`Mrs Rao.\`
- \`And on Sunday?\`, paragraph \`Mr Rao.\`
- shuru mein pehla khula` }, starter: `<details name="help" open>
  <summary>Who feeds the birds?<summary>
  <p>Mrs Rao.</p>

<details name="help2">
  <summary>And on Sunday?</summary>
  <p>Mr Rao.</p>
</details>`, test: `return ck(["details[name=\\"help\\"]*2","details summary=Who feeds the birds?","details summary=And on Sunday?","details p=Mrs Rao.","details p=Mr Rao.",["js:doc.querySelectorAll('details')[0].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 1 should be open at the start.","Shuru mein sirf sawaal 1 khula ho."]]);`, solution: `<details name="help" open>
  <summary>Who feeds the birds?</summary>
  <p>Mrs Rao.</p>
</details>
<details name="help">
  <summary>And on Sunday?</summary>
  <p>Mr Rao.</p>
</details>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- two \`details\`, both with the name \`faq\`
- \`May I take photos?\` with the paragraph \`Of everything but the soup.\`
- \`Why not the soup?\` with the paragraph \`It is shy.\`
- the second one is open at the start`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- do \`details\`, dono ka name \`faq\`
- \`May I take photos?\`, paragraph \`Of everything but the soup.\`
- \`Why not the soup?\`, paragraph \`It is shy.\`
- shuru mein doosra khula` }, starter: `<details name="faq">
  <sumary>May I take photos?<summary>
  <p>Of everything but the soup.</p>
</details>
<details name="faq" opened>
  <summary>Why not the soup?</summary>
  <p>It is shy.</p>
</details>`, test: `return ck(["details[name=\\"faq\\"]*2","details summary=May I take photos?","details summary=Why not the soup?","details p=Of everything but the soup.","details p=It is shy.",["js:doc.querySelectorAll('details')[1].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 2 should be open at the start.","Shuru mein sirf sawaal 2 khula ho."]]);`, solution: `<details name="faq">
  <summary>May I take photos?</summary>
  <p>Of everything but the soup.</p>
</details>
<details name="faq" open>
  <summary>Why not the soup?</summary>
  <p>It is shy.</p>
</details>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- two \`details\`, both with the name \`ask\`
- \`Does it hurt?\` with the paragraph \`No.\`
- \`Really?\` with the paragraph \`A little.\`
- both closed at the start`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- do \`details\`, dono ka name \`ask\`
- \`Does it hurt?\`, paragraph \`No.\`
- \`Really?\`, paragraph \`A little.\`
- shuru mein dono band` }, starter: `<details name="ask">
  <summary>Does it hurt?<summary>
  <p>No.</p>

<details name="ask2">
  <summary>Really?</summary>
  <p>A little.</p>
</details>`, test: 'return ck(["details[name=\\"ask\\"]*2","details summary=Does it hurt?","details summary=Really?","details p=No.","details p=A little.","!details[open]"]);', solution: `<details name="ask">
  <summary>Does it hurt?</summary>
  <p>No.</p>
</details>
<details name="ask">
  <summary>Really?</summary>
  <p>A little.</p>
</details>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- two \`details\`, both with the name \`help\`
- \`How big is the room?\` with the paragraph \`Four steps by five.\`
- \`Whose steps?\` with the paragraph \`Mine.\`
- the first one is open at the start`, hi: `Page khaali hai. Ye banao:

- do \`details\`, dono ka name \`help\`
- \`How big is the room?\`, paragraph \`Four steps by five.\`
- \`Whose steps?\`, paragraph \`Mine.\`
- shuru mein pehla khula` }, starter: '', test: `return ck(["details[name=\\"help\\"]*2","details summary=How big is the room?","details summary=Whose steps?","details p=Four steps by five.","details p=Mine.",["js:doc.querySelectorAll('details')[0].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 1 should be open at the start.","Shuru mein sirf sawaal 1 khula ho."]]);`, solution: `<details name="help" open>
  <summary>How big is the room?</summary>
  <p>Four steps by five.</p>
</details>
<details name="help">
  <summary>Whose steps?</summary>
  <p>Mine.</p>
</details>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- two \`details\`, both with the name \`faq\`
- \`Is there internet?\` with the paragraph \`In the garden.\`
- \`And in bed?\` with the paragraph \`There are books.\`
- both closed at the start`, hi: `Page khaali hai. Ye banao:

- do \`details\`, dono ka name \`faq\`
- \`Is there internet?\`, paragraph \`In the garden.\`
- \`And in bed?\`, paragraph \`There are books.\`
- shuru mein dono band` }, starter: '', test: 'return ck(["details[name=\\"faq\\"]*2","details summary=Is there internet?","details summary=And in bed?","details p=In the garden.","details p=There are books.","!details[open]"]);', solution: `<details name="faq">
  <summary>Is there internet?</summary>
  <p>In the garden.</p>
</details>
<details name="faq">
  <summary>And in bed?</summary>
  <p>There are books.</p>
</details>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- two \`details\`, both with the name \`ask\`
- \`What do I need?\` with the paragraph \`Boots and time.\`
- \`How much time?\` with the paragraph \`More than you think.\`
- the second one is open at the start`, hi: `Page khaali hai. Ye banao:

- do \`details\`, dono ka name \`ask\`
- \`What do I need?\`, paragraph \`Boots and time.\`
- \`How much time?\`, paragraph \`More than you think.\`
- shuru mein doosra khula` }, starter: '', test: `return ck(["details[name=\\"ask\\"]*2","details summary=What do I need?","details summary=How much time?","details p=Boots and time.","details p=More than you think.",["js:doc.querySelectorAll('details')[1].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 2 should be open at the start.","Shuru mein sirf sawaal 2 khula ho."]]);`, solution: `<details name="ask">
  <summary>What do I need?</summary>
  <p>Boots and time.</p>
</details>
<details name="ask" open>
  <summary>How much time?</summary>
  <p>More than you think.</p>
</details>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- two \`details\`, both with the name \`help\`
- \`Are you open today?\` with the paragraph \`Look at the lamp.\`
- \`Which lamp?\` with the paragraph \`If it is on, yes.\`
- the first one is open at the start`, hi: `Page khaali hai. Ye banao:

- do \`details\`, dono ka name \`help\`
- \`Are you open today?\`, paragraph \`Look at the lamp.\`
- \`Which lamp?\`, paragraph \`If it is on, yes.\`
- shuru mein pehla khula` }, starter: '', test: `return ck(["details[name=\\"help\\"]*2","details summary=Are you open today?","details summary=Which lamp?","details p=Look at the lamp.","details p=If it is on, yes.",["js:doc.querySelectorAll('details')[0].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 1 should be open at the start.","Shuru mein sirf sawaal 1 khula ho."]]);`, solution: `<details name="help" open>
  <summary>Are you open today?</summary>
  <p>Look at the lamp.</p>
</details>
<details name="help">
  <summary>Which lamp?</summary>
  <p>If it is on, yes.</p>
</details>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** Two questions that open on a click, without a script, and never both at once (name `faq`): `Can children come?`, answer `From six on.`. `And grandmothers?`, answer `At any age.`. The answers are paragraphs. Both are closed at the start.', hi: '**Message (dukaan jo kal khul rahi hai):** Do sawaal jo click par khulen, bina script, dono saath kabhi nahi (name `faq`): `Can children come?`, jawab `From six on.`. `And grandmothers?`, jawab `At any age.`. Jawab paragraph hon. Shuru mein dono band.' }, starter: '', test: 'return ck(["details[name=\\"faq\\"]*2","details summary=Can children come?","details summary=And grandmothers?","details p=From six on.","details p=At any age.","!details[open]"]);', solution: `<details name="faq">
  <summary>Can children come?</summary>
  <p>From six on.</p>
</details>
<details name="faq">
  <summary>And grandmothers?</summary>
  <p>At any age.</p>
</details>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** Two questions that open on a click, without a script, and never both at once (name `ask`): `How do I win?`, answer `Lose slowly.`. `Is that a joke?`, answer `No.`. The answers are paragraphs. Number 2 is open at the start.', hi: '**Message (Omar, aakhri minute par):** Do sawaal jo click par khulen, bina script, dono saath kabhi nahi (name `ask`): `How do I win?`, jawab `Lose slowly.`. `Is that a joke?`, jawab `No.`. Jawab paragraph hon. Number 2 shuru se khula.' }, starter: '', test: `return ck(["details[name=\\"ask\\"]*2","details summary=How do I win?","details summary=Is that a joke?","details p=Lose slowly.","details p=No.",["js:doc.querySelectorAll('details')[1].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 2 should be open at the start.","Shuru mein sirf sawaal 2 khula ho."]]);`, solution: `<details name="ask">
  <summary>How do I win?</summary>
  <p>Lose slowly.</p>
</details>
<details name="ask" open>
  <summary>Is that a joke?</summary>
  <p>No.</p>
</details>` } },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** Two questions that open on a click, without a script, and never both at once (name `help`): `What is in it?`, answer `Rice, lemon, luck.`. `How much luck?`, answer `One spoon.`. The answers are paragraphs. Number 1 is open at the start.', hi: '**Message (chaalis bachchon wali teacher):** Do sawaal jo click par khulen, bina script, dono saath kabhi nahi (name `help`): `What is in it?`, jawab `Rice, lemon, luck.`. `How much luck?`, jawab `One spoon.`. Jawab paragraph hon. Number 1 shuru se khula.' }, starter: '', test: `return ck(["details[name=\\"help\\"]*2","details summary=What is in it?","details summary=How much luck?","details p=Rice, lemon, luck.","details p=One spoon.",["js:doc.querySelectorAll('details')[0].hasAttribute('open') && doc.querySelectorAll('details[open]').length === 1","Only question 1 should be open at the start.","Shuru mein sirf sawaal 1 khula ho."]]);`, solution: `<details name="help" open>
  <summary>What is in it?</summary>
  <p>Rice, lemon, luck.</p>
</details>
<details name="help">
  <summary>How much luck?</summary>
  <p>One spoon.</p>
</details>` } },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** Two questions that open on a click, without a script, and never both at once (name `faq`): `Where does the bus stop?`, answer `Where you wave.`. `At night too?`, answer `Wave with a light.`. The answers are paragraphs. Both are closed at the start.', hi: '**Message (Asha, jo bread banati hai):** Do sawaal jo click par khulen, bina script, dono saath kabhi nahi (name `faq`): `Where does the bus stop?`, jawab `Where you wave.`. `At night too?`, jawab `Wave with a light.`. Jawab paragraph hon. Shuru mein dono band.' }, starter: '', test: 'return ck(["details[name=\\"faq\\"]*2","details summary=Where does the bus stop?","details summary=At night too?","details p=Where you wave.","details p=Wave with a light.","!details[open]"]);', solution: `<details name="faq">
  <summary>Where does the bus stop?</summary>
  <p>Where you wave.</p>
</details>
<details name="faq">
  <summary>At night too?</summary>
  <p>Wave with a light.</p>
</details>` } },
  ],
};
