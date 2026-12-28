export default {
  id: 'js-big-language',
  title: { en: 'Learning languages (like Duolingo)', hi: 'Bhasha seekhna (Duolingo jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`nearlyRight\`. Be friendly: compare without big letters, signs \`.,!?\` and double spaces. Right: \`'right'\`; exactly one letter different (replaced, missing or too many): \`'typo'\`; otherwise \`'wrong'\`.

- \`nearlyRight('I drink tea', 'i drink  tea!')\` → \`"right"\`
- \`nearlyRight('I drink tea', 'I drink tee')\` → \`"typo"\``, hi: `Function \`nearlyRight\` likho. Dostana raho: bade letters, \`.,!?\` aur double spaces ke bina compare. Sahi: \`'right'\`; bas ek letter alag (badla, kam ya zyada): \`'typo'\`; warna \`'wrong'\`.

- \`nearlyRight('I drink tea', 'i drink  tea!')\` → \`"right"\`
- \`nearlyRight('I drink tea', 'I drink tee')\` → \`"typo"\`` }, starter: `function nearlyRight(want, got) {
  
}`, solution: `function nearlyRight(want, got) {
  const clean = (t) =>
    t
      .toLowerCase()
      .replace(/[.,!?]/g, '')
      .replace(/\\s+/g, ' ')
      .trim();
  const [a, b] = [clean(want), clean(got)];
  if (a === b) return 'right';
  const [long, short] = a.length >= b.length ? [a, b] : [b, a];
  if (long.length - short.length > 1) return 'wrong';
  let i = 0;
  while (i < short.length && long[i] === short[i]) i++;
  const rest =
    long.length === short.length ? short.slice(i + 1) : short.slice(i);
  return long.slice(i + 1) === rest ? 'typo' : 'wrong';
}`, test: `return jsx({"f":"nearlyRight","args":["'I drink tea', 'i drink  tea!'","'I drink tea', 'I drink tee'","'I drink tea', 'I drnk tea'","'I drink tea', 'I eat'"]},["\\"right\\"","\\"typo\\"","\\"typo\\"","\\"wrong\\""]);` } },
    { exercise: { task: { en: `Write the function \`heartsLeft\`. 5 hearts; a wrong answer costs one; one comes back every 4 hours (never more than 5). \`events\` = hours of the mistakes (sorted), \`now\` the present hour. How many are left? The recovery clock begins with the first lost heart.

- \`heartsLeft([1, 1, 2], 2)\` → \`2\`
- \`heartsLeft([1, 1, 2], 9)\` → \`4\``, hi: `Function \`heartsLeft\` likho. 5 hearts; galat jawab ek leta hai; har 4 ghante ek wapas (5 se zyada nahi). \`events\` = galtiyon ke ghante (sorted), \`now\` abhi. Kitne bache? Wapsi ki ghadi pehle khoye heart se.

- \`heartsLeft([1, 1, 2], 2)\` → \`2\`
- \`heartsLeft([1, 1, 2], 9)\` → \`4\`` }, starter: `function heartsLeft(events, now) {
  
}`, solution: `function heartsLeft(events, now) {
  let hearts = 5;
  let since = 0;
  const until = (t) => {
    while (hearts < 5 && t - since >= 4) {
      hearts++;
      since += 4;
    }
  };
  for (const t of events) {
    until(t);
    if (hearts === 5) since = t;
    hearts = Math.max(0, hearts - 1);
  }
  until(now);
  return hearts;
}`, test: 'return jsx({"f":"heartsLeft","args":["[1, 1, 2], 2","[1, 1, 2], 9","[], 5","[0, 0, 0, 0, 0], 3"]},["2","4","5","0"]);' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `task()` shows a task: `#ask` the sentence, `#words` a button for each word of `want` and `extra`, sorted alphabetically (any case), `#line` empty. A click on a word moves the button into `#line`, a click there brings it back (to the end of `#words`). `#check` is only enabled if `#line` has words.', hi: '**Step 1.** `task()` ek task dikhaye: `#ask` vaakya, `#words` mein `want` aur `extra` ke har word ka button, alphabetically (koi bhi case), `#line` khaali. Word par click button ko `#line` mein, wahan click wapas (`#words` ke ant mein). `#check` sirf `#line` mein words hon tab enabled.' }, html: `<style data-cs>
@layer base {
  html { background: #fffaf0; } body { max-width: 400px; margin: auto; padding: 20px; color: #33302a; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; } .top { height: 14px; border-radius: 14px; background: #ece4d4; overflow: hidden; } #bar { display: block; width: 0; height: 100%; border-radius: 14px; background: #2a9d8f; transition: width .3s; } #ask { font-size: 24px; font-weight: 700; } #line { display: flex; flex-wrap: wrap; gap: 8px; min-height: 60px; padding-bottom: 8px; border-bottom: 2px solid #ece4d4; } #words { display: flex; flex-wrap: wrap; gap: 8px; min-height: 60px; margin: 20px 0; } #line button, #words button { height: 48px; padding: 0 16px; border: 2px solid #ddd3bf; border-bottom-width: 5px; border-radius: 14px; background: white; font: inherit; font-size: 18px; } #check { width: 100%; padding: 15px; border: 0; border-radius: 16px; background: #2a9d8f; color: white; font: inherit; font-weight: 800; } #check:disabled { background: #ddd3bf; } #say { font-weight: 700; }
}
</style>
<div class="top"><i id="bar"></i></div><p id="ask"></p><div id="line"></div><div id="words"></div><button id="check" disabled>Check</button><p id="say"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const TASKS = [
  {
    ask: 'Main chai peeta hoon',
    want: 'I drink tea',
    extra: ['eat', 'milk'],
  },
  {
    ask: 'Wo kitaab padhti hai',
    want: 'She reads a book',
    extra: ['he', 'the'],
  },
];
let at = 0;
let right = 0;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TASKS = [
  {
    ask: 'Main chai peeta hoon',
    want: 'I drink tea',
    extra: ['eat', 'milk'],
  },
  {
    ask: 'Wo kitaab padhti hai',
    want: 'She reads a book',
    extra: ['he', 'the'],
  },
];
let at = 0;
let right = 0;

function task() {
  const t = TASKS[at];
  $('#ask').textContent = t.ask;
  $('#say').textContent = '';
  $('#line').replaceChildren();
  const words = [...t.want.split(' '), ...t.extra].sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase()),
  );
  $('#words').replaceChildren(
    ...words.map((w) =>
      Object.assign(document.createElement('button'), { textContent: w }),
    ),
  );
  $('#check').disabled = true;
}
for (const [here, there] of [
  ['#words', '#line'],
  ['#line', '#words'],
]) {
  $(here).addEventListener('click', (event) => {
    if (!event.target.matches('button')) return;
    $(there).append(event.target);
    $('#check').disabled = !$('#line').children.length;
  });
}
task();`, test: `return jsx({"do":[["x","[see('#ask'), see('#words button'), document.querySelector('#check').disabled]"],["click","#words button:nth-child(3)"],["click","#words button:nth-child(1)"],["x","[see('#line button'), document.querySelectorAll('#words button').length, document.querySelector('#check').disabled]"],["click","#line button:nth-child(1)"],["x","see('#words button')"]]},["[\\"Main chai peeta hoon\\", [\\"drink\\", \\"eat\\", \\"I\\", \\"milk\\", \\"tea\\"], true]","[[\\"I\\", \\"drink\\"], 3, false]","[\\"eat\\", \\"milk\\", \\"tea\\", \\"I\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#check`: right: `#say` `Well done!`; wrong: `Correct: I drink tea`, and the task is put at the end of `TASKS` once more. The bar shows the finished share (`right / number of different tasks`). After 80 ms the next task comes; after the last one `#say` says `Lesson finished` and `#check` stays disabled.', hi: '**Step 2.** `#check`: sahi: `#say` `Well done!`; galat: `Correct: I drink tea`, aur task `TASKS` ke ant mein phir se. Bar poora hissa dikhaye (`right / alag tasks ki ginti`). 80 ms baad agla task; aakhri ke baad `#say` `Lesson finished`, `#check` disabled.' }, html: `<style data-cs>
@layer base {
  html { background: #fffaf0; } body { max-width: 400px; margin: auto; padding: 20px; color: #33302a; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; } .top { height: 14px; border-radius: 14px; background: #ece4d4; overflow: hidden; } #bar { display: block; width: 0; height: 100%; border-radius: 14px; background: #2a9d8f; transition: width .3s; } #ask { font-size: 24px; font-weight: 700; } #line { display: flex; flex-wrap: wrap; gap: 8px; min-height: 60px; padding-bottom: 8px; border-bottom: 2px solid #ece4d4; } #words { display: flex; flex-wrap: wrap; gap: 8px; min-height: 60px; margin: 20px 0; } #line button, #words button { height: 48px; padding: 0 16px; border: 2px solid #ddd3bf; border-bottom-width: 5px; border-radius: 14px; background: white; font: inherit; font-size: 18px; } #check { width: 100%; padding: 15px; border: 0; border-radius: 16px; background: #2a9d8f; color: white; font: inherit; font-weight: 800; } #check:disabled { background: #ddd3bf; } #say { font-weight: 700; }
}
</style>
<div class="top"><i id="bar"></i></div><p id="ask"></p><div id="line"></div><div id="words"></div><button id="check" disabled>Check</button><p id="say"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const TASKS = [
  {
    ask: 'Main chai peeta hoon',
    want: 'I drink tea',
    extra: ['eat', 'milk'],
  },
  {
    ask: 'Wo kitaab padhti hai',
    want: 'She reads a book',
    extra: ['he', 'the'],
  },
];
let at = 0;
let right = 0;

function task() {
  const t = TASKS[at];
  $('#ask').textContent = t.ask;
  $('#say').textContent = '';
  $('#line').replaceChildren();
  const words = [...t.want.split(' '), ...t.extra].sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase()),
  );
  $('#words').replaceChildren(
    ...words.map((w) =>
      Object.assign(document.createElement('button'), { textContent: w }),
    ),
  );
  $('#check').disabled = true;
}
for (const [here, there] of [
  ['#words', '#line'],
  ['#line', '#words'],
]) {
  $(here).addEventListener('click', (event) => {
    if (!event.target.matches('button')) return;
    $(there).append(event.target);
    $('#check').disabled = !$('#line').children.length;
  });
}
task();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TASKS = [
  {
    ask: 'Main chai peeta hoon',
    want: 'I drink tea',
    extra: ['eat', 'milk'],
  },
  {
    ask: 'Wo kitaab padhti hai',
    want: 'She reads a book',
    extra: ['he', 'the'],
  },
];
let at = 0;
let right = 0;

function task() {
  const t = TASKS[at];
  $('#ask').textContent = t.ask;
  $('#say').textContent = '';
  $('#line').replaceChildren();
  const words = [...t.want.split(' '), ...t.extra].sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase()),
  );
  $('#words').replaceChildren(
    ...words.map((w) =>
      Object.assign(document.createElement('button'), { textContent: w }),
    ),
  );
  $('#check').disabled = true;
}
for (const [here, there] of [
  ['#words', '#line'],
  ['#line', '#words'],
]) {
  $(here).addEventListener('click', (event) => {
    if (!event.target.matches('button')) return;
    $(there).append(event.target);
    $('#check').disabled = !$('#line').children.length;
  });
}
task();

