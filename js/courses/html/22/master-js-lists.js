export default {
  id: 'master-js-lists',
  title: { en: 'Master: JavaScript: build a list from data', hi: 'Master: JavaScript: data se list banao' },
  blocks: [
    { en: `One skill, twenty times: **JavaScript: build a list from data**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`for (const x of list)\` walks through the data. \`document.createElement\` makes an element, \`append\` puts it into the page.`, hi: `Ek skill, bees baar: **JavaScript: data se list banao**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`for (const x of list)\` data par chalta hai. \`document.createElement\` element banata hai, \`append\` page mein daalta hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<ul id="list"></ul>
<script>
  for (const x of ['Tea', 'Rain']) {
    const li = document.createElement('li');
    li.textContent = x;
    document.getElementById('list').append(li);
  }
</script>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- an empty \`ul\` with the id \`list\`
- the data \`['Mango', 'Fig', 'Plum']\`
- a loop makes one \`li\` for each: each word as it is. So the page shows \`Mango\`, \`Fig\`, \`Plum\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- khaali \`ul\`, id \`list\`
- data \`['Mango', 'Fig', 'Plum']\`
- loop har ek ka \`li\` banaye: har shabd jaisa hai. Yaani page par \`Mango\`, \`Fig\`, \`Plum\`` }, starter: `<ul id="list"></ul>
<script>
  const data = ['Mango', 'Fig', 'Plum'];
  ___ (const x of data) {
    const li = document.___('li');
    li.textContent = ___;
    document.getElementById('list').___(li);
  }
</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'Mango|Fig|Plum'","The lines should be: Mango / Fig / Plum","Lines ye hon: Mango / Fig / Plum"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['Mango', 'Fig', 'Plum'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x;
    document.getElementById('list').append(li);
  }
</script>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- an empty \`ul\` with the id \`list\`
- the data \`['Asha', 'Omar', 'Ira']\`
- a loop makes one \`li\` for each: each name with \`!\` behind it. So the page shows \`Asha!\`, \`Omar!\`, \`Ira!\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- khaali \`ul\`, id \`list\`
- data \`['Asha', 'Omar', 'Ira']\`
- loop har ek ka \`li\` banaye: har naam ke peeche \`!\`. Yaani page par \`Asha!\`, \`Omar!\`, \`Ira!\`` }, starter: `<ul id="list"></ul>
<script>
  const data = ['Asha', 'Omar', 'Ira'];
  ___ (const x of data) {
    const li = document.___('li');
    li.textContent = ___;
    document.getElementById('list').___(li);
  }
</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'Asha!|Omar!|Ira!'","The lines should be: Asha! / Omar! / Ira!","Lines ye hon: Asha! / Omar! / Ira!"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['Asha', 'Omar', 'Ira'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x + '!';
    document.getElementById('list').append(li);
  }
</script>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- an empty \`ul\` with the id \`list\`
- the data \`['tea', 'rain', 'bread']\`
- a loop makes one \`li\` for each: each word in capital letters. So the page shows \`TEA\`, \`RAIN\`, \`BREAD\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- khaali \`ul\`, id \`list\`
- data \`['tea', 'rain', 'bread']\`
- loop har ek ka \`li\` banaye: har shabd bade aksharon mein. Yaani page par \`TEA\`, \`RAIN\`, \`BREAD\`` }, starter: `<ul id="list"></ul>
<script>
  const data = ['tea', 'rain', 'bread'];
  ___ (const x of data) {
    const li = document.___('li');
    li.textContent = ___;
    document.getElementById('list').___(li);
  }
</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'TEA|RAIN|BREAD'","The lines should be: TEA / RAIN / BREAD","Lines ye hon: TEA / RAIN / BREAD"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['tea', 'rain', 'bread'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x.toUpperCase();
    document.getElementById('list').append(li);
  }
</script>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- an empty \`ul\` with the id \`list\`
- the data \`[3, 8, 12]\`
- a loop makes one \`li\` for each: each number doubled. So the page shows \`6\`, \`16\`, \`24\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- khaali \`ul\`, id \`list\`
- data \`[3, 8, 12]\`
- loop har ek ka \`li\` banaye: har number dugna. Yaani page par \`6\`, \`16\`, \`24\`` }, starter: `<ul id="list"></ul>
<script>
  const data = [3, 8, 12];
  ___ (const x of data) {
    const li = document.___('li');
    li.textContent = ___;
    document.getElementById('list').___(li);
  }
</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === '6|16|24'","The lines should be: 6 / 16 / 24","Lines ye hon: 6 / 16 / 24"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = [3, 8, 12];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x * 2;
    document.getElementById('list').append(li);
  }
</script>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- an empty \`ul\` with the id \`list\`
- the data \`['Agra', 'Kochi', 'Pune']\`
- a loop makes one \`li\` for each: the number of letters of each word. So the page shows \`4\`, \`5\`, \`4\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- khaali \`ul\`, id \`list\`
- data \`['Agra', 'Kochi', 'Pune']\`
- loop har ek ka \`li\` banaye: har shabd ke aksharon ki ginti. Yaani page par \`4\`, \`5\`, \`4\`` }, starter: `<ul id="list"></ul>
<script>
  const data = ['Agra', 'Kochi', 'Pune'];

</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === '4|5|4'","The lines should be: 4 / 5 / 4","Lines ye hon: 4 / 5 / 4"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['Agra', 'Kochi', 'Pune'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x.length;
    document.getElementById('list').append(li);
  }
</script>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- an empty \`ul\` with the id \`list\`
- the data \`[12, 40, 7]\`
- a loop makes one \`li\` for each: each number with \`₹\` before it. So the page shows \`₹12\`, \`₹40\`, \`₹7\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- khaali \`ul\`, id \`list\`
- data \`[12, 40, 7]\`
- loop har ek ka \`li\` banaye: har number ke aage \`₹\`. Yaani page par \`₹12\`, \`₹40\`, \`₹7\`` }, starter: `<ul id="list"></ul>
<script>
  const data = [12, 40, 7];

</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === '₹12|₹40|₹7'","The lines should be: ₹12 / ₹40 / ₹7","Lines ye hon: ₹12 / ₹40 / ₹7"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = [12, 40, 7];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = '₹' + x;
    document.getElementById('list').append(li);
  }
</script>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- an empty \`ul\` with the id \`list\`
- the data \`['Red', 'Mint', 'Sand']\`
- a loop makes one \`li\` for each: the first letter of each word. So the page shows \`R\`, \`M\`, \`S\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- khaali \`ul\`, id \`list\`
- data \`['Red', 'Mint', 'Sand']\`
- loop har ek ka \`li\` banaye: har shabd ka pehla akshar. Yaani page par \`R\`, \`M\`, \`S\`` }, starter: `<ul id="list"></ul>
<script>
  const data = ['Red', 'Mint', 'Sand'];

</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'R|M|S'","The lines should be: R / M / S","Lines ye hon: R / M / S"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['Red', 'Mint', 'Sand'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x[0];
    document.getElementById('list').append(li);
  }
</script>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- an empty \`ul\` with the id \`list\`
- the data \`['Bus', 'Train', 'Boat']\`
- a loop makes one \`li\` for each: each word in small letters. So the page shows \`bus\`, \`train\`, \`boat\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- khaali \`ul\`, id \`list\`
- data \`['Bus', 'Train', 'Boat']\`
- loop har ek ka \`li\` banaye: har shabd chhote aksharon mein. Yaani page par \`bus\`, \`train\`, \`boat\`` }, starter: `<ul id="list"></ul>
<script>
  const data = ['Bus', 'Train', 'Boat'];

</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'bus|train|boat'","The lines should be: bus / train / boat","Lines ye hon: bus / train / boat"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['Bus', 'Train', 'Boat'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x.toLowerCase();
    document.getElementById('list').append(li);
  }
</script>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- an empty \`ul\` with the id \`list\`
- the data \`[2, 5, 9]\`
- a loop makes one \`li\` for each: each number times itself. So the page shows \`4\`, \`25\`, \`81\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- khaali \`ul\`, id \`list\`
- data \`[2, 5, 9]\`
- loop har ek ka \`li\` banaye: har number khud se guna. Yaani page par \`4\`, \`25\`, \`81\`` }, starter: `<ul id="list"></ul>
<script>
  const data = [2, 5, 9];
  for (const x of data) {
    const li = document.createElement('li');
    li.text = x * x;
    document.getElementById('lists').append(x);
  }
</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === '4|25|81'","The lines should be: 4 / 25 / 81","Lines ye hon: 4 / 25 / 81"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = [2, 5, 9];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x * x;
    document.getElementById('list').append(li);
  }
</script>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- an empty \`ul\` with the id \`list\`
- the data \`['Leela', 'Kabir', 'Joy']\`
- a loop makes one \`li\` for each: \`Dear \` before each name. So the page shows \`Dear Leela\`, \`Dear Kabir\`, \`Dear Joy\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- khaali \`ul\`, id \`list\`
- data \`['Leela', 'Kabir', 'Joy']\`
- loop har ek ka \`li\` banaye: har naam se pehle \`Dear \`. Yaani page par \`Dear Leela\`, \`Dear Kabir\`, \`Dear Joy\`` }, starter: `<ul id="list"></ul>
<script>
  const data = ['Leela', 'Kabir', 'Joy'];
  for (const x in data) {
    const li = document.createElement(li);
    li.textContent = 'Dear ' + x;
    document.getElementById('lists').append(li);
  }
</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'Dear Leela|Dear Kabir|Dear Joy'","The lines should be: Dear Leela / Dear Kabir / Dear Joy","Lines ye hon: Dear Leela / Dear Kabir / Dear Joy"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['Leela', 'Kabir', 'Joy'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = 'Dear ' + x;
    document.getElementById('list').append(li);
  }
</script>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- an empty \`ul\` with the id \`list\`
- the data \`[100, 250, 40]\`
- a loop makes one \`li\` for each: a tenth of each number. So the page shows \`10\`, \`25\`, \`4\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- khaali \`ul\`, id \`list\`
- data \`[100, 250, 40]\`
- loop har ek ka \`li\` banaye: har number ka dasva hissa. Yaani page par \`10\`, \`25\`, \`4\`` }, starter: `<ul id="list"></ul>
<script>
  const data = [100, 250, 40];
  for (const x of data) {
    const li = document.createElement(li);
    li.text = x / 10;
    document.getElementById('list').append(x);
  }
</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === '10|25|4'","The lines should be: 10 / 25 / 4","Lines ye hon: 10 / 25 / 4"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = [100, 250, 40];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x / 10;
    document.getElementById('list').append(li);
  }
</script>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- an empty \`ul\` with the id \`list\`
- the data \`['north', 'south', 'west']\`
- a loop makes one \`li\` for each: each word with a capital first letter. So the page shows \`North\`, \`South\`, \`West\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- khaali \`ul\`, id \`list\`
- data \`['north', 'south', 'west']\`
- loop har ek ka \`li\` banaye: har shabd ka pehla akshar bada. Yaani page par \`North\`, \`South\`, \`West\`` }, starter: `<ul id="list"></ul>
<script>
  const data = ['north', 'south', 'west'];
  for (const x in data) {
    const li = document.createElement('li');
    li.textContent = x[0].toUpperCase() + x.slice(1);
    document.getElementById('lists').append(x);
  }
</script>`, test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'North|South|West'","The lines should be: North / South / West","Lines ye hon: North / South / West"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['north', 'south', 'west'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x[0].toUpperCase() + x.slice(1);
    document.getElementById('list').append(li);
  }
