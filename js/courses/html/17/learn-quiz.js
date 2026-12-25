export default {
  id: 'learn-quiz',
  title: { en: 'The exam quiz: timer, minus marks, review', hi: 'Exam quiz: timer, minus marks, review' },
  blocks: [
    { en: 'Exams for banks, railways and universities work with minus marks: right gives points, wrong takes some away, left out costs nothing. The quiz needs a clock, a way to skip, and at the end a review that shows every question with the right answer. The review is where people learn most.', hi: 'Bank, railway aur university ke exams mein minus marks hote hain: sahi par number, galat par kat-te hain, chhoda to kuch nahi. Quiz ko ghadi chahiye, chhodne ka tarika, aur ant mein review jo har sawaal sahi jawab ke saath dikhaye. Log review se sabse zyada seekhte hain.' },
    { title: { en: 'A quiz with everything', hi: 'Sab kuch wala quiz' }, code: `<style>
  body { margin: 0; padding: 20px; background: #fbf7ef; color: #2a2521; font: 17px/1.6 Lora, Georgia, serif; }
  #quiz { max-width: 560px; margin: auto; padding: 24px; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 20px; }
  .top { display: flex; justify-content: space-between; font: 600 14px Poppins, system-ui, sans-serif; color: #a3472f; }
  .line { height: 6px; border-radius: 3px; background: #efe5d2; margin: 10px 0 20px; overflow: hidden; }
  .line i { display: block; height: 100%; background: #1f5e5b; transition: width 0.4s; }
  #quiz button { font: inherit; }
  .answer { display: block; width: 100%; text-align: left; margin-top: 10px; padding: 14px 18px; border: 1px solid #dfd3bd; border-radius: 12px; background: white; }
  .answer.chosen { background: #2a2521; color: white; }
  .next { margin-top: 18px; padding: 12px 26px; border: 0; border-radius: 99px; background: #a3472f; color: white; }
  .good { color: #1f5e5b; } .bad { color: #b3372f; }
</style>
<div id="quiz"></div>
<script>
  const questions = [
    { ask: 'Closest in meaning to FRUGAL', answers: ['lavish', 'thrifty', 'noisy', 'brave'], right: 1 },
    { ask: 'Opposite of BRISK', answers: ['quick', 'fresh', 'slow', 'sharp'], right: 2 },
    { ask: 'One word for "a person new to a job"', answers: ['veteran', 'novice', 'zealot', 'miser'], right: 1 },
  ];
  const RIGHT = 2, WRONG = -0.5;
  let at = 0, given = [], end = Date.now() + 90 * 1000, timer;
  const clock = (s) => \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
  function show() {
    const q = questions[at];
    quiz.innerHTML = \`<div class="top"><span>Question \${at + 1} of \${questions.length}</span><span id="time"></span></div>
      <div class="line"><i style="width: \${at / questions.length * 100}%"></i></div><h2>\${q.ask}</h2>
      \${q.answers.map((a, i) => \`<button class="answer \${given[at] === i ? 'chosen' : ''}" data-i="\${i}">\${a}</button>\`).join('')}
      <button class="next">\${given[at] === undefined ? 'Skip' : 'Next'}</button>\`;
    tick();
  }
  function tick() {
    const left = Math.max(0, Math.round((end - Date.now()) / 1000));
    if (document.getElementById('time')) time.textContent = clock(left);
    if (left === 0) finish();
  }
  quiz.onclick = (e) => {
    if (e.target.dataset.i) { given[at] = Number(e.target.dataset.i); show(); }
    else if (e.target.className === 'next') { at++; at < questions.length ? show() : finish(); }
  };
  function finish() {
    clearInterval(timer);
    const marks = questions.reduce((n, q, i) => n + (given[i] === undefined ? 0 : given[i] === q.right ? RIGHT : WRONG), 0);
    quiz.innerHTML = \`<h2>\${marks} of \${questions.length * RIGHT} points</h2>\` + questions.map((q, i) => \`<p><b>\${q.ask}</b><br>
      <span class="\${given[i] === q.right ? 'good' : 'bad'}">\${given[i] === undefined ? 'left out' : 'you: ' + q.answers[given[i]]}</span>
      \${given[i] === q.right ? '' : \`, <span class="good">right: \${q.answers[q.right]}</span>\`}</p>\`).join('');
  }
  timer = setInterval(tick, 500);
  show();
</script>` },
    { how: { en: `1. \`given\` holds the chosen number for every question, \`undefined\` for left out. So nobody has to go in one direction only.
2. \`end\` is a moment, not a counter: switching to another app does not stop the time.
3. The marks: 0 for left out, 2 for right, -0.5 for wrong. Two constants on top, easy to change.
4. At the end each question is shown with the own and the right answer.`, hi: `1. \`given\` har sawaal ka chuna number rakhta hai, chhoda to \`undefined\`.
2. \`end\` ek pal hai, counter nahi: doosre app mein jaane se samay nahi rukta.
3. Marks: chhoda 0, sahi 2, galat -0.5. Upar do constants, badalna aasaan.
4. Ant mein har sawaal apne aur sahi jawab ke saath.` } },
    { exercise: { task: { en: '`marks(questions, given)`: right +2, wrong -0.5, left out (`undefined`) 0.', hi: '`marks(questions, given)`: sahi +2, galat -0.5, chhoda (`undefined`) 0.' }, starter: `<p>Result</p>
<script>
  function marks(questions, given) {

  }
</script>`, test: 'return ck([["js:marks([{ right: 0 }, { right: 1 }, { right: 2 }, { right: 0 }], [0, 3, undefined, 0]) === 3.5","Two right, one wrong, one left out give 3.5.","Do sahi, ek galat, ek chhoda: 3.5."],["js:marks([{ right: 0 }], []) === 0 && marks([{ right: 0 }], [2]) === -0.5","Left out is 0, one wrong is -0.5.","Chhoda 0, ek galat -0.5."]]);', solution: `<p>Result</p>
<script>
  function marks(questions, given) {
    let sum = 0;
    questions.forEach((q, i) => {
      if (given[i] === undefined) return;
      sum += given[i] === q.right ? 2 : -0.5;
    });
    return sum;
  }
</script>` } },
    { exercise: { task: { en: '`summary(questions, given)` gives `{ right, wrong, empty }`, the three numbers.', hi: '`summary(questions, given)` de `{ right, wrong, empty }`, teen number.' }, starter: `<p>Three numbers</p>
<script>
  function summary(questions, given) {

  }
</script>`, test: `return ck([["js:JSON.stringify(summary([{ right: 0 }, { right: 1 }, { right: 2 }], [0, 3])) === '{\\"right\\":1,\\"wrong\\":1,\\"empty\\":1}'","One right, one wrong, one empty.","Ek sahi, ek galat, ek khaali."]]);`, solution: `<p>Three numbers</p>
<script>
  function summary(questions, given) {
    const out = { right: 0, wrong: 0, empty: 0 };
    questions.forEach((q, i) => {
      if (given[i] === undefined) out.empty++;
      else if (given[i] === q.right) out.right++;
      else out.wrong++;
    });
    return out;
  }
</script>` } },
    { exercise: { task: { en: 'Mix the answers, but keep the right one right: `mix(q)` gives a new question with the answers in another order and the new number of the right one.', hi: 'Jawab milao, par sahi wala sahi rahe: `mix(q)` naya sawaal de, jawab doosre kram mein, aur sahi wale ka naya number.' }, starter: `<p>Shuffle</p>
<script>
  function mix(q) {

  }
</script>`, test: `return ck([["js:Array.from({ length: 40 }, () => mix({ ask: 'x', answers: ['a', 'b', 'c', 'd'], right: 2 })).every((m) => m.ask === 'x' && m.answers[m.right] === 'c' && [...m.answers].sort().join('') === 'abcd')","answers[right] must still be the same answer.","answers[right] wahi jawab rahe."],["js:new Set(Array.from({ length: 40 }, () => mix({ ask: 'x', answers: ['a', 'b', 'c', 'd'], right: 2 }).answers.join())).size > 4","The order should change.","Kram badalna chahiye."]]);`, solution: `<p>Shuffle</p>
<script>
  function mix(q) {
    const answers = q.answers.map((a) => [Math.random(), a]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    return { ask: q.ask, answers, right: answers.indexOf(q.answers[q.right]) };
  }
</script>` } },
  ],
};
