export default {
  id: 'master-js-count',
  title: { en: 'Master: JavaScript: read, count, answer', hi: 'Master: JavaScript: padho, gino, jawab do' },
  blocks: [
    { en: `One skill, twenty times: **JavaScript: read, count, answer**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

A field always gives text. \`Number(field.value)\` makes a number of it. Then count, then write the answer with \`textContent\`.`, hi: `Ek skill, bees baar: **JavaScript: padho, gino, jawab do**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Field hamesha text deta hai. \`Number(field.value)\` use number banata hai. Phir hisaab, phir \`textContent\` se jawab.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<input id="a" value="4"> <button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    document.getElementById('out').textContent = a * 2;
  };
</script>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- two number fields with labels: \`Cups\` (id \`a\`) and \`Price\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`3, 20\` it is \`60 rupees\`, for \`15, 21\` it is \`315 rupees\`
- the formula is \`a * b\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- label wale do number field: \`Cups\` (id \`a\`) aur \`Price\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`3, 20\` par \`60 rupees\`; \`15, 21\` par \`315 rupees\`
- formula \`a * b\`` }, starter: `<label>Cups <input id="a" type="number"></label>
<label>Price <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = ___(document.getElementById('a').___);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').___ = (a * b) + ' rupees';
  };
</script>`, test: `return ck(["label~Cups","label~Price","button#go=Count",["js:($('#a').value = 3, $('#b').value = 20, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '60 rupees')","For 3 and 20 the answer should be: 60 rupees","3 aur 20 par jawab ho: 60 rupees"],["js:($('#a').value = 15, $('#b').value = 21, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '315 rupees')","For 15 and 21 the answer should be: 315 rupees","15 aur 21 par jawab ho: 315 rupees"]]);`, solution: `<label>Cups <input id="a" type="number"></label>
<label>Price <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a * b) + ' rupees';
  };
</script>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- two number fields with labels: \`Kilometres\` (id \`a\`) and \`Hours\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`120, 3\` it is \`40 km/h\`, for \`132, 4\` it is \`33 km/h\`
- the formula is \`a / b\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- label wale do number field: \`Kilometres\` (id \`a\`) aur \`Hours\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`120, 3\` par \`40 km/h\`; \`132, 4\` par \`33 km/h\`
- formula \`a / b\`` }, starter: `<label>Kilometres <input id="a" type="number"></label>
<label>Hours <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = ___(document.getElementById('a').___);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').___ = (a / b) + ' km/h';
  };
</script>`, test: `return ck(["label~Kilometres","label~Hours","button#go=Count",["js:($('#a').value = 120, $('#b').value = 3, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '40 km/h')","For 120 and 3 the answer should be: 40 km/h","120 aur 3 par jawab ho: 40 km/h"],["js:($('#a').value = 132, $('#b').value = 4, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '33 km/h')","For 132 and 4 the answer should be: 33 km/h","132 aur 4 par jawab ho: 33 km/h"]]);`, solution: `<label>Kilometres <input id="a" type="number"></label>
<label>Hours <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a / b) + ' km/h';
  };
</script>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- two number fields with labels: \`Long side\` (id \`a\`) and \`Short side\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`7, 4\` it is \`22 m\`, for \`19, 5\` it is \`48 m\`
- the formula is \`2 * a + 2 * b\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- label wale do number field: \`Long side\` (id \`a\`) aur \`Short side\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`7, 4\` par \`22 m\`; \`19, 5\` par \`48 m\`
- formula \`2 * a + 2 * b\`` }, starter: `<label>Long side <input id="a" type="number"></label>
<label>Short side <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = ___(document.getElementById('a').___);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').___ = (2 * a + 2 * b) + ' m';
  };
</script>`, test: `return ck(["label~Long side","label~Short side","button#go=Count",["js:($('#a').value = 7, $('#b').value = 4, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '22 m')","For 7 and 4 the answer should be: 22 m","7 aur 4 par jawab ho: 22 m"],["js:($('#a').value = 19, $('#b').value = 5, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '48 m')","For 19 and 5 the answer should be: 48 m","19 aur 5 par jawab ho: 48 m"]]);`, solution: `<label>Long side <input id="a" type="number"></label>
<label>Short side <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (2 * a + 2 * b) + ' m';
  };
</script>` } },
    { exercise: { task: { en: `Fill the 3 gaps. When you are done, there is:

- two number fields with labels: \`Boys\` (id \`a\`) and \`Girls\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`14, 17\` it is \`31 children\`, for \`26, 18\` it is \`44 children\`
- the formula is \`a + b\``, hi: `3 khaali jagah bharo. Ho jaaye to page par:

- label wale do number field: \`Boys\` (id \`a\`) aur \`Girls\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`14, 17\` par \`31 children\`; \`26, 18\` par \`44 children\`
- formula \`a + b\`` }, starter: `<label>Boys <input id="a" type="number"></label>
<label>Girls <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = ___(document.getElementById('a').___);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').___ = (a + b) + ' children';
  };
</script>`, test: `return ck(["label~Boys","label~Girls","button#go=Count",["js:($('#a').value = 14, $('#b').value = 17, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '31 children')","For 14 and 17 the answer should be: 31 children","14 aur 17 par jawab ho: 31 children"],["js:($('#a').value = 26, $('#b').value = 18, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '44 children')","For 26 and 18 the answer should be: 44 children","26 aur 18 par jawab ho: 44 children"]]);`, solution: `<label>Boys <input id="a" type="number"></label>
<label>Girls <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a + b) + ' children';
  };
</script>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- two number fields with labels: \`Money\` (id \`a\`) and \`Spent\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`500, 320\` it is \`180 rupees left\`, for \`512, 321\` it is \`191 rupees left\`
- the formula is \`a - b\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- label wale do number field: \`Money\` (id \`a\`) aur \`Spent\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`500, 320\` par \`180 rupees left\`; \`512, 321\` par \`191 rupees left\`
- formula \`a - b\`` }, starter: `<label>Money <input id="a" type="number"></label>
<label>Spent <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {

  };
</script>`, test: `return ck(["label~Money","label~Spent","button#go=Count",["js:($('#a').value = 500, $('#b').value = 320, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '180 rupees left')","For 500 and 320 the answer should be: 180 rupees left","500 aur 320 par jawab ho: 180 rupees left"],["js:($('#a').value = 512, $('#b').value = 321, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '191 rupees left')","For 512 and 321 the answer should be: 191 rupees left","512 aur 321 par jawab ho: 191 rupees left"]]);`, solution: `<label>Money <input id="a" type="number"></label>
<label>Spent <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a - b) + ' rupees left';
  };
</script>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- two number fields with labels: \`Length\` (id \`a\`) and \`Width\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`8, 5\` it is \`40 m²\`, for \`20, 6\` it is \`120 m²\`
- the formula is \`a * b\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- label wale do number field: \`Length\` (id \`a\`) aur \`Width\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`8, 5\` par \`40 m²\`; \`20, 6\` par \`120 m²\`
- formula \`a * b\`` }, starter: `<label>Length <input id="a" type="number"></label>
<label>Width <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {

  };
</script>`, test: `return ck(["label~Length","label~Width","button#go=Count",["js:($('#a').value = 8, $('#b').value = 5, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '40 m²')","For 8 and 5 the answer should be: 40 m²","8 aur 5 par jawab ho: 40 m²"],["js:($('#a').value = 20, $('#b').value = 6, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '120 m²')","For 20 and 6 the answer should be: 120 m²","20 aur 6 par jawab ho: 120 m²"]]);`, solution: `<label>Length <input id="a" type="number"></label>
<label>Width <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a * b) + ' m²';
  };
</script>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- two number fields with labels: \`Sweets\` (id \`a\`) and \`Children\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`23, 5\` it is \`4 each\`, for \`35, 6\` it is \`5 each\`
- the formula is \`Math.floor(a / b)\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- label wale do number field: \`Sweets\` (id \`a\`) aur \`Children\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`23, 5\` par \`4 each\`; \`35, 6\` par \`5 each\`
- formula \`Math.floor(a / b)\`` }, starter: `<label>Sweets <input id="a" type="number"></label>
<label>Children <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {

  };
</script>`, test: `return ck(["label~Sweets","label~Children","button#go=Count",["js:($('#a').value = 23, $('#b').value = 5, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '4 each')","For 23 and 5 the answer should be: 4 each","23 aur 5 par jawab ho: 4 each"],["js:($('#a').value = 35, $('#b').value = 6, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '5 each')","For 35 and 6 the answer should be: 5 each","35 aur 6 par jawab ho: 5 each"]]);`, solution: `<label>Sweets <input id="a" type="number"></label>
<label>Children <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (Math.floor(a / b)) + ' each';
  };
</script>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- two number fields with labels: \`Sweets\` (id \`a\`) and \`Children\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`23, 5\` it is \`3 left over\`, for \`35, 6\` it is \`5 left over\`
- the formula is \`a % b\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- label wale do number field: \`Sweets\` (id \`a\`) aur \`Children\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`23, 5\` par \`3 left over\`; \`35, 6\` par \`5 left over\`
- formula \`a % b\`` }, starter: `<label>Sweets <input id="a" type="number"></label>
<label>Children <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {

  };
</script>`, test: `return ck(["label~Sweets","label~Children","button#go=Count",["js:($('#a').value = 23, $('#b').value = 5, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '3 left over')","For 23 and 5 the answer should be: 3 left over","23 aur 5 par jawab ho: 3 left over"],["js:($('#a').value = 35, $('#b').value = 6, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '5 left over')","For 35 and 6 the answer should be: 5 left over","35 aur 6 par jawab ho: 5 left over"]]);`, solution: `<label>Sweets <input id="a" type="number"></label>
<label>Children <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a % b) + ' left over';
  };
</script>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- two number fields with labels: \`Price\` (id \`a\`) and \`Percent off\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`800, 25\` it is \`600 rupees\`, for \`812, 26\` it is \`600.88 rupees\`
- the formula is \`a - a * b / 100\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- label wale do number field: \`Price\` (id \`a\`) aur \`Percent off\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`800, 25\` par \`600 rupees\`; \`812, 26\` par \`600.88 rupees\`
- formula \`a - a * b / 100\`` }, starter: `<label>Price <input id="a" type="number"></label>
<label>Percent off <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onClick = () => {
    const a = Number(document.getElementById('a'));
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a - a * b / 100) + rupees;
  };
</script>`, test: `return ck(["label~Price","label~Percent off","button#go=Count",["js:($('#a').value = 800, $('#b').value = 25, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '600 rupees')","For 800 and 25 the answer should be: 600 rupees","800 aur 25 par jawab ho: 600 rupees"],["js:($('#a').value = 812, $('#b').value = 26, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '600.88 rupees')","For 812 and 26 the answer should be: 600.88 rupees","812 aur 26 par jawab ho: 600.88 rupees"]]);`, solution: `<label>Price <input id="a" type="number"></label>
<label>Percent off <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a - a * b / 100) + ' rupees';
  };
</script>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- two number fields with labels: \`First mark\` (id \`a\`) and \`Second mark\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`70, 85\` it is \`77.5 on average\`, for \`82, 86\` it is \`84 on average\`
- the formula is \`(a + b) / 2\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- label wale do number field: \`First mark\` (id \`a\`) aur \`Second mark\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`70, 85\` par \`77.5 on average\`; \`82, 86\` par \`84 on average\`
- formula \`(a + b) / 2\`` }, starter: `<label>First mark <input id="a" type="number"></label>
<label>Second mark <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a'));
    const b = Number(document.getElementById('a').value);
    document.getElementById('out').value = ((a + b) / 2) + ' on average';
  };
</script>`, test: `return ck(["label~First mark","label~Second mark","button#go=Count",["js:($('#a').value = 70, $('#b').value = 85, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '77.5 on average')","For 70 and 85 the answer should be: 77.5 on average","70 aur 85 par jawab ho: 77.5 on average"],["js:($('#a').value = 82, $('#b').value = 86, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '84 on average')","For 82 and 86 the answer should be: 84 on average","82 aur 86 par jawab ho: 84 on average"]]);`, solution: `<label>First mark <input id="a" type="number"></label>
<label>Second mark <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = ((a + b) / 2) + ' on average';
  };
</script>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- two number fields with labels: \`Base\` (id \`a\`) and \`Height\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`10, 6\` it is \`30 cm²\`, for \`22, 7\` it is \`77 cm²\`
- the formula is \`a * b / 2\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- label wale do number field: \`Base\` (id \`a\`) aur \`Height\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`10, 6\` par \`30 cm²\`; \`22, 7\` par \`77 cm²\`
- formula \`a * b / 2\`` }, starter: `<label>Base <input id="a" type="number"></label>
<label>Height <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onClick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').value = (a * b / 2) + cm;
  };
</script>`, test: `return ck(["label~Base","label~Height","button#go=Count",["js:($('#a').value = 10, $('#b').value = 6, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '30 cm²')","For 10 and 6 the answer should be: 30 cm²","10 aur 6 par jawab ho: 30 cm²"],["js:($('#a').value = 22, $('#b').value = 7, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '77 cm²')","For 22 and 7 the answer should be: 77 cm²","22 aur 7 par jawab ho: 77 cm²"]]);`, solution: `<label>Base <input id="a" type="number"></label>
<label>Height <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a * b / 2) + ' cm²';
  };
</script>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- two number fields with labels: \`Hours\` (id \`a\`) and \`Minutes\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`2, 45\` it is \`165 minutes\`, for \`14, 46\` it is \`886 minutes\`
- the formula is \`a * 60 + b\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- label wale do number field: \`Hours\` (id \`a\`) aur \`Minutes\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`2, 45\` par \`165 minutes\`; \`14, 46\` par \`886 minutes\`
- formula \`a * 60 + b\`` }, starter: `<label>Hours <input id="a" type="number"></label>
<label>Minutes <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a'));
    const b = Number(document.getElementById('a').value);
    document.getElementById('out').textContent = (a * 60 + b) + minutes;
  };
</script>`, test: `return ck(["label~Hours","label~Minutes","button#go=Count",["js:($('#a').value = 2, $('#b').value = 45, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '165 minutes')","For 2 and 45 the answer should be: 165 minutes","2 aur 45 par jawab ho: 165 minutes"],["js:($('#a').value = 14, $('#b').value = 46, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '886 minutes')","For 14 and 46 the answer should be: 886 minutes","14 aur 46 par jawab ho: 886 minutes"]]);`, solution: `<label>Hours <input id="a" type="number"></label>
<label>Minutes <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a * 60 + b) + ' minutes';
  };
</script>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- two number fields with labels: \`Rows\` (id \`a\`) and \`Seats a row\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`12, 18\` it is \`216 seats\`, for \`24, 19\` it is \`456 seats\`
- the formula is \`a * b\``, hi: `Page khaali hai. Ye banao:

- label wale do number field: \`Rows\` (id \`a\`) aur \`Seats a row\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`12, 18\` par \`216 seats\`; \`24, 19\` par \`456 seats\`
- formula \`a * b\`` }, starter: '', test: `return ck(["label~Rows","label~Seats a row","button#go=Count",["js:($('#a').value = 12, $('#b').value = 18, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '216 seats')","For 12 and 18 the answer should be: 216 seats","12 aur 18 par jawab ho: 216 seats"],["js:($('#a').value = 24, $('#b').value = 19, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '456 seats')","For 24 and 19 the answer should be: 456 seats","24 aur 19 par jawab ho: 456 seats"]]);`, solution: `<label>Rows <input id="a" type="number"></label>
<label>Seats a row <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a * b) + ' seats';
  };
</script>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- two number fields with labels: \`Born\` (id \`a\`) and \`Now\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`2004, 2027\` it is \`23 years\`, for \`2016, 2028\` it is \`12 years\`
- the formula is \`b - a\``, hi: `Page khaali hai. Ye banao:

- label wale do number field: \`Born\` (id \`a\`) aur \`Now\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`2004, 2027\` par \`23 years\`; \`2016, 2028\` par \`12 years\`
- formula \`b - a\`` }, starter: '', test: `return ck(["label~Born","label~Now","button#go=Count",["js:($('#a').value = 2004, $('#b').value = 2027, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '23 years')","For 2004 and 2027 the answer should be: 23 years","2004 aur 2027 par jawab ho: 23 years"],["js:($('#a').value = 2016, $('#b').value = 2028, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '12 years')","For 2016 and 2028 the answer should be: 12 years","2016 aur 2028 par jawab ho: 12 years"]]);`, solution: `<label>Born <input id="a" type="number"></label>
<label>Now <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (b - a) + ' years';
  };
</script>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- two number fields with labels: \`People\` (id \`a\`) and \`Seats in a car\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`11, 4\` it is \`3 cars\`, for \`23, 5\` it is \`5 cars\`
- the formula is \`Math.ceil(a / b)\``, hi: `Page khaali hai. Ye banao:

- label wale do number field: \`People\` (id \`a\`) aur \`Seats in a car\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`11, 4\` par \`3 cars\`; \`23, 5\` par \`5 cars\`
- formula \`Math.ceil(a / b)\`` }, starter: '', test: `return ck(["label~People","label~Seats in a car","button#go=Count",["js:($('#a').value = 11, $('#b').value = 4, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '3 cars')","For 11 and 4 the answer should be: 3 cars","11 aur 4 par jawab ho: 3 cars"],["js:($('#a').value = 23, $('#b').value = 5, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '5 cars')","For 23 and 5 the answer should be: 5 cars","23 aur 5 par jawab ho: 5 cars"]]);`, solution: `<label>People <input id="a" type="number"></label>
<label>Seats in a car <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (Math.ceil(a / b)) + ' cars';
  };
</script>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- two number fields with labels: \`Number\` (id \`a\`) and \`Number\` (id \`b\`)
- a button \`Count\` (id \`go\`) and an empty \`p\` with the id \`out\`
- on a click \`out\` shows the answer. For \`38, 83\` it is \`83 is bigger\`, for \`50, 84\` it is \`84 is bigger\`
- the formula is \`Math.max(a, b)\``, hi: `Page khaali hai. Ye banao:

- label wale do number field: \`Number\` (id \`a\`) aur \`Number\` (id \`b\`)
- button \`Count\` (id \`go\`) aur khaali \`p\`, id \`out\`
- click par \`out\` jawab dikhaye. \`38, 83\` par \`83 is bigger\`; \`50, 84\` par \`84 is bigger\`
- formula \`Math.max(a, b)\`` }, starter: '', test: `return ck(["label~Number","label~Number","button#go=Count",["js:($('#a').value = 38, $('#b').value = 83, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '83 is bigger')","For 38 and 83 the answer should be: 83 is bigger","38 aur 83 par jawab ho: 83 is bigger"],["js:($('#a').value = 50, $('#b').value = 84, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '84 is bigger')","For 50 and 84 the answer should be: 84 is bigger","50 aur 84 par jawab ho: 84 is bigger"]]);`, solution: `<label>Number <input id="a" type="number"></label>
<label>Number <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (Math.max(a, b)) + ' is bigger';
  };
</script>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** I type two numbers, `Pages` (id `a`) and `Pages a day` (id `b`), click on `Count` (id `go`) and read the answer in a `p` (id `out`). With `310 and 25` I expect `13 days`, with `322 and 26` I expect `13 days`.', hi: '**Message (museum wale Mr Bose):** Main do number likhta hoon, `Pages` (id `a`) aur `Pages a day` (id `b`), `Count` (id `go`) dabata hoon, aur jawab `p` (id `out`) mein padhta hoon. `310 aur 25` par `13 days`, `322 aur 26` par `13 days`.' }, starter: '', test: `return ck(["label~Pages","label~Pages a day","button#go=Count",["js:($('#a').value = 310, $('#b').value = 25, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '13 days')","For 310 and 25 the answer should be: 13 days","310 aur 25 par jawab ho: 13 days"],["js:($('#a').value = 322, $('#b').value = 26, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '13 days')","For 322 and 26 the answer should be: 13 days","322 aur 26 par jawab ho: 13 days"]]);`, solution: `<label>Pages <input id="a" type="number"></label>
<label>Pages a day <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (Math.ceil(a / b)) + ' days';
  };
