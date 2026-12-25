export default {
  id: 'master-choices',
  title: { en: 'Master: Forms: choose one, choose many', hi: 'Master: Forms: ek chuno, kai chuno' },
  blocks: [
    { en: `One skill, twenty times: **Forms: choose one, choose many**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

Radio buttons with the same \`name\`: only one. Checkboxes: as many as you like. \`<select>\`: one from a list that folds up.`, hi: `Ek skill, bees baar: **Forms: ek chuno, kai chuno**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Same \`name\` wale radio: sirf ek. Checkbox: jitne chaaho. \`<select>\`: mudti list se ek.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<label><input type="radio" name="size" value="s"> Small</label>
<label><input type="radio" name="size" value="l" checked> Large</label>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- radio buttons, name \`size\`
- to choose (each in its own label): \`Small\` with the value \`small\`, \`Large\` with the value \`large\`
- chosen from the start: \`Large\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- radio buttons, name \`size\`
- chunne ke liye (har ek apne label mein): \`Small\`, value \`small\`; \`Large\`, value \`large\`
- shuru se chuna hua: \`Large\`` }, starter: `<label><input type="___" name="size" value="small"> Small</label>
<label><input type="radio" name="___" value="large" ___> Large</label>`, test: 'return ck(["input[type=\\"radio\\"][name=\\"size\\"]*2","label input[value=\\"small\\"]","label input[value=\\"large\\"]","label=Small","label=Large","input[value=\\"large\\"][checked]"]);', solution: `<label><input type="radio" name="size" value="small"> Small</label>
<label><input type="radio" name="size" value="large" checked> Large</label>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- checkboxes, name \`extra\`
- to choose (each in its own label): \`Milk\` with the value \`milk\`, \`Sugar\` with the value \`sugar\`, \`Ginger\` with the value \`ginger\`
- chosen from the start: \`Milk\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- checkboxes, name \`extra\`
- chunne ke liye (har ek apne label mein): \`Milk\`, value \`milk\`; \`Sugar\`, value \`sugar\`; \`Ginger\`, value \`ginger\`
- shuru se chuna hua: \`Milk\`` }, starter: `<label><input type="___" name="extra" value="milk" ___> Milk</label>
<label><input type="checkbox" name="___" value="sugar"> Sugar</label>
<label><input type="checkbox" name="extra" value="ginger"> Ginger</label>`, test: 'return ck(["input[type=\\"checkbox\\"][name=\\"extra\\"]*3","label input[value=\\"milk\\"]","label input[value=\\"sugar\\"]","label input[value=\\"ginger\\"]","label=Milk","label=Sugar","label=Ginger","input[value=\\"milk\\"][checked]"]);', solution: `<label><input type="checkbox" name="extra" value="milk" checked> Milk</label>
<label><input type="checkbox" name="extra" value="sugar"> Sugar</label>
<label><input type="checkbox" name="extra" value="ginger"> Ginger</label>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`select\` with the name \`city\`, inside a label with the words \`Your choice\`
- to choose (each an option): \`Agra\` with the value \`agra\`, \`Kochi\` with the value \`kochi\`, \`Pune\` with the value \`pune\`
- chosen from the start: \`Kochi\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`select\`, name \`city\`, label ke andar jiska text \`Your choice\`
- chunne ke liye (har ek option): \`Agra\`, value \`agra\`; \`Kochi\`, value \`kochi\`; \`Pune\`, value \`pune\`
- shuru se chuna hua: \`Kochi\`` }, starter: `<label>Your choice
  <___ name="___">
    <___ value="agra">Agra</option>
    <option value="kochi" ___>Kochi</option>
    <option value="pune">Pune</option>
  </select>
</label>`, test: 'return ck(["select[name=\\"city\\"] option*3","option[value=\\"agra\\"]=Agra","option[value=\\"kochi\\"]=Kochi","option[value=\\"pune\\"]=Pune","select option[value=\\"kochi\\"][selected]"]);', solution: `<label>Your choice
  <select name="city">
    <option value="agra">Agra</option>
    <option value="kochi" selected>Kochi</option>
    <option value="pune">Pune</option>
  </select>
</label>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- radio buttons, name \`when\`
- to choose (each in its own label): \`Morning\` with the value \`morning\`, \`Evening\` with the value \`evening\`
- chosen from the start: \`Morning\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- radio buttons, name \`when\`
- chunne ke liye (har ek apne label mein): \`Morning\`, value \`morning\`; \`Evening\`, value \`evening\`
- shuru se chuna hua: \`Morning\`` }, starter: `<label><input type="___" name="when" value="morning" ___> Morning</label>
<label><input type="radio" name="___" value="evening"> Evening</label>`, test: 'return ck(["input[type=\\"radio\\"][name=\\"when\\"]*2","label input[value=\\"morning\\"]","label input[value=\\"evening\\"]","label=Morning","label=Evening","input[value=\\"morning\\"][checked]"]);', solution: `<label><input type="radio" name="when" value="morning" checked> Morning</label>
<label><input type="radio" name="when" value="evening"> Evening</label>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`select\` with the name \`language\`, inside a label with the words \`Your choice\`
- to choose (each an option): \`Hindi\` with the value \`hindi\`, \`Tamil\` with the value \`tamil\`, \`English\` with the value \`english\`
- chosen from the start: \`English\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`select\`, name \`language\`, label ke andar jiska text \`Your choice\`
- chunne ke liye (har ek option): \`Hindi\`, value \`hindi\`; \`Tamil\`, value \`tamil\`; \`English\`, value \`english\`
- shuru se chuna hua: \`English\`` }, starter: `<label>Your choice
  <select name="language">

  </select>
</label>`, test: 'return ck(["select[name=\\"language\\"] option*3","option[value=\\"hindi\\"]=Hindi","option[value=\\"tamil\\"]=Tamil","option[value=\\"english\\"]=English","select option[value=\\"english\\"][selected]"]);', solution: `<label>Your choice
  <select name="language">
    <option value="hindi">Hindi</option>
    <option value="tamil">Tamil</option>
    <option value="english" selected>English</option>
  </select>
</label>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- checkboxes, name \`day\`
- to choose (each in its own label): \`Monday\` with the value \`monday\`, \`Tuesday\` with the value \`tuesday\`, \`Friday\` with the value \`friday\`
- chosen from the start: \`Friday\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- checkboxes, name \`day\`
- chunne ke liye (har ek apne label mein): \`Monday\`, value \`monday\`; \`Tuesday\`, value \`tuesday\`; \`Friday\`, value \`friday\`
- shuru se chuna hua: \`Friday\`` }, starter: `<label><input type="checkbox" name="day" value="monday"> Monday</label>
`, test: 'return ck(["input[type=\\"checkbox\\"][name=\\"day\\"]*3","label input[value=\\"monday\\"]","label input[value=\\"tuesday\\"]","label input[value=\\"friday\\"]","label=Monday","label=Tuesday","label=Friday","input[value=\\"friday\\"][checked]"]);', solution: `<label><input type="checkbox" name="day" value="monday"> Monday</label>
<label><input type="checkbox" name="day" value="tuesday"> Tuesday</label>
<label><input type="checkbox" name="day" value="friday" checked> Friday</label>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- radio buttons, name \`seat\`
- to choose (each in its own label): \`Window\` with the value \`window\`, \`Middle\` with the value \`middle\`, \`Aisle\` with the value \`aisle\`
- chosen from the start: \`Window\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- radio buttons, name \`seat\`
- chunne ke liye (har ek apne label mein): \`Window\`, value \`window\`; \`Middle\`, value \`middle\`; \`Aisle\`, value \`aisle\`
- shuru se chuna hua: \`Window\`` }, starter: `<label><input type="radio" name="seat" value="window" checked> Window</label>
`, test: 'return ck(["input[type=\\"radio\\"][name=\\"seat\\"]*3","label input[value=\\"window\\"]","label input[value=\\"middle\\"]","label input[value=\\"aisle\\"]","label=Window","label=Middle","label=Aisle","input[value=\\"window\\"][checked]"]);', solution: `<label><input type="radio" name="seat" value="window" checked> Window</label>
<label><input type="radio" name="seat" value="middle"> Middle</label>
<label><input type="radio" name="seat" value="aisle"> Aisle</label>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- checkboxes, name \`topping\`
- to choose (each in its own label): \`Olives\` with the value \`olives\`, \`Corn\` with the value \`corn\`, \`Chilli\` with the value \`chilli\`
- chosen from the start: \`Corn\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- checkboxes, name \`topping\`
- chunne ke liye (har ek apne label mein): \`Olives\`, value \`olives\`; \`Corn\`, value \`corn\`; \`Chilli\`, value \`chilli\`
- shuru se chuna hua: \`Corn\`` }, starter: `<label><input type="checkbox" name="topping" value="olives"> Olives</label>
`, test: 'return ck(["input[type=\\"checkbox\\"][name=\\"topping\\"]*3","label input[value=\\"olives\\"]","label input[value=\\"corn\\"]","label input[value=\\"chilli\\"]","label=Olives","label=Corn","label=Chilli","input[value=\\"corn\\"][checked]"]);', solution: `<label><input type="checkbox" name="topping" value="olives"> Olives</label>
<label><input type="checkbox" name="topping" value="corn" checked> Corn</label>
<label><input type="checkbox" name="topping" value="chilli"> Chilli</label>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`select\` with the name \`month\`, inside a label with the words \`Your choice\`
- to choose (each an option): \`May\` with the value \`may\`, \`June\` with the value \`june\`, \`July\` with the value \`july\`
- chosen from the start: \`May\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`select\`, name \`month\`, label ke andar jiska text \`Your choice\`
- chunne ke liye (har ek option): \`May\`, value \`may\`; \`June\`, value \`june\`; \`July\`, value \`july\`
- shuru se chuna hua: \`May\`` }, starter: `<label>Your choice
  <select title="month">
    <option value="may" checked>May</option>
    <option value="june">June</option>
    <option value="july">July</option>
  <select>
</label>`, test: 'return ck(["select[name=\\"month\\"] option*3","option[value=\\"may\\"]=May","option[value=\\"june\\"]=June","option[value=\\"july\\"]=July","select option[value=\\"may\\"][selected]"]);', solution: `<label>Your choice
  <select name="month">
    <option value="may" selected>May</option>
    <option value="june">June</option>
    <option value="july">July</option>
  </select>
</label>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- radio buttons, name \`gift\`
- to choose (each in its own label): \`Paper\` with the value \`paper\`, \`No paper\` with the value \`no-paper\`
- chosen from the start: \`No paper\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- radio buttons, name \`gift\`
- chunne ke liye (har ek apne label mein): \`Paper\`, value \`paper\`; \`No paper\`, value \`no-paper\`
- shuru se chuna hua: \`No paper\`` }, starter: `<label><input type="radio" name="gift" value="paper"> Paper<label>
<label><input type="radio" name="gift2" value="no-paper" selected> No paper</label>`, test: 'return ck(["input[type=\\"radio\\"][name=\\"gift\\"]*2","label input[value=\\"paper\\"]","label input[value=\\"no-paper\\"]","label=Paper","label=No paper","input[value=\\"no-paper\\"][checked]"]);', solution: `<label><input type="radio" name="gift" value="paper"> Paper</label>
<label><input type="radio" name="gift" value="no-paper" checked> No paper</label>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- checkboxes, name \`help\`
- to choose (each in its own label): \`Cook\` with the value \`cook\`, \`Clean\` with the value \`clean\`, \`Sing\` with the value \`sing\`
- chosen from the start: \`Cook\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- checkboxes, name \`help\`
- chunne ke liye (har ek apne label mein): \`Cook\`, value \`cook\`; \`Clean\`, value \`clean\`; \`Sing\`, value \`sing\`
- shuru se chuna hua: \`Cook\`` }, starter: `<label><input type="radio" name="help" value="cook" checked> Cook<label>
<label><input type="checkbox" name="help2" value="clean"> Clean</label>
<label><input type="checkbox" name="help" value="sing"> Sing</label>`, test: 'return ck(["input[type=\\"checkbox\\"][name=\\"help\\"]*3","label input[value=\\"cook\\"]","label input[value=\\"clean\\"]","label input[value=\\"sing\\"]","label=Cook","label=Clean","label=Sing","input[value=\\"cook\\"][checked]"]);', solution: `<label><input type="checkbox" name="help" value="cook" checked> Cook</label>
<label><input type="checkbox" name="help" value="clean"> Clean</label>
<label><input type="checkbox" name="help" value="sing"> Sing</label>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`select\` with the name \`room\`, inside a label with the words \`Your choice\`
- to choose (each an option): \`Lotus\` with the value \`lotus\`, \`Rose\` with the value \`rose\`, \`Jasmine\` with the value \`jasmine\`
- chosen from the start: \`Rose\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`select\`, name \`room\`, label ke andar jiska text \`Your choice\`
- chunne ke liye (har ek option): \`Lotus\`, value \`lotus\`; \`Rose\`, value \`rose\`; \`Jasmine\`, value \`jasmine\`
- shuru se chuna hua: \`Rose\`` }, starter: `<label>Your choice
  <select title="room">
    <options value="lotus">Lotus</option>
    <option value="rose" checked>Rose</option>
    <option value="jasmine">Jasmine</option>
  </select>
</label>`, test: 'return ck(["select[name=\\"room\\"] option*3","option[value=\\"lotus\\"]=Lotus","option[value=\\"rose\\"]=Rose","option[value=\\"jasmine\\"]=Jasmine","select option[value=\\"rose\\"][selected]"]);', solution: `<label>Your choice
  <select name="room">
    <option value="lotus">Lotus</option>
    <option value="rose" selected>Rose</option>
    <option value="jasmine">Jasmine</option>
  </select>
</label>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- radio buttons, name \`speed\`
- to choose (each in its own label): \`Slow\` with the value \`slow\`, \`Fast\` with the value \`fast\`
- chosen from the start: \`Slow\``, hi: `Page khaali hai. Ye banao:

- radio buttons, name \`speed\`
- chunne ke liye (har ek apne label mein): \`Slow\`, value \`slow\`; \`Fast\`, value \`fast\`
- shuru se chuna hua: \`Slow\`` }, starter: '', test: 'return ck(["input[type=\\"radio\\"][name=\\"speed\\"]*2","label input[value=\\"slow\\"]","label input[value=\\"fast\\"]","label=Slow","label=Fast","input[value=\\"slow\\"][checked]"]);', solution: `<label><input type="radio" name="speed" value="slow" checked> Slow</label>
<label><input type="radio" name="speed" value="fast"> Fast</label>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- checkboxes, name \`pet\`
- to choose (each in its own label): \`Cat\` with the value \`cat\`, \`Dog\` with the value \`dog\`, \`Goat\` with the value \`goat\`
- chosen from the start: \`Dog\``, hi: `Page khaali hai. Ye banao:

- checkboxes, name \`pet\`
- chunne ke liye (har ek apne label mein): \`Cat\`, value \`cat\`; \`Dog\`, value \`dog\`; \`Goat\`, value \`goat\`
- shuru se chuna hua: \`Dog\`` }, starter: '', test: 'return ck(["input[type=\\"checkbox\\"][name=\\"pet\\"]*3","label input[value=\\"cat\\"]","label input[value=\\"dog\\"]","label input[value=\\"goat\\"]","label=Cat","label=Dog","label=Goat","input[value=\\"dog\\"][checked]"]);', solution: `<label><input type="checkbox" name="pet" value="cat"> Cat</label>
<label><input type="checkbox" name="pet" value="dog" checked> Dog</label>
<label><input type="checkbox" name="pet" value="goat"> Goat</label>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`select\` with the name \`colour\`, inside a label with the words \`Your choice\`
- to choose (each an option): \`Mint\` with the value \`mint\`, \`Coral\` with the value \`coral\`, \`Night\` with the value \`night\`
- chosen from the start: \`Night\``, hi: `Page khaali hai. Ye banao:

- \`select\`, name \`colour\`, label ke andar jiska text \`Your choice\`
- chunne ke liye (har ek option): \`Mint\`, value \`mint\`; \`Coral\`, value \`coral\`; \`Night\`, value \`night\`
- shuru se chuna hua: \`Night\`` }, starter: '', test: 'return ck(["select[name=\\"colour\\"] option*3","option[value=\\"mint\\"]=Mint","option[value=\\"coral\\"]=Coral","option[value=\\"night\\"]=Night","select option[value=\\"night\\"][selected]"]);', solution: `<label>Your choice
  <select name="colour">
    <option value="mint">Mint</option>
    <option value="coral">Coral</option>
    <option value="night" selected>Night</option>
  </select>
</label>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- radio buttons, name \`pay\`
- to choose (each in its own label): \`Cash\` with the value \`cash\`, \`Card\` with the value \`card\`, \`Later\` with the value \`later\`
- chosen from the start: \`Card\``, hi: `Page khaali hai. Ye banao:

- radio buttons, name \`pay\`
- chunne ke liye (har ek apne label mein): \`Cash\`, value \`cash\`; \`Card\`, value \`card\`; \`Later\`, value \`later\`
- shuru se chuna hua: \`Card\`` }, starter: '', test: 'return ck(["input[type=\\"radio\\"][name=\\"pay\\"]*3","label input[value=\\"cash\\"]","label input[value=\\"card\\"]","label input[value=\\"later\\"]","label=Cash","label=Card","label=Later","input[value=\\"card\\"][checked]"]);', solution: `<label><input type="radio" name="pay" value="cash"> Cash</label>
<label><input type="radio" name="pay" value="card" checked> Card</label>
<label><input type="radio" name="pay" value="later"> Later</label>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Farida, football coach):** My guests may take as many as they like: `Loud` (value `loud`), `Soft` (value `soft`). The name is `music`. `Soft` is chosen already.', hi: '**Message (Farida, football coach):** Mere mehmaan jitne chaahe le sakte hain: `Loud` (value `loud`), `Soft` (value `soft`). Name `music`. `Soft` pehle se chuna ho.' }, starter: '', test: 'return ck(["input[type=\\"checkbox\\"][name=\\"music\\"]*2","label input[value=\\"loud\\"]","label input[value=\\"soft\\"]","label=Loud","label=Soft","input[value=\\"soft\\"][checked]"]);', solution: `<label><input type="checkbox" name="music" value="loud"> Loud</label>
<label><input type="checkbox" name="music" value="soft" checked> Soft</label>` } },
    { exercise: { task: { en: '**Message (from your little brother):** One from a list that folds up, please (a label with the words `Your choice` around it): `Ground` (value `ground`), `First` (value `first`), `Roof` (value `roof`). The name is `floor`. `Ground` is chosen already.', hi: '**Message (Tumhara chhota bhai):** Mudti list se ek (bahar label, text `Your choice`): `Ground` (value `ground`), `First` (value `first`), `Roof` (value `roof`). Name `floor`. `Ground` pehle se chuna ho.' }, starter: '', test: 'return ck(["select[name=\\"floor\\"] option*3","option[value=\\"ground\\"]=Ground","option[value=\\"first\\"]=First","option[value=\\"roof\\"]=Roof","select option[value=\\"ground\\"][selected]"]);', solution: `<label>Your choice
  <select name="floor">
    <option value="ground" selected>Ground</option>
    <option value="first">First</option>
    <option value="roof">Roof</option>
  </select>
