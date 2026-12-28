export default {
  id: 'js-big-help',
  title: { en: 'Help desk and forms (like Zendesk, Google Forms)', hi: 'Help desk aur forms (Zendesk, Google Forms jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`nextTicket\`. Which question is answered next? \`tickets\` = \`[{ id, level, minutes }]\`: \`level\` 1 (urgent, answer within 60 minutes), 2 (240), 3 (1440). The one with the least time left (\`limit − minutes\`), equal: the smaller id. Nothing: 0.

- \`nextTicket([{ id: 1, level: 3, minutes: 1400 }, { id: 2, level: 1, minutes: 10 }, { id: 3, level: 2, minutes: 235 }])\` → \`3\`
- \`nextTicket([])\` → \`0\``, hi: `Function \`nextTicket\` likho. Agla kaunsa sawaal? \`tickets\` = \`[{ id, level, minutes }]\`: \`level\` 1 (urgent, 60 minute mein), 2 (240), 3 (1440). Jiska time sabse kam bacha (\`limit − minutes\`), barabar: chhoti id. Kuch nahi: 0.

- \`nextTicket([{ id: 1, level: 3, minutes: 1400 }, { id: 2, level: 1, minutes: 10 }, { id: 3, level: 2, minutes: 235 }])\` → \`3\`
- \`nextTicket([])\` → \`0\`` }, starter: `function nextTicket(tickets) {
  
}`, solution: `function nextTicket(tickets) {
  const left = (t) => [60, 240, 1440][t.level - 1] - t.minutes;
  return (
    tickets.toSorted((a, b) => left(a) - left(b) || a.id - b.id)[0]?.id ?? 0
  );
}`, test: 'return jsx({"f":"nextTicket","args":["[{ id: 1, level: 3, minutes: 1400 }, { id: 2, level: 1, minutes: 10 }, { id: 3, level: 2, minutes: 235 }]","[]"]},["3","0"]);' } },
    { exercise: { task: { en: `Write the function \`formResult\`. The summary of a survey question: \`answers\` list of texts → \`[['Tea', 3, '60%'], …]\`, most first, equal: alphabetically; empty answers do not count.

- \`formResult(['Tea', 'Milk', 'Tea', '', 'Tea', 'Milk'])\` → \`[["Tea", 3, "60%"], ["Milk", 2, "40%"]]\`
- \`formResult([''])\` → \`[]\``, hi: `Function \`formResult\` likho. Survey sawaal ka summary: \`answers\` texts ki list → \`[['Tea', 3, '60%'], …]\`, zyada pehle, barabar: alphabetically; khaali jawab nahi ginte.

- \`formResult(['Tea', 'Milk', 'Tea', '', 'Tea', 'Milk'])\` → \`[["Tea", 3, "60%"], ["Milk", 2, "40%"]]\`
- \`formResult([''])\` → \`[]\`` }, starter: `function formResult(answers) {
  
}`, solution: `function formResult(answers) {
  const n = new Map();
  for (const a of answers) if (a) n.set(a, (n.get(a) ?? 0) + 1);
  const all = [...n.values()].reduce((s, x) => s + x, 0);
  return [...n]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([a, k]) => [a, k, \`\${Math.round((k / all) * 100)}%\`]);
}`, test: `return jsx({"f":"formResult","args":["['Tea', 'Milk', 'Tea', '', 'Tea', 'Milk']","['']"]},["[[\\"Tea\\", 3, \\"60%\\"], [\\"Milk\\", 2, \\"40%\\"]]","[]"]);` } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Build the form from `FORM`: text and number `<label data-name="who">What is your name?<input name="who" type="text"></label>`; a choice `<fieldset data-name="drink"><legend>…</legend><label><input type="radio" name="drink" value="Tea"> Tea</label>…</fieldset>`; at the end a button `Send`. Questions with `only: [name, value]` are `hidden` until this answer is given (check with each `input`).', hi: '**Step 1.** `FORM` se form banao: text aur number `<label data-name="who">What is your name?<input name="who" type="text"></label>`; choice `<fieldset data-name="drink"><legend>…</legend><label><input type="radio" name="drink" value="Tea"> Tea</label>…</fieldset>`; ant mein button `Send`. `only: [name, value]` wale sawaal us jawab tak `hidden` (har `input` par check).' }, html: `<style data-cs>
@layer base {
  html { background: #efe9f7; } body { max-width: 430px; margin: auto; padding: 16px; color: #2a1f3d; font-family: system-ui, sans-serif; } #form { display: grid; gap: 12px; } fieldset, #form > label { display: grid; gap: 9px; margin: 0; padding: 18px; border: 0; border-top: 6px solid #7048b6; border-radius: 12px; background: white; font-weight: 600; } legend { float: left; } fieldset label { font-weight: 400; } input:not([type=radio]) { padding: 11px; border: 0; border-bottom: 2px solid #cbbbe6; font: inherit; } input[type=radio] { accent-color: #7048b6; width: 18px; height: 18px; vertical-align: -3px; } #form > .bad { border-color: #d6336c; } #form small { color: #d6336c; font-weight: 400; } #form button { padding: 14px; border: 0; border-radius: 12px; background: #7048b6; color: white; font: inherit; font-weight: 700; }
}
</style>
<form id="form"></form><p id="info" role="status"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
// the form is only data: whoever changes the data gets another form
const FORM = [
  { name: 'who', ask: 'What is your name?', kind: 'text', must: true },
  {
    name: 'drink',
    ask: 'Tea or coffee?',
    kind: 'choice',
    options: ['Tea', 'Coffee', 'Water'],
    must: true,
  },
  {
    name: 'milk',
    ask: 'With milk?',
    kind: 'choice',
    options: ['Yes', 'No'],
    must: true,
    only: ['drink', 'Tea'],
  },
  { name: 'age', ask: 'How old are you?', kind: 'number', must: false },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// the form is only data: whoever changes the data gets another form
const FORM = [
  { name: 'who', ask: 'What is your name?', kind: 'text', must: true },
  {
    name: 'drink',
    ask: 'Tea or coffee?',
    kind: 'choice',
    options: ['Tea', 'Coffee', 'Water'],
    must: true,
  },
  {
    name: 'milk',
    ask: 'With milk?',
    kind: 'choice',
    options: ['Yes', 'No'],
    must: true,
    only: ['drink', 'Tea'],
  },
  { name: 'age', ask: 'How old are you?', kind: 'number', must: false },
];

$('#form').innerHTML =
  FORM.map((q) =>
    q.kind === 'choice'
      ? \`<fieldset data-name="\${q.name}"><legend>\${q.ask}</legend>\${q.options.map((o) => \`<label><input type="radio" name="\${q.name}" value="\${o}"> \${o}</label>\`).join('')}</fieldset>\`
      : \`<label data-name="\${q.name}">\${q.ask}<input name="\${q.name}" type="\${q.kind}"></label>\`,
  ).join('') + '<button>Send</button>';
const answers = () => Object.fromEntries(new FormData($('#form')));
const visible = (q) => !q.only || answers()[q.only[0]] === q.only[1];
function update() {
  for (const q of FORM) $(\`[data-name="\${q.name}"]\`).hidden = !visible(q);
}
$('#form').addEventListener('input', update);
$('#form').insertAdjacentHTML(
  'beforebegin',
  '<style>[hidden] { display: none !important; }</style>',
);
update();`, test: `return jsx({"do":[["x","[see('#form legend'), document.querySelectorAll('#form input').length, document.querySelector('[data-name=\\"milk\\"]').hidden]"],["click","[value=\\"Tea\\"]"],["x","document.querySelector('[data-name=\\"milk\\"]').hidden"],["click","[value=\\"Coffee\\"]"],["x","[document.querySelector('[data-name=\\"milk\\"]').hidden, answers()]"]]},["[[\\"Tea or coffee?\\", \\"With milk?\\"], 7, true]","false",["[true, { who: \\"\\", drink: \\"Coffee\\", age: \\"\\" }]","[true, { age: \\"\\", drink: \\"Coffee\\", who: \\"\\" }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** Sending: each visible question with `must` and without an answer gets the class `bad` and `<small>Please answer</small>` at its end (old ones are removed first), and the focus goes into the first one. All fine: `#info` shows the answers of the visible questions as JSON.', hi: '**Step 2.** Bhejna: `must` wala dikhta sawaal bina jawab ke class `bad` aur ant mein `<small>Please answer</small>` paaye (purane pehle hatein), focus pehle mein. Sab theek: `#info` dikhte sawaalon ke jawab JSON mein.' }, html: `<style data-cs>
@layer base {
  html { background: #efe9f7; } body { max-width: 430px; margin: auto; padding: 16px; color: #2a1f3d; font-family: system-ui, sans-serif; } #form { display: grid; gap: 12px; } fieldset, #form > label { display: grid; gap: 9px; margin: 0; padding: 18px; border: 0; border-top: 6px solid #7048b6; border-radius: 12px; background: white; font-weight: 600; } legend { float: left; } fieldset label { font-weight: 400; } input:not([type=radio]) { padding: 11px; border: 0; border-bottom: 2px solid #cbbbe6; font: inherit; } input[type=radio] { accent-color: #7048b6; width: 18px; height: 18px; vertical-align: -3px; } #form > .bad { border-color: #d6336c; } #form small { color: #d6336c; font-weight: 400; } #form button { padding: 14px; border: 0; border-radius: 12px; background: #7048b6; color: white; font: inherit; font-weight: 700; }
}
</style>
<form id="form"></form><p id="info" role="status"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
// the form is only data: whoever changes the data gets another form
const FORM = [
  { name: 'who', ask: 'What is your name?', kind: 'text', must: true },
  {
    name: 'drink',
    ask: 'Tea or coffee?',
    kind: 'choice',
    options: ['Tea', 'Coffee', 'Water'],
    must: true,
  },
  {
    name: 'milk',
    ask: 'With milk?',
    kind: 'choice',
    options: ['Yes', 'No'],
    must: true,
    only: ['drink', 'Tea'],
  },
  { name: 'age', ask: 'How old are you?', kind: 'number', must: false },
];

$('#form').innerHTML =
  FORM.map((q) =>
    q.kind === 'choice'
      ? \`<fieldset data-name="\${q.name}"><legend>\${q.ask}</legend>\${q.options.map((o) => \`<label><input type="radio" name="\${q.name}" value="\${o}"> \${o}</label>\`).join('')}</fieldset>\`
      : \`<label data-name="\${q.name}">\${q.ask}<input name="\${q.name}" type="\${q.kind}"></label>\`,
  ).join('') + '<button>Send</button>';
const answers = () => Object.fromEntries(new FormData($('#form')));
const visible = (q) => !q.only || answers()[q.only[0]] === q.only[1];
function update() {
  for (const q of FORM) $(\`[data-name="\${q.name}"]\`).hidden = !visible(q);
}
$('#form').addEventListener('input', update);
$('#form').insertAdjacentHTML(
  'beforebegin',
  '<style>[hidden] { display: none !important; }</style>',
);
update();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// the form is only data: whoever changes the data gets another form
const FORM = [
  { name: 'who', ask: 'What is your name?', kind: 'text', must: true },
  {
    name: 'drink',
    ask: 'Tea or coffee?',
    kind: 'choice',
    options: ['Tea', 'Coffee', 'Water'],
    must: true,
  },
  {
    name: 'milk',
    ask: 'With milk?',
    kind: 'choice',
    options: ['Yes', 'No'],
    must: true,
    only: ['drink', 'Tea'],
  },
  { name: 'age', ask: 'How old are you?', kind: 'number', must: false },
];

$('#form').innerHTML =
  FORM.map((q) =>
    q.kind === 'choice'
      ? \`<fieldset data-name="\${q.name}"><legend>\${q.ask}</legend>\${q.options.map((o) => \`<label><input type="radio" name="\${q.name}" value="\${o}"> \${o}</label>\`).join('')}</fieldset>\`
      : \`<label data-name="\${q.name}">\${q.ask}<input name="\${q.name}" type="\${q.kind}"></label>\`,
  ).join('') + '<button>Send</button>';
const answers = () => Object.fromEntries(new FormData($('#form')));
const visible = (q) => !q.only || answers()[q.only[0]] === q.only[1];
function update() {
  for (const q of FORM) $(\`[data-name="\${q.name}"]\`).hidden = !visible(q);
}
$('#form').addEventListener('input', update);
$('#form').insertAdjacentHTML(
  'beforebegin',
  '<style>[hidden] { display: none !important; }</style>',
);
update();

$('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  for (const e of document.querySelectorAll('#form small')) e.remove();
  const given = answers();
  let first = null;
  for (const q of FORM) {
    const box = $(\`[data-name="\${q.name}"]\`);
    const bad = visible(q) && q.must && !given[q.name]?.trim();
    box.classList.toggle('bad', bad);
    if (!bad) continue;
    box.append(
      Object.assign(document.createElement('small'), {
        textContent: 'Please answer',
      }),
    );
    first ??= box.querySelector('input');
  }
  if (first) {
    first.focus();
    return;
  }
  const shown = FORM.filter((q) => visible(q) && given[q.name]).map((q) => [
    q.name,
    given[q.name],
  ]);
  $('#info').textContent = JSON.stringify(Object.fromEntries(shown));
});`, test: `return jsx({"do":[["submit","#form"],["x","[document.querySelectorAll('.bad').length, see('#form small'), document.activeElement.name, see('#info')]"],["input","[name=\\"who\\"]","Mia"],["click","[value=\\"Tea\\"]"],["submit","#form"],["x","[[...document.querySelectorAll('.bad')].map((e) => e.dataset.name), document.activeElement.name]"],["click","[value=\\"No\\"]"],["submit","#form"],["x","[document.querySelectorAll('.bad').length, see('#info')]"]]},["[2, [\\"Please answer\\", \\"Please answer\\"], \\"who\\", \\"\\"]","[[\\"milk\\"], \\"milk\\"]","[0, \\"{\\\\\\"who\\\\\\":\\\\\\"Mia\\\\\\",\\\\\\"drink\\\\\\":\\\\\\"Tea\\\\\\",\\\\\\"milk\\\\\\":\\\\\\"No\\\\\\"}\\"]"]);` } },
  ],
};
