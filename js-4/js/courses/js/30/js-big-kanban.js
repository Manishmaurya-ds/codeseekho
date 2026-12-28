export default {
  id: 'js-big-kanban',
  title: { en: 'A board with cards (like Trello, Jira)', hi: 'Cards wala board (Trello, Jira jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`betweenPlace\`. Cards have a place number. Moving a card must change **only this card**: the new number is the middle of its neighbours. \`(before, after)\` may be \`null\` at the ends: only \`after\`: \`after / 2\`; only \`before\`: \`before + 1024\`; none: 1024.

- \`betweenPlace(1024, 2048)\` → \`1536\`
- \`betweenPlace(null, 1024)\` → \`512\``, hi: `Function \`betweenPlace\` likho. Cards ka place number. Card hilane par **sirf wahi card** badle: naya number padosiyon ka beech. \`(before, after)\` kinare par \`null\`: sirf \`after\`: \`after / 2\`; sirf \`before\`: \`before + 1024\`; koi nahi: 1024.

- \`betweenPlace(1024, 2048)\` → \`1536\`
- \`betweenPlace(null, 1024)\` → \`512\`` }, starter: `function betweenPlace(before, after) {
  
}`, solution: `function betweenPlace(before, after) {
  if (before === null && after === null) return 1024;
  if (before === null) return after / 2;
  if (after === null) return before + 1024;
  return (before + after) / 2;
}`, test: 'return jsx({"f":"betweenPlace","args":["1024, 2048","null, 1024","2048, null","null, null"]},["1536","512","3072","1024"]);' } },
    { exercise: { task: { en: `Write the function \`cycleTime\`. How long does work take? \`log\` = \`[{ card, to, day }]\` (moves). Average days from the first \`Doing\` to \`Done\`, one digit; unfinished cards do not count; none: 0.

- \`cycleTime([])\` → \`0\``, hi: `Function \`cycleTime\` likho. Kaam mein kitna time? \`log\` = \`[{ card, to, day }]\` (moves). Pehle \`Doing\` se \`Done\` tak average din, ek digit; adhoore nahi ginte; koi nahi: 0.

- \`cycleTime([])\` → \`0\`` }, starter: `function cycleTime(log) {
  
}`, solution: `function cycleTime(log) {
  const start = new Map();
  const days = [];
  for (const { card, to, day } of log) {
    if (to === 'Doing' && !start.has(card)) start.set(card, day);
    if (to === 'Done' && start.has(card)) days.push(day - start.get(card));
  }
  return days.length
    ? Number((days.reduce((a, b) => a + b) / days.length).toFixed(1))
    : 0;
}`, test: `return jsx({"f":"cycleTime","args":["[{ card: 1, to: 'Doing', day: 1 }, { card: 2, to: 'Doing', day: 2 }, { card: 1, to: 'Done', day: 4 }, { card: 2, to: 'Todo', day: 3 }, { card: 2, to: 'Doing', day: 5 }, { card: 2, to: 'Done', day: 6 }, { card: 3, to: 'Doing', day: 6 }]","[]"]},["3.5","0"]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `render()`: one `<section data-list="Todo"><h3>Todo <span>3</span></h3><div class="cards">…</div><button>+ Add a card</button></section>` per list; cards are `<article draggable="true">text</article>` (`textContent`). A list with a limit shows `1/2`, and has the class `full` when the limit is reached.', hi: '**Step 1.** `render()`: har list ka `<section data-list="Todo"><h3>Todo <span>3</span></h3><div class="cards">…</div><button>+ Add a card</button></section>`; cards `<article draggable="true">text</article>` (`textContent`). Limit wali list `1/2` dikhaye, limit poori hone par class `full`.' }, html: `<style data-cs>
@layer base {
  html { background: linear-gradient(150deg, #0f766e, #155e75); min-height: 100%; } body { margin: 0; padding: 14px; color: #17252a; font-family: system-ui, sans-serif; } #board { display: flex; gap: 12px; align-items: flex-start; overflow-x: auto; } section { flex: 0 0 210px; padding: 12px; border-radius: 16px; background: #eef4f3; } section.full { background: #ffe3dc; } section h3 { display: flex; justify-content: space-between; margin: 0 0 10px; font-size: 16px; } .cards { display: grid; gap: 8px; min-height: 40px; } .cards article { padding: 12px; border-radius: 11px; background: white; box-shadow: 0 1px 3px #0003; cursor: grab; } section > button { width: 100%; margin-top: 10px; padding: 9px; border: 0; border-radius: 9px; background: none; color: #3d5a5a; font: inherit; text-align: left; } section input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 2px solid #0f766e; border-radius: 11px; font: inherit; }
}
</style>
<div id="board"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const LIMIT = { Doing: 2 };
let board = {
  Todo: ['Draw the logo', 'Write the text', 'Buy the domain'],
  Doing: ['Build the page'],
  Done: [],
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const LIMIT = { Doing: 2 };
let board = {
  Todo: ['Draw the logo', 'Write the text', 'Buy the domain'],
  Doing: ['Build the page'],
  Done: [],
};

function render() {
  $('#board').replaceChildren(
    ...Object.entries(board).map(([name, cards]) => {
      const s = document.createElement('section');
      s.dataset.list = name;
      s.className =
        LIMIT[name] && cards.length >= LIMIT[name] ? 'full' : '';
      s.innerHTML = \`<h3>\${name} <span>\${LIMIT[name] ? \`\${cards.length}/\${LIMIT[name]}\` : cards.length}</span></h3><div class="cards"></div><button>+ Add a card</button>\`;
      s.querySelector('.cards').append(
        ...cards.map((text) =>
          Object.assign(document.createElement('article'), {
            textContent: text,
            draggable: true,
          }),
        ),
      );
      return s;
    }),
  );
}
render();`, test: `return jsx({"do":[["x","[see('h3'), see('[data-list=\\"Todo\\"] article'), document.querySelectorAll('.full').length]"]]},["[[\\"Todo 3\\", \\"Doing 1/2\\", \\"Done 0\\"], [\\"Draw the logo\\", \\"Write the text\\", \\"Buy the domain\\"], 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** `move(from, i, to, k)` takes card `i` out of `from` and puts it before place `k` of `to`; a full list takes nothing (moving within the same list is always allowed). Dragging: dropping on a card puts it before this card, dropping on the free part of a section at its end.', hi: '**Step 2.** `move(from, i, to, k)` `from` se card `i` nikaale aur `to` mein jagah `k` se pehle daale; full list kuch na le (same list mein hamesha allowed). Drag: card par chhodo toh us card se pehle, section ki khaali jagah par toh ant mein.' }, html: `<style data-cs>
@layer base {
  html { background: linear-gradient(150deg, #0f766e, #155e75); min-height: 100%; } body { margin: 0; padding: 14px; color: #17252a; font-family: system-ui, sans-serif; } #board { display: flex; gap: 12px; align-items: flex-start; overflow-x: auto; } section { flex: 0 0 210px; padding: 12px; border-radius: 16px; background: #eef4f3; } section.full { background: #ffe3dc; } section h3 { display: flex; justify-content: space-between; margin: 0 0 10px; font-size: 16px; } .cards { display: grid; gap: 8px; min-height: 40px; } .cards article { padding: 12px; border-radius: 11px; background: white; box-shadow: 0 1px 3px #0003; cursor: grab; } section > button { width: 100%; margin-top: 10px; padding: 9px; border: 0; border-radius: 9px; background: none; color: #3d5a5a; font: inherit; text-align: left; } section input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 2px solid #0f766e; border-radius: 11px; font: inherit; }
}
</style>
<div id="board"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const LIMIT = { Doing: 2 };
let board = {
  Todo: ['Draw the logo', 'Write the text', 'Buy the domain'],
  Doing: ['Build the page'],
  Done: [],
};

function render() {
  $('#board').replaceChildren(
    ...Object.entries(board).map(([name, cards]) => {
      const s = document.createElement('section');
      s.dataset.list = name;
      s.className =
        LIMIT[name] && cards.length >= LIMIT[name] ? 'full' : '';
      s.innerHTML = \`<h3>\${name} <span>\${LIMIT[name] ? \`\${cards.length}/\${LIMIT[name]}\` : cards.length}</span></h3><div class="cards"></div><button>+ Add a card</button>\`;
      s.querySelector('.cards').append(
        ...cards.map((text) =>
          Object.assign(document.createElement('article'), {
            textContent: text,
            draggable: true,
          }),
        ),
      );
      return s;
    }),
  );
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const LIMIT = { Doing: 2 };
let board = {
  Todo: ['Draw the logo', 'Write the text', 'Buy the domain'],
  Doing: ['Build the page'],
  Done: [],
};

function render() {
  $('#board').replaceChildren(
    ...Object.entries(board).map(([name, cards]) => {
      const s = document.createElement('section');
      s.dataset.list = name;
      s.className =
        LIMIT[name] && cards.length >= LIMIT[name] ? 'full' : '';
      s.innerHTML = \`<h3>\${name} <span>\${LIMIT[name] ? \`\${cards.length}/\${LIMIT[name]}\` : cards.length}</span></h3><div class="cards"></div><button>+ Add a card</button>\`;
      s.querySelector('.cards').append(
        ...cards.map((text) =>
          Object.assign(document.createElement('article'), {
            textContent: text,
            draggable: true,
          }),
        ),
      );
      return s;
    }),
  );
}
render();

function move(from, i, to, k) {
  if (from !== to && LIMIT[to] && board[to].length >= LIMIT[to])
    return false;
  const [card] = board[from].splice(i, 1);
  board[to].splice(from === to && i < k ? k - 1 : k, 0, card);
  render();
  return true;
}
const place = (target) => {
  const list = target.closest('section').dataset.list;
  const card = target.closest('article');
  return [
    list,
    card
      ? [...card.parentElement.children].indexOf(card)
      : board[list].length,
  ];
};
let dragged = null;
$('#board').addEventListener('dragstart', (event) => {
  dragged = place(event.target);
});
$('#board').addEventListener('dragover', (event) => event.preventDefault());
$('#board').addEventListener('drop', (event) => {
  event.preventDefault();
  if (dragged && event.target.closest('section'))
    move(...dragged, ...place(event.target));
  dragged = null;
});`, test: `return jsx({"do":[["drop","[data-list=\\"Todo\\"] article:nth-child(2)","[data-list=\\"Doing\\"] article:nth-child(1)"],["x","[board.Doing, see('[data-list=\\"Doing\\"] h3'), see('.full h3')]"],["drop","[data-list=\\"Todo\\"] article:nth-child(1)","[data-list=\\"Doing\\"]"],["x","[board.Todo, board.Doing.length]"],["drop","[data-list=\\"Doing\\"] article:nth-child(2)","[data-list=\\"Done\\"]"],["drop","[data-list=\\"Todo\\"] article:nth-child(2)","[data-list=\\"Todo\\"] article:nth-child(1)"],["x","board"]]},["[[\\"Write the text\\", \\"Build the page\\"], \\"Doing 2/2\\", \\"Doing 2/2\\"]","[[\\"Draw the logo\\", \\"Buy the domain\\"], 2]",["{ Todo: [\\"Buy the domain\\", \\"Draw the logo\\"], Doing: [\\"Write the text\\"], Done: [\\"Build the page\\"] }","{ Doing: [\\"Write the text\\"], Done: [\\"Build the page\\"], Todo: [\\"Buy the domain\\", \\"Draw the logo\\"] }"]]);` } },
    { exercise: { task: { en: '**Step 3.** `+ Add a card` puts an `<input>` with the focus in place of the button; `Enter` adds the card (trimmed, not empty) at the end and draws; `Escape` only draws. The board is kept in `localStorage` (`board`) after each `render()`, and `load()` brings it back.', hi: '**Step 3.** `+ Add a card` button ki jagah focus wala `<input>` laaye; `Enter` card (trim, khaali nahi) ant mein jode aur draw; `Escape` sirf draw. Board har `render()` ke baad `localStorage` (`board`) mein, `load()` wapas laaye.' }, html: `<style data-cs>
@layer base {
  html { background: linear-gradient(150deg, #0f766e, #155e75); min-height: 100%; } body { margin: 0; padding: 14px; color: #17252a; font-family: system-ui, sans-serif; } #board { display: flex; gap: 12px; align-items: flex-start; overflow-x: auto; } section { flex: 0 0 210px; padding: 12px; border-radius: 16px; background: #eef4f3; } section.full { background: #ffe3dc; } section h3 { display: flex; justify-content: space-between; margin: 0 0 10px; font-size: 16px; } .cards { display: grid; gap: 8px; min-height: 40px; } .cards article { padding: 12px; border-radius: 11px; background: white; box-shadow: 0 1px 3px #0003; cursor: grab; } section > button { width: 100%; margin-top: 10px; padding: 9px; border: 0; border-radius: 9px; background: none; color: #3d5a5a; font: inherit; text-align: left; } section input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 2px solid #0f766e; border-radius: 11px; font: inherit; }
}
</style>
<div id="board"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const LIMIT = { Doing: 2 };
let board = {
  Todo: ['Draw the logo', 'Write the text', 'Buy the domain'],
  Doing: ['Build the page'],
  Done: [],
};

function render() {
  $('#board').replaceChildren(
    ...Object.entries(board).map(([name, cards]) => {
      const s = document.createElement('section');
      s.dataset.list = name;
      s.className =
        LIMIT[name] && cards.length >= LIMIT[name] ? 'full' : '';
      s.innerHTML = \`<h3>\${name} <span>\${LIMIT[name] ? \`\${cards.length}/\${LIMIT[name]}\` : cards.length}</span></h3><div class="cards"></div><button>+ Add a card</button>\`;
      s.querySelector('.cards').append(
        ...cards.map((text) =>
          Object.assign(document.createElement('article'), {
            textContent: text,
            draggable: true,
          }),
        ),
      );
      return s;
    }),
  );
}
render();

function move(from, i, to, k) {
  if (from !== to && LIMIT[to] && board[to].length >= LIMIT[to])
    return false;
  const [card] = board[from].splice(i, 1);
  board[to].splice(from === to && i < k ? k - 1 : k, 0, card);
  render();
  return true;
}
const place = (target) => {
  const list = target.closest('section').dataset.list;
  const card = target.closest('article');
  return [
    list,
    card
      ? [...card.parentElement.children].indexOf(card)
      : board[list].length,
  ];
};
let dragged = null;
$('#board').addEventListener('dragstart', (event) => {
  dragged = place(event.target);
});
$('#board').addEventListener('dragover', (event) => event.preventDefault());
$('#board').addEventListener('drop', (event) => {
  event.preventDefault();
  if (dragged && event.target.closest('section'))
    move(...dragged, ...place(event.target));
  dragged = null;
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const LIMIT = { Doing: 2 };
let board = {
  Todo: ['Draw the logo', 'Write the text', 'Buy the domain'],
  Doing: ['Build the page'],
  Done: [],
};

function render() {
  $('#board').replaceChildren(
    ...Object.entries(board).map(([name, cards]) => {
      const s = document.createElement('section');
      s.dataset.list = name;
      s.className =
        LIMIT[name] && cards.length >= LIMIT[name] ? 'full' : '';
      s.innerHTML = \`<h3>\${name} <span>\${LIMIT[name] ? \`\${cards.length}/\${LIMIT[name]}\` : cards.length}</span></h3><div class="cards"></div><button>+ Add a card</button>\`;
      s.querySelector('.cards').append(
        ...cards.map((text) =>
          Object.assign(document.createElement('article'), {
            textContent: text,
            draggable: true,
          }),
        ),
      );
      return s;
    }),
  );
}
render();

function move(from, i, to, k) {
  if (from !== to && LIMIT[to] && board[to].length >= LIMIT[to])
    return false;
  const [card] = board[from].splice(i, 1);
  board[to].splice(from === to && i < k ? k - 1 : k, 0, card);
  render();
  return true;
}
const place = (target) => {
  const list = target.closest('section').dataset.list;
  const card = target.closest('article');
  return [
    list,
    card
      ? [...card.parentElement.children].indexOf(card)
      : board[list].length,
  ];
};
let dragged = null;
$('#board').addEventListener('dragstart', (event) => {
  dragged = place(event.target);
});
$('#board').addEventListener('dragover', (event) => event.preventDefault());
$('#board').addEventListener('drop', (event) => {
  event.preventDefault();
  if (dragged && event.target.closest('section'))
    move(...dragged, ...place(event.target));
  dragged = null;
});

$('#board').addEventListener('click', (event) => {
  if (!event.target.matches('section > button')) return;
  const { list } = event.target.closest('section').dataset;
  const field = document.createElement('input');
  field.addEventListener('keydown', (e) => {
    const text = field.value.trim();
    if (e.key === 'Enter' && text) board[list].push(text);
    if (e.key === 'Enter' || e.key === 'Escape') render();
  });
  event.target.replaceWith(field);
  field.focus();
});
new MutationObserver(() =>
  localStorage.setItem('board', JSON.stringify(board)),
).observe($('#board'), { childList: true });
function load() {
  board = JSON.parse(localStorage.getItem('board')) ?? board;
  render();
}`, test: `return jsx({"do":[["click","[data-list=\\"Done\\"] > button"],["x","document.activeElement.tagName"],["input","[data-list=\\"Done\\"] input"," Drink tea "],["key","[data-list=\\"Done\\"] input","Enter"],["wait","30"],["x","[board.Done, JSON.parse(localStorage.getItem('board')).Done]"],["x","(() => { localStorage.setItem('board', '{\\"Only\\":[\\"one\\"]}'); load(); return see('h3'); })()"]]},["\\"INPUT\\"","[[\\"Drink tea\\"], [\\"Drink tea\\"]]","\\"Only 1\\""]);` } },
  ],
};
