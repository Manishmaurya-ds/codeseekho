export default {
  id: 'js-re-apps',
  title: { en: 'Practice: small apps with React', hi: 'Practice: React ke chhote apps' },
  blocks: [
    { en: 'Now whole small apps. Think first: what is the state? What can be calculated? Which components?', hi: 'Ab poore chhote apps. Pehle socho: state kya hai? Kya calculate ho sakta hai? Kaunse components?' },
    { exercise: { task: { en: '**Tip calculator**: an input `#bill` (number), a select `#tip` with 5, 10, 15, and a `<p>` with the sum in two digits, for example `Total: 110.00`. Start: bill 100, tip 10.', hi: '**Tip calculator**: input `#bill` (number), select `#tip` 5, 10, 15, aur `<p>` mein do digits ka total, jaise `Total: 110.00`. Shuru: bill 100, tip 10.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #1e40af; color: white; font: inherit; } button:disabled { opacity: .4; } input, select { padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; } .board { display: grid; grid-template-columns: repeat(3, 64px); gap: 6px; } .board button { height: 64px; margin: 0; font-size: 26px; } table { border-collapse: collapse; } td, th { padding: 6px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

export default function App() {
  const [bill, setBill] = useState(100);
  const [tip, setTip] = useState(10);
  return (
    <>
      <input
        id="bill"
        type="number"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
      <select
        id="tip"
        value={tip}
        onChange={(e) => setTip(Number(e.target.value))}
      >
        {[5, 10, 15].map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <p>Total: {(bill * (1 + tip / 100)).toFixed(2)}</p>
    </>
  );
}`, test: 'return jsx({"do":[["see","p"],["type","#bill","250"],["see","p"],["pick","#tip","15"],["see","p"]]},["\\"Total: 110.00\\"","\\"Total: 275.00\\"","\\"Total: 287.50\\""]);' } },
    { exercise: { task: { en: '**Tic-tac-toe**: nine buttons in `.board`, X begins, a taken field stays. `<p>` shows `Next: X`, `Winner: X` or `Draw`. After a win nothing can be placed.', hi: '**Tic-tac-toe**: `.board` mein nau buttons, X shuru, bhara field wahi rahe. `<p>` mein `Next: X`, `Winner: X` ya `Draw`. Jeet ke baad kuch na rakha jaaye.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #1e40af; color: white; font: inherit; } button:disabled { opacity: .4; } input, select { padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; } .board { display: grid; grid-template-columns: repeat(3, 64px); gap: 6px; } .board button { height: 64px; margin: 0; font-size: 26px; } table { border-collapse: collapse; } td, th { padding: 6px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const winnerOf = (b) => {
  const line = LINES.find(
    ([x, y, z]) => b[x] && b[x] === b[y] && b[x] === b[z],
  );
  return line ? b[line[0]] : null;
};
export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const next = board.filter(Boolean).length % 2 ? 'O' : 'X';
  const winner = winnerOf(board);
  const status = winner
    ? \`Winner: \${winner}\`
    : board.every(Boolean)
      ? 'Draw'
      : \`Next: \${next}\`;
  const play = (i) => {
    if (board[i] || winner) return;
    setBoard(board.map((x, k) => (k === i ? next : x)));
  };
  return (
    <>
      <div className="board">
        {board.map((x, i) => (
          <button key={i} onClick={() => play(i)}>
            {x}
          </button>
        ))}
      </div>
      <p>{status}</p>
    </>
  );
}`, test: `return jsx({"do":[["see","p"],["click",".board button:nth-child(1)"],["click",".board button:nth-child(1)"],["see","p"],["click",".board button:nth-child(4)"],["click",".board button:nth-child(2)"],["click",".board button:nth-child(5)"],["click",".board button:nth-child(3)"],["see","p"],["click",".board button:nth-child(9)"],["x","[...document.querySelectorAll('.board button')].map((b) => b.textContent || '-').join('')"]]},["\\"Next: X\\"","\\"Next: O\\"","\\"Winner: X\\"","\\"XXXOO----\\""]);` } },
    { exercise: { task: { en: `**Table with sorting and search**: \`people\` is given. An input filters by name (big/small doesn't matter), a click on the head \`Age\` or \`Name\` sorts by it. Rows in \`<tbody>\`.`, hi: '**Sort aur search wali table**: `people` diya hai. Input naam se filter kare (bada/chhota nahi), head `Age` ya `Name` par click usse sort. Rows `<tbody>` mein.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #1e40af; color: white; font: inherit; } button:disabled { opacity: .4; } input, select { padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; } .board { display: grid; grid-template-columns: repeat(3, 64px); gap: 6px; } .board button { height: 64px; margin: 0; font-size: 26px; } table { border-collapse: collapse; } td, th { padding: 6px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
}
</style>
`, starter: `const people = [
  { name: 'Dev', age: 31 },
  { name: 'Asha', age: 24 },
  { name: 'Mia', age: 27 },
  { name: 'Devika', age: 19 },
];`, solution: `import { useState } from 'react';

const people = [
  { name: 'Dev', age: 31 },
  { name: 'Asha', age: 24 },
  { name: 'Mia', age: 27 },
  { name: 'Devika', age: 19 },
];
export default function App() {
  const [query, setQuery] = useState('');
  const [by, setBy] = useState(null);
  let rows = people.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()),
  );
  if (by) rows = rows.toSorted((a, b) => (a[by] < b[by] ? -1 : 1));
  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <table>
        <thead>
          <tr>
            <th onClick={() => setBy('name')}>Name</th>
            <th onClick={() => setBy('age')}>Age</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.name}>
              <td>{p.name}</td>
              <td>{p.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}`, test: `return jsx({"do":[["x","see('tbody td:first-child')"],["click","th:nth-child(2)"],["x","see('tbody td:first-child')"],["click","th:nth-child(1)"],["x","see('tbody td:first-child')"],["type","input","dev"],["x","see('tbody td:first-child')"]]},["[\\"Dev\\", \\"Asha\\", \\"Mia\\", \\"Devika\\"]","[\\"Devika\\", \\"Asha\\", \\"Mia\\", \\"Dev\\"]","[\\"Asha\\", \\"Dev\\", \\"Devika\\", \\"Mia\\"]","[\\"Dev\\", \\"Devika\\"]"]);` } },
    { exercise: { task: { en: '**Quiz**: `questions` is given. Show the question in `<h2>` and one button per answer. After the last one `<p>You have 2 of 3</p>`.', hi: '**Quiz**: `questions` diya hai. Sawaal `<h2>` mein, har answer ka button. Aakhri ke baad `<p>You have 2 of 3</p>`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #1e40af; color: white; font: inherit; } button:disabled { opacity: .4; } input, select { padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; } .board { display: grid; grid-template-columns: repeat(3, 64px); gap: 6px; } .board button { height: 64px; margin: 0; font-size: 26px; } table { border-collapse: collapse; } td, th { padding: 6px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
}
</style>
`, starter: `const questions = [
  { q: '2 + 2?', answers: ['3', '4'], right: 1 },
  { q: 'Capital of India?', answers: ['New Delhi', 'Mumbai'], right: 0 },
  { q: '5 × 5?', answers: ['10', '20', '25'], right: 2 },
];`, solution: `import { useState } from 'react';

const questions = [
  { q: '2 + 2?', answers: ['3', '4'], right: 1 },
  { q: 'Capital of India?', answers: ['New Delhi', 'Mumbai'], right: 0 },
  { q: '5 × 5?', answers: ['10', '20', '25'], right: 2 },
];
export default function App() {
  const [given, setGiven] = useState([]);
  const now = questions[given.length];
  if (!now) {
    const points = given.filter((a, i) => a === questions[i].right).length;
    return (
      <p>
        You have {points} of {questions.length}
      </p>
    );
  }
  return (
    <>
      <h2>{now.q}</h2>
      {now.answers.map((a, i) => (
        <button key={a} onClick={() => setGiven([...given, i])}>
          {a}
        </button>
      ))}
    </>
  );
}`, test: 'return jsx({"do":[["see","h2"],["click","button:nth-of-type(2)"],["see","h2"],["click","button:nth-of-type(2)"],["click","button:nth-of-type(3)"],["see","p"]]},["\\"2 + 2?\\"","\\"Capital of India?\\"","\\"You have 2 of 3\\""]);' } },
    { exercise: { task: { en: '**Undo**: a counter with `+` (`#plus`), `Undo` (`#undo`) and `Redo` (`#redo`); buttons that can do nothing are `disabled`. The number is in `<p>`. A new `+` after undo throws the redo steps away.', hi: '**Undo**: counter `+` (`#plus`), `Undo` (`#undo`), `Redo` (`#redo`); jo kuch na kar sake wo `disabled`. Number `<p>` mein. Undo ke baad naya `+` redo steps phenke.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #1e40af; color: white; font: inherit; } button:disabled { opacity: .4; } input, select { padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; } .board { display: grid; grid-template-columns: repeat(3, 64px); gap: 6px; } .board button { height: 64px; margin: 0; font-size: 26px; } table { border-collapse: collapse; } td, th { padding: 6px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

export default function App() {
  const [{ past, now, future }, set] = useState({
    past: [],
    now: 0,
    future: [],
  });
  const plus = () =>
    set({ past: [...past, now], now: now + 1, future: [] });
  const undo = () =>
    set({
      past: past.slice(0, -1),
      now: past.at(-1),
      future: [now, ...future],
    });
  const redo = () =>
    set({ past: [...past, now], now: future[0], future: future.slice(1) });
  return (
    <>
      <p>{now}</p>
      <button id="plus" onClick={plus}>
        +
      </button>
      <button id="undo" onClick={undo} disabled={!past.length}>
        Undo
      </button>
      <button id="redo" onClick={redo} disabled={!future.length}>
        Redo
      </button>
    </>
  );
}`, test: `return jsx({"do":[["x","['#undo', '#redo'].map((s) => document.querySelector(s).disabled)"],["click","#plus"],["click","#plus"],["click","#undo"],["x","[see('p'), document.querySelector('#redo').disabled]"],["click","#redo"],["see","p"],["click","#undo"],["click","#undo"],["click","#plus"],["x","[see('p'), document.querySelector('#redo').disabled]"]]},["[true, true]","[\\"1\\", false]","\\"2\\"","[\\"1\\", true]"]);` } },
    { exercise: { task: { en: '**Kanban as data**: columns `todo`, `doing`, `done` (`<section>` with `<h3>`), cards in `<p>` with a button `→` that moves the card one column further; in the last column there is no button. Start: `Write`, `Draw` in `todo`.', hi: '**Kanban data mein**: columns `todo`, `doing`, `done` (`<section>`, `<h3>`), cards `<p>` mein button `→` ke saath jo card ko ek column aage le jaaye; aakhri column mein button nahi. Shuru: `todo` mein `Write`, `Draw`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #1e40af; color: white; font: inherit; } button:disabled { opacity: .4; } input, select { padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; } .board { display: grid; grid-template-columns: repeat(3, 64px); gap: 6px; } .board button { height: 64px; margin: 0; font-size: 26px; } table { border-collapse: collapse; } td, th { padding: 6px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

const COLUMNS = ['todo', 'doing', 'done'];
export default function App() {
  const [cards, setCards] = useState([
    { text: 'Write', col: 0 },
    { text: 'Draw', col: 0 },
  ]);
  const move = (card) =>
    setCards(cards.map((c) => (c === card ? { ...c, col: c.col + 1 } : c)));
  return COLUMNS.map((name, i) => (
    <section key={name}>
      <h3>{name}</h3>
      {cards
        .filter((c) => c.col === i)
        .map((c) => (
          <p key={c.text}>
            <span>{c.text}</span>
            {i < 2 && <button onClick={() => move(c)}>→</button>}
          </p>
        ))}
    </section>
  ));
}`, test: `return jsx({"do":[["x","[...document.querySelectorAll('section')].map((s) => [...s.querySelectorAll('span')].map((x) => x.textContent))"],["click","section:nth-of-type(1) p:nth-of-type(1) button"],["x","[...document.querySelectorAll('section')].map((s) => [...s.querySelectorAll('span')].map((x) => x.textContent))"],["click","section:nth-of-type(2) button"],["x","[[...document.querySelectorAll('section')].map((s) => [...s.querySelectorAll('span')].map((x) => x.textContent)), document.querySelectorAll('section:nth-of-type(3) button').length]"]]},["[[\\"Write\\", \\"Draw\\"], [], []]","[[\\"Draw\\"], [\\"Write\\"], []]","[[[\\"Draw\\"], [], [\\"Write\\"]], 0]"]);` } },
  ],
};