</script>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- an empty \`ul\` with the id \`list\`
- the data \`[4, 11, 30]\`
- a loop makes one \`li\` for each: each number with \` km\` behind it. So the page shows \`4 km\`, \`11 km\`, \`30 km\``, hi: `Page khaali hai. Ye banao:

- khaali \`ul\`, id \`list\`
- data \`[4, 11, 30]\`
- loop har ek ka \`li\` banaye: har number ke peeche \` km\`. Yaani page par \`4 km\`, \`11 km\`, \`30 km\`` }, starter: '', test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === '4 km|11 km|30 km'","The lines should be: 4 km / 11 km / 30 km","Lines ye hon: 4 km / 11 km / 30 km"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = [4, 11, 30];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x + ' km';
    document.getElementById('list').append(li);
  }
</script>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- an empty \`ul\` with the id \`list\`
- the data \`['Moon', 'Star', 'Sun']\`
- a loop makes one \`li\` for each: each word twice, without a space. So the page shows \`MoonMoon\`, \`StarStar\`, \`SunSun\``, hi: `Page khaali hai. Ye banao:

- khaali \`ul\`, id \`list\`
- data \`['Moon', 'Star', 'Sun']\`
- loop har ek ka \`li\` banaye: har shabd do baar, bina space. Yaani page par \`MoonMoon\`, \`StarStar\`, \`SunSun\`` }, starter: '', test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'MoonMoon|StarStar|SunSun'","The lines should be: MoonMoon / StarStar / SunSun","Lines ye hon: MoonMoon / StarStar / SunSun"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['Moon', 'Star', 'Sun'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x + x;
    document.getElementById('list').append(li);
  }
