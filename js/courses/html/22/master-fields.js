export default {
  id: 'master-fields',
  title: { en: 'Master: Forms: text, numbers, dates', hi: 'Master: Forms: text, number, date' },
  blocks: [
    { en: `One skill, twenty times: **Forms: text, numbers, dates**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`<label>\` holds the question and the field. \`type\` chooses the keyboard, \`name\` is the word the server gets, \`required\` means: not empty.`, hi: `Ek skill, bees baar: **Forms: text, number, date**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`<label>\` mein sawaal aur field. \`type\` keyboard chunta hai, \`name\` wo shabd jo server ko milta hai, \`required\` yaani khaali nahi.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<form>
  <label>Your mail <input type="email" name="mail" required></label>
  <button>Send</button>
</form>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 7 gaps. When you are done, there is:

- \`Your name\`: a field of the type \`text\`, name \`name\`, must not be empty
- \`Your mail\`: a field of the type \`email\`, name \`mail\`, must not be empty
- a button \`Join\`, all in one \`form\``, hi: `7 khaali jagah bharo. Ho jaaye to page par:

- \`Your name\`: \`text\` type ka field, name \`name\`, khaali nahi chhod sakte
- \`Your mail\`: \`email\` type ka field, name \`mail\`, khaali nahi chhod sakte
- button \`Join\`, sab ek \`form\` mein` }, starter: `<form>
  <___>Your name <input type="___" name="name" ___></label>
  <label>Your mail <input type="___" name="___" ___></label>
  <___>Join</button>
</form>`, test: 'return ck(["form label input[type=\\"text\\"][name=\\"name\\"][required]","form label input[type=\\"email\\"][name=\\"mail\\"][required]","form label~Your name","form label~Your mail","form button=Join"]);', solution: `<form>
  <label>Your name <input type="text" name="name" required></label>
  <label>Your mail <input type="email" name="mail" required></label>
  <button>Join</button>
</form>` } },
    { exercise: { task: { en: `Fill the 6 gaps. When you are done, there is:

- \`How old are you\`: a field of the type \`number\`, name \`age\`, \`min="6"\`
- \`Phone\`: a field of the type \`tel\`, name \`phone\`
- a button \`Next\`, all in one \`form\``, hi: `6 khaali jagah bharo. Ho jaaye to page par:

- \`How old are you\`: \`number\` type ka field, name \`age\`, \`min="6"\`
- \`Phone\`: \`tel\` type ka field, name \`phone\`
- button \`Next\`, sab ek \`form\` mein` }, starter: `<form>
  <___>How old are you <input type="___" name="age" ___></label>
  <label>Phone <input type="___" name="___"></label>
  <___>Next</button>
</form>`, test: 'return ck(["form label input[type=\\"number\\"][name=\\"age\\"][min=\\"6\\"]","form label input[type=\\"tel\\"][name=\\"phone\\"]","form label~How old are you","form label~Phone","form button=Next"]);', solution: `<form>
  <label>How old are you <input type="number" name="age" min="6"></label>
  <label>Phone <input type="tel" name="phone"></label>
  <button>Next</button>
</form>` } },
    { exercise: { task: { en: `Fill the 7 gaps. When you are done, there is:

- \`Birthday\`: a field of the type \`date\`, name \`birthday\`, must not be empty
- \`Shoe size\`: a field of the type \`number\`, name \`shoes\`, \`max="50"\`
- a button \`Save\`, all in one \`form\``, hi: `7 khaali jagah bharo. Ho jaaye to page par:

- \`Birthday\`: \`date\` type ka field, name \`birthday\`, khaali nahi chhod sakte
- \`Shoe size\`: \`number\` type ka field, name \`shoes\`, \`max="50"\`
- button \`Save\`, sab ek \`form\` mein` }, starter: `<form>
  <___>Birthday <input type="___" name="birthday" ___></label>
  <label>Shoe size <input type="___" name="___" ___></label>
  <___>Save</button>
</form>`, test: 'return ck(["form label input[type=\\"date\\"][name=\\"birthday\\"][required]","form label input[type=\\"number\\"][name=\\"shoes\\"][max=\\"50\\"]","form label~Birthday","form label~Shoe size","form button=Save"]);', solution: `<form>
  <label>Birthday <input type="date" name="birthday" required></label>
  <label>Shoe size <input type="number" name="shoes" max="50"></label>
  <button>Save</button>
</form>` } },
    { exercise: { task: { en: `Fill the 6 gaps. When you are done, there is:

- \`Password\`: a field of the type \`password\`, name \`secret\`, \`minlength="8"\`
- \`Mail\`: a field of the type \`email\`, name \`mail\`
- a button \`Log in\`, all in one \`form\``, hi: `6 khaali jagah bharo. Ho jaaye to page par:

- \`Password\`: \`password\` type ka field, name \`secret\`, \`minlength="8"\`
- \`Mail\`: \`email\` type ka field, name \`mail\`
- button \`Log in\`, sab ek \`form\` mein` }, starter: `<form>
  <___>Password <input type="___" name="secret" ___></label>
  <label>Mail <input type="___" name="___"></label>
  <___>Log in</button>
</form>`, test: 'return ck(["form label input[type=\\"password\\"][name=\\"secret\\"][minlength=\\"8\\"]","form label input[type=\\"email\\"][name=\\"mail\\"]","form label~Password","form label~Mail","form button=Log in"]);', solution: `<form>
  <label>Password <input type="password" name="secret" minlength="8"></label>
  <label>Mail <input type="email" name="mail"></label>
  <button>Log in</button>
</form>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`Your website\`: a field of the type \`url\`, name \`site\`
- \`Name of the shop\`: a field of the type \`text\`, name \`shop\`, must not be empty
- a button \`Show my shop\`, all in one \`form\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`Your website\`: \`url\` type ka field, name \`site\`
- \`Name of the shop\`: \`text\` type ka field, name \`shop\`, khaali nahi chhod sakte
- button \`Show my shop\`, sab ek \`form\` mein` }, starter: `<form>

  <button>Show my shop</button>
</form>`, test: 'return ck(["form label input[type=\\"url\\"][name=\\"site\\"]","form label input[type=\\"text\\"][name=\\"shop\\"][required]","form label~Your website","form label~Name of the shop","form button=Show my shop"]);', solution: `<form>
  <label>Your website <input type="url" name="site"></label>
  <label>Name of the shop <input type="text" name="shop" required></label>
  <button>Show my shop</button>
</form>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`Arrival\`: a field of the type \`date\`, name \`from\`, must not be empty
- \`Nights\`: a field of the type \`number\`, name \`nights\`, \`min="1"\`
- a button \`Find a bed\`, all in one \`form\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`Arrival\`: \`date\` type ka field, name \`from\`, khaali nahi chhod sakte
- \`Nights\`: \`number\` type ka field, name \`nights\`, \`min="1"\`
- button \`Find a bed\`, sab ek \`form\` mein` }, starter: `<form>

  <button>Find a bed</button>
</form>`, test: 'return ck(["form label input[type=\\"date\\"][name=\\"from\\"][required]","form label input[type=\\"number\\"][name=\\"nights\\"][min=\\"1\\"]","form label~Arrival","form label~Nights","form button=Find a bed"]);', solution: `<form>
  <label>Arrival <input type="date" name="from" required></label>
  <label>Nights <input type="number" name="nights" min="1"></label>
  <button>Find a bed</button>
</form>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`Search\`: a field of the type \`search\`, name \`q\`, must not be empty
- \`Largest price\`: a field of the type \`number\`, name \`price\`, \`step="50"\`
- a button \`Search\`, all in one \`form\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`Search\`: \`search\` type ka field, name \`q\`, khaali nahi chhod sakte
- \`Largest price\`: \`number\` type ka field, name \`price\`, \`step="50"\`
- button \`Search\`, sab ek \`form\` mein` }, starter: `<form>

  <button>Search</button>
</form>`, test: 'return ck(["form label input[type=\\"search\\"][name=\\"q\\"][required]","form label input[type=\\"number\\"][name=\\"price\\"][step=\\"50\\"]","form label~Search","form label~Largest price","form button=Search"]);', solution: `<form>
  <label>Search <input type="search" name="q" required></label>
  <label>Largest price <input type="number" name="price" step="50"></label>
  <button>Search</button>
</form>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- \`Your town\`: a field of the type \`text\`, name \`town\`, must not be empty
- \`Postcode\`: a field of the type \`text\`, name \`code\`, \`maxlength="6"\`
- a button \`Send a card\`, all in one \`form\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`Your town\`: \`text\` type ka field, name \`town\`, khaali nahi chhod sakte
- \`Postcode\`: \`text\` type ka field, name \`code\`, \`maxlength="6"\`
- button \`Send a card\`, sab ek \`form\` mein` }, starter: `<form>

  <button>Send a card</button>
</form>`, test: 'return ck(["form label input[type=\\"text\\"][name=\\"town\\"][required]","form label input[type=\\"text\\"][name=\\"code\\"][maxlength=\\"6\\"]","form label~Your town","form label~Postcode","form button=Send a card"]);', solution: `<form>
  <label>Your town <input type="text" name="town" required></label>
  <label>Postcode <input type="text" name="code" maxlength="6"></label>
  <button>Send a card</button>
</form>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`Time\`: a field of the type \`time\`, name \`time\`, must not be empty
- \`People\`: a field of the type \`number\`, name \`people\`, \`max="8"\`
- a button \`Book a table\`, all in one \`form\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`Time\`: \`time\` type ka field, name \`time\`, khaali nahi chhod sakte
- \`People\`: \`number\` type ka field, name \`people\`, \`max="8"\`
- button \`Book a table\`, sab ek \`form\` mein` }, starter: `<form>
  <label>Time <input typ="time" name="time" required>
  <label>People <input type="number" id="people" max="8"></label>
  <button>Book a table</button>
</form>`, test: 'return ck(["form label input[type=\\"time\\"][name=\\"time\\"][required]","form label input[type=\\"number\\"][name=\\"people\\"][max=\\"8\\"]","form label~Time","form label~People","form button=Book a table"]);', solution: `<form>
  <label>Time <input type="time" name="time" required></label>
  <label>People <input type="number" name="people" max="8"></label>
  <button>Book a table</button>
</form>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`Name of the dog\`: a field of the type \`text\`, name \`dog\`, must not be empty
- \`Weight in kilos\`: a field of the type \`number\`, name \`kilos\`, \`min="1"\`
- a button \`Make a plan\`, all in one \`form\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`Name of the dog\`: \`text\` type ka field, name \`dog\`, khaali nahi chhod sakte
- \`Weight in kilos\`: \`number\` type ka field, name \`kilos\`, \`min="1"\`
- button \`Make a plan\`, sab ek \`form\` mein` }, starter: `<form>
  <lable>Name of the dog <input type="text" name="dog" required>
  <label>Weight in kilos <input type="number" name="kilos" min="1"></label>
  <button>Make a plan<button>
</form>`, test: 'return ck(["form label input[type=\\"text\\"][name=\\"dog\\"][required]","form label input[type=\\"number\\"][name=\\"kilos\\"][min=\\"1\\"]","form label~Name of the dog","form label~Weight in kilos","form button=Make a plan"]);', solution: `<form>
  <label>Name of the dog <input type="text" name="dog" required></label>
  <label>Weight in kilos <input type="number" name="kilos" min="1"></label>
  <button>Make a plan</button>
</form>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`Your colour\`: a field of the type \`color\`, name \`colour\`
- \`Text on the cup\`: a field of the type \`text\`, name \`words\`, \`maxlength="20"\`
- a button \`Paint it\`, all in one \`form\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`Your colour\`: \`color\` type ka field, name \`colour\`
- \`Text on the cup\`: \`text\` type ka field, name \`words\`, \`maxlength="20"\`
- button \`Paint it\`, sab ek \`form\` mein` }, starter: `<form>
  <lable>Your colour <input typ="color" name="colour"></label>
  <label>Text on the cup <input type="text" id="words" maxlength="20"></label>
  <button>Paint it</button>
</form>`, test: 'return ck(["form label input[type=\\"color\\"][name=\\"colour\\"]","form label input[type=\\"text\\"][name=\\"words\\"][maxlength=\\"20\\"]","form label~Your colour","form label~Text on the cup","form button=Paint it"]);', solution: `<form>
  <label>Your colour <input type="color" name="colour"></label>
  <label>Text on the cup <input type="text" name="words" maxlength="20"></label>
  <button>Paint it</button>
</form>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- \`Ticket number\`: a field of the type \`text\`, name \`ticket\`, must not be empty
- \`Your mail\`: a field of the type \`email\`, name \`mail\`, must not be empty
- a button \`Find my seat\`, all in one \`form\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`Ticket number\`: \`text\` type ka field, name \`ticket\`, khaali nahi chhod sakte
- \`Your mail\`: \`email\` type ka field, name \`mail\`, khaali nahi chhod sakte
- button \`Find my seat\`, sab ek \`form\` mein` }, starter: `<form>
  <label>Ticket number <input type="text" name="ticket" required>
  <label>Your mail <input type="email" id="mail" required></label>
  <button>Find my seat<button>
</form>`, test: 'return ck(["form label input[type=\\"text\\"][name=\\"ticket\\"][required]","form label input[type=\\"email\\"][name=\\"mail\\"][required]","form label~Ticket number","form label~Your mail","form button=Find my seat"]);', solution: `<form>
  <label>Ticket number <input type="text" name="ticket" required></label>
  <label>Your mail <input type="email" name="mail" required></label>
  <button>Find my seat</button>
</form>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`Old password\`: a field of the type \`password\`, name \`old\`, must not be empty
- \`New password\`: a field of the type \`password\`, name \`new\`, \`minlength="10"\`
- a button \`Change it\`, all in one \`form\``, hi: `Page khaali hai. Ye banao:

- \`Old password\`: \`password\` type ka field, name \`old\`, khaali nahi chhod sakte
- \`New password\`: \`password\` type ka field, name \`new\`, \`minlength="10"\`
- button \`Change it\`, sab ek \`form\` mein` }, starter: '', test: 'return ck(["form label input[type=\\"password\\"][name=\\"old\\"][required]","form label input[type=\\"password\\"][name=\\"new\\"][minlength=\\"10\\"]","form label~Old password","form label~New password","form button=Change it"]);', solution: `<form>
  <label>Old password <input type="password" name="old" required></label>
  <label>New password <input type="password" name="new" minlength="10"></label>
  <button>Change it</button>
</form>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`Wake me at\`: a field of the type \`time\`, name \`wake\`, must not be empty
- \`Song\`: a field of the type \`text\`, name \`song\`
- a button \`Good night\`, all in one \`form\``, hi: `Page khaali hai. Ye banao:

- \`Wake me at\`: \`time\` type ka field, name \`wake\`, khaali nahi chhod sakte
- \`Song\`: \`text\` type ka field, name \`song\`
- button \`Good night\`, sab ek \`form\` mein` }, starter: '', test: 'return ck(["form label input[type=\\"time\\"][name=\\"wake\\"][required]","form label input[type=\\"text\\"][name=\\"song\\"]","form label~Wake me at","form label~Song","form button=Good night"]);', solution: `<form>
  <label>Wake me at <input type="time" name="wake" required></label>
  <label>Song <input type="text" name="song"></label>
  <button>Good night</button>
</form>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`Phone\`: a field of the type \`tel\`, name \`phone\`, must not be empty
- \`Best day\`: a field of the type \`date\`, name \`day\`
- a button \`Call me back\`, all in one \`form\``, hi: `Page khaali hai. Ye banao:

- \`Phone\`: \`tel\` type ka field, name \`phone\`, khaali nahi chhod sakte
- \`Best day\`: \`date\` type ka field, name \`day\`
- button \`Call me back\`, sab ek \`form\` mein` }, starter: '', test: 'return ck(["form label input[type=\\"tel\\"][name=\\"phone\\"][required]","form label input[type=\\"date\\"][name=\\"day\\"]","form label~Phone","form label~Best day","form button=Call me back"]);', solution: `<form>
  <label>Phone <input type="tel" name="phone" required></label>
  <label>Best day <input type="date" name="day"></label>
  <button>Call me back</button>
</form>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- \`Page count\`: a field of the type \`number\`, name \`pages\`, \`min="1"\`
- \`Title\`: a field of the type \`text\`, name \`title\`, must not be empty
- a button \`Print my book\`, all in one \`form\``, hi: `Page khaali hai. Ye banao:

- \`Page count\`: \`number\` type ka field, name \`pages\`, \`min="1"\`
- \`Title\`: \`text\` type ka field, name \`title\`, khaali nahi chhod sakte
- button \`Print my book\`, sab ek \`form\` mein` }, starter: '', test: 'return ck(["form label input[type=\\"number\\"][name=\\"pages\\"][min=\\"1\\"]","form label input[type=\\"text\\"][name=\\"title\\"][required]","form label~Page count","form label~Title","form button=Print my book"]);', solution: `<form>
  <label>Page count <input type="number" name="pages" min="1"></label>
  <label>Title <input type="text" name="title" required></label>
  <button>Print my book</button>
</form>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** My form asks `Your mail` (a `email` field, name `mail`, must not be empty) and `Week` (a `week` field, name `week`). The button says `Send me the box`. A click on the words must jump into the field.', hi: '**Message (chaalis bachchon wali teacher):** Mera form poochhe: `Your mail` (`email` field, name `mail`, khaali nahi chhod sakte) aur `Week` (`week` field, name `week`). Button par `Send me the box`. Shabdon par click se cursor field mein jaaye.' }, starter: '', test: 'return ck(["form label input[type=\\"email\\"][name=\\"mail\\"][required]","form label input[type=\\"week\\"][name=\\"week\\"]","form label~Your mail","form label~Week","form button=Send me the box"]);', solution: `<form>
  <label>Your mail <input type="email" name="mail" required></label>
  <label>Week <input type="week" name="week"></label>
  <button>Send me the box</button>
