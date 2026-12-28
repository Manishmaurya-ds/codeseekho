export default {
  id: 'js-big-learn',
  title: { en: 'A learning platform (like Coursera, Udemy)', hi: 'Learning platform (Coursera, Udemy jaisa)' },
  blocks: [
    { en: 'You are using one right now! Lessons, progress, quiz, certificate. Most important: progress must **never** get lost.', hi: 'Abhi tum ek use kar rahe ho! Lessons, progress, quiz, certificate. Sabse zaroori: progress **kabhi** na khoye.' },
    { exercise: { task: { en: `Write the function \`unlocked\`. A lesson is open if all that it \`needs\` is done. \`lessons\` = \`[{ id, needs: [] }]\`, \`done\` list of ids. Give the ids that are open and not done yet.

- \`unlocked([{ id: 'a', needs: [] }], ['a'])\` → \`[]\``, hi: `Function \`unlocked\` likho. Lesson khula agar jo \`needs\` wo sab done. \`lessons\` = \`[{ id, needs: [] }]\`, \`done\` ids ki list. Khule aur abhi na kiye ids do.

- \`unlocked([{ id: 'a', needs: [] }], ['a'])\` → \`[]\`` }, starter: `function unlocked(lessons, done) {
  
}`, solution: `function unlocked(lessons, done) {
  return lessons
    .filter(
      (l) => !done.includes(l.id) && l.needs.every((n) => done.includes(n)),
    )
    .map((l) => l.id);
}`, test: `return jsx({"f":"unlocked","args":["[{ id: 'a', needs: [] }, { id: 'b', needs: ['a'] }, { id: 'c', needs: ['a', 'b'] }, { id: 'd', needs: ['a'] }], ['a']","[{ id: 'a', needs: [] }], ['a']"]},["[\\"b\\", \\"d\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`mergeProgress\`. Phone and computer have different progress \`{ lesson: percent }\`. Join both: the greater value wins, all lessons, alphabetical order.

- \`mergeProgress({ css: 40, html: 100 }, { css: 70, js: 5 })\` → \`{ css: 70, html: 100, js: 5 }\`
- \`mergeProgress({}, {})\` → \`{}\``, hi: `Function \`mergeProgress\` likho. Phone aur computer ka alag progress \`{ lesson: percent }\`. Jodo: badi value jeete, saare lessons, alphabetical order.

- \`mergeProgress({ css: 40, html: 100 }, { css: 70, js: 5 })\` → \`{ css: 70, html: 100, js: 5 }\`
- \`mergeProgress({}, {})\` → \`{}\`` }, starter: `function mergeProgress(a, b) {
  
}`, solution: `function mergeProgress(a, b) {
  return Object.fromEntries(
    [...new Set([...Object.keys(a), ...Object.keys(b)])]
      .sort()
      .map((k) => [k, Math.max(a[k] ?? 0, b[k] ?? 0)]),
  );
}`, test: 'return jsx({"f":"mergeProgress","args":["{ css: 40, html: 100 }, { css: 70, js: 5 }","{}, {}"]},["{ css: 70, html: 100, js: 5 }","{}"]);' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `render()`: each lesson a button in `#list` (`<li><button><span>Values</span><span>✓</span></button></li>`): finished ones with class `done` and `✓`, the next one with `Start`, later ones `disabled` with `🔒`. The bar and `#info` (`2 of 5 lessons, 40 %`). A click on the open one finishes it.', hi: '**Step 1.** `render()`: har lesson `#list` mein button (`<li><button><span>Values</span><span>✓</span></button></li>`): kiye hue class `done` aur `✓`, agla `Start`, baad ke `disabled` `🔒`. Bar aur `#info` (`2 of 5 lessons, 40 %`). Khule par click use khatam kare.' }, html: `<style data-cs>
@layer base {
  html { background: #eef1fb; } body { max-width: 440px; margin: auto; padding: 14px; color: #1c2140; font-family: system-ui, sans-serif; } header { padding: 22px; border-radius: 24px; background: #2b2f77; color: white; } h2 { margin: 0 0 14px; } .bar { height: 10px; border-radius: 10px; background: #ffffff33; overflow: hidden; } .bar i { display: block; height: 100%; width: 0; background: #ffd166; transition: width .3s; } header small { display: block; margin-top: 8px; color: #c8cbf5; } #list { padding: 0; list-style: none; } #list button { display: flex; justify-content: space-between; width: 100%; padding: 16px 18px; margin-bottom: 8px; border: 0; border-radius: 16px; background: white; color: inherit; font: inherit; text-align: left; } #list button:disabled { background: none; color: #9298b8; } #list .done { background: #d8f3e3; } #paper { padding: 26px; border: 10px double #ffd166; background: white; text-align: center; font-family: Georgia, serif; } #paper h3 { margin: 6px 0; font-size: 28px; }
}
</style>
<header><h2>JavaScript in a week</h2><div class="bar"><i></i></div><small id="info"></small></header><ol id="list"></ol><section id="paper" hidden><p>This certifies that</p><h3 contenteditable="plaintext-only">Your name</h3><p id="for"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const LESSONS = ['Values', 'Decisions', 'Functions', 'Lists', 'The page'];
let done = 0;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const LESSONS = ['Values', 'Decisions', 'Functions', 'Lists', 'The page'];
let done = 0;

function render() {
  $('#list').innerHTML = LESSONS.map(
    (l, i) =>
      \`<li><button class="\${i < done ? 'done' : ''}" \${i > done ? 'disabled' : ''}><span>\${l}</span><span>\${i < done ? '✓' : i === done ? 'Start' : '🔒'}</span></button></li>\`,
  ).join('');
  const p = Math.round((done / LESSONS.length) * 100);
  $('.bar i').style.width = \`\${p}%\`;
  $('#info').textContent = \`\${done} of \${LESSONS.length} lessons, \${p} %\`;
}
$('#list').addEventListener('click', (event) => {
  const i = [...$('#list').children].indexOf(event.target.closest('li'));
  if (i !== done) return;
  done++;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#info'), document.querySelectorAll('#list button:disabled').length]"],["click","#list li:nth-child(1) button"],["click","#list li:nth-child(1) button"],["click","#list li:nth-child(2) button"],["x","[see('#info'), see('.done span:first-child'), document.querySelector('.bar i').style.width]"]]},["[\\"0 of 5 lessons, 0 %\\", 4]","[\\"2 of 5 lessons, 40 %\\", [\\"Values\\", \\"Decisions\\"], \\"40%\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `store()` keeps `done` in `localStorage` (`course`) after each click, `load()` brings it back (nonsense counts as 0, never more than 5). When all lessons are done, `#paper` appears with `for JavaScript in a week` in `#for`; the name can be edited and `print()` would put it on paper.', hi: '**Step 2.** `store()` har click ke baad `done` `localStorage` (`course`) mein rakhe, `load()` wapas laaye (bakwaas = 0, 5 se zyada kabhi nahi). Sab lessons done: `#paper` dikhe, `#for` mein `for JavaScript in a week`; naam edit ho sakta hai, `print()` kaagaz par daale.' }, html: `<style data-cs>
@layer base {
  html { background: #eef1fb; } body { max-width: 440px; margin: auto; padding: 14px; color: #1c2140; font-family: system-ui, sans-serif; } header { padding: 22px; border-radius: 24px; background: #2b2f77; color: white; } h2 { margin: 0 0 14px; } .bar { height: 10px; border-radius: 10px; background: #ffffff33; overflow: hidden; } .bar i { display: block; height: 100%; width: 0; background: #ffd166; transition: width .3s; } header small { display: block; margin-top: 8px; color: #c8cbf5; } #list { padding: 0; list-style: none; } #list button { display: flex; justify-content: space-between; width: 100%; padding: 16px 18px; margin-bottom: 8px; border: 0; border-radius: 16px; background: white; color: inherit; font: inherit; text-align: left; } #list button:disabled { background: none; color: #9298b8; } #list .done { background: #d8f3e3; } #paper { padding: 26px; border: 10px double #ffd166; background: white; text-align: center; font-family: Georgia, serif; } #paper h3 { margin: 6px 0; font-size: 28px; }
}
</style>
<header><h2>JavaScript in a week</h2><div class="bar"><i></i></div><small id="info"></small></header><ol id="list"></ol><section id="paper" hidden><p>This certifies that</p><h3 contenteditable="plaintext-only">Your name</h3><p id="for"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const LESSONS = ['Values', 'Decisions', 'Functions', 'Lists', 'The page'];
let done = 0;

function render() {
  $('#list').innerHTML = LESSONS.map(
    (l, i) =>
      \`<li><button class="\${i < done ? 'done' : ''}" \${i > done ? 'disabled' : ''}><span>\${l}</span><span>\${i < done ? '✓' : i === done ? 'Start' : '🔒'}</span></button></li>\`,
  ).join('');
  const p = Math.round((done / LESSONS.length) * 100);
  $('.bar i').style.width = \`\${p}%\`;
  $('#info').textContent = \`\${done} of \${LESSONS.length} lessons, \${p} %\`;
}
$('#list').addEventListener('click', (event) => {
  const i = [...$('#list').children].indexOf(event.target.closest('li'));
  if (i !== done) return;
  done++;
  render();
});
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const LESSONS = ['Values', 'Decisions', 'Functions', 'Lists', 'The page'];
let done = 0;

function render() {
  $('#list').innerHTML = LESSONS.map(
    (l, i) =>
      \`<li><button class="\${i < done ? 'done' : ''}" \${i > done ? 'disabled' : ''}><span>\${l}</span><span>\${i < done ? '✓' : i === done ? 'Start' : '🔒'}</span></button></li>\`,
  ).join('');
  const p = Math.round((done / LESSONS.length) * 100);
  $('.bar i').style.width = \`\${p}%\`;
  $('#info').textContent = \`\${done} of \${LESSONS.length} lessons, \${p} %\`;
}
$('#list').addEventListener('click', (event) => {
  const i = [...$('#list').children].indexOf(event.target.closest('li'));
  if (i !== done) return;
  done++;
  render();
});
render();

function store() {
  localStorage.setItem('course', done);
  $('#paper').hidden = done < LESSONS.length;
  $('#for').textContent = 'for JavaScript in a week';
}
function load() {
  const n = Math.trunc(Number(localStorage.getItem('course')));
  done = Math.min(LESSONS.length, Math.max(0, n || 0));
  render();
  store();
}
$('#list').addEventListener('click', store);
load();`, test: `return jsx({"do":[["click","#list li:nth-child(1) button"],["x","[localStorage.getItem('course'), document.querySelector('#paper').hidden]"],["x","(() => { const r = []; for (const x of ['4', 'abc', '99', '-3']) { localStorage.setItem('course', x); load(); r.push(done); } return r; })()"],["x","(() => { localStorage.setItem('course', '5'); load(); return [document.querySelector('#paper').hidden, see('#for'), see('#info')]; })()"]]},["[\\"1\\", true]","[4, 0, 5, 0]","[false, \\"for JavaScript in a week\\", \\"5 of 5 lessons, 100 %\\"]"]);` } },
  ],
};