</script>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** I type two numbers, `Weight of a bag` (id `a`) and `Bags` (id `b`), click on `Count` (id `go`) and read the answer in a `p` (id `out`). With `50 and 60` I expect `3 tonnes`, with `62 and 61` I expect `3.782 tonnes`.', hi: '**Message (Farida, football coach):** Main do number likhta hoon, `Weight of a bag` (id `a`) aur `Bags` (id `b`), `Count` (id `go`) dabata hoon, aur jawab `p` (id `out`) mein padhta hoon. `50 aur 60` par `3 tonnes`, `62 aur 61` par `3.782 tonnes`.' }, starter: '', test: `return ck(["label~Weight of a bag","label~Bags","button#go=Count",["js:($('#a').value = 50, $('#b').value = 60, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '3 tonnes')","For 50 and 60 the answer should be: 3 tonnes","50 aur 60 par jawab ho: 3 tonnes"],["js:($('#a').value = 62, $('#b').value = 61, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '3.782 tonnes')","For 62 and 61 the answer should be: 3.782 tonnes","62 aur 61 par jawab ho: 3.782 tonnes"]]);`, solution: `<label>Weight of a bag <input id="a" type="number"></label>
<label>Bags <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a * b / 1000) + ' tonnes';
  };
</script>` } },
    { exercise: { task: { en: '**Message (from your little brother):** I type two numbers, `Base` (id `a`) and `Power` (id `b`), click on `Count` (id `go`) and read the answer in a `p` (id `out`). With `2 and 10` I expect `1024 is the result`, with `14 and 11` I expect `4049565169664 is the result`.', hi: '**Message (Tumhara chhota bhai):** Main do number likhta hoon, `Base` (id `a`) aur `Power` (id `b`), `Count` (id `go`) dabata hoon, aur jawab `p` (id `out`) mein padhta hoon. `2 aur 10` par `1024 is the result`, `14 aur 11` par `4049565169664 is the result`.' }, starter: '', test: `return ck(["label~Base","label~Power","button#go=Count",["js:($('#a').value = 2, $('#b').value = 10, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '1024 is the result')","For 2 and 10 the answer should be: 1024 is the result","2 aur 10 par jawab ho: 1024 is the result"],["js:($('#a').value = 14, $('#b').value = 11, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '4049565169664 is the result')","For 14 and 11 the answer should be: 4049565169664 is the result","14 aur 11 par jawab ho: 4049565169664 is the result"]]);`, solution: `<label>Base <input id="a" type="number"></label>
