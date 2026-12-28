export default {
  id: 'js-re-state',
  title: { en: 'State: what the component remembers', hi: 'State: component kya yaad rakhta hai' },
  blocks: [
    { en: `\`const [value, setValue] = useState(start)\`. Rules:

1. Never change the state itself: \`todos.push(x)\` does nothing visible. Give a **new** list: \`setTodos([...todos, x])\`, a new object: \`setUser({ ...user, name })\`.
2. The new value is only there at the **next** drawing. If it depends on the old one: \`setCount((c) => c + 1)\`.
3. Hooks (\`use…\`) only at the top of a component, never in \`if\` or loops.
4. **Calculate, don't store**: the number of open tasks is no state, it is \`todos.filter(…).length\`.
5. If two components need the same state, it moves up into their common parent, and comes down as props.

Forms: \`<input value={text} onChange={(e) => setText(e.target.value)} />\` ("controlled").`, hi: `\`const [value, setValue] = useState(start)\`. Rules:

1. State khud kabhi mat badlo: \`todos.push(x)\` se kuch nahi dikhega. **Nayi** list do: \`setTodos([...todos, x])\`, naya object: \`setUser({ ...user, name })\`.
2. Nayi value **agli** drawing mein hoti hai. Purani par depend kare: \`setCount((c) => c + 1)\`.
3. Hooks (\`use…\`) sirf component ke upar, \`if\` ya loops mein kabhi nahi.
4. **Calculate karo, store mat karo**: khule tasks ki ginti state nahi, \`todos.filter(…).length\` hai.
5. Do components ko same state chahiye toh wo common parent mein upar jaata hai, props mein neeche aata hai.

Forms: \`<input value={text} onChange={(e) => setText(e.target.value)} />\` ("controlled").` },
    { title: { en: 'A to-do list', hi: 'To-do list' }, code: `import { useState } from 'react';

export default function App() {
  const [todos, setTodos] = useState([{ id: 1, text: 'Learn props', done: true }]);
  const [text, setText] = useState('');
  const open = todos.filter((t) => !t.done).length;

  function add(event) {
    event.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setText('');
  }
  const toggle = (id) => setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" />
        <button>Add</button>
      </form>
      <ul>
        {todos.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
            <span>{t.text}</span>
            <button onClick={() => setTodos(todos.filter((x) => x !== t))}>Delete</button>
          </li>
        ))}
      </ul>
      <p>{open} open</p>
    </>
  );
}`, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: flex; gap: 8px; } input[type="text"], input:not([type]) { flex: 1; min-width: 0; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } ul { padding: 0; list-style: none; max-width: 340px; } li { display: flex; gap: 10px; align-items: center; padding: 10px; border-bottom: 1px solid #e2e8f0; } .done span { text-decoration: line-through; opacity: .5; } li button { margin-left: auto; background: #e2e8f0; color: #334155; }
}
</style>
` },
    { exercise: { task: { en: 'An input and below it a `<p>` that always shows the text in big letters, and `<small>` with the number of signs.', hi: 'Input aur neeche `<p>` jo hamesha text bade akshar mein dikhaye, aur `<small>` mein signs ki ginti.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: flex; gap: 8px; } input[type="text"], input:not([type]) { flex: 1; min-width: 0; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } ul { padding: 0; list-style: none; max-width: 340px; } li { display: flex; gap: 10px; align-items: center; padding: 10px; border-bottom: 1px solid #e2e8f0; } .done span { text-decoration: line-through; opacity: .5; } li button { margin-left: auto; background: #e2e8f0; color: #334155; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>{text.toUpperCase()}</p>
      <small>{text.length}</small>
    </>
  );
}`, test: `return jsx({"do":[["type","input","tea"],["x","[see('p'), see('small')]"],["type","input",""],["x","[see('p'), see('small')]"]]},["[\\"TEA\\", \\"3\\"]","[\\"\\", \\"0\\"]"]);` } },
    { exercise: { task: { en: 'A shopping list: a form with one input adds entries (`<li>`), empty texts are ignored, the input is empty afterwards. Each `li` has a button `x` that deletes it.', hi: 'Shopping list: ek input wala form entries (`<li>`) jode, khaali text nahi, baad mein input khaali. Har `li` mein button `x` delete kare.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: flex; gap: 8px; } input[type="text"], input:not([type]) { flex: 1; min-width: 0; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } ul { padding: 0; list-style: none; max-width: 340px; } li { display: flex; gap: 10px; align-items: center; padding: 10px; border-bottom: 1px solid #e2e8f0; } .done span { text-decoration: line-through; opacity: .5; } li button { margin-left: auto; background: #e2e8f0; color: #334155; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

export default function App() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');
  function add(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setItems([...items, { id: crypto.randomUUID(), text: text.trim() }]);
    setText('');
  }
  return (
    <>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button>Add</button>
      </form>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <span>{i.text}</span>
            <button
              onClick={() => setItems(items.filter((x) => x.id !== i.id))}
            >
              x
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}`, test: `return jsx({"do":[["type","input","Milk"],["submit","form"],["type","input","Tea"],["submit","form"],["submit","form"],["x","[see('li span'), document.querySelector('input').value]"],["click","li:nth-child(1) button"],["x","see('li span')"]]},["[[\\"Milk\\", \\"Tea\\"], \\"\\"]","\\"Tea\\""]);` } },
    { exercise: { task: { en: 'Repair: the button should raise the number by 3 (three times `+ 1`), but it only raises it by 1.', hi: 'Theek karo: button number 3 badhaye (teen baar `+ 1`), par sirf 1 badhta hai.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: flex; gap: 8px; } input[type="text"], input:not([type]) { flex: 1; min-width: 0; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } ul { padding: 0; list-style: none; max-width: 340px; } li { display: flex; gap: 10px; align-items: center; padding: 10px; border-bottom: 1px solid #e2e8f0; } .done span { text-decoration: line-through; opacity: .5; } li button { margin-left: auto; background: #e2e8f0; color: #334155; }
}
</style>
`, starter: `import { useState } from 'react';

export default function App() {
  const [n, setN] = useState(0);
  function add3() {
    setN(n + 1);
    setN(n + 1);
    setN(n + 1);
  }
  return <button onClick={add3}>{n}</button>;
}`, solution: `import { useState } from 'react';

export default function App() {
  const [n, setN] = useState(0);
  function add3() {
    setN((x) => x + 1);
    setN((x) => x + 1);
    setN((x) => x + 1);
  }
  return <button onClick={add3}>{n}</button>;
}`, test: 'return jsx({"do":[["click","button"],["see","button"],["click","button"],["see","button"]]},["\\"3\\"","\\"6\\""]);' } },
    { exercise: { task: { en: 'Repair: the click changes the list, but nothing happens on the page.', hi: 'Theek karo: click list badalta hai, par page par kuch nahi.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: flex; gap: 8px; } input[type="text"], input:not([type]) { flex: 1; min-width: 0; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } ul { padding: 0; list-style: none; max-width: 340px; } li { display: flex; gap: 10px; align-items: center; padding: 10px; border-bottom: 1px solid #e2e8f0; } .done span { text-decoration: line-through; opacity: .5; } li button { margin-left: auto; background: #e2e8f0; color: #334155; }
}
</style>
`, starter: `import { useState } from 'react';

export default function App() {
  const [names, setNames] = useState(['Asha']);
  function add() {
    names.push('Dev');
    setNames(names);
  }
  return (
    <>
      <button onClick={add}>Add</button>
      <p>{names.join(', ')}</p>
    </>
  );
}`, solution: `import { useState } from 'react';

export default function App() {
  const [names, setNames] = useState(['Asha']);
  function add() {
    setNames([...names, 'Dev']);
  }
  return (
    <>
      <button onClick={add}>Add</button>
      <p>{names.join(', ')}</p>
    </>
  );
}`, test: 'return jsx({"do":[["click","button"],["see","p"]]},["\\"Asha, Dev\\""]);' } },
    { exercise: { task: { en: 'State moves up: two `Panel` components (`title`, `text`), only one may be open. `App` keeps which one. A click on the `<button>` of a panel opens it (a second click closes it); the text is in a `<p>` that only exists when open.', hi: 'State upar jaata hai: do `Panel` components (`title`, `text`), sirf ek khula. `App` yaad rakhe kaunsa. Panel ke `<button>` par click khole (doosra click band); text `<p>` mein, sirf khula ho tab.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: flex; gap: 8px; } input[type="text"], input:not([type]) { flex: 1; min-width: 0; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } ul { padding: 0; list-style: none; max-width: 340px; } li { display: flex; gap: 10px; align-items: center; padding: 10px; border-bottom: 1px solid #e2e8f0; } .done span { text-decoration: line-through; opacity: .5; } li button { margin-left: auto; background: #e2e8f0; color: #334155; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

function Panel({ title, text, open, onToggle }) {
  return (
    <section>
      <button onClick={onToggle}>{title}</button>
      {open && <p>{text}</p>}
    </section>
  );
}
export default function App() {
  const [active, setActive] = useState(null);
  const panels = [
    { title: 'Tea', text: 'Hot and sweet' },
    { title: 'Rice', text: 'White and soft' },
  ];
  return panels.map((p) => (
    <Panel
      key={p.title}
      {...p}
      open={active === p.title}
      onToggle={() => setActive(active === p.title ? null : p.title)}
    />
  ));
}`, test: `return jsx({"do":[["click","section:nth-of-type(1) button"],["x","[...document.querySelectorAll('section')].map((s) => s.querySelectorAll('p').length)"],["click","section:nth-of-type(2) button"],["x","[...document.querySelectorAll('section')].map((s) => s.querySelectorAll('p').length)"],["click","section:nth-of-type(2) button"],["x","[...document.querySelectorAll('section')].map((s) => s.querySelectorAll('p').length)"]]},["[1, 0]","[0, 1]","[0, 0]"]);` } },
    { quiz: [{ q: { en: `\`const [user, setUser] = useState({ name: 'A', city: 'Goa' })\`. How do you change only the city?`, hi: `\`const [user, setUser] = useState({ name: 'A', city: 'Goa' })\`. Sirf city kaise badloge?` }, options: [`\`user.city = 'Pune'\``, `\`setUser({ city: 'Pune' })\``, `\`setUser({ ...user, city: 'Pune' })\``], answer: 2, why: { en: 'The second one would lose the name.', hi: 'Doosre se naam chala jaata.' } }] },
  ],
};
