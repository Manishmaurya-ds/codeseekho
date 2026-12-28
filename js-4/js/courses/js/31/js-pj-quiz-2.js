export default {
  id: 'js-pj-quiz-2',
  title: { en: 'Quiz apps: more', hi: 'Quiz apps: aur' },
  blocks: [
    { h: { en: 'Body quiz', hi: 'Sharir quiz' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: You know a lot`: all right `You are an expert`, at least half `You know a lot`, otherwise `Now you know more`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: You know a lot`: sab sahi `You are an expert`, kam se kam aadhe `You know a lot`, warna `Now you know more`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Body quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'How many bones has an adult?',
    answers: ['106', '306', '206'],
    right: 2,
  },
  {
    q: 'Where is the smallest bone?',
    answers: ['In the ear', 'In the nose', 'In the toe'],
    right: 0,
  },
  {
    q: 'What pumps the blood?',
    answers: ['The liver', 'The heart', 'The lungs'],
    right: 1,
  },
  {
    q: 'Which vitamin comes with sunlight?',
    answers: ['C', 'K', 'D'],
    right: 2,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'How many bones has an adult?',
    answers: ['106', '306', '206'],
    right: 2,
  },
  {
    q: 'Where is the smallest bone?',
    answers: ['In the ear', 'In the nose', 'In the toe'],
    right: 0,
  },
  {
    q: 'What pumps the blood?',
    answers: ['The liver', 'The heart', 'The lungs'],
    right: 1,
  },
  {
    q: 'Which vitamin comes with sunlight?',
    answers: ['C', 'K', 'D'],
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
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Body quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'How many bones has an adult?',
    answers: ['106', '306', '206'],
    right: 2,
  },
  {
    q: 'Where is the smallest bone?',
    answers: ['In the ear', 'In the nose', 'In the toe'],
    right: 0,
  },
  {
    q: 'What pumps the blood?',
    answers: ['The liver', 'The heart', 'The lungs'],
    right: 1,
  },
  {
    q: 'Which vitamin comes with sunlight?',
    answers: ['C', 'K', 'D'],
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
    q: 'How many bones has an adult?',
    answers: ['106', '306', '206'],
    right: 2,
  },
  {
    q: 'Where is the smallest bone?',
    answers: ['In the ear', 'In the nose', 'In the toe'],
    right: 0,
  },
  {
    q: 'What pumps the blood?',
    answers: ['The liver', 'The heart', 'The lungs'],
    right: 1,
  },
  {
    q: 'Which vitamin comes with sunlight?',
    answers: ['C', 'K', 'D'],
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
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"How many bones has an adult?\\", [\\"106\\", \\"306\\", \\"206\\"]]","[\\"3 / 4\\", \\"50%\\", \\"What pumps the blood?\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Body quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'How many bones has an adult?',
    answers: ['106', '306', '206'],
    right: 2,
  },
  {
    q: 'Where is the smallest bone?',
    answers: ['In the ear', 'In the nose', 'In the toe'],
    right: 0,
  },
  {
    q: 'What pumps the blood?',
    answers: ['The liver', 'The heart', 'The lungs'],
    right: 1,
  },
  {
    q: 'Which vitamin comes with sunlight?',
    answers: ['C', 'K', 'D'],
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
    q: 'How many bones has an adult?',
    answers: ['106', '306', '206'],
    right: 2,
  },
  {
    q: 'Where is the smallest bone?',
    answers: ['In the ear', 'In the nose', 'In the toe'],
    right: 0,
  },
  {
    q: 'What pumps the blood?',
    answers: ['The liver', 'The heart', 'The lungs'],
    right: 1,
  },
  {
    q: 'Which vitamin comes with sunlight?',
    answers: ['C', 'K', 'D'],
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
});`, test: `return jsx({"do":[["click","#answers button:nth-child(3)"],["see","#question"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["see","#result"]]},["\\"Where is the smallest bone?\\"","[\\"4 of 4: You are an expert\\", true, \\"100%\\"]","[\\"How many bones has an adult?\\", false, true]","\\"2 of 4: You know a lot\\""]);` } },
    { h: { en: 'Maths tricks', hi: 'Maths tricks' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: Good, once more?`: all right `Great!`, at least half `Good, once more?`, otherwise `Learn a little and come back`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: Good, once more?`: sab sahi `Great!`, kam se kam aadhe `Good, once more?`, warna `Learn a little and come back`.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Maths tricks</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  { q: '15 % of 200', answers: ['30', '15', '45'], right: 0 },
  { q: '11 × 23', answers: ['243', '253', '233'], right: 1 },
  { q: 'Half of 7/8', answers: ['3/8', '7/4', '7/16'], right: 2 },
  {
    q: 'The next one: 1, 4, 9, 16 …',
    answers: ['25', '20', '24'],
    right: 0,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  { q: '15 % of 200', answers: ['30', '15', '45'], right: 0 },
  { q: '11 × 23', answers: ['243', '253', '233'], right: 1 },
  { q: 'Half of 7/8', answers: ['3/8', '7/4', '7/16'], right: 2 },
  {
    q: 'The next one: 1, 4, 9, 16 …',
    answers: ['25', '20', '24'],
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
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Maths tricks</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  { q: '15 % of 200', answers: ['30', '15', '45'], right: 0 },
  { q: '11 × 23', answers: ['243', '253', '233'], right: 1 },
  { q: 'Half of 7/8', answers: ['3/8', '7/4', '7/16'], right: 2 },
  {
    q: 'The next one: 1, 4, 9, 16 …',
    answers: ['25', '20', '24'],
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
  { q: '15 % of 200', answers: ['30', '15', '45'], right: 0 },
  { q: '11 × 23', answers: ['243', '253', '233'], right: 1 },
  { q: 'Half of 7/8', answers: ['3/8', '7/4', '7/16'], right: 2 },
  {
    q: 'The next one: 1, 4, 9, 16 …',
    answers: ['25', '20', '24'],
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
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"15 % of 200\\", [\\"30\\", \\"15\\", \\"45\\"]]","[\\"3 / 4\\", \\"50%\\", \\"Half of 7/8\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Maths tricks</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  { q: '15 % of 200', answers: ['30', '15', '45'], right: 0 },
  { q: '11 × 23', answers: ['243', '253', '233'], right: 1 },
  { q: 'Half of 7/8', answers: ['3/8', '7/4', '7/16'], right: 2 },
  {
    q: 'The next one: 1, 4, 9, 16 …',
    answers: ['25', '20', '24'],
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
  { q: '15 % of 200', answers: ['30', '15', '45'], right: 0 },
  { q: '11 × 23', answers: ['243', '253', '233'], right: 1 },
  { q: 'Half of 7/8', answers: ['3/8', '7/4', '7/16'], right: 2 },
  {
    q: 'The next one: 1, 4, 9, 16 …',
    answers: ['25', '20', '24'],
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
});`, test: `return jsx({"do":[["click","#answers button:nth-child(1)"],["see","#question"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["see","#result"]]},["\\"11 × 23\\"","[\\"4 of 4: Great!\\", true, \\"100%\\"]","[\\"15 % of 200\\", false, true]","\\"2 of 4: Good, once more?\\""]);` } },
    { h: { en: 'Sports rules', hi: 'Sports rules' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: Not bad`: all right `Perfect round`, at least half `Not bad`, otherwise `Try again`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: Not bad`: sab sahi `Perfect round`, kam se kam aadhe `Not bad`, warna `Try again`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Sports rules</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Players of a football team on the field?',
    answers: ['10', '11', '12'],
    right: 1,
  },
  { q: 'Balls in an over of cricket?', answers: ['5', '8', '6'], right: 2 },
  { q: 'Points for a try in rugby?', answers: ['5', '3', '7'], right: 0 },
  {
    q: 'How long is a marathon?',
    answers: ['40 km', '42.195 km', '45 km'],
    right: 1,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'Players of a football team on the field?',
    answers: ['10', '11', '12'],
    right: 1,
  },
  { q: 'Balls in an over of cricket?', answers: ['5', '8', '6'], right: 2 },
  { q: 'Points for a try in rugby?', answers: ['5', '3', '7'], right: 0 },
  {
    q: 'How long is a marathon?',
    answers: ['40 km', '42.195 km', '45 km'],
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
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Sports rules</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Players of a football team on the field?',
    answers: ['10', '11', '12'],
    right: 1,
  },
  { q: 'Balls in an over of cricket?', answers: ['5', '8', '6'], right: 2 },
  { q: 'Points for a try in rugby?', answers: ['5', '3', '7'], right: 0 },
  {
    q: 'How long is a marathon?',
    answers: ['40 km', '42.195 km', '45 km'],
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
    q: 'Players of a football team on the field?',
    answers: ['10', '11', '12'],
    right: 1,
  },
  { q: 'Balls in an over of cricket?', answers: ['5', '8', '6'], right: 2 },
  { q: 'Points for a try in rugby?', answers: ['5', '3', '7'], right: 0 },
  {
    q: 'How long is a marathon?',
    answers: ['40 km', '42.195 km', '45 km'],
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
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"Players of a football team on the field?\\", [\\"10\\", \\"11\\", \\"12\\"]]","[\\"3 / 4\\", \\"50%\\", \\"Points for a try in rugby?\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: var(--card); } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 2px solid var(--line); border-radius: 999px; background: var(--bg); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Sports rules</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Players of a football team on the field?',
    answers: ['10', '11', '12'],
    right: 1,
  },
  { q: 'Balls in an over of cricket?', answers: ['5', '8', '6'], right: 2 },
  { q: 'Points for a try in rugby?', answers: ['5', '3', '7'], right: 0 },
  {
    q: 'How long is a marathon?',
    answers: ['40 km', '42.195 km', '45 km'],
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
    q: 'Players of a football team on the field?',
    answers: ['10', '11', '12'],
    right: 1,
  },
  { q: 'Balls in an over of cricket?', answers: ['5', '8', '6'], right: 2 },
  { q: 'Points for a try in rugby?', answers: ['5', '3', '7'], right: 0 },
  {
    q: 'How long is a marathon?',
    answers: ['40 km', '42.195 km', '45 km'],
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
});`, test: `return jsx({"do":[["click","#answers button:nth-child(2)"],["see","#question"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["see","#result"]]},["\\"Balls in an over of cricket?\\"","[\\"4 of 4: Perfect round\\", true, \\"100%\\"]","[\\"Players of a football team on the field?\\", false, true]","\\"2 of 4: Not bad\\""]);` } },
    { h: { en: 'Computer history', hi: 'Computer ka itihaas' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `result(given)`: `given` holds the chosen index for each question. Text: `3 of 4: You know a lot`: all right `You are an expert`, at least half `You know a lot`, otherwise `Now you know more`.', hi: '**Step 1.** `result(given)` likho: `given` mein har sawaal ka chuna index. Text: `3 of 4: You know a lot`: sab sahi `You are an expert`, kam se kam aadhe `You know a lot`, warna `Now you know more`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Computer history</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Who wrote the first program for a machine?',
    answers: ['Alan Turing', 'Bill Gates', 'Ada Lovelace'],
    right: 2,
  },
  {
    q: 'Which year did the web begin?',
    answers: ['1989', '1969', '2001'],
    right: 0,
  },
  {
    q: 'What was ARPANET?',
    answers: ['A phone', 'The first internet', 'A robot'],
    right: 1,
  },
  {
    q: 'Who made JavaScript?',
    answers: ['Guido van Rossum', 'James Gosling', 'Brendan Eich'],
    right: 2,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'Who wrote the first program for a machine?',
    answers: ['Alan Turing', 'Bill Gates', 'Ada Lovelace'],
    right: 2,
  },
  {
    q: 'Which year did the web begin?',
    answers: ['1989', '1969', '2001'],
    right: 0,
  },
  {
    q: 'What was ARPANET?',
    answers: ['A phone', 'The first internet', 'A robot'],
    right: 1,
  },
  {
    q: 'Who made JavaScript?',
    answers: ['Guido van Rossum', 'James Gosling', 'Brendan Eich'],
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
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Computer history</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Who wrote the first program for a machine?',
    answers: ['Alan Turing', 'Bill Gates', 'Ada Lovelace'],
    right: 2,
  },
  {
    q: 'Which year did the web begin?',
    answers: ['1989', '1969', '2001'],
    right: 0,
  },
  {
    q: 'What was ARPANET?',
    answers: ['A phone', 'The first internet', 'A robot'],
    right: 1,
  },
  {
    q: 'Who made JavaScript?',
    answers: ['Guido van Rossum', 'James Gosling', 'Brendan Eich'],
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
    q: 'Who wrote the first program for a machine?',
    answers: ['Alan Turing', 'Bill Gates', 'Ada Lovelace'],
    right: 2,
  },
  {
    q: 'Which year did the web begin?',
    answers: ['1989', '1969', '2001'],
    right: 0,
  },
  {
    q: 'What was ARPANET?',
    answers: ['A phone', 'The first internet', 'A robot'],
    right: 1,
  },
  {
    q: 'Who made JavaScript?',
    answers: ['Guido van Rossum', 'James Gosling', 'Brendan Eich'],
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
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"Who wrote the first program for a machine?\\", [\\"Alan Turing\\", \\"Bill Gates\\", \\"Ada Lovelace\\"]]","[\\"3 / 4\\", \\"50%\\", \\"What was ARPANET?\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** A click on an answer goes on. After the last one `#play` is hidden, the bar is full, `#result` and `#again` appear. `#again` starts from the beginning.', hi: '**Step 3.** Answer par click aage le jaaye. Aakhri ke baad `#play` chhupe, bar poora, `#result` aur `#again` dikhein. `#again` shuru se.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .quiz { max-width: 380px; margin: auto;  } .top { display: flex; justify-content: space-between; color: var(--soft); font-size: 15px; }
  #bar { height: 8px; margin: 10px 0 22px; border-radius: 8px; background: var(--line); overflow: hidden; } #bar i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .3s; }
  #question { margin: 0 0 18px; font-size: 25px; line-height: 1.25; } #answers { display: grid; gap: 10px; } #answers button { padding: 15px 17px; border: 0; border-radius: 6px; background: var(--card); text-align: left; font-size: 17px; } #answers button:hover { border-color: var(--accent); }
  #result { padding: 26px; border-radius: 20px; background: var(--accent); color: var(--on); font-size: 24px; font-weight: 700; } #again { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); }
}
</style>
<div class="quiz"><div class="top"><b>Computer history</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Who wrote the first program for a machine?',
    answers: ['Alan Turing', 'Bill Gates', 'Ada Lovelace'],
    right: 2,
  },
  {
    q: 'Which year did the web begin?',
    answers: ['1989', '1969', '2001'],
    right: 0,
  },
  {
    q: 'What was ARPANET?',
    answers: ['A phone', 'The first internet', 'A robot'],
    right: 1,
  },
  {
    q: 'Who made JavaScript?',
    answers: ['Guido van Rossum', 'James Gosling', 'Brendan Eich'],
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
    q: 'Who wrote the first program for a machine?',
    answers: ['Alan Turing', 'Bill Gates', 'Ada Lovelace'],
    right: 2,
  },
  {
    q: 'Which year did the web begin?',
    answers: ['1989', '1969', '2001'],
    right: 0,
  },
  {
    q: 'What was ARPANET?',
    answers: ['A phone', 'The first internet', 'A robot'],
    right: 1,
  },
  {
    q: 'Who made JavaScript?',
    answers: ['Guido van Rossum', 'James Gosling', 'Brendan Eich'],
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
});`, test: `return jsx({"do":[["click","#answers button:nth-child(3)"],["see","#question"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["see","#result"]]},["\\"Which year did the web begin?\\"","[\\"4 of 4: You are an expert\\", true, \\"100%\\"]","[\\"Who wrote the first program for a machine?\\", false, true]","\\"2 of 4: You know a lot\\""]);` } },
    { h: { en: 'Safe online', hi: 'Online surakshit' } },
    { result: 14 },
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
<div class="quiz"><div class="top"><b>Safe online</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'A bank asks for your code by phone. What do you do?',
    answers: ['Hang up', 'Tell it', 'Send it by mail'],
    right: 0,
  },
  {
    q: 'The best password?',
    answers: ['Your birthday', 'A long unusual one', '123456'],
    right: 1,
  },
  {
    q: 'The padlock in the address means …',
    answers: ['The site is honest', 'It is free', 'The way is encrypted'],
    right: 2,
  },
  {
    q: 'Public Wi-Fi?',
    answers: ['No banking there', 'Always safe', 'Faster'],
    right: 0,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'A bank asks for your code by phone. What do you do?',
    answers: ['Hang up', 'Tell it', 'Send it by mail'],
    right: 0,
  },
  {
    q: 'The best password?',
    answers: ['Your birthday', 'A long unusual one', '123456'],
    right: 1,
  },
  {
    q: 'The padlock in the address means …',
    answers: ['The site is honest', 'It is free', 'The way is encrypted'],
    right: 2,
  },
  {
    q: 'Public Wi-Fi?',
    answers: ['No banking there', 'Always safe', 'Faster'],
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
<div class="quiz"><div class="top"><b>Safe online</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'A bank asks for your code by phone. What do you do?',
    answers: ['Hang up', 'Tell it', 'Send it by mail'],
    right: 0,
  },
  {
    q: 'The best password?',
    answers: ['Your birthday', 'A long unusual one', '123456'],
    right: 1,
  },
  {
    q: 'The padlock in the address means …',
    answers: ['The site is honest', 'It is free', 'The way is encrypted'],
    right: 2,
  },
  {
    q: 'Public Wi-Fi?',
    answers: ['No banking there', 'Always safe', 'Faster'],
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
    q: 'A bank asks for your code by phone. What do you do?',
    answers: ['Hang up', 'Tell it', 'Send it by mail'],
    right: 0,
  },
  {
    q: 'The best password?',
    answers: ['Your birthday', 'A long unusual one', '123456'],
    right: 1,
  },
  {
    q: 'The padlock in the address means …',
    answers: ['The site is honest', 'It is free', 'The way is encrypted'],
    right: 2,
  },
  {
    q: 'Public Wi-Fi?',
    answers: ['No banking there', 'Always safe', 'Faster'],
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
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"A bank asks for your code by phone. What do you do?\\", [\\"Hang up\\", \\"Tell it\\", \\"Send it by mail\\"]]","[\\"3 / 4\\", \\"50%\\", \\"The padlock in the address means …\\"]"]);` } },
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
<div class="quiz"><div class="top"><b>Safe online</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'A bank asks for your code by phone. What do you do?',
    answers: ['Hang up', 'Tell it', 'Send it by mail'],
    right: 0,
  },
  {
    q: 'The best password?',
    answers: ['Your birthday', 'A long unusual one', '123456'],
    right: 1,
  },
  {
    q: 'The padlock in the address means …',
    answers: ['The site is honest', 'It is free', 'The way is encrypted'],
    right: 2,
  },
  {
    q: 'Public Wi-Fi?',
    answers: ['No banking there', 'Always safe', 'Faster'],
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
    q: 'A bank asks for your code by phone. What do you do?',
    answers: ['Hang up', 'Tell it', 'Send it by mail'],
    right: 0,
  },
  {
    q: 'The best password?',
    answers: ['Your birthday', 'A long unusual one', '123456'],
    right: 1,
  },
  {
    q: 'The padlock in the address means …',
    answers: ['The site is honest', 'It is free', 'The way is encrypted'],
    right: 2,
  },
  {
    q: 'Public Wi-Fi?',
    answers: ['No banking there', 'Always safe', 'Faster'],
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
});`, test: `return jsx({"do":[["click","#answers button:nth-child(1)"],["see","#question"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["see","#result"]]},["\\"The best password?\\"","[\\"4 of 4: Great!\\", true, \\"100%\\"]","[\\"A bank asks for your code by phone. What do you do?\\", false, true]","\\"2 of 4: Good, once more?\\""]);` } },
    { h: { en: 'Kitchen quiz', hi: 'Kitchen quiz' } },
    { result: 17 },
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
<div class="quiz"><div class="top"><b>Kitchen quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'What makes dough rise?',
    answers: ['Salt', 'Yeast', 'Oil'],
    right: 1,
  },
  {
    q: 'Water boils at sea level at …',
    answers: ['80 °C', '120 °C', '100 °C'],
    right: 2,
  },
  {
    q: 'What is paneer made of?',
    answers: ['Milk', 'Rice', 'Gram'],
    right: 0,
  },
  {
    q: 'Which one is a spice?',
    answers: ['Spinach', 'Cumin', 'Okra'],
    right: 1,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'What makes dough rise?',
    answers: ['Salt', 'Yeast', 'Oil'],
    right: 1,
  },
  {
    q: 'Water boils at sea level at …',
    answers: ['80 °C', '120 °C', '100 °C'],
    right: 2,
  },
  {
    q: 'What is paneer made of?',
    answers: ['Milk', 'Rice', 'Gram'],
    right: 0,
  },
  {
    q: 'Which one is a spice?',
    answers: ['Spinach', 'Cumin', 'Okra'],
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
<div class="quiz"><div class="top"><b>Kitchen quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'What makes dough rise?',
    answers: ['Salt', 'Yeast', 'Oil'],
    right: 1,
  },
  {
    q: 'Water boils at sea level at …',
    answers: ['80 °C', '120 °C', '100 °C'],
    right: 2,
  },
  {
    q: 'What is paneer made of?',
    answers: ['Milk', 'Rice', 'Gram'],
    right: 0,
  },
  {
    q: 'Which one is a spice?',
    answers: ['Spinach', 'Cumin', 'Okra'],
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
    q: 'What makes dough rise?',
    answers: ['Salt', 'Yeast', 'Oil'],
    right: 1,
  },
  {
    q: 'Water boils at sea level at …',
    answers: ['80 °C', '120 °C', '100 °C'],
    right: 2,
  },
  {
    q: 'What is paneer made of?',
    answers: ['Milk', 'Rice', 'Gram'],
    right: 0,
  },
  {
    q: 'Which one is a spice?',
    answers: ['Spinach', 'Cumin', 'Okra'],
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
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"What makes dough rise?\\", [\\"Salt\\", \\"Yeast\\", \\"Oil\\"]]","[\\"3 / 4\\", \\"50%\\", \\"What is paneer made of?\\"]"]);` } },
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
<div class="quiz"><div class="top"><b>Kitchen quiz</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'What makes dough rise?',
    answers: ['Salt', 'Yeast', 'Oil'],
    right: 1,
  },
  {
    q: 'Water boils at sea level at …',
    answers: ['80 °C', '120 °C', '100 °C'],
    right: 2,
  },
  {
    q: 'What is paneer made of?',
    answers: ['Milk', 'Rice', 'Gram'],
    right: 0,
  },
  {
    q: 'Which one is a spice?',
    answers: ['Spinach', 'Cumin', 'Okra'],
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
    q: 'What makes dough rise?',
    answers: ['Salt', 'Yeast', 'Oil'],
    right: 1,
  },
  {
    q: 'Water boils at sea level at …',
    answers: ['80 °C', '120 °C', '100 °C'],
    right: 2,
  },
  {
    q: 'What is paneer made of?',
    answers: ['Milk', 'Rice', 'Gram'],
    right: 0,
  },
  {
    q: 'Which one is a spice?',
    answers: ['Spinach', 'Cumin', 'Okra'],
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
});`, test: `return jsx({"do":[["click","#answers button:nth-child(2)"],["see","#question"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["see","#result"]]},["\\"Water boils at sea level at …\\"","[\\"4 of 4: Perfect round\\", true, \\"100%\\"]","[\\"What makes dough rise?\\", false, true]","\\"2 of 4: Not bad\\""]);` } },
    { h: { en: 'Logic puzzles', hi: 'Dimaag ke sawaal' } },
    { result: 20 },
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
<div class="quiz"><div class="top"><b>Logic puzzles</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Two fathers and two sons, but only three people?',
    answers: ['Four brothers', 'Impossible', 'Grandfather, father, son'],
    right: 2,
  },
  {
    q: 'What gets wetter while drying?',
    answers: ['A towel', 'The sun', 'Sand'],
    right: 0,
  },
  {
    q: '5 machines make 5 things in 5 minutes. 100 machines, 100 things?',
    answers: ['100 minutes', '5 minutes', '20 minutes'],
    right: 1,
  },
  {
    q: 'A bat and a ball cost 110, the bat 100 more. The ball?',
    answers: ['10', '15', '5'],
    right: 2,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'Two fathers and two sons, but only three people?',
    answers: ['Four brothers', 'Impossible', 'Grandfather, father, son'],
    right: 2,
  },
  {
    q: 'What gets wetter while drying?',
    answers: ['A towel', 'The sun', 'Sand'],
    right: 0,
  },
  {
    q: '5 machines make 5 things in 5 minutes. 100 machines, 100 things?',
    answers: ['100 minutes', '5 minutes', '20 minutes'],
    right: 1,
  },
  {
    q: 'A bat and a ball cost 110, the bat 100 more. The ball?',
    answers: ['10', '15', '5'],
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
<div class="quiz"><div class="top"><b>Logic puzzles</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Two fathers and two sons, but only three people?',
    answers: ['Four brothers', 'Impossible', 'Grandfather, father, son'],
    right: 2,
  },
  {
    q: 'What gets wetter while drying?',
    answers: ['A towel', 'The sun', 'Sand'],
    right: 0,
  },
  {
    q: '5 machines make 5 things in 5 minutes. 100 machines, 100 things?',
    answers: ['100 minutes', '5 minutes', '20 minutes'],
    right: 1,
  },
  {
    q: 'A bat and a ball cost 110, the bat 100 more. The ball?',
    answers: ['10', '15', '5'],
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
    q: 'Two fathers and two sons, but only three people?',
    answers: ['Four brothers', 'Impossible', 'Grandfather, father, son'],
    right: 2,
  },
  {
    q: 'What gets wetter while drying?',
    answers: ['A towel', 'The sun', 'Sand'],
    right: 0,
  },
  {
    q: '5 machines make 5 things in 5 minutes. 100 machines, 100 things?',
    answers: ['100 minutes', '5 minutes', '20 minutes'],
    right: 1,
  },
  {
    q: 'A bat and a ball cost 110, the bat 100 more. The ball?',
    answers: ['10', '15', '5'],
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
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"Two fathers and two sons, but only three people?\\", [\\"Four brothers\\", \\"Impossible\\", \\"Grandfather, father, son\\"]]","[\\"3 / 4\\", \\"50%\\", \\"5 machines make 5 things in 5 minutes. 100 machines, 100 things?\\"]"]);` } },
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
<div class="quiz"><div class="top"><b>Logic puzzles</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'Two fathers and two sons, but only three people?',
    answers: ['Four brothers', 'Impossible', 'Grandfather, father, son'],
    right: 2,
  },
  {
    q: 'What gets wetter while drying?',
    answers: ['A towel', 'The sun', 'Sand'],
    right: 0,
  },
  {
    q: '5 machines make 5 things in 5 minutes. 100 machines, 100 things?',
    answers: ['100 minutes', '5 minutes', '20 minutes'],
    right: 1,
  },
  {
    q: 'A bat and a ball cost 110, the bat 100 more. The ball?',
    answers: ['10', '15', '5'],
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
    q: 'Two fathers and two sons, but only three people?',
    answers: ['Four brothers', 'Impossible', 'Grandfather, father, son'],
    right: 2,
  },
  {
    q: 'What gets wetter while drying?',
    answers: ['A towel', 'The sun', 'Sand'],
    right: 0,
  },
  {
    q: '5 machines make 5 things in 5 minutes. 100 machines, 100 things?',
    answers: ['100 minutes', '5 minutes', '20 minutes'],
    right: 1,
  },
  {
    q: 'A bat and a ball cost 110, the bat 100 more. The ball?',
    answers: ['10', '15', '5'],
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
});`, test: `return jsx({"do":[["click","#answers button:nth-child(3)"],["see","#question"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(1)"],["see","#result"]]},["\\"What gets wetter while drying?\\"","[\\"4 of 4: You are an expert\\", true, \\"100%\\"]","[\\"Two fathers and two sons, but only three people?\\", false, true]","\\"2 of 4: You know a lot\\""]);` } },
    { h: { en: 'Geography', hi: 'Geography' } },
    { result: 23 },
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
<div class="quiz"><div class="top"><b>Geography</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'The biggest ocean?',
    answers: ['Pacific', 'Atlantic', 'Indian'],
    right: 0,
  },
  {
    q: 'Which country has most people?',
    answers: ['China', 'India', 'USA'],
    right: 1,
  },
  {
    q: 'The longest river of Africa?',
    answers: ['Congo', 'Niger', 'Nile'],
    right: 2,
  },
  {
    q: 'Capital of Japan?',
    answers: ['Tokyo', 'Kyoto', 'Osaka'],
    right: 0,
  },
];
let given = [];

// Step 1: write here`, solution: `const questions = [
  {
    q: 'The biggest ocean?',
    answers: ['Pacific', 'Atlantic', 'Indian'],
    right: 0,
  },
  {
    q: 'Which country has most people?',
    answers: ['China', 'India', 'USA'],
    right: 1,
  },
  {
    q: 'The longest river of Africa?',
    answers: ['Congo', 'Niger', 'Nile'],
    right: 2,
  },
  {
    q: 'Capital of Japan?',
    answers: ['Tokyo', 'Kyoto', 'Osaka'],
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
<div class="quiz"><div class="top"><b>Geography</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'The biggest ocean?',
    answers: ['Pacific', 'Atlantic', 'Indian'],
    right: 0,
  },
  {
    q: 'Which country has most people?',
    answers: ['China', 'India', 'USA'],
    right: 1,
  },
  {
    q: 'The longest river of Africa?',
    answers: ['Congo', 'Niger', 'Nile'],
    right: 2,
  },
  {
    q: 'Capital of Japan?',
    answers: ['Tokyo', 'Kyoto', 'Osaka'],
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
    q: 'The biggest ocean?',
    answers: ['Pacific', 'Atlantic', 'Indian'],
    right: 0,
  },
  {
    q: 'Which country has most people?',
    answers: ['China', 'India', 'USA'],
    right: 1,
  },
  {
    q: 'The longest river of Africa?',
    answers: ['Congo', 'Niger', 'Nile'],
    right: 2,
  },
  {
    q: 'Capital of Japan?',
    answers: ['Tokyo', 'Kyoto', 'Osaka'],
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
show();`, test: `return jsx({"do":[["x","[see('#count'), document.querySelector('#bar i').style.width, see('#question'), see('#answers button')]"],["x","(() => { given = [0, 0]; show(); return [see('#count'), document.querySelector('#bar i').style.width, see('#question')]; })()"]]},["[\\"1 / 4\\", \\"0%\\", \\"The biggest ocean?\\", [\\"Pacific\\", \\"Atlantic\\", \\"Indian\\"]]","[\\"3 / 4\\", \\"50%\\", \\"The longest river of Africa?\\"]"]);` } },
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
<div class="quiz"><div class="top"><b>Geography</b><span id="count"></span></div><div id="bar"><i></i></div><div id="play"><h2 id="question"></h2><div id="answers"></div></div><p id="result" hidden></p><button id="again" hidden>Play again</button></div>`, starter: `const questions = [
  {
    q: 'The biggest ocean?',
    answers: ['Pacific', 'Atlantic', 'Indian'],
    right: 0,
  },
  {
    q: 'Which country has most people?',
    answers: ['China', 'India', 'USA'],
    right: 1,
  },
  {
    q: 'The longest river of Africa?',
    answers: ['Congo', 'Niger', 'Nile'],
    right: 2,
  },
  {
    q: 'Capital of Japan?',
    answers: ['Tokyo', 'Kyoto', 'Osaka'],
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
    q: 'The biggest ocean?',
    answers: ['Pacific', 'Atlantic', 'Indian'],
    right: 0,
  },
  {
    q: 'Which country has most people?',
    answers: ['China', 'India', 'USA'],
    right: 1,
  },
  {
    q: 'The longest river of Africa?',
    answers: ['Congo', 'Niger', 'Nile'],
    right: 2,
  },
  {
    q: 'Capital of Japan?',
    answers: ['Tokyo', 'Kyoto', 'Osaka'],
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
});`, test: `return jsx({"do":[["click","#answers button:nth-child(1)"],["see","#question"],["click","#answers button:nth-child(2)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(1)"],["x","[see('#result'), document.querySelector('#play').hidden, document.querySelector('#bar i').style.width]"],["click","#again"],["x","[see('#question'), document.querySelector('#play').hidden, document.querySelector('#result').hidden]"],["click","#answers button:nth-child(1)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(3)"],["click","#answers button:nth-child(2)"],["see","#result"]]},["\\"Which country has most people?\\"","[\\"4 of 4: Great!\\", true, \\"100%\\"]","[\\"The biggest ocean?\\", false, true]","\\"2 of 4: Good, once more?\\""]);` } },
  ],
};