<label>Power <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = (a ** b) + ' is the result';
  };
</script>` } },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** I type two numbers, `Old price` (id `a`) and `New price` (id `b`), click on `Count` (id `go`) and read the answer in a `p` (id `out`). With `200 and 250` I expect `25 percent more`, with `400 and 250` I expect `-37.5 percent more`.', hi: '**Message (raat ki naav ka captain):** Main do number likhta hoon, `Old price` (id `a`) aur `New price` (id `b`), `Count` (id `go`) dabata hoon, aur jawab `p` (id `out`) mein padhta hoon. `200 aur 250` par `25 percent more`, `400 aur 250` par `-37.5 percent more`.' }, starter: '', test: `return ck(["label~Old price","label~New price","button#go=Count",["js:($('#a').value = 200, $('#b').value = 250, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '25 percent more')","For 200 and 250 the answer should be: 25 percent more","200 aur 250 par jawab ho: 25 percent more"],["js:($('#a').value = 400, $('#b').value = 250, $('#go').click(), $('#out').textContent.replace(/\\\\s+/g, ' ').trim() === '-37.5 percent more')","For 400 and 250 the answer should be: -37.5 percent more","400 aur 250 par jawab ho: -37.5 percent more"]]);`, solution: `<label>Old price <input id="a" type="number"></label>
<label>New price <input id="b" type="number"></label>
<button id="go">Count</button>
<p id="out"></p>
<script>
  document.getElementById('go').onclick = () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('out').textContent = ((b - a) / a * 100) + ' percent more';
  };
</script>` } },
  ],
};
