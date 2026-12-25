export default {
  id: 'js-in-html',
  title: { en: 'JavaScript in HTML and events', hi: 'HTML mein JavaScript aur events' },
  blocks: [
    { en: `JavaScript makes a page react. You put it into \`<script>\`, best at the end of the body, or in a file: \`<script src="app.js" defer></script>\`.

For this course you need only five tools:

| Code | Does |
|---|---|
| \`document.querySelector('#box')\` | finds an element |
| \`.textContent = 'Hi'\` | changes its text |
| \`.style.color = 'red'\` | changes a style |
| \`.classList.toggle('dark')\` | switches a class on or off |
| \`.onclick = () => { … }\` | runs code on a click |

An element with an id can also be used directly by its id in small examples: \`box.textContent = 'Hi'\`.`, hi: `JavaScript page ko react karata hai. \`<script>\` mein, body ke aakhir mein, ya file mein: \`<script src="app.js" defer></script>\`.

Is course ke liye sirf paanch auzaar chahiye:

| Code | Kya karta hai |
|---|---|
| \`document.querySelector('#box')\` | element dhoondhta hai |
| \`.textContent = 'Hi'\` | text badalta hai |
| \`.style.color = 'red'\` | style badalta hai |
| \`.classList.toggle('dark')\` | class on ya off |
| \`.onclick = () => { … }\` | click par code chalata hai |

Chhote examples mein id wala element seedha id se use kar sakte ho: \`box.textContent = 'Hi'\`.` },
    { title: { en: 'A counter and a lamp', hi: 'Counter aur batti' }, code: `<style>
  body { transition: background .4s; }
  body.dark { background: #14181d; color: white; }
</style>
<p>Likes: <b id="count">0</b></p>
<button id="like">👍 Like</button>
<button id="lamp">Light on / off</button>
<script>
  let n = 0;
  like.onclick = () => {
    n = n + 1;
    count.textContent = n;
  };
  lamp.onclick = () => document.body.classList.toggle('dark');
</script>
<noscript>Please switch JavaScript on.</noscript>` },
    { how: { en: `1. \`n\` remembers the number.
2. Each click adds 1 and writes the new number into the page.
3. The second button only switches a class. How it looks is written in the CSS. That is the clean way.
4. \`<noscript>\` appears only if JavaScript is switched off.`, hi: `1. \`n\` number yaad rakhta hai.
2. Har click 1 jodta hai aur naya number page mein likhta hai.
3. Doosra button sirf class badalta hai. Roop CSS mein likha hai. Yahi saaf tareeka hai.
4. \`<noscript>\` tabhi dikhta hai jab JavaScript band ho.` } },
    { en: `The most used events: \`onclick\`, \`oninput\` (typing), \`onchange\` (choice finished), \`onsubmit\` (form), \`onkeydown\`, \`onmouseover\`, \`onload\` (page is ready), \`onscroll\`. Written in HTML as an attribute (\`<button onclick="…">\`) they are fine for one short line. For more use \`element.addEventListener('click', …)\`.`, hi: `Sabse zyada use hone wale events: \`onclick\`, \`oninput\` (likhna), \`onchange\` (choice poori), \`onsubmit\` (form), \`onkeydown\`, \`onmouseover\`, \`onload\` (page taiyaar), \`onscroll\`. HTML mein attribute (\`<button onclick="…">\`) ek chhoti line ke liye theek hai. Zyada ke liye \`element.addEventListener('click', …)\`.` },
    { quiz: [{ q: { en: '? Where does a script stand best so that it finds all elements?', hi: 'Script kahan rakho ki saare elements mile?' }, options: [{ en: 'At the start of the body', hi: 'Body ke shuru mein' }, { en: 'At the end of the body, or with `defer` in the head', hi: 'Body ke aakhir mein, ya head mein `defer` ke saath' }, { en: 'Before the doctype', hi: 'Doctype se pehle' }, { en: 'In the title', hi: 'Title mein' }], answer: 1, why: { en: `Otherwise the elements don't exist yet.`, hi: 'Warna elements abhi bane hi nahi hote.' } }, { q: { en: '? Which event fits a text field that filters a list while typing?', hi: 'Likhte-likhte list filter karne ke liye kaunsa event?' }, options: ['`onclick`', '`oninput`', '`onload`', '`onsubmit`'], answer: 1, why: { en: 'It fires with every letter.', hi: 'Har akshar par chalta hai.' } }] },
    { exercise: { task: { en: 'The button should write `Hello Priya` into the paragraph with the id `out`.', hi: 'Button id `out` wale paragraph mein `Hello Priya` likhe.' }, starter: `<button id="go">Greet</button>
<p id="out"></p>
<script>

</script>`, test: `return ck([["js:$('#out').textContent === ''","The paragraph is empty before the click.","Click se pehle paragraph khaali ho."],["js:($('#go').click(), $('#out').textContent.trim() === 'Hello Priya')","After a click the paragraph should say: Hello Priya","Click ke baad paragraph mein ho: Hello Priya"]]);`, solution: `<button id="go">Greet</button>
<p id="out"></p>
<script>
  go.onclick = () => { out.textContent = 'Hello Priya'; };
</script>` } },
    { exercise: { task: { en: 'Each click on `plus` adds 5 to the number in `sum`. It starts at 0.', hi: '`plus` par har click `sum` ke number mein 5 jode. Shuru 0.' }, starter: `<p id="sum">0</p>
<button id="plus">+5</button>
<script>
  let total = 0;

</script>`, test: `return ck([["js:($('#plus').click(), $('#plus').click(), $('#plus').click(), $('#sum').textContent.trim() === '15')","After three clicks there should be 15.","Teen click ke baad 15 hona chahiye."]]);`, solution: `<p id="sum">0</p>
<button id="plus">+5</button>
<script>
  let total = 0;
  plus.onclick = () => {
    total += 5;
    sum.textContent = total;
  };
</script>` } },
    { exercise: { task: { en: 'A click on the button switches the class `dark` of the body on and off.', hi: 'Button par click body ki class `dark` on aur off kare.' }, starter: `<style> .dark { background: black; color: white; } </style>
<button id="mode">Dark mode</button>
<script>

</script>`, test: `return ck([["js:($('#mode').click(), document.body.classList.contains('dark'))","The first click should add the class dark.","Pehla click class dark jode."],["js:($('#mode').click(), !document.body.classList.contains('dark'))","The second click should take it away.","Doosra click use hataye."]]);`, solution: `<style> .dark { background: black; color: white; } </style>
<button id="mode">Dark mode</button>
<script>
  mode.onclick = () => document.body.classList.toggle('dark');
</script>` } },
    { exercise: { task: { en: 'Show how many characters are typed: `left` starts with 100 and goes down with every character in `msg`.', hi: 'Kitne akshar likhe dikhao: `left` 100 se shuru aur `msg` ke har akshar par kam ho.' }, starter: `<textarea id="msg"></textarea>
<p><span id="left">100</span> characters left</p>
<script>

</script>`, test: `return ck([["js:($('#msg').value = 'Hello', $('#msg').dispatchEvent(new Event('input')), $('#left').textContent.trim() === '95')","After typing Hello there should be 95.","Hello likhne par 95 hona chahiye."]]);`, solution: `<textarea id="msg"></textarea>
<p><span id="left">100</span> characters left</p>
<script>
  msg.oninput = () => { left.textContent = 100 - msg.value.length; };
</script>` } },
    { exercise: { task: { en: 'Colour the box: a click on `red`, `green` or `blue` gives `box` this background.', hi: 'Box rango: `red`, `green` ya `blue` par click `box` ko woh background de.' }, starter: `<div id="box" style="height: 80px; background: silver"></div>
<button onclick="">red</button>
<button onclick="">green</button>
<button onclick="">blue</button>`, test: `return ck([["js:['red', 'green', 'blue'].every((c) => { [...$$('button')].find((b) => b.textContent.trim() === c).click(); return $('#box').style.backgroundColor === c || $('#box').style.background === c; })","Every button should colour the box.","Har button box ko range."]]);`, solution: `<div id="box" style="height: 80px; background: silver"></div>
<button onclick="box.style.background = 'red'">red</button>
<button onclick="box.style.background = 'green'">green</button>
<button onclick="box.style.background = 'blue'">blue</button>` } },
    { exercise: { task: { en: 'Show the time: write the hour and minute into `clock` when the page opens (`new Date().toLocaleTimeString()`).', hi: 'Samay dikhao: page khulne par `clock` mein samay likho (`new Date().toLocaleTimeString()`).' }, starter: `<p>It is <b id="clock"></b></p>
<script>

</script>`, test: `return ck([["js:/\\\\d+:\\\\d\\\\d/.test($('#clock').textContent)","The clock should show a time.","Clock mein samay dikhna chahiye."]]);`, solution: `<p>It is <b id="clock"></b></p>
<script>
  clock.textContent = new Date().toLocaleTimeString();
</script>` } },
    { exercise: { task: { en: 'The script stands before the button, so it finds nothing. Move it to the right place.', hi: 'Script button se pehle hai, isliye kuch nahi milta. Sahi jagah le jao.' }, starter: `<script>
  document.querySelector('#hi').onclick = () => { document.querySelector('#hi').textContent = 'Thanks!'; };
</script>
<button id="hi">Click me</button>`, test: `return ck([["js:($('#hi').click(), $('#hi').textContent === 'Thanks!')","After a click the button should say Thanks!","Click ke baad button par Thanks! ho."]]);`, solution: `<button id="hi">Click me</button>
<script>
  document.querySelector('#hi').onclick = () => { document.querySelector('#hi').textContent = 'Thanks!'; };
</script>` } },
  ],
};
