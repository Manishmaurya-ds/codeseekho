export default {
  id: 'js-pj-quiz-1',
  title: { en: 'Quiz apps: knowledge', hi: 'Quiz apps: knowledge' },
  blocks: [
    { h: { en: 'India quiz', hi: 'India quiz' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: Good, once more?`: all right `Great!`, at least half `Good, once more?`, otherwise `Learn a little and come back`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: Good, once more?`: sab sahi `Great!`, kam se kam aadhe `Good, once more?`, warna `Learn a little and come back`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>India quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Which city is called the Pink City?',
    answers: ['Jaipur', 'Agra', 'Surat'],
    right: 0,
  },
  {
    q: 'Which river flows through Varanasi?',
    answers: ['Godavari', 'Ganga', 'Narmada'],
    right: 1,
  },
  {
    q: 'In which state is Hampi?',
    answers: ['Odisha', 'Punjab', 'Karnataka'],
    right: 2,
  },
  {
    q: 'What is the national animal?',
    answers: ['Tiger', 'Lion', 'Elephant'],
    right: 0,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'Which city is called the Pink City?',
    answers: ['Jaipur', 'Agra', 'Surat'],
    right: 0,
  },
  {
    q: 'Which river flows through Varanasi?',
    answers: ['Godavari', 'Ganga', 'Narmada'],
    right: 1,
  },
  {
    q: 'In which state is Hampi?',
    answers: ['Odisha', 'Punjab', 'Karnataka'],
    right: 2,
  },
  {
    q: 'What is the national animal?',
    answers: ['Tiger', 'Lion', 'Elephant'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}`, test: 'return jsx({"do":[["x","[result([0,1,2,0]), result([0,2,2,1]), result([1,2,0,1])]"]]},["[\\"4 of 4: Great!\\", \\"2 of 4: Good, once more?\\", \\"0 of 4: Learn a little and come back\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#count` says `1 / 4`, the bar `#bar i` is as wide as the share of answered questions in percent (`0%` at the start), `#question` has the question, `#answers` one button per answer.', hi: '**Step 2.** `show()` likho: `#count` mein `1 / 4`, bar `#bar i` ki width jawab diye sawaalon ka percent (shuru `0%`), `#question` mein sawaal, `#answers` mein har answer ka button.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>India quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Which city is called the Pink City?',
    answers: ['Jaipur', 'Agra', 'Surat'],
    right: 0,
  },
  {
    q: 'Which river flows through Varanasi?',
    answers: ['Godavari', 'Ganga', 'Narmada'],
    right: 1,
  },
  {
    q: 'In which state is Hampi?',
    answers: ['Odisha', 'Punjab', 'Karnataka'],
    right: 2,
  },
  {
    q: 'What is the national animal?',
    answers: ['Tiger', 'Lion', 'Elephant'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

// Step 2: write here`, solution: `const questions = [
  {
    q: 'Which city is called the Pink City?',
    answers: ['Jaipur', 'Agra', 'Surat'],
    right: 0,
  },
  {
    q: 'Which river flows through Varanasi?',
    answers: ['Godavari', 'Ganga', 'Narmada'],
    right: 1,
  },
  {
    q: 'In which state is Hampi?',
    answers: ['Odisha', 'Punjab', 'Karnataka'],
    right: 2,
  },
  {
    q: 'What is the national animal?',
    answers: ['Tiger', 'Lion', 'Elephant'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"Which city is called the Pink City?\\", [\\"Jaipur\\", \\"Agra\\", \\"Surat\\"]]","[\\"3 / 4\\", \\"50%\\", \\"In which state is Hampi?\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>India quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Which city is called the Pink City?',
    answers: ['Jaipur', 'Agra', 'Surat'],
    right: 0,
  },
  {
    q: 'Which river flows through Varanasi?',
    answers: ['Godavari', 'Ganga', 'Narmada'],
    right: 1,
  },
  {
    q: 'In which state is Hampi?',
    answers: ['Odisha', 'Punjab', 'Karnataka'],
    right: 2,
  },
  {
    q: 'What is the national animal?',
    answers: ['Tiger', 'Lion', 'Elephant'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

// Step 3: write here`, solution: `const questions = [
  {
    q: 'Which city is called the Pink City?',
    answers: ['Jaipur', 'Agra', 'Surat'],
    right: 0,
  },
  {
    q: 'Which river flows through Varanasi?',
    answers: ['Godavari', 'Ganga', 'Narmada'],
    right: 1,
  },
  {
    q: 'In which state is Hampi?',
    answers: ['Odisha', 'Punjab', 'Karnataka'],
    right: 2,
  },
  {
    q: 'What is the national animal?',
    answers: ['Tiger', 'Lion', 'Elephant'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

const [play, end, again] = ['#play', '#result', '#again'].map((s) =>
  document.querySelector(s),
);
function finish(done) {
  play.hidden = done;
  end.hidden = !done;
  again.hidden = !done;
  if (!done) return;
  end.textContent = result(given);
  document.querySelector('#bar i').style.width = '100%';
}
document.querySelector('#answers').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  given.push([...event.currentTarget.children].indexOf(event.target));
  if (given.length === questions.length) finish(true);
  else show();
});
again.addEventListener('click', () => {
  given = [];
  finish(false);
  show();
});`, test: `return jsx({"do":[["click","#answers button:nth-child(1)"],["see","#question"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["see","#result"]]},["\\"Which river flows through Varanasi?\\"","[\\"4 of 4: Great!\\", true, \\"100%\\"]","[\\"Which city is called the Pink City?\\", false, true]","\\"2 of 4: Good, once more?\\""]);` } },
    { h: { en: 'Space quiz', hi: 'Space quiz' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: Not bad`: all right `Perfect round`, at least half `Not bad`, otherwise `Try again`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: Not bad`: sab sahi `Perfect round`, kam se kam aadhe `Not bad`, warna `Try again`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Space quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Which planet is the biggest?',
    answers: ['Saturn', 'Jupiter', 'Earth'],
    right: 1,
  },
  {
    q: 'How long does sunlight need to reach us?',
    answers: ['8 seconds', '8 hours', '8 minutes'],
    right: 2,
  },
  {
    q: 'Which planet has the famous rings?',
    answers: ['Saturn', 'Mars', 'Venus'],
    right: 0,
  },
  {
    q: 'What is the Sun?',
    answers: ['A planet', 'A star', 'A moon'],
    right: 1,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'Which planet is the biggest?',
    answers: ['Saturn', 'Jupiter', 'Earth'],
    right: 1,
  },
  {
    q: 'How long does sunlight need to reach us?',
    answers: ['8 seconds', '8 hours', '8 minutes'],
    right: 2,
  },
  {
    q: 'Which planet has the famous rings?',
    answers: ['Saturn', 'Mars', 'Venus'],
    right: 0,
  },
  {
    q: 'What is the Sun?',
    answers: ['A planet', 'A star', 'A moon'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}`, test: 'return jsx({"do":[["x","[result([1,2,0,1]), result([1,0,0,2]), result([2,0,1,2])]"]]},["[\\"4 of 4: Perfect round\\", \\"2 of 4: Not bad\\", \\"0 of 4: Try again\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#count` says `1 / 4`, the bar `#bar i` is as wide as the share of answered questions in percent (`0%` at the start), `#question` has the question, `#answers` one button per answer.', hi: '**Step 2.** `show()` likho: `#count` mein `1 / 4`, bar `#bar i` ki width jawab diye sawaalon ka percent (shuru `0%`), `#question` mein sawaal, `#answers` mein har answer ka button.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Space quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Which planet is the biggest?',
    answers: ['Saturn', 'Jupiter', 'Earth'],
    right: 1,
  },
  {
    q: 'How long does sunlight need to reach us?',
    answers: ['8 seconds', '8 hours', '8 minutes'],
    right: 2,
  },
  {
    q: 'Which planet has the famous rings?',
    answers: ['Saturn', 'Mars', 'Venus'],
    right: 0,
  },
  {
    q: 'What is the Sun?',
    answers: ['A planet', 'A star', 'A moon'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

// Step 2: write here`, solution: `const questions = [
  {
    q: 'Which planet is the biggest?',
    answers: ['Saturn', 'Jupiter', 'Earth'],
    right: 1,
  },
  {
    q: 'How long does sunlight need to reach us?',
    answers: ['8 seconds', '8 hours', '8 minutes'],
    right: 2,
  },
  {
    q: 'Which planet has the famous rings?',
    answers: ['Saturn', 'Mars', 'Venus'],
    right: 0,
  },
  {
    q: 'What is the Sun?',
    answers: ['A planet', 'A star', 'A moon'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"Which planet is the biggest?\\", [\\"Saturn\\", \\"Jupiter\\", \\"Earth\\"]]","[\\"3 / 4\\", \\"50%\\", \\"Which planet has the famous rings?\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Space quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Which planet is the biggest?',
    answers: ['Saturn', 'Jupiter', 'Earth'],
    right: 1,
  },
  {
    q: 'How long does sunlight need to reach us?',
    answers: ['8 seconds', '8 hours', '8 minutes'],
    right: 2,
  },
  {
    q: 'Which planet has the famous rings?',
    answers: ['Saturn', 'Mars', 'Venus'],
    right: 0,
  },
  {
    q: 'What is the Sun?',
    answers: ['A planet', 'A star', 'A moon'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

// Step 3: write here`, solution: `const questions = [
  {
    q: 'Which planet is the biggest?',
    answers: ['Saturn', 'Jupiter', 'Earth'],
    right: 1,
  },
  {
    q: 'How long does sunlight need to reach us?',
    answers: ['8 seconds', '8 hours', '8 minutes'],
    right: 2,
  },
  {
    q: 'Which planet has the famous rings?',
    answers: ['Saturn', 'Mars', 'Venus'],
    right: 0,
  },
  {
    q: 'What is the Sun?',
    answers: ['A planet', 'A star', 'A moon'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

const [play, end, again] = ['#play', '#result', '#again'].map((s) =>
  document.querySelector(s),
);
function finish(done) {
  play.hidden = done;
  end.hidden = !done;
  again.hidden = !done;
  if (!done) return;
  end.textContent = result(given);
  document.querySelector('#bar i').style.width = '100%';
}
document.querySelector('#answers').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  given.push([...event.currentTarget.children].indexOf(event.target));
  if (given.length === questions.length) finish(true);
  else show();
});
again.addEventListener('click', () => {
  given = [];
  finish(false);
  show();
});`, test: `return jsx({"do":[["click","#answers button:nth-child(2)"],["see","#question"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["see","#result"]]},["\\"How long does sunlight need to reach us?\\"","[\\"4 of 4: Perfect round\\", true, \\"100%\\"]","[\\"Which planet is the biggest?\\", false, true]","\\"2 of 4: Not bad\\""]);` } },
    { h: { en: 'HTML quiz', hi: 'HTML quiz' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: You know a lot`: all right `You are an expert`, at least half `You know a lot`, otherwise `Now you know more`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: You know a lot`: sab sahi `You are an expert`, kam se kam aadhe `You know a lot`, warna `Now you know more`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>HTML quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Which tag makes a link?',
    answers: ['<link>', '<href>', '<a>'],
    right: 2,
  },
  {
    q: 'Which one is for the most important heading?',
    answers: ['<h1>', '<h6>', '<head>'],
    right: 0,
  },
  {
    q: 'Where does alt belong?',
    answers: ['To a table', 'To an image', 'To a form'],
    right: 1,
  },
  {
    q: 'Which input checks an address?',
    answers: ['type=mail', 'type=at', 'type=email'],
    right: 2,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'Which tag makes a link?',
    answers: ['<link>', '<href>', '<a>'],
    right: 2,
  },
  {
    q: 'Which one is for the most important heading?',
    answers: ['<h1>', '<h6>', '<head>'],
    right: 0,
  },
  {
    q: 'Where does alt belong?',
    answers: ['To a table', 'To an image', 'To a form'],
    right: 1,
  },
  {
    q: 'Which input checks an address?',
    answers: ['type=mail', 'type=at', 'type=email'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}`, test: 'return jsx({"do":[["x","[result([2,0,1,2]), result([2,1,1,0]), result([0,1,2,0])]"]]},["[\\"4 of 4: You are an expert\\", \\"2 of 4: You know a lot\\", \\"0 of 4: Now you know more\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#count` says `1 / 4`, the bar `#bar i` is as wide as the share of answered questions in percent (`0%` at the start), `#question` has the question, `#answers` one button per answer.', hi: '**Step 2.** `show()` likho: `#count` mein `1 / 4`, bar `#bar i` ki width jawab diye sawaalon ka percent (shuru `0%`), `#question` mein sawaal, `#answers` mein har answer ka button.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>HTML quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Which tag makes a link?',
    answers: ['<link>', '<href>', '<a>'],
    right: 2,
  },
  {
    q: 'Which one is for the most important heading?',
    answers: ['<h1>', '<h6>', '<head>'],
    right: 0,
  },
  {
    q: 'Where does alt belong?',
    answers: ['To a table', 'To an image', 'To a form'],
    right: 1,
  },
  {
    q: 'Which input checks an address?',
    answers: ['type=mail', 'type=at', 'type=email'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}

// Step 2: write here`, solution: `const questions = [
  {
    q: 'Which tag makes a link?',
    answers: ['<link>', '<href>', '<a>'],
    right: 2,
  },
  {
    q: 'Which one is for the most important heading?',
    answers: ['<h1>', '<h6>', '<head>'],
    right: 0,
  },
  {
    q: 'Where does alt belong?',
    answers: ['To a table', 'To an image', 'To a form'],
    right: 1,
  },
  {
    q: 'Which input checks an address?',
    answers: ['type=mail', 'type=at', 'type=email'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"Which tag makes a link?\\", [\\"<link>\\", \\"<href>\\", \\"<a>\\"]]","[\\"3 / 4\\", \\"50%\\", \\"Where does alt belong?\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>HTML quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Which tag makes a link?',
    answers: ['<link>', '<href>', '<a>'],
    right: 2,
  },
  {
    q: 'Which one is for the most important heading?',
    answers: ['<h1>', '<h6>', '<head>'],
    right: 0,
  },
  {
    q: 'Where does alt belong?',
    answers: ['To a table', 'To an image', 'To a form'],
    right: 1,
  },
  {
    q: 'Which input checks an address?',
    answers: ['type=mail', 'type=at', 'type=email'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

// Step 3: write here`, solution: `const questions = [
  {
    q: 'Which tag makes a link?',
    answers: ['<link>', '<href>', '<a>'],
    right: 2,
  },
  {
    q: 'Which one is for the most important heading?',
    answers: ['<h1>', '<h6>', '<head>'],
    right: 0,
  },
  {
    q: 'Where does alt belong?',
    answers: ['To a table', 'To an image', 'To a form'],
    right: 1,
  },
  {
    q: 'Which input checks an address?',
    answers: ['type=mail', 'type=at', 'type=email'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

const [play, end, again] = ['#play', '#result', '#again'].map((s) =>
  document.querySelector(s),
);
function finish(done) {
  play.hidden = done;
  end.hidden = !done;
  again.hidden = !done;
  if (!done) return;
  end.textContent = result(given);
  document.querySelector('#bar i').style.width = '100%';
}
document.querySelector('#answers').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  given.push([...event.currentTarget.children].indexOf(event.target));
  if (given.length === questions.length) finish(true);
  else show();
});
again.addEventListener('click', () => {
  given = [];
  finish(false);
  show();
});`, test: `return jsx({"do":[["click","#answers button:nth-child(3)"],["see","#question"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["see","#result"]]},["\\"Which one is for the most important heading?\\"","[\\"4 of 4: You are an expert\\", true, \\"100%\\"]","[\\"Which tag makes a link?\\", false, true]","\\"2 of 4: You know a lot\\""]);` } },
    { h: { en: 'CSS quiz', hi: 'CSS quiz' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: Good, once more?`: all right `Great!`, at least half `Good, once more?`, otherwise `Learn a little and come back`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: Good, once more?`: sab sahi `Great!`, kam se kam aadhe `Good, once more?`, warna `Learn a little and come back`.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>CSS quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'What puts space inside of a box?',
    answers: ['padding', 'margin', 'gap'],
    right: 0,
  },
  {
    q: 'Which unit belongs to the root font size?',
    answers: ['em', 'rem', 'vw'],
    right: 1,
  },
  {
    q: 'What does display: grid do?',
    answers: ['Hides it', 'Makes it round', 'Rows and columns'],
    right: 2,
  },
  {
    q: 'Which one is the strongest?',
    answers: ['#id', '.class', 'p'],
    right: 0,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'What puts space inside of a box?',
    answers: ['padding', 'margin', 'gap'],
    right: 0,
  },
  {
    q: 'Which unit belongs to the root font size?',
    answers: ['em', 'rem', 'vw'],
    right: 1,
  },
  {
    q: 'What does display: grid do?',
    answers: ['Hides it', 'Makes it round', 'Rows and columns'],
    right: 2,
  },
  {
    q: 'Which one is the strongest?',
    answers: ['#id', '.class', 'p'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}`, test: 'return jsx({"do":[["x","[result([0,1,2,0]), result([0,2,2,1]), result([1,2,0,1])]"]]},["[\\"4 of 4: Great!\\", \\"2 of 4: Good, once more?\\", \\"0 of 4: Learn a little and come back\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#count` says `1 / 4`, the bar `#bar i` is as wide as the share of answered questions in percent (`0%` at the start), `#question` has the question, `#answers` one button per answer.', hi: '**Step 2.** `show()` likho: `#count` mein `1 / 4`, bar `#bar i` ki width jawab diye sawaalon ka percent (shuru `0%`), `#question` mein sawaal, `#answers` mein har answer ka button.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>CSS quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'What puts space inside of a box?',
    answers: ['padding', 'margin', 'gap'],
    right: 0,
  },
  {
    q: 'Which unit belongs to the root font size?',
    answers: ['em', 'rem', 'vw'],
    right: 1,
  },
  {
    q: 'What does display: grid do?',
    answers: ['Hides it', 'Makes it round', 'Rows and columns'],
    right: 2,
  },
  {
    q: 'Which one is the strongest?',
    answers: ['#id', '.class', 'p'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

// Step 2: write here`, solution: `const questions = [
  {
    q: 'What puts space inside of a box?',
    answers: ['padding', 'margin', 'gap'],
    right: 0,
  },
  {
    q: 'Which unit belongs to the root font size?',
    answers: ['em', 'rem', 'vw'],
    right: 1,
  },
  {
    q: 'What does display: grid do?',
    answers: ['Hides it', 'Makes it round', 'Rows and columns'],
    right: 2,
  },
  {
    q: 'Which one is the strongest?',
    answers: ['#id', '.class', 'p'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"What puts space inside of a box?\\", [\\"padding\\", \\"margin\\", \\"gap\\"]]","[\\"3 / 4\\", \\"50%\\", \\"What does display: grid do?\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>CSS quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'What puts space inside of a box?',
    answers: ['padding', 'margin', 'gap'],
    right: 0,
  },
  {
    q: 'Which unit belongs to the root font size?',
    answers: ['em', 'rem', 'vw'],
    right: 1,
  },
  {
    q: 'What does display: grid do?',
    answers: ['Hides it', 'Makes it round', 'Rows and columns'],
    right: 2,
  },
  {
    q: 'Which one is the strongest?',
    answers: ['#id', '.class', 'p'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

// Step 3: write here`, solution: `const questions = [
  {
    q: 'What puts space inside of a box?',
    answers: ['padding', 'margin', 'gap'],
    right: 0,
  },
  {
    q: 'Which unit belongs to the root font size?',
    answers: ['em', 'rem', 'vw'],
    right: 1,
  },
  {
    q: 'What does display: grid do?',
    answers: ['Hides it', 'Makes it round', 'Rows and columns'],
    right: 2,
  },
  {
    q: 'Which one is the strongest?',
    answers: ['#id', '.class', 'p'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

const [play, end, again] = ['#play', '#result', '#again'].map((s) =>
  document.querySelector(s),
);
function finish(done) {
  play.hidden = done;
  end.hidden = !done;
  again.hidden = !done;
  if (!done) return;
  end.textContent = result(given);
  document.querySelector('#bar i').style.width = '100%';
}
document.querySelector('#answers').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  given.push([...event.currentTarget.children].indexOf(event.target));
  if (given.length === questions.length) finish(true);
  else show();
});
again.addEventListener('click', () => {
  given = [];
  finish(false);
  show();
});`, test: `return jsx({"do":[["click","#answers button:nth-child(1)"],["see","#question"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["see","#result"]]},["\\"Which unit belongs to the root font size?\\"","[\\"4 of 4: Great!\\", true, \\"100%\\"]","[\\"What puts space inside of a box?\\", false, true]","\\"2 of 4: Good, once more?\\""]);` } },
    { h: { en: 'JavaScript quiz', hi: 'JavaScript quiz' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: Not bad`: all right `Perfect round`, at least half `Not bad`, otherwise `Try again`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: Not bad`: sab sahi `Perfect round`, kam se kam aadhe `Not bad`, warna `Try again`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>JavaScript quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  { q: 'typeof [] is …', answers: ['array', 'object', 'list'], right: 1 },
  {
    q: 'Which one never changes the list?',
    answers: ['push', 'sort', 'map'],
    right: 2,
  },
  {
    q: '0.1 + 0.2 === 0.3 is …',
    answers: ['false', 'true', 'an error'],
    right: 0,
  },
  {
    q: 'What does ?? check?',
    answers: ['all false values', 'null and undefined', 'only 0'],
    right: 1,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  { q: 'typeof [] is …', answers: ['array', 'object', 'list'], right: 1 },
  {
    q: 'Which one never changes the list?',
    answers: ['push', 'sort', 'map'],
    right: 2,
  },
  {
    q: '0.1 + 0.2 === 0.3 is …',
    answers: ['false', 'true', 'an error'],
    right: 0,
  },
  {
    q: 'What does ?? check?',
    answers: ['all false values', 'null and undefined', 'only 0'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}`, test: 'return jsx({"do":[["x","[result([1,2,0,1]), result([1,0,0,2]), result([2,0,1,2])]"]]},["[\\"4 of 4: Perfect round\\", \\"2 of 4: Not bad\\", \\"0 of 4: Try again\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#count` says `1 / 4`, the bar `#bar i` is as wide as the share of answered questions in percent (`0%` at the start), `#question` has the question, `#answers` one button per answer.', hi: '**Step 2.** `show()` likho: `#count` mein `1 / 4`, bar `#bar i` ki width jawab diye sawaalon ka percent (shuru `0%`), `#question` mein sawaal, `#answers` mein har answer ka button.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>JavaScript quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  { q: 'typeof [] is …', answers: ['array', 'object', 'list'], right: 1 },
  {
    q: 'Which one never changes the list?',
    answers: ['push', 'sort', 'map'],
    right: 2,
  },
  {
    q: '0.1 + 0.2 === 0.3 is …',
    answers: ['false', 'true', 'an error'],
    right: 0,
  },
  {
    q: 'What does ?? check?',
    answers: ['all false values', 'null and undefined', 'only 0'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

// Step 2: write here`, solution: `const questions = [
  { q: 'typeof [] is …', answers: ['array', 'object', 'list'], right: 1 },
  {
    q: 'Which one never changes the list?',
    answers: ['push', 'sort', 'map'],
    right: 2,
  },
  {
    q: '0.1 + 0.2 === 0.3 is …',
    answers: ['false', 'true', 'an error'],
    right: 0,
  },
  {
    q: 'What does ?? check?',
    answers: ['all false values', 'null and undefined', 'only 0'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"typeof [] is …\\", [\\"array\\", \\"object\\", \\"list\\"]]","[\\"3 / 4\\", \\"50%\\", \\"0.1 + 0.2 === 0.3 is …\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>JavaScript quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  { q: 'typeof [] is …', answers: ['array', 'object', 'list'], right: 1 },
  {
    q: 'Which one never changes the list?',
    answers: ['push', 'sort', 'map'],
    right: 2,
  },
  {
    q: '0.1 + 0.2 === 0.3 is …',
    answers: ['false', 'true', 'an error'],
    right: 0,
  },
  {
    q: 'What does ?? check?',
    answers: ['all false values', 'null and undefined', 'only 0'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

// Step 3: write here`, solution: `const questions = [
  { q: 'typeof [] is …', answers: ['array', 'object', 'list'], right: 1 },
  {
    q: 'Which one never changes the list?',
    answers: ['push', 'sort', 'map'],
    right: 2,
  },
  {
    q: '0.1 + 0.2 === 0.3 is …',
    answers: ['false', 'true', 'an error'],
    right: 0,
  },
  {
    q: 'What does ?? check?',
    answers: ['all false values', 'null and undefined', 'only 0'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

const [play, end, again] = ['#play', '#result', '#again'].map((s) =>
  document.querySelector(s),
);
function finish(done) {
  play.hidden = done;
  end.hidden = !done;
  again.hidden = !done;
  if (!done) return;
  end.textContent = result(given);
  document.querySelector('#bar i').style.width = '100%';
}
document.querySelector('#answers').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  given.push([...event.currentTarget.children].indexOf(event.target));
  if (given.length === questions.length) finish(true);
  else show();
});
again.addEventListener('click', () => {
  given = [];
  finish(false);
  show();
});`, test: `return jsx({"do":[["click","#answers button:nth-child(2)"],["see","#question"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["see","#result"]]},["\\"Which one never changes the list?\\"","[\\"4 of 4: Perfect round\\", true, \\"100%\\"]","[\\"typeof [] is …\\", false, true]","\\"2 of 4: Not bad\\""]);` } },
    { h: { en: 'Python quiz', hi: 'Python quiz' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: You know a lot`: all right `You are an expert`, at least half `You know a lot`, otherwise `Now you know more`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: You know a lot`: sab sahi `You are an expert`, kam se kam aadhe `You know a lot`, warna `Now you know more`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Python quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  { q: "How long is len('tea')?", answers: ['2', '4', '3'], right: 2 },
  {
    q: "Which one can't be changed?",
    answers: ['tuple', 'list', 'dict'],
    right: 0,
  },
  { q: '7 // 2 is …', answers: ['3.5', '3', '4'], right: 1 },
  {
    q: 'What starts a function?',
    answers: ['function', 'fun', 'def'],
    right: 2,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  { q: "How long is len('tea')?", answers: ['2', '4', '3'], right: 2 },
  {
    q: "Which one can't be changed?",
    answers: ['tuple', 'list', 'dict'],
    right: 0,
  },
  { q: '7 // 2 is …', answers: ['3.5', '3', '4'], right: 1 },
  {
    q: 'What starts a function?',
    answers: ['function', 'fun', 'def'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}`, test: 'return jsx({"do":[["x","[result([2,0,1,2]), result([2,1,1,0]), result([0,1,2,0])]"]]},["[\\"4 of 4: You are an expert\\", \\"2 of 4: You know a lot\\", \\"0 of 4: Now you know more\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#count` says `1 / 4`, the bar `#bar i` is as wide as the share of answered questions in percent (`0%` at the start), `#question` has the question, `#answers` one button per answer.', hi: '**Step 2.** `show()` likho: `#count` mein `1 / 4`, bar `#bar i` ki width jawab diye sawaalon ka percent (shuru `0%`), `#question` mein sawaal, `#answers` mein har answer ka button.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Python quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  { q: "How long is len('tea')?", answers: ['2', '4', '3'], right: 2 },
  {
    q: "Which one can't be changed?",
    answers: ['tuple', 'list', 'dict'],
    right: 0,
  },
  { q: '7 // 2 is …', answers: ['3.5', '3', '4'], right: 1 },
  {
    q: 'What starts a function?',
    answers: ['function', 'fun', 'def'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}

// Step 2: write here`, solution: `const questions = [
  { q: "How long is len('tea')?", answers: ['2', '4', '3'], right: 2 },
  {
    q: "Which one can't be changed?",
    answers: ['tuple', 'list', 'dict'],
    right: 0,
  },
  { q: '7 // 2 is …', answers: ['3.5', '3', '4'], right: 1 },
  {
    q: 'What starts a function?',
    answers: ['function', 'fun', 'def'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"How long is len('tea')?\\", [\\"2\\", \\"4\\", \\"3\\"]]","[\\"3 / 4\\", \\"50%\\", \\"7 // 2 is …\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Python quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  { q: "How long is len('tea')?", answers: ['2', '4', '3'], right: 2 },
  {
    q: "Which one can't be changed?",
    answers: ['tuple', 'list', 'dict'],
    right: 0,
  },
  { q: '7 // 2 is …', answers: ['3.5', '3', '4'], right: 1 },
  {
    q: 'What starts a function?',
    answers: ['function', 'fun', 'def'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

// Step 3: write here`, solution: `const questions = [
  { q: "How long is len('tea')?", answers: ['2', '4', '3'], right: 2 },
  {
    q: "Which one can't be changed?",
    answers: ['tuple', 'list', 'dict'],
    right: 0,
  },
  { q: '7 // 2 is …', answers: ['3.5', '3', '4'], right: 1 },
  {
    q: 'What starts a function?',
    answers: ['function', 'fun', 'def'],
    right: 2,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'You are an expert' : share >= 0.5 ? 'You know a lot' : 'Now you know more'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

const [play, end, again] = ['#play', '#result', '#again'].map((s) =>
  document.querySelector(s),
);
function finish(done) {
  play.hidden = done;
  end.hidden = !done;
  again.hidden = !done;
  if (!done) return;
  end.textContent = result(given);
  document.querySelector('#bar i').style.width = '100%';
}
document.querySelector('#answers').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  given.push([...event.currentTarget.children].indexOf(event.target));
  if (given.length === questions.length) finish(true);
  else show();
});
again.addEventListener('click', () => {
  given = [];
  finish(false);
  show();
});`, test: `return jsx({"do":[["click","#answers button:nth-child(3)"],["see","#question"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["see","#result"]]},["\\"Which one can't be changed?\\"","[\\"4 of 4: You are an expert\\", true, \\"100%\\"]","[\\"How long is len('tea')?\\", false, true]","\\"2 of 4: You know a lot\\""]);` } },
    { h: { en: 'SQL quiz', hi: 'SQL quiz' } },
    { result: 20 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: Good, once more?`: all right `Great!`, at least half `Good, once more?`, otherwise `Learn a little and come back`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: Good, once more?`: sab sahi `Great!`, kam se kam aadhe `Good, once more?`, warna `Learn a little and come back`.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>SQL quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'What filters rows?',
    answers: ['WHERE', 'ORDER BY', 'SELECT'],
    right: 0,
  },
  {
    q: 'What filters groups?',
    answers: ['WHERE', 'HAVING', 'LIMIT'],
    right: 1,
  },
  {
    q: 'Which join keeps all rows on the left?',
    answers: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN'],
    right: 2,
  },
  {
    q: 'COUNT(*) counts …',
    answers: ['all rows', 'only full ones', 'columns'],
    right: 0,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'What filters rows?',
    answers: ['WHERE', 'ORDER BY', 'SELECT'],
    right: 0,
  },
  {
    q: 'What filters groups?',
    answers: ['WHERE', 'HAVING', 'LIMIT'],
    right: 1,
  },
  {
    q: 'Which join keeps all rows on the left?',
    answers: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN'],
    right: 2,
  },
  {
    q: 'COUNT(*) counts …',
    answers: ['all rows', 'only full ones', 'columns'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}`, test: 'return jsx({"do":[["x","[result([0,1,2,0]), result([0,2,2,1]), result([1,2,0,1])]"]]},["[\\"4 of 4: Great!\\", \\"2 of 4: Good, once more?\\", \\"0 of 4: Learn a little and come back\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#count` says `1 / 4`, the bar `#bar i` is as wide as the share of answered questions in percent (`0%` at the start), `#question` has the question, `#answers` one button per answer.', hi: '**Step 2.** `show()` likho: `#count` mein `1 / 4`, bar `#bar i` ki width jawab diye sawaalon ka percent (shuru `0%`), `#question` mein sawaal, `#answers` mein har answer ka button.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>SQL quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'What filters rows?',
    answers: ['WHERE', 'ORDER BY', 'SELECT'],
    right: 0,
  },
  {
    q: 'What filters groups?',
    answers: ['WHERE', 'HAVING', 'LIMIT'],
    right: 1,
  },
  {
    q: 'Which join keeps all rows on the left?',
    answers: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN'],
    right: 2,
  },
  {
    q: 'COUNT(*) counts …',
    answers: ['all rows', 'only full ones', 'columns'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

// Step 2: write here`, solution: `const questions = [
  {
    q: 'What filters rows?',
    answers: ['WHERE', 'ORDER BY', 'SELECT'],
    right: 0,
  },
  {
    q: 'What filters groups?',
    answers: ['WHERE', 'HAVING', 'LIMIT'],
    right: 1,
  },
  {
    q: 'Which join keeps all rows on the left?',
    answers: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN'],
    right: 2,
  },
  {
    q: 'COUNT(*) counts …',
    answers: ['all rows', 'only full ones', 'columns'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"What filters rows?\\", [\\"WHERE\\", \\"ORDER BY\\", \\"SELECT\\"]]","[\\"3 / 4\\", \\"50%\\", \\"Which join keeps all rows on the left?\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>SQL quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'What filters rows?',
    answers: ['WHERE', 'ORDER BY', 'SELECT'],
    right: 0,
  },
  {
    q: 'What filters groups?',
    answers: ['WHERE', 'HAVING', 'LIMIT'],
    right: 1,
  },
  {
    q: 'Which join keeps all rows on the left?',
    answers: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN'],
    right: 2,
  },
  {
    q: 'COUNT(*) counts …',
    answers: ['all rows', 'only full ones', 'columns'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

// Step 3: write here`, solution: `const questions = [
  {
    q: 'What filters rows?',
    answers: ['WHERE', 'ORDER BY', 'SELECT'],
    right: 0,
  },
  {
    q: 'What filters groups?',
    answers: ['WHERE', 'HAVING', 'LIMIT'],
    right: 1,
  },
  {
    q: 'Which join keeps all rows on the left?',
    answers: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN'],
    right: 2,
  },
  {
    q: 'COUNT(*) counts …',
    answers: ['all rows', 'only full ones', 'columns'],
    right: 0,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Great!' : share >= 0.5 ? 'Good, once more?' : 'Learn a little and come back'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

const [play, end, again] = ['#play', '#result', '#again'].map((s) =>
  document.querySelector(s),
);
function finish(done) {
  play.hidden = done;
  end.hidden = !done;
  again.hidden = !done;
  if (!done) return;
  end.textContent = result(given);
  document.querySelector('#bar i').style.width = '100%';
}
document.querySelector('#answers').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  given.push([...event.currentTarget.children].indexOf(event.target));
  if (given.length === questions.length) finish(true);
  else show();
});
again.addEventListener('click', () => {
  given = [];
  finish(false);
  show();
});`, test: `return jsx({"do":[["click","#answers button:nth-child(1)"],["see","#question"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["see","#result"]]},["\\"What filters groups?\\"","[\\"4 of 4: Great!\\", true, \\"100%\\"]","[\\"What filters rows?\\", false, true]","\\"2 of 4: Good, once more?\\""]);` } },
    { h: { en: 'Animal quiz', hi: 'Janwar quiz' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: Not bad`: all right `Perfect round`, at least half `Not bad`, otherwise `Try again`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: Not bad`: sab sahi `Perfect round`, kam se kam aadhe `Not bad`, warna `Try again`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Animal quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: "Which bird can't fly?",
    answers: ['Crow', 'Ostrich', 'Parrot'],
    right: 1,
  },
  { q: 'How many legs has a spider?', answers: ['6', '10', '8'], right: 2 },
  {
    q: 'Which one is a mammal?',
    answers: ['Dolphin', 'Shark', 'Penguin'],
    right: 0,
  },
  {
    q: 'What do pandas eat most?',
    answers: ['Fish', 'Bamboo', 'Honey'],
    right: 1,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: "Which bird can't fly?",
    answers: ['Crow', 'Ostrich', 'Parrot'],
    right: 1,
  },
  { q: 'How many legs has a spider?', answers: ['6', '10', '8'], right: 2 },
  {
    q: 'Which one is a mammal?',
    answers: ['Dolphin', 'Shark', 'Penguin'],
    right: 0,
  },
  {
    q: 'What do pandas eat most?',
    answers: ['Fish', 'Bamboo', 'Honey'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}`, test: 'return jsx({"do":[["x","[result([1,2,0,1]), result([1,0,0,2]), result([2,0,1,2])]"]]},["[\\"4 of 4: Perfect round\\", \\"2 of 4: Not bad\\", \\"0 of 4: Try again\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: `#count` says `1 / 4`, the bar `#bar i` is as wide as the share of answered questions in percent (`0%` at the start), `#question` has the question, `#answers` one button per answer.', hi: '**Step 2.** `show()` likho: `#count` mein `1 / 4`, bar `#bar i` ki width jawab diye sawaalon ka percent (shuru `0%`), `#question` mein sawaal, `#answers` mein har answer ka button.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Animal quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: "Which bird can't fly?",
    answers: ['Crow', 'Ostrich', 'Parrot'],
    right: 1,
  },
  { q: 'How many legs has a spider?', answers: ['6', '10', '8'], right: 2 },
  {
    q: 'Which one is a mammal?',
    answers: ['Dolphin', 'Shark', 'Penguin'],
    right: 0,
  },
  {
    q: 'What do pandas eat most?',
    answers: ['Fish', 'Bamboo', 'Honey'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

// Step 2: write here`, solution: `const questions = [
  {
    q: "Which bird can't fly?",
    answers: ['Crow', 'Ostrich', 'Parrot'],
    right: 1,
  },
  { q: 'How many legs has a spider?', answers: ['6', '10', '8'], right: 2 },
  {
    q: 'Which one is a mammal?',
    answers: ['Dolphin', 'Shark', 'Penguin'],
    right: 0,
  },
  {
    q: 'What do pandas eat most?',
    answers: ['Fish', 'Bamboo', 'Honey'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"Which bird can't fly?\\", [\\"Crow\\", \\"Ostrich\\", \\"Parrot\\"]]","[\\"3 / 4\\", \\"50%\\", \\"Which one is a mammal?\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Animal quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: "Which bird can't fly?",
    answers: ['Crow', 'Ostrich', 'Parrot'],
    right: 1,
  },
  { q: 'How many legs has a spider?', answers: ['6', '10', '8'], right: 2 },
  {
    q: 'Which one is a mammal?',
    answers: ['Dolphin', 'Shark', 'Penguin'],
    right: 0,
  },
  {
    q: 'What do pandas eat most?',
    answers: ['Fish', 'Bamboo', 'Honey'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

// Step 3: write here`, solution: `const questions = [
  {
    q: "Which bird can't fly?",
    answers: ['Crow', 'Ostrich', 'Parrot'],
    right: 1,
  },
  { q: 'How many legs has a spider?', answers: ['6', '10', '8'], right: 2 },
  {
    q: 'Which one is a mammal?',
    answers: ['Dolphin', 'Shark', 'Penguin'],
    right: 0,
  },
  {
    q: 'What do pandas eat most?',
    answers: ['Fish', 'Bamboo', 'Honey'],
    right: 1,
  },
];
let given = [];

function result(given) {
  const points = given.filter((a, i) => a === questions[i].right).length;
  const share = points / questions.length;
  return \`\${points} of \${questions.length}: \${share === 1 ? 'Perfect round' : share >= 0.5 ? 'Not bad' : 'Try again'}\`;
}

function show() {
  const i = given.length;
  const { q, answers } = questions[i];
  document.querySelector('#count').textContent =
    \`\${i + 1} / \${questions.length}\`;
  document.querySelector('#bar i').style.width =
    \`\${(i / questions.length) * 100}%\`;
  document.querySelector('#question').textContent = q;
  document
    .querySelector('#answers')
    .replaceChildren(
      ...answers.map((text) =>
        Object.assign(document.createElement('button'), {
          textContent: text,
        }),
      ),
    );
}
show();

const [play, end, again] = ['#play', '#result', '#again'].map((s) =>
  document.querySelector(s),
);
function finish(done) {
  play.hidden = done;
  end.hidden = !done;
  again.hidden = !done;
  if (!done) return;
  end.textContent = result(given);
  document.querySelector('#bar i').style.width = '100%';
}
document.querySelector('#answers').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  given.push([...event.currentTarget.children].indexOf(event.target));
  if (given.length === questions.length) finish(true);
  else show();
});
again.addEventListener('click', () => {
  given = [];
  finish(false);
  show();
});`, test: `return jsx({"do":[["click","#answers button:nth-child(2)"],["see","#question"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["see","#result"]]},["\\"How many legs has a spider?\\"","[\\"4 of 4: Perfect round\\", true, \\"100%\\"]","[\\"Which bird can't fly?\\", false, true]","\\"2 of 4: Not bad\\""]);` } },
  ],
};
