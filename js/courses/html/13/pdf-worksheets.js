export default {
  id: 'pdf-worksheets',
  title: { en: 'Worksheets that make themselves', hi: 'Worksheets jo khud banti hain' },
  blocks: [
    { en: 'Parents and teachers print worksheets every day: sums, tables, handwriting, word search. A page with a little chance (`Math.random()`) makes a new sheet on every click, with the solutions on the back.', hi: 'Maa-baap aur teacher roz worksheet print karte hain: jod, pahade, likhai, word search. Thode se chance (`Math.random()`) wala page har click par nayi sheet banata hai, peeche answers ke saath.' },
    { title: { en: 'Sums with solutions', hi: 'Jod, answers ke saath' }, code: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 18pt/1 "Trebuchet MS", sans-serif; }
  .sums { display: grid; grid-template-columns: repeat(3, 1fr); gap: 11mm 6mm; padding: 0; list-style: none; }
  .answers { break-before: page; }
  @media screen { body { zoom: 0.5; } }
  @media print { button { display: none; } }
</style>
<button onclick="make()">New sheet</button> <button onclick="print()">Save as PDF</button>
<h1>Adding up to 100</h1>
<ul class="sums" id="sheet"></ul>
<section class="answers"><h2>Answers</h2><ul class="sums" id="keys"></ul></section>
<script>
  const pick = (from, to) => from + Math.floor(Math.random() * (to - from + 1));
  function make() {
    const sums = Array.from({ length: 24 }, () => {
      const a = pick(10, 89), b = pick(2, 99 - a);
      return [a, b];
    });
    sheet.innerHTML = sums.map(([a, b]) => \`<li>\${a} + \${b} = ____</li>\`).join('');
    keys.innerHTML = sums.map(([a, b]) => \`<li>\${a} + \${b} = <b>\${a + b}</b></li>\`).join('');
  }
  make();
</script>` },
    { how: { en: `1. \`Math.random()\` gives a number from 0 up to nearly 1. \`pick(from, to)\` stretches it to whole numbers from \`from\` to \`to\`.
2. \`b\` is at most \`99 - a\`, so no sum is bigger than 99.
3. The sums are made once and written twice: without the answer and, on the next page, with it.`, hi: `1. \`Math.random()\` 0 se lagbhag 1 tak number deta hai. \`pick(from, to)\` use \`from\` se \`to\` tak poore number banata hai.
2. \`b\` zyada se zyada \`99 - a\`, isliye koi jod 99 se bada nahi.
3. Jod ek baar bante hain aur do baar likhe jaate hain: bina answer, aur agle page par answer ke saath.` } },
    { title: { en: 'Handwriting lines with dotted letters', hi: 'Dotted akshar wali likhai' }, code: `<style>
  @page { size: A4; margin: 15mm; }
  .row { height: 24mm; margin-bottom: 8mm; display: flex; align-items: center; gap: 8mm; font: 54pt/1 "Comic Sans MS", "Trebuchet MS", sans-serif; color: transparent; -webkit-text-stroke: 0.3mm #8aa0b5; background: linear-gradient(#d33 0 0.3mm, transparent 0) 0 0, linear-gradient(#9bb7d4 0 0.3mm, transparent 0) 0 8mm, linear-gradient(#9bb7d4 0 0.3mm, transparent 0) 0 16mm, linear-gradient(#d33 0 0.3mm, transparent 0) 0 23.7mm; background-size: 100% 24mm; print-color-adjust: exact; }
  @media screen { #rows { zoom: 0.5; } }
  @media print { input { display: none; } }
</style>
<input id="word" value="Asha" aria-label="Word">
<div id="rows"></div>
<script>
  function draw() { rows.innerHTML = Array.from({ length: 6 }, () => \`<div class="row"><span>\${word.value}</span><span>\${word.value}</span></div>\`).join(''); }
  word.oninput = draw;
  draw();
</script>` },
    { how: { en: `1. Four gradients, each only 0.3mm thin, are the four lines of a school notebook. Their places are 0, 8, 16 and 23.7mm.
2. The letters are transparent with a grey edge, so a child can write over them.`, hi: `1. Chaar gradient, har ek sirf 0.3mm patla, school copy ki chaar lines hain. Jagah: 0, 8, 16, 23.7mm.
2. Akshar transparent hain grey kinaare ke saath, taaki bachcha upar se likh sake.` } },
    { exercise: { task: { en: '`pick(from, to)` gives a random whole number, both ends included.', hi: '`pick(from, to)` random poora number de, dono kinaare shaamil.' }, starter: `<p>Dice</p>
<script>
  function pick(from, to) {

  }
</script>`, test: 'return ck([["js:Array.from({ length: 500 }, () => pick(1, 6)).every((n) => Number.isInteger(n) && n >= 1 && n \\u003c= 6)","Every number must be a whole one from 1 to 6.","Har number 1 se 6 ka poora number ho."],["js:new Set(Array.from({ length: 500 }, () => pick(1, 6))).size === 6","All six numbers should appear, also 1 and 6.","Chhahon number aane chahiye, 1 aur 6 bhi."],["js:pick(4, 4) === 4","pick(4, 4) is always 4.","pick(4, 4) hamesha 4."]]);', solution: `<p>Dice</p>
<script>
  function pick(from, to) {
    return from + Math.floor(Math.random() * (to - from + 1));
  }
</script>` } },
    { exercise: { task: { en: '**Times tables.** Fill `#t` with the table of `n`: ten `li` like `7 × 3 = 21`, for `n` = 7. Write it as a function `table(n)` that gives the ten texts as a list.', hi: '**Pahada.** `#t` mein `n` ka pahada: das `li` jaise `7 × 3 = 21`, `n` = 7. Function `table(n)` likho jo das text ki list de.' }, starter: `<ul id="t"></ul>
<script>

</script>`, test: `return ck([["js:table(12)[11 - 1 - 1] === '12 × 10 = 120'","table(12)[9] should be 12 × 10 = 120","table(12)[9] ye ho: 12 × 10 = 120"],["js:$$('#t li').length === 10 && $$('#t li')[2].textContent.trim() === '7 × 3 = 21'","The list should show the table of 7.","List mein 7 ka pahada ho."]]);`, solution: `<ul id="t"></ul>
<script>
  function table(n) {
    return Array.from({ length: 10 }, (_, i) => \`\${n} × \${i + 1} = \${n * (i + 1)}\`);
  }
  t.innerHTML = table(7).map((x) => \`<li>\${x}</li>\`).join('');
</script>` } },
    { exercise: { task: { en: '**Subtraction without minus.** `task()` gives two numbers `[a, b]` from 1 to 20 where `a` is never smaller than `b`.', hi: '**Bina minus ka ghatav.** `task()` 1 se 20 ke do number `[a, b]` de, `a` kabhi `b` se chhota nahi.' }, starter: `<p>For class 1</p>
<script>
  function task() {

  }
</script>`, test: 'return ck([["js:Array.from({ length: 400 }, task).every(([a, b]) => a >= b && b >= 1 && a \\u003c= 20 && Number.isInteger(a) && Number.isInteger(b))","a must be at least as big as b, both from 1 to 20.","a kam se kam b jitna, dono 1 se 20."],["js:new Set(Array.from({ length: 50 }, () => task().join())).size > 5","The tasks should be different.","Tasks alag-alag ho."]]);', solution: `<p>For class 1</p>
<script>
  function task() {
    const x = 1 + Math.floor(Math.random() * 20), y = 1 + Math.floor(Math.random() * 20);
    return [Math.max(x, y), Math.min(x, y)];
  }
</script>` } },
    { exercise: { task: { en: `**Word search.** \`hide(word, row)\` puts the word into a line of ten letters at the place \`row\` and fills the rest with \`x\`: \`hide('CAT', 2)\` gives \`xxCATxxxxx\`.`, hi: `**Word search.** \`hide(word, row)\` shabd ko das akshar ki line mein jagah \`row\` par rakhe, baaki \`x\`: \`hide('CAT', 2)\` de \`xxCATxxxxx\`.` }, starter: `<p>Find the cat</p>
<script>
  function hide(word, row) {

  }
</script>`, test: `return ck([["js:hide('CAT', 2) === 'xxCATxxxxx'","hide('CAT', 2) should be xxCATxxxxx","hide('CAT', 2) ye ho: xxCATxxxxx"],["js:hide('ELEPHANT', 0) === 'ELEPHANTxx' && hide('DOG', 7) === 'xxxxxxxDOG'","It should work at the beginning and at the end too.","Shuru aur ant mein bhi chale."]]);`, solution: `<p>Find the cat</p>
<script>
  function hide(word, row) {
    return ('x'.repeat(row) + word).padEnd(10, 'x');
  }
</script>` } },
    { exercise: { task: { en: '**The answers upside down.** `.key` is turned by 180 degrees, is 8pt small and grey (`#777`).', hi: '**Answers ulte.** `.key` 180 degree ghuma, 8pt chhota, grey (`#777`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .key { transform: rotate(180deg); font-size: 8pt; color: #777; }\\n\\u003c/style>\\n\\u003cp class=\\"key\\">1: 42, 2: 17, 3: 90\\u003c/p>");', solution: `<style>
  .key { transform: rotate(180deg); font-size: 8pt; color: #777; }
</style>
<p class="key">1: 42, 2: 17, 3: 90</p>` } },
    { exercise: { task: { en: '**Clock faces.** `hands(h, m)` gives the angles of the two hands in degrees as `[hour, minute]`: the minute hand moves 6 degrees a minute, the hour hand 30 degrees an hour and half a degree a minute. `hands(3, 30)` is `[105, 180]`.', hi: '**Ghadi.** `hands(h, m)` dono suiyon ke angle degree mein de, `[ghanta, minute]`: minute wali har minute 6 degree, ghante wali har ghante 30 degree aur har minute aadha degree. `hands(3, 30)` hai `[105, 180]`.' }, starter: `<p>What time is it?</p>
<script>
  function hands(h, m) {

  }
</script>`, test: `return ck([["js:hands(3, 30).join() === '105,180'","hands(3, 30) should be [105, 180]","hands(3, 30) ye ho: [105, 180]"],["js:hands(12, 0).join() === '0,0' && hands(6, 15).join() === '187.5,90'","hands(12, 0) is [0, 0], hands(6, 15) is [187.5, 90].","hands(12, 0) hai [0, 0], hands(6, 15) hai [187.5, 90]."]]);`, solution: `<p>What time is it?</p>
<script>
  function hands(h, m) {
    return [(h % 12) * 30 + m / 2, m * 6];
  }
</script>` } },
  ],
};