</label>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** My guests may take exactly one: `Yes` (value `yes`), `No` (value `no`), `Ask my mother` (value `ask-my-mother`). The name is `answer`. `Ask my mother` is chosen already.', hi: '**Message (raat ki naav ka captain):** Mere mehmaan sirf ek le sakte hain: `Yes` (value `yes`), `No` (value `no`), `Ask my mother` (value `ask-my-mother`). Name `answer`. `Ask my mother` pehle se chuna ho.' }, starter: '', test: 'return ck(["input[type=\\"radio\\"][name=\\"answer\\"]*3","label input[value=\\"yes\\"]","label input[value=\\"no\\"]","label input[value=\\"ask-my-mother\\"]","label=Yes","label=No","label=Ask my mother","input[value=\\"ask-my-mother\\"][checked]"]);', solution: `<label><input type="radio" name="answer" value="yes"> Yes</label>
<label><input type="radio" name="answer" value="no"> No</label>
<label><input type="radio" name="answer" value="ask-my-mother" checked> Ask my mother</label>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** My guests may take as many as they like: `Chair` (value `chair`), `Cake` (value `cake`), `Children` (value `children`). The name is `bring`. `Chair` is chosen already.', hi: '**Message (dukaan jo kal khul rahi hai):** Mere mehmaan jitne chaahe le sakte hain: `Chair` (value `chair`), `Cake` (value `cake`), `Children` (value `children`). Name `bring`. `Chair` pehle se chuna ho.' }, starter: '', test: 'return ck(["input[type=\\"checkbox\\"][name=\\"bring\\"]*3","label input[value=\\"chair\\"]","label input[value=\\"cake\\"]","label input[value=\\"children\\"]","label=Chair","label=Cake","label=Children","input[value=\\"chair\\"][checked]"]);', solution: `<label><input type="checkbox" name="bring" value="chair" checked> Chair</label>
<label><input type="checkbox" name="bring" value="cake"> Cake</label>
<label><input type="checkbox" name="bring" value="children"> Children</label>` } },
  ],
};
