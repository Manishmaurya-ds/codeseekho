export default {
  id: 'js-big-ask',
  title: { en: 'Questions and answers (like Quora)', hi: 'Sawaal aur jawab (Quora jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`answerOrder\`. \`answers\` = \`[{ by, votes, accepted }]\`: the accepted one first, then by votes, equal: as they came. Give the names.

- \`answerOrder([{ by: 'a', votes: 9 }, { by: 'b', votes: 2, accepted: true }, { by: 'c', votes: 9 }, { by: 'd', votes: 12 }])\` → \`["b", "d", "a", "c"]\`
- \`answerOrder([])\` → \`[]\``, hi: `Function \`answerOrder\` likho. \`answers\` = \`[{ by, votes, accepted }]\`: accepted pehle, phir votes se, barabar: jaise aaye. Naam do.

- \`answerOrder([{ by: 'a', votes: 9 }, { by: 'b', votes: 2, accepted: true }, { by: 'c', votes: 9 }, { by: 'd', votes: 12 }])\` → \`["b", "d", "a", "c"]\`
- \`answerOrder([])\` → \`[]\`` }, starter: `function answerOrder(answers) {
  
}`, solution: `function answerOrder(answers) {
  return answers
    .toSorted(
      (x, y) =>
        Boolean(y.accepted) - Boolean(x.accepted) || y.votes - x.votes,
    )
    .map((a) => a.by);
}`, test: `return jsx({"f":"answerOrder","args":["[{ by: 'a', votes: 9 }, { by: 'b', votes: 2, accepted: true }, { by: 'c', votes: 9 }, { by: 'd', votes: 12 }]","[]"]},["[\\"b\\", \\"d\\", \\"a\\", \\"c\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`reputation\`. Points of a person from events: \`up\` +10, \`down\` −2, \`accepted\` +15, \`spam\` −100; never below 1; more than 200 points per day from \`up\` do not count. \`events\` = \`[{ day, what }]\`. Begin with 1 and handle the days in order.

- \`reputation([{ day: 1, what: 'up' }, { day: 1, what: 'accepted' }, { day: 2, what: 'down' }])\` → \`24\`
- \`reputation(Array(25).fill({ day: 1, what: 'up' }))\` → \`201\``, hi: `Function \`reputation\` likho. Events se insaan ke points: \`up\` +10, \`down\` −2, \`accepted\` +15, \`spam\` −100; 1 se kam kabhi nahi; \`up\` se din ke 200 se zyada nahi. \`events\` = \`[{ day, what }]\`. 1 se shuru, order mein.

- \`reputation([{ day: 1, what: 'up' }, { day: 1, what: 'accepted' }, { day: 2, what: 'down' }])\` → \`24\`
- \`reputation(Array(25).fill({ day: 1, what: 'up' }))\` → \`201\`` }, starter: `function reputation(events) {
  
}`, solution: `function reputation(events) {
  let points = 1;
  const ups = {};
  for (const { day, what } of events) {
    let p = { up: 10, down: -2, accepted: 15, spam: -100 }[what];
    if (what === 'up') {
      ups[day] = (ups[day] ?? 0) + 10;
      if (ups[day] > 200) p = 0;
    }
    points = Math.max(1, points + p);
  }
  return points;
}`, test: `return jsx({"f":"reputation","args":["[{ day: 1, what: 'up' }, { day: 1, what: 'accepted' }, { day: 2, what: 'down' }]","Array(25).fill({ day: 1, what: 'up' })","[{ day: 1, what: 'spam' }, { day: 1, what: 'up' }]"]},["24","201","11"]);` } },
    { exercise: { task: { en: `Write the function \`sameQuestion\`. "Was it asked before?" Compare the words (small letters, only letters and digits, without the words \`how what is the a to do i in of\`): common / all different. Give the best older question if it reaches 0.5, otherwise \`null\`.

- \`sameQuestion('How do I center a div?', ['What is a closure', 'How to center the div in CSS'])\` → \`"How to center the div in CSS"\`
- \`sameQuestion('tea or coffee', ['How to center a div'])\` → \`null\``, hi: `Function \`sameQuestion\` likho. "Pehle poocha gaya?" Words compare karo (chhote letters, sirf letters aur digits, bina \`how what is the a to do i in of\`): common / saare alag. Sabse achha purana sawaal agar 0.5 tak, warna \`null\`.

- \`sameQuestion('How do I center a div?', ['What is a closure', 'How to center the div in CSS'])\` → \`"How to center the div in CSS"\`
- \`sameQuestion('tea or coffee', ['How to center a div'])\` → \`null\`` }, starter: `function sameQuestion(text, old) {
  
}`, solution: `function sameQuestion(text, old) {
  const words = (t) =>
    new Set(
      (t.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter(
        (w) => !'how what is the a to do i in of'.split(' ').includes(w),
      ),
    );
  const mine = words(text);
  let best = null;
  let top = 0.5;
  for (const q of old) {
    const other = words(q);
    const all = new Set([...mine, ...other]);
    const s = [...mine].filter((w) => other.has(w)).length / all.size;
    if (s >= top) {
      best = q;
      top = s;
    }
  }
  return best;
}`, test: `return jsx({"f":"sameQuestion","args":["'How do I center a div?', ['What is a closure', 'How to center the div in CSS']","'tea or coffee', ['How to center a div']"]},["\\"How to center the div in CSS\\"","null"]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `render()` draws the answers (accepted first, then by votes): `<article><b>Dev</b><p>text</p><button class="up">▲ 21</button><button class="yes">Accept</button></article>`; the accepted one has the class `ok` and the button says `✓ Accepted`. Only **one** can be accepted; a second click takes it back. `▲` adds a vote (once per answer, `disabled` afterwards).', hi: '**Step 1.** `render()` answers draw kare (accepted pehle, phir votes): `<article><b>Dev</b><p>text</p><button class="up">▲ 21</button><button class="yes">Accept</button></article>`; accepted par class `ok`, button `✓ Accepted`. Sirf **ek** accept; doosra click wapas. `▲` vote jode (har answer ek baar, phir `disabled`).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf9f0; } body { max-width: 460px; margin: auto; padding: 16px; color: #2b2417; font-family: Georgia, 'Times New Roman', serif; } h2 { font-size: 25px; line-height: 1.25; margin: 0 0 16px; } #q { box-sizing: border-box; width: 100%; padding: 13px 15px; border: 1px solid #ddd0b4; border-radius: 4px; background: white; font: inherit; } #hint { min-height: 22px; color: #9a3412; }
  article { padding: 16px 0; border-top: 1px solid #ddd0b4; } article.ok { padding-left: 14px; border-left: 5px solid #3f7d3a; } article p { margin: 6px 0 12px; font-size: 17px; line-height: 1.55; } article button { margin-right: 8px; padding: 7px 14px; border: 1px solid #ddd0b4; border-radius: 4px; background: white; font: inherit; font-size: 15px; } mark { background: #fbe3a2; }
}
</style>
<h2>How do I make tea without sugar taste good?</h2>
<input id="q" placeholder="Ask something new …"><p id="hint"></p>
<div id="answers"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const answers = [
  {
    by: 'Asha',
    text: 'Add ginger and a little cardamom. Boil it longer.',
    votes: 14,
    accepted: false,
  },
  {
    by: 'Dev',
    text: 'Use fresh milk and good leaves.',
    votes: 21,
    accepted: false,
  },
  { by: 'Ravi', text: 'Drink coffee.', votes: 3, accepted: false },
];
const old = [
  'How do I clean a teapot?',
  'Which milk is best for tea?',
  'How long should tea boil?',
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const answers = [
  {
    by: 'Asha',
    text: 'Add ginger and a little cardamom. Boil it longer.',
    votes: 14,
    accepted: false,
  },
  {
    by: 'Dev',
    text: 'Use fresh milk and good leaves.',
    votes: 21,
    accepted: false,
  },
  { by: 'Ravi', text: 'Drink coffee.', votes: 3, accepted: false },
];
const old = [
  'How do I clean a teapot?',
  'Which milk is best for tea?',
  'How long should tea boil?',
];

function render() {
  const list = answers.toSorted(
    (a, b) => b.accepted - a.accepted || b.votes - a.votes,
  );
  $('#answers').replaceChildren(
    ...list.map((a) => {
      const e = document.createElement('article');
      e.className = a.accepted ? 'ok' : '';
      e.innerHTML = \`<b>\${a.by}</b><p></p><button class="up" \${a.voted ? 'disabled' : ''}>▲ \${a.votes}</button><button class="yes">\${a.accepted ? '✓ Accepted' : 'Accept'}</button>\`;
      e.querySelector('p').textContent = a.text;
      e.querySelector('.up').addEventListener('click', () => {
        a.votes++;
        a.voted = true;
        render();
      });
      e.querySelector('.yes').addEventListener('click', () => {
        const on = !a.accepted;
        for (const x of answers) x.accepted = false;
        a.accepted = on;
        render();
      });
      return e;
    }),
  );
}
render();`, test: `return jsx({"do":[["x","[see('article b'), see('.up')]"],["click","article:nth-child(3) .yes"],["x","[see('article b'), see('.ok .yes')]"],["click","article:nth-child(2) .yes"],["x","[see('.ok b'), document.querySelectorAll('.ok').length]"],["click","article:nth-child(1) .up"],["x","[see('.up'), document.querySelectorAll('.up:disabled').length]"]]},["[[\\"Dev\\", \\"Asha\\", \\"Ravi\\"], [\\"▲ 21\\", \\"▲ 14\\", \\"▲ 3\\"]]","[[\\"Ravi\\", \\"Dev\\", \\"Asha\\"], \\"✓ Accepted\\"]","[\\"Dev\\", 1]","[[\\"▲ 22\\", \\"▲ 14\\", \\"▲ 3\\"], 1]"]);` } },
    { exercise: { task: { en: '**Step 2.** While typing in `#q`: if an old question has a word (from 3 letters on) that begins with one of the typed words (also from 3 letters), `#hint` says `Asked before: Which milk is best for tea?` (the one with the most hits, equal: the first); otherwise it is empty.', hi: '**Step 2.** `#q` mein likhte waqt: kisi purane sawaal mein word (3 letters se) likhe hue kisi word (3 letters se) se shuru ho toh `#hint` `Asked before: Which milk is best for tea?` (sabse zyada hits, barabar: pehla); warna khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf9f0; } body { max-width: 460px; margin: auto; padding: 16px; color: #2b2417; font-family: Georgia, 'Times New Roman', serif; } h2 { font-size: 25px; line-height: 1.25; margin: 0 0 16px; } #q { box-sizing: border-box; width: 100%; padding: 13px 15px; border: 1px solid #ddd0b4; border-radius: 4px; background: white; font: inherit; } #hint { min-height: 22px; color: #9a3412; }
  article { padding: 16px 0; border-top: 1px solid #ddd0b4; } article.ok { padding-left: 14px; border-left: 5px solid #3f7d3a; } article p { margin: 6px 0 12px; font-size: 17px; line-height: 1.55; } article button { margin-right: 8px; padding: 7px 14px; border: 1px solid #ddd0b4; border-radius: 4px; background: white; font: inherit; font-size: 15px; } mark { background: #fbe3a2; }
}
</style>
<h2>How do I make tea without sugar taste good?</h2>
<input id="q" placeholder="Ask something new …"><p id="hint"></p>
<div id="answers"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const answers = [
  {
    by: 'Asha',
    text: 'Add ginger and a little cardamom. Boil it longer.',
    votes: 14,
    accepted: false,
  },
  {
    by: 'Dev',
    text: 'Use fresh milk and good leaves.',
    votes: 21,
    accepted: false,
  },
  { by: 'Ravi', text: 'Drink coffee.', votes: 3, accepted: false },
];
const old = [
  'How do I clean a teapot?',
  'Which milk is best for tea?',
  'How long should tea boil?',
];

function render() {
  const list = answers.toSorted(
    (a, b) => b.accepted - a.accepted || b.votes - a.votes,
  );
  $('#answers').replaceChildren(
    ...list.map((a) => {
      const e = document.createElement('article');
      e.className = a.accepted ? 'ok' : '';
      e.innerHTML = \`<b>\${a.by}</b><p></p><button class="up" \${a.voted ? 'disabled' : ''}>▲ \${a.votes}</button><button class="yes">\${a.accepted ? '✓ Accepted' : 'Accept'}</button>\`;
      e.querySelector('p').textContent = a.text;
      e.querySelector('.up').addEventListener('click', () => {
        a.votes++;
        a.voted = true;
        render();
      });
      e.querySelector('.yes').addEventListener('click', () => {
        const on = !a.accepted;
        for (const x of answers) x.accepted = false;
        a.accepted = on;
        render();
      });
      return e;
    }),
  );
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const answers = [
  {
    by: 'Asha',
    text: 'Add ginger and a little cardamom. Boil it longer.',
    votes: 14,
    accepted: false,
  },
  {
    by: 'Dev',
    text: 'Use fresh milk and good leaves.',
    votes: 21,
    accepted: false,
  },
  { by: 'Ravi', text: 'Drink coffee.', votes: 3, accepted: false },
];
const old = [
  'How do I clean a teapot?',
  'Which milk is best for tea?',
  'How long should tea boil?',
];

function render() {
  const list = answers.toSorted(
    (a, b) => b.accepted - a.accepted || b.votes - a.votes,
  );
  $('#answers').replaceChildren(
    ...list.map((a) => {
      const e = document.createElement('article');
      e.className = a.accepted ? 'ok' : '';
      e.innerHTML = \`<b>\${a.by}</b><p></p><button class="up" \${a.voted ? 'disabled' : ''}>▲ \${a.votes}</button><button class="yes">\${a.accepted ? '✓ Accepted' : 'Accept'}</button>\`;
      e.querySelector('p').textContent = a.text;
      e.querySelector('.up').addEventListener('click', () => {
        a.votes++;
        a.voted = true;
        render();
      });
      e.querySelector('.yes').addEventListener('click', () => {
        const on = !a.accepted;
        for (const x of answers) x.accepted = false;
        a.accepted = on;
        render();
      });
      return e;
    }),
  );
}
render();

const words = (text) => text.toLowerCase().match(/[a-z]{3,}/g) ?? [];
$('#q').addEventListener('input', () => {
  const typed = words($('#q').value);
  const hits = (q) =>
    typed.filter((t) => words(q).some((w) => w.startsWith(t))).length;
  const best = old.toSorted((a, b) => hits(b) - hits(a))[0];
  $('#hint').textContent = hits(best) ? \`Asked before: \${best}\` : '';
});`, test: 'return jsx({"do":[["input","#q","my milk"],["see","#hint"],["input","#q","tea boi"],["see","#hint"],["input","#q","xyz"],["see","#hint"]]},["\\"Asked before: Which milk is best for tea?\\"","\\"Asked before: How long should tea boil?\\"","\\"\\""]);' } },
  ],
};