</script>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- an empty \`ul\` with the id \`list\`
- the data \`[7, 18, 42]\`
- a loop makes one \`li\` for each: \`yes\` for 18 or more, otherwise \`no\`. So the page shows \`no\`, \`yes\`, \`yes\``, hi: `Page khaali hai. Ye banao:

- khaali \`ul\`, id \`list\`
- data \`[7, 18, 42]\`
- loop har ek ka \`li\` banaye: 18 ya zyada par \`yes\`, warna \`no\`. Yaani page par \`no\`, \`yes\`, \`yes\`` }, starter: '', test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'no|yes|yes'","The lines should be: no / yes / yes","Lines ye hon: no / yes / yes"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = [7, 18, 42];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x >= 18 ? 'yes' : 'no';
    document.getElementById('list').append(li);
  }
</script>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- an empty \`ul\` with the id \`list\`
- the data \`['Salt', 'Oil', 'Acid']\`
- a loop makes one \`li\` for each: each word with \`, please\` behind it. So the page shows \`Salt, please\`, \`Oil, please\`, \`Acid, please\``, hi: `Page khaali hai. Ye banao:

- khaali \`ul\`, id \`list\`
- data \`['Salt', 'Oil', 'Acid']\`
- loop har ek ka \`li\` banaye: har shabd ke peeche \`, please\`. Yaani page par \`Salt, please\`, \`Oil, please\`, \`Acid, please\`` }, starter: '', test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'Salt, please|Oil, please|Acid, please'","The lines should be: Salt, please / Oil, please / Acid, please","Lines ye hon: Salt, please / Oil, please / Acid, please"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['Salt', 'Oil', 'Acid'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x + ', please';
    document.getElementById('list').append(li);
  }