</form>` } },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** My form asks `Link to the video` (a `url` field, name `video`, must not be empty) and `Second` (a `number` field, name `second`, `min="0"`). The button says `Cut it`. A click on the words must jump into the field.', hi: '**Message (Asha, jo bread banati hai):** Mera form poochhe: `Link to the video` (`url` field, name `video`, khaali nahi chhod sakte) aur `Second` (`number` field, name `second`, `min="0"`). Button par `Cut it`. Shabdon par click se cursor field mein jaaye.' }, starter: '', test: 'return ck(["form label input[type=\\"url\\"][name=\\"video\\"][required]","form label input[type=\\"number\\"][name=\\"second\\"][min=\\"0\\"]","form label~Link to the video","form label~Second","form button=Cut it"]);', solution: `<form>
  <label>Link to the video <input type="url" name="video" required></label>
  <label>Second <input type="number" name="second" min="0"></label>
  <button>Cut it</button>
</form>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** My form asks `From` (a `text` field, name `from`, must not be empty) and `To` (a `text` field, name `to`, must not be empty). The button says `Show the trains`. A click on the words must jump into the field.', hi: '**Message (museum wale Mr Bose):** Mera form poochhe: `From` (`text` field, name `from`, khaali nahi chhod sakte) aur `To` (`text` field, name `to`, khaali nahi chhod sakte). Button par `Show the trains`. Shabdon par click se cursor field mein jaaye.' }, starter: '', test: 'return ck(["form label input[type=\\"text\\"][name=\\"from\\"][required]","form label input[type=\\"text\\"][name=\\"to\\"][required]","form label~From","form label~To","form button=Show the trains"]);', solution: `<form>
  <label>From <input type="text" name="from" required></label>
  <label>To <input type="text" name="to" required></label>
  <button>Show the trains</button>
</form>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** My form asks `Metres` (a `number` field, name `metres`, must not be empty) and `Colour` (a `color` field, name `colour`). The button says `Order the cloth`. A click on the words must jump into the field.', hi: '**Message (Farida, football coach):** Mera form poochhe: `Metres` (`number` field, name `metres`, khaali nahi chhod sakte) aur `Colour` (`color` field, name `colour`). Button par `Order the cloth`. Shabdon par click se cursor field mein jaaye.' }, starter: '', test: 'return ck(["form label input[type=\\"number\\"][name=\\"metres\\"][required]","form label input[type=\\"color\\"][name=\\"colour\\"]","form label~Metres","form label~Colour","form button=Order the cloth"]);', solution: `<form>
  <label>Metres <input type="number" name="metres" required></label>
  <label>Colour <input type="color" name="colour"></label>
  <button>Order the cloth</button>
</form>` } },
  ],
};
