export default {
  id: 'js-ft-13',
  title: { en: 'Final exam 3: the course planner', hi: 'Final exam 3: course planner' },
  blocks: [
    { result: 0 },
    { exercise: { task: { en: '**1.** The form adds a topic with hours and "after" (a topic that must come first, or nothing). The same name twice (big and small do not matter): `#error` shows `CSS is already there`, nothing is added. **2.** The select `after` always offers all topics. **3.** `#plan` shows the topics in an order in which each comes behind its `after` (otherwise in the order they were added): `<li data-topic="CSS"><span>CSS <small>after HTML</small></span><b>3 h</b><button aria-label="Remove CSS">✕</button></li>` (without `after` no `small`). **4.** ✕ removes a topic; if others need it, `#error` shows `CSS is needed by React` and it stays. **5.** `#end` shows `Done in 3 days`: all hours divided by the hours a day, rounded up (`0 days` if empty, `1 day`).', hi: '**1.** Form topic, hours aur "after" (jo pehle aana chahiye, ya kuch nahi) jode. Same naam do baar (bada-chhota same): `#error` mein `CSS is already there`, kuch na jude. **2.** Select `after` hamesha saare topics de. **3.** `#plan` topics aise order mein ki har ek apne `after` ke baad (warna jodne ke order mein): `<li data-topic="CSS"><span>CSS <small>after HTML</small></span><b>3 h</b><button aria-label="Remove CSS">✕</button></li>` (`after` na ho toh `small` nahi). **4.** ✕ hataye; doosron ko chahiye toh `#error` mein `CSS is needed by React`, aur rahe. **5.** `#end`: `Done in 3 days`: saare hours / hours a day, upar round (`0 days` khaali, `1 day`).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; font-family: "Avenir Next", "Segoe UI", sans-serif; background: #eef2ee; color: #1f2d25; }
  main { max-width: 540px; margin: auto; padding: 22px; } h1 { font-size: 1.7rem; margin: 0 0 14px; }
  form { display: grid; grid-template-columns: 1fr 70px 1fr auto; gap: 8px; } input, select, button { font: inherit; padding: 9px 11px; border-radius: 9px; border: 1px solid #c3cfc6; background: white; min-width: 0; } button { background: #1f6b45; border-color: #1f6b45; color: white; font-weight: 600; }
  #error { color: #b3261e; min-height: 1.3em; margin: 8px 0; }
  ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; } li { background: white; border-radius: 12px; padding: 12px 14px; display: grid; grid-template-columns: 1fr auto auto; gap: 12px; align-items: center; box-shadow: 0 1px 2px #0001; } li small { color: #62756a; } li button { background: none; border: 0; color: #b3261e; padding: 4px 8px; }
  footer { display: flex; justify-content: space-between; align-items: center; margin-top: 18px; } #perday { padding: 0; vertical-align: middle; }
  @media (max-width: 460px) { form { grid-template-columns: 1fr 1fr; } }
}
</style>
<main>
  <h1>Study plan</h1>
  <form id="add"><input name="topic" placeholder="Topic" aria-label="Topic" required><input name="hours" type="number" min="1" max="20" value="2" aria-label="Hours"><select name="after" aria-label="After"><option value="">after nothing</option></select><button>Add</button></form>
  <p id="error" role="alert"></p>
  <ol id="plan"></ol>
  <footer><label>Hours a day <input id="perday" type="range" min="1" max="8" value="4"></label><strong id="end"></strong></footer>
</main>`, starter: `let topics = [
  { name: 'React', hours: 6, after: 'JavaScript' },
  { name: 'HTML', hours: 2, after: '' },
  { name: 'JavaScript', hours: 8, after: 'HTML' },
];`, solution: `let topics = [
  { name: 'React', hours: 6, after: 'JavaScript' },
  { name: 'HTML', hours: 2, after: '' },
  { name: 'JavaScript', hours: 8, after: 'HTML' },
];
const $ = (selector) => document.querySelector(selector);
const form = $('#add');

function ordered(list) {
  const out = [];
  const visit = (topic) => {
    if (out.includes(topic)) return;
    const before = list.find((t) => t.name === topic.after);
    if (before) visit(before);
    out.push(topic);
  };
  list.forEach(visit);
  return out;
}

function make(tag, text, props = {}) {
  const node = Object.assign(document.createElement(tag), props);
  node.textContent = text;
  return node;
}

function draw() {
  $('#plan').replaceChildren(
    ...ordered(topics).map(({ name, hours, after }) => {
      const li = document.createElement('li');
      li.dataset.topic = name;
      const span = make('span', \`\${name} \`);
      if (after) span.append(make('small', \`after \${after}\`));
      const remove = make('button', '✕');
      remove.setAttribute('aria-label', \`Remove \${name}\`);
      li.append(span, make('b', \`\${hours} h\`), remove);
      return li;
    }),
  );
  const chosen = form.elements.after.value;
  form.elements.after.replaceChildren(
    new Option('after nothing', ''),
    ...topics.map((t) => new Option(t.name, t.name)),
  );
  form.elements.after.value = topics.some((t) => t.name === chosen)
    ? chosen
    : '';
  const hours = topics.reduce((sum, t) => sum + t.hours, 0);
  const days = Math.ceil(hours / Number($('#perday').value));
  $('#end').textContent = \`Done in \${days} \${days === 1 ? 'day' : 'days'}\`;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.elements.topic.value.trim();
  if (!name) return;
  if (topics.some((t) => t.name.toLowerCase() === name.toLowerCase())) {
    $('#error').textContent = \`\${name} is already there\`;
    return;
  }
  $('#error').textContent = '';
  topics = [
    ...topics,
    {
      name,
      hours: Number(form.elements.hours.value),
      after: form.elements.after.value,
    },
  ];
  form.reset();
  draw();
});
$('#plan').addEventListener('click', (e) => {
  if (!e.target.closest('button')) return;
  const name = e.target.closest('li').dataset.topic;
  const needs = topics.find((t) => t.after === name);
  $('#error').textContent = needs
    ? \`\${name} is needed by \${needs.name}\`
    : '';
  if (!needs) topics = topics.filter((t) => t.name !== name);
  draw();
});
$('#perday').addEventListener('input', draw);
draw();`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('#plan li')].map((li) => li.dataset.topic), see('#plan li small'), see('#plan li b'), see('#end')]"],["input","[name=\\"topic\\"]","Node"],["pick","[name=\\"after\\"]","JavaScript"],["click","#add button"],["x","[[...document.querySelectorAll('#plan li')].map((li) => li.dataset.topic), document.querySelectorAll('[name=\\"after\\"] option').length, see('#end')]"],["input","[name=\\"topic\\"]","html"],["click","#add button"],["x","[see('#error'), document.querySelectorAll('#plan li').length]"],["click","[data-topic=\\"JavaScript\\"] button"],["x","[see('#error'), document.querySelectorAll('#plan li').length]"],["click","[data-topic=\\"React\\"] button"],["x","[see('#error'), document.querySelectorAll('#plan li').length]"],["input","#perday","8"],["see","#end"]]},["[[\\"HTML\\", \\"JavaScript\\", \\"React\\"], [\\"after HTML\\", \\"after JavaScript\\"], [\\"2 h\\", \\"8 h\\", \\"6 h\\"], \\"Done in 4 days\\"]","[[\\"HTML\\", \\"JavaScript\\", \\"React\\", \\"Node\\"], 5, \\"Done in 5 days\\"]","[\\"html is already there\\", 4]","[\\"JavaScript is needed by React\\", 4]","[\\"\\", 3]","\\"Done in 2 days\\""]);` } },
  ],
};