</script>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** I have `[15, 16, 17]`, tomorrow it may be longer. Please build the lines of a `ul` (id `list`) with a loop: `even` or `odd` for each number. Today I want to see `odd`, `even`, `odd`.', hi: '**Message (Omar, aakhri minute par):** Mere paas `[15, 16, 17]` hai, kal zyada ho sakta hai. `ul` (id `list`) ki lines loop se banao: har number ke liye `even` ya `odd`. Aaj `odd`, `even`, `odd` dikhna chahiye.' }, starter: '', test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'odd|even|odd'","The lines should be: odd / even / odd","Lines ye hon: odd / even / odd"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = [15, 16, 17];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x % 2 === 0 ? 'even' : 'odd';
    document.getElementById('list').append(li);
  }
</script>` } },
    { exercise: { task: { en: `**Message (from a teacher with forty children):** I have \`['flower', 'garden', 'window']\`, tomorrow it may be longer. Please build the lines of a \`ul\` (id \`list\`) with a loop: the first three letters of each word. Today I want to see \`flo\`, \`gar\`, \`win\`.`, hi: `**Message (chaalis bachchon wali teacher):** Mere paas \`['flower', 'garden', 'window']\` hai, kal zyada ho sakta hai. \`ul\` (id \`list\`) ki lines loop se banao: har shabd ke pehle teen akshar. Aaj \`flo\`, \`gar\`, \`win\` dikhna chahiye.` }, starter: '', test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'flo|gar|win'","The lines should be: flo / gar / win","Lines ye hon: flo / gar / win"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['flower', 'garden', 'window'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x.slice(0, 3);
    document.getElementById('list').append(li);
  }
</script>` } },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** I have `[90, 200, 1000]`, tomorrow it may be longer. Please build the lines of a `ul` (id `list`) with a loop: each number minus ten. Today I want to see `80`, `190`, `990`.', hi: '**Message (Asha, jo bread banati hai):** Mere paas `[90, 200, 1000]` hai, kal zyada ho sakta hai. `ul` (id `list`) ki lines loop se banao: har number mein se das kam. Aaj `80`, `190`, `990` dikhna chahiye.' }, starter: '', test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === '80|190|990'","The lines should be: 80 / 190 / 990","Lines ye hon: 80 / 190 / 990"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = [90, 200, 1000];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = x - 10;
    document.getElementById('list').append(li);
  }
</script>` } },
    { exercise: { task: { en: `**Message (from Mr Bose at the museum):** I have \`['Ladder', 'Lift', 'Stairs']\`, tomorrow it may be longer. Please build the lines of a \`ul\` (id \`list\`) with a loop: \`Take the \` and the word in small letters. Today I want to see \`Take the ladder\`, \`Take the lift\`, \`Take the stairs\`.`, hi: `**Message (museum wale Mr Bose):** Mere paas \`['Ladder', 'Lift', 'Stairs']\` hai, kal zyada ho sakta hai. \`ul\` (id \`list\`) ki lines loop se banao: \`Take the \` aur shabd chhote aksharon mein. Aaj \`Take the ladder\`, \`Take the lift\`, \`Take the stairs\` dikhna chahiye.` }, starter: '', test: `return ck(["ul#list",["js:$$('#list > li').length === 3","The list should have 3 lines.","List mein 3 lines hon."],["js:$$('#list > li').map((x) => x.textContent.trim()).join('|') === 'Take the ladder|Take the lift|Take the stairs'","The lines should be: Take the ladder / Take the lift / Take the stairs","Lines ye hon: Take the ladder / Take the lift / Take the stairs"],["src:/for\\\\s*\\\\(|\\\\.map\\\\(|\\\\.forEach\\\\(/","Use a loop, do not write the lines by hand.","Loop lagao, lines haath se mat likho."]]);`, solution: `<ul id="list"></ul>
<script>
  const data = ['Ladder', 'Lift', 'Stairs'];
  for (const x of data) {
    const li = document.createElement('li');
    li.textContent = 'Take the ' + x.toLowerCase();
    document.getElementById('list').append(li);
  }
</script>` } },
  ],
};
