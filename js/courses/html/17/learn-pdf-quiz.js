export default {
  id: 'learn-pdf-quiz',
  title: { en: 'The quiz page and the fill-in page', hi: 'Quiz page aur khaali jagah wala page' },
  blocks: [
    { en: 'The second page of the day: sixteen questions in two columns, answers with small circles a b c d, pills with the rules on top, and the answer key upside down at the foot, so nobody reads it by accident. Then a page with a word bank and sentences with gaps.', hi: 'Din ka doosra page: do columns mein solah sawaal, chhote golon a b c d ke saath jawab, upar niyam ke pills, aur neeche ulti answer key, taaki galti se koi na padh le. Phir word bank aur khaali jagah wale vaakya ka page.' },
    { title: { en: 'A quiz page from data', hi: 'Data se quiz page' }, code: `<style>
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; background: #fbf7ef; color: #2a2521; font: 10pt/1.5 Lora, Georgia, serif; padding: 4mm; }
  @media screen { body { zoom: 0.62; } }
  h1 { font-size: 18pt; font-variant: small-caps; margin: 0; display: flex; align-items: center; gap: 3mm; }
  h1 b { font: 700 9pt Poppins, sans-serif; padding: 1mm 2.5mm; border-radius: 1mm; background: #a3472f; color: white; }
  .pills { display: flex; gap: 2mm; margin: 3mm 0; font: 600 7.5pt Poppins, sans-serif; }
  .pills span { padding: 1mm 3mm; border-radius: 9mm; background: #f3eadb; }
  .pills span:last-child { margin-left: auto; background: none; border: 0.3mm solid #a3472f; color: #a3472f; }
  .two { columns: 2; column-gap: 10mm; }
  .q { break-inside: avoid; margin-bottom: 4mm; }
  .q ol { list-style: none; padding: 0; margin: 1mm 0 0; display: grid; grid-template-columns: 1fr 1fr; counter-reset: a; }
  .q li { counter-increment: a; display: flex; align-items: center; gap: 1.5mm; }
  .q li::before { content: counter(a, lower-alpha); width: 4mm; height: 4mm; border: 0.25mm solid #8d8069; border-radius: 50%; display: grid; place-items: center; font: 6.5pt Poppins, sans-serif; }
  .key { transform: rotate(180deg); font-size: 7.5pt; color: #7a6f63; text-align: center; border-bottom: 0.3mm dotted #b8a988; padding-bottom: 2mm; }
</style>
<h1><b>Q</b> Exam practice quiz</h1>
<div class="pills"><span id="n"></span><span>+2 for right</span><span>-0.5 for wrong</span><span>Time: 10 min</span><span>Score: ______</span></div>
<div class="two" id="qs"></div>
<p class="key" id="key"></p>
<script>
  const quiz = [
    { ask: 'Closest to FRUGAL', answers: ['lavish', 'thrifty', 'noisy', 'brave'], right: 1 },
    { ask: 'Opposite of BRISK', answers: ['quick', 'fresh', 'slow', 'sharp'], right: 2 },
    { ask: 'A person new to a job is a …', answers: ['veteran', 'novice', 'zealot', 'miser'], right: 1 },
    { ask: 'LUCID means …', answers: ['dark', 'heavy', 'clear', 'late'], right: 2 },
    { ask: 'Closest to ZEAL', answers: ['passion', 'boredom', 'fear', 'sleep'], right: 0 },
    { ask: 'Opposite of MEAGRE', answers: ['thin', 'plenty', 'poor', 'small'], right: 1 },
  ];
  n.textContent = \`\${quiz.length} questions\`;
  qs.innerHTML = quiz.map((q, i) => \`<div class="q"><b>\${i + 1}.</b> \${q.ask}<ol>\${q.answers.map((a) => \`<li>\${a}</li>\`).join('')}</ol></div>\`).join('');
  key.textContent = 'Answers: ' + quiz.map((q, i) => \`\${i + 1}-\${'abcd'[q.right]}\`).join(', ');
</script>` },
    { how: { en: `1. The circles are made by CSS: \`counter(a, lower-alpha)\` writes a, b, c, d, and the border makes the ring.
2. \`break-inside: avoid\` keeps a question and its answers together, also at the end of a column.
3. The key is calculated from the same data as the questions. So question and answer can never disagree.
4. \`rotate(180deg)\` turns the key upside down.`, hi: `1. Gole CSS banata hai: \`counter(a, lower-alpha)\` a, b, c, d likhta hai, border gola banata hai.
2. \`break-inside: avoid\` sawaal aur jawab ko saath rakhta hai, column ke ant mein bhi.
3. Key usi data se nikalti hai jisse sawaal. Isliye sawaal aur jawab kabhi alag nahi ho sakte.
4. \`rotate(180deg)\` key ko ulta kar deta hai.` } },
    { exercise: { task: { en: 'The circles: `li` in an `ol` with the class `abc` gets a letter in a ring. `.abc`: no bullets, `counter-reset: a`. `.abc li`: `counter-increment: a`. `.abc li::before`: `content: counter(a, lower-alpha)`, `inline-block`, 5mm wide, centred text, border `0.3mm solid black`, corners 50%.', hi: 'Gole: class `abc` ki `ol` ke `li` ko gole mein akshar. `.abc`: bullets nahi, `counter-reset: a`. `.abc li`: `counter-increment: a`. `.abc li::before`: `content: counter(a, lower-alpha)`, `inline-block`, 5mm chauda, text beech, border `0.3mm solid black`, kone 50%.' }, starter: '<ol class="abc"><li>quick</li><li>slow</li></ol>', test: 'return same("\\u003cstyle>\\n  .abc { list-style: none; counter-reset: a; }\\n  .abc li { counter-increment: a; }\\n  .abc li::before { content: counter(a, lower-alpha); display: inline-block; width: 5mm; text-align: center; border: 0.3mm solid black; border-radius: 50%; }\\n\\u003c/style>\\n\\u003col class=\\"abc\\">\\u003cli>quick\\u003c/li>\\u003cli>slow\\u003c/li>\\u003c/ol>");', solution: `<style>
  .abc { list-style: none; counter-reset: a; }
  .abc li { counter-increment: a; }
  .abc li::before { content: counter(a, lower-alpha); display: inline-block; width: 5mm; text-align: center; border: 0.3mm solid black; border-radius: 50%; }
</style>
<ol class="abc"><li>quick</li><li>slow</li></ol>` } },
    { exercise: { task: { en: '`key(quiz)` gives the line of answers: `1-b, 2-c`.', hi: '`key(quiz)` jawabon ki line de: `1-b, 2-c`.' }, starter: `<p>Upside down</p>
<script>
  function key(quiz) {

  }
</script>`, test: `return ck([["js:key([{ right: 1 }, { right: 2 }]) === '1-b, 2-c' && key([{ right: 3 }]) === '1-d'","right 1 is b, right 2 is c.","right 1 matlab b, right 2 matlab c."]]);`, solution: `<p>Upside down</p>
<script>
  function key(quiz) {
    return quiz.map((q, i) => \`\${i + 1}-\${'abcd'[q.right]}\`).join(', ');
  }
</script>` } },
    { exercise: { task: { en: `Gaps: \`gap(sentence, word)\` replaces the word in the sentence by ten underlines: \`gap('A brisk walk', 'brisk')\` gives \`A __________ walk\`.`, hi: `Khaali jagah: \`gap(sentence, word)\` vaakya mein shabd ki jagah das underline: \`gap('A brisk walk', 'brisk')\` de \`A __________ walk\`.` }, starter: `<p>Test yourself</p>
<script>
  function gap(sentence, word) {

  }
</script>`, test: `return ck([["js:gap('A brisk walk', 'brisk') === 'A __________ walk'","Ten underlines in place of the word.","Shabd ki jagah das underline."]]);`, solution: `<p>Test yourself</p>
<script>
  function gap(sentence, word) {
    return sentence.replace(word, '_'.repeat(10));
  }
</script>` } },
    { exercise: { task: { en: 'The word bank: a `div` with the class `bank` and three `span`: `brisk`, `lucid`, `zeal`. `.bank`: a flex box that wraps, gap 2mm, padding 3mm, background `#f3eadb`, corners 2mm. Its `span`: padding `1mm 3mm`, background `white`, border `0.2mm solid #cdbf9f`, corners 9mm. Printed exactly (on `.bank`).', hi: 'Word bank: class `bank` ka `div`, teen `span`: `brisk`, `lucid`, `zeal`. `.bank`: wrap hone wala flex box, gap 2mm, padding 3mm, background `#f3eadb`, kone 2mm. `span`: padding `1mm 3mm`, background `white`, border `0.2mm solid #cdbf9f`, kone 9mm. Rang print hon (`.bank` par).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .bank { display: flex; flex-wrap: wrap; gap: 2mm; padding: 3mm; background: #f3eadb; border-radius: 2mm; print-color-adjust: exact; }\\n  .bank span { padding: 1mm 3mm; background: white; border: 0.2mm solid #cdbf9f; border-radius: 9mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"bank\\">\\n  \\u003cspan>brisk\\u003c/span>\\n  \\u003cspan>lucid\\u003c/span>\\n  \\u003cspan>zeal\\u003c/span>\\n\\u003c/div>");', solution: `<style>
  .bank { display: flex; flex-wrap: wrap; gap: 2mm; padding: 3mm; background: #f3eadb; border-radius: 2mm; print-color-adjust: exact; }
  .bank span { padding: 1mm 3mm; background: white; border: 0.2mm solid #cdbf9f; border-radius: 9mm; }
</style>
<div class="bank">
  <span>brisk</span>
  <span>lucid</span>
  <span>zeal</span>
</div>` } },
  ],
};
