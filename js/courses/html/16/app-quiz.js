export default {
  id: 'app-quiz',
  title: { en: 'App: a quiz from a list of questions', hi: 'App: sawaalon ki list se quiz' },
  blocks: [
    { en: 'Write the questions once as data, and one small machine makes the quiz: buttons, points, progress, result. Change only the list, and you have a quiz about cricket, chemistry or your family.', hi: 'Sawaal ek baar data mein likho, aur ek chhoti machine quiz banati hai: button, points, progress, nateeja. Sirf list badlo, aur cricket, chemistry ya apne parivaar ka quiz taiyaar.' },
    { title: { en: 'The machine', hi: 'Machine' }, code: `<style>
  body { margin: 0; min-height: 440px; display: grid; place-items: center; font-family: system-ui, sans-serif; background: #17132b; color: white; }
  main { width: min(92%, 440px); }
  progress { width: 100%; accent-color: #ffcf5c; }
  button { display: block; width: 100%; margin-top: 10px; padding: 16px; border: 0; border-radius: 14px; background: #2b2548; color: white; font: inherit; text-align: left; }
  button.right { background: #1f8f5f; }
  button.wrong { background: #b3392f; }
</style>
<main id="quiz"></main>
<script>
  const questions = [
    { ask: 'Which tag makes the biggest heading?', answers: ['h1', 'h6', 'head'], right: 0 },
    { ask: 'What does alt hold?', answers: ['A link', 'The text for a picture', 'A colour'], right: 1 },
    { ask: 'How many children does flex: 1 need?', answers: ['Two', 'Three', 'Any number'], right: 2 },
  ];
  let at = 0, points = 0;
  function draw() {
    const q = questions[at];
    if (!q) {
      quiz.innerHTML = \`<h1>\${points} of \${questions.length}</h1><p>\${points === questions.length ? 'Perfect!' : 'Once more?'}</p><button>Again</button>\`;
      quiz.querySelector('button').onclick = () => { at = 0; points = 0; draw(); };
      return;
    }
    quiz.innerHTML = \`<progress value="\${at}" max="\${questions.length}"></progress><h2>\${q.ask}</h2>\` + q.answers.map((a) => \`<button>\${a}</button>\`).join('');
    const buttons = [...quiz.querySelectorAll('button')];
    buttons.forEach((b, i) => {
      b.onclick = () => {
        buttons.forEach((x) => { x.disabled = true; });
        buttons[q.right].className = 'right';
        if (i === q.right) points++; else b.className = 'wrong';
        setTimeout(() => { at++; draw(); }, 900);
      };
    });
  }
  draw();
</script>` },
    { how: { en: `1. \`questions\` is pure data: the question, the answers, the number of the right one (from 0).
2. \`at\` is the place in the list. When there is no question left, the result is shown.
3. After a click all buttons are locked, so nobody can answer twice. The right one turns green in any case: people learn from it.`, hi: `1. \`questions\` sirf data hai: sawaal, jawab, sahi wale ka number (0 se).
2. \`at\` list mein jagah hai. Sawaal khatam to nateeja.
3. Click ke baad saare button band, taaki koi do baar jawab na de. Sahi wala har haal mein hara hota hai: log usi se seekhte hain.` } },
    { exercise: { task: { en: '`score(questions, given)` counts the right answers. `given` is the list of the chosen numbers.', hi: '`score(questions, given)` sahi jawab gine. `given` chune hue number ki list.' }, starter: `<p>Points</p>
<script>
  function score(questions, given) {

  }
</script>`, test: 'return ck([["js:score([{ right: 0 }, { right: 2 }, { right: 1 }], [0, 2, 0]) === 2 && score([{ right: 1 }], []) === 0","Two of three are right in the example.","Example mein teen mein se do sahi."]]);', solution: `<p>Points</p>
<script>
  function score(questions, given) {
    return questions.filter((q, i) => q.right === given[i]).length;
  }
</script>` } },
    { exercise: { task: { en: '`grade(points, max)`: 90 % and more `A`, 75 % and more `B`, 50 % and more `C`, below that `D`.', hi: '`grade(points, max)`: 90 % ya zyada `A`, 75 % `B`, 50 % `C`, usse kam `D`.' }, starter: `<p>Marks</p>
<script>
  function grade(points, max) {

  }
</script>`, test: `return ck([["js:grade(9, 10) === 'A' && grade(15, 20) === 'B' && grade(1, 2) === 'C' && grade(49, 100) === 'D'","9/10 is A, 15/20 is B, 1/2 is C, 49/100 is D.","9/10 A, 15/20 B, 1/2 C, 49/100 D."]]);`, solution: `<p>Marks</p>
<script>
  function grade(points, max) {
    const p = points / max * 100;
    return p >= 90 ? 'A' : p >= 75 ? 'B' : p >= 50 ? 'C' : 'D';
  }
</script>` } },
  ],
};