const all = TASKS.length;
$('#check').addEventListener('click', () => {
  const t = TASKS[at];
  const got = [...$('#line').children].map((b) => b.textContent).join(' ');
  $('#check').disabled = true;
  if (got === t.want) {
    right++;
    $('#say').textContent = 'Well done!';
  } else {
    TASKS.push(t);
    $('#say').textContent = \`Correct: \${t.want}\`;
  }
  $('#bar').style.width = \`\${(right / all) * 100}%\`;
  setTimeout(() => {
    at++;
    if (at < TASKS.length) task();
    else $('#say').textContent = 'Lesson finished';
  }, 80);
});`, test: `return jsx({"do":[["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const answer = async (text) => { for (const w of text.split(' ')) [...document.querySelectorAll('#words button')].find((b) => b.textContent === w).click(); document.querySelector('#check').click(); const s = [see('#say'), document.querySelector('#bar').style.width]; await wait(130); return s; }; const r = [await answer('I eat tea'), await answer('She reads a book'), await answer('I drink tea')]; return [...r, see('#say'), TASKS.length]; })()"]]},["[[\\"Correct: I drink tea\\", \\"0%\\"], [\\"Well done!\\", \\"50%\\"], [\\"Well done!\\", \\"100%\\"], \\"Lesson finished\\", 3]"]);` } },
  ],
};
