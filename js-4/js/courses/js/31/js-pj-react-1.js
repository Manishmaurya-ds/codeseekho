export default {
  id: 'js-pj-react-1',
  title: { en: 'React apps: lists, carts, notes', hi: 'React apps: lists, cart, notes' },
  blocks: [
    { en: 'Complete small apps with React. Each step gives the app one more ability; the component stays one piece. The `className`s in the task are important: the CSS is already written for them.', hi: 'React se poore chhote apps. Har step app ko ek aur kaam deta hai; component ek hi rehta hai. Task ke `className` zaroori hain: CSS pehle se unke liye likhi hai.' },
    { h: { en: 'Tasks with filter and memory', hi: 'Filter aur memory wale tasks' } },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** Write the reducer \`change(tasks, action)\`: \`{ type: 'add', id, text }\` (at the end, \`done: false\`; empty text: nothing changes), \`{ type: 'switch', id }\`, \`{ type: 'remove', id }\`, \`{ type: 'clear' }\` (removes the finished ones). It never changes the old list.`, hi: `**Step 1.** Reducer \`change(tasks, action)\` likho: \`{ type: 'add', id, text }\` (ant mein, \`done: false\`; khaali text: kuch nahi), \`{ type: 'switch', id }\`, \`{ type: 'remove', id }\`, \`{ type: 'clear' }\` (khatam wale hataye). Purani list kabhi nahi badle.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #eef4f1; color: #14312a; font-family: system-ui, sans-serif; } .app { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: white; } h2 { margin: 0 0 14px; } form { display: flex; gap: 8px; } form input { flex: 1; min-width: 0; padding: 12px 14px; border: 0; border-radius: 12px; background: #eef4f1; font: inherit; } button { border: 0; border-radius: 12px; padding: 10px 15px; background: #0f766e; color: white; font: inherit; } nav { display: flex; gap: 6px; margin: 14px 0 6px; } nav button { padding: 7px 14px; background: none; color: #4a6b62; } nav .on { background: #14312a; color: white; } ul { margin: 0; padding: 0; list-style: none; } li { display: flex; gap: 11px; align-items: center; padding: 12px 0; border-bottom: 1px solid #e0ebe6; } li input { width: 20px; height: 20px; accent-color: #0f766e; } li button { margin-left: auto; background: none; color: #a3b8b0; } .done span { color: #a3b8b0; text-decoration: line-through; } small { display: block; margin-top: 12px; color: #4a6b62; }
}
</style>
`, starter: `import { useEffect, useReducer, useState } from 'react';

// Step 1: write here
window.change = change; // now you can also try it in the console

export default function App() {
  return (
    <div className="app">
      <h2>My tasks</h2>
    </div>
  );
}`, solution: `import { useEffect, useReducer, useState } from 'react';

export function change(tasks, action) {
  switch (action.type) {
    case 'add':
      return action.text.trim()
        ? [
            ...tasks,
            { id: action.id, text: action.text.trim(), done: false },
          ]
        : tasks;
    case 'switch':
      return tasks.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      );
    case 'remove':
      return tasks.filter((t) => t.id !== action.id);
    case 'clear':
      return tasks.filter((t) => !t.done);
    default:
      return tasks;
  }
}
window.change = change; // now you can also try it in the console

export default function App() {
  return (
    <div className="app">
      <h2>My tasks</h2>
    </div>
  );
}`, test: `return jsx({"do":[["x","(() => { const old = [{ id: 1, text: 'a', done: false }]; const go = (l, ...a) => a.reduce(change, l); return [go(old, { type: 'add', id: 2, text: ' b ' }, { type: 'switch', id: 1 }), go(old, { type: 'add', id: 3, text: ' ' }) === old, go(old, { type: 'switch', id: 1 }, { type: 'clear' }), go(old, { type: 'remove', id: 1 }).length, old[0].done]; })()"]]},[["[[{ id: 1, text: \\"a\\", done: true }, { id: 2, text: \\"b\\", done: false }], true, [], 0, false]","[[{ done: true, id: 1, text: \\"a\\" }, { done: false, id: 2, text: \\"b\\" }], true, [], 0, false]"]]);` } },
    { exercise: { task: { en: '**Step 2.** In the component: the tasks with `useReducer` (start: from `localStorage` under `tasks`, otherwise `[]`), stored again in an effect after each change; the text of the field and the filter (`All`) with `useState`; `shown` = the tasks for the filter (`All`, `Open`, `Done`).', hi: '**Step 2.** Component mein: tasks `useReducer` se (shuru: `localStorage` `tasks` se, warna `[]`), har badlaav ke baad effect mein store; field ka text aur filter (`All`) `useState` se; `shown` = filter ke tasks (`All`, `Open`, `Done`).' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #eef4f1; color: #14312a; font-family: system-ui, sans-serif; } .app { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: white; } h2 { margin: 0 0 14px; } form { display: flex; gap: 8px; } form input { flex: 1; min-width: 0; padding: 12px 14px; border: 0; border-radius: 12px; background: #eef4f1; font: inherit; } button { border: 0; border-radius: 12px; padding: 10px 15px; background: #0f766e; color: white; font: inherit; } nav { display: flex; gap: 6px; margin: 14px 0 6px; } nav button { padding: 7px 14px; background: none; color: #4a6b62; } nav .on { background: #14312a; color: white; } ul { margin: 0; padding: 0; list-style: none; } li { display: flex; gap: 11px; align-items: center; padding: 12px 0; border-bottom: 1px solid #e0ebe6; } li input { width: 20px; height: 20px; accent-color: #0f766e; } li button { margin-left: auto; background: none; color: #a3b8b0; } .done span { color: #a3b8b0; text-decoration: line-through; } small { display: block; margin-top: 12px; color: #4a6b62; }
}
</style>
`, starter: `import { useEffect, useReducer, useState } from 'react';

export function change(tasks, action) {
  switch (action.type) {
    case 'add':
      return action.text.trim()
        ? [
            ...tasks,
            { id: action.id, text: action.text.trim(), done: false },
          ]
        : tasks;
    case 'switch':
      return tasks.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      );
    case 'remove':
      return tasks.filter((t) => t.id !== action.id);
    case 'clear':
      return tasks.filter((t) => !t.done);
    default:
      return tasks;
  }
}
window.change = change; // now you can also try it in the console

export default function App() {
  // Step 2: write here
  return (
    <div className="app">
      <h2>My tasks</h2>
    </div>
  );
}`, solution: `import { useEffect, useReducer, useState } from 'react';

export function change(tasks, action) {
  switch (action.type) {
    case 'add':
      return action.text.trim()
        ? [
            ...tasks,
            { id: action.id, text: action.text.trim(), done: false },
          ]
        : tasks;
    case 'switch':
      return tasks.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      );
    case 'remove':
      return tasks.filter((t) => t.id !== action.id);
    case 'clear':
      return tasks.filter((t) => !t.done);
    default:
      return tasks;
  }
}
window.change = change; // now you can also try it in the console

export default function App() {
  const [tasks, dispatch] = useReducer(
    change,
    null,
    () => JSON.parse(localStorage.getItem('tasks')) ?? [],
  );
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('All');
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);
  const shown = tasks.filter(
    (t) => filter === 'All' || t.done === (filter === 'Done'),
  );
  return (
    <div className="app">
      <h2>My tasks</h2>
    </div>
  );
}`, test: `return jsx({"do":[["wait","60"],["x","[localStorage.getItem('tasks'), see('h2')]"]],"src":[["/useReducer\\\\(/","Use useReducer","useReducer use karo"],["/useEffect\\\\(/","Store in an effect","Effect mein store karo"]]},["[\\"[]\\", \\"My tasks\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The page: a form (field, button `Add`), `<nav>` with three buttons (the chosen one with `on`), `<ul>` with `<li className="done"><input type="checkbox"><span>text</span><button>✕</button></li>` and `<small>2 open</small>`.', hi: '**Step 3.** Page: form (field, button `Add`), `<nav>` teen buttons (chuna `on`), `<ul>` mein `<li className="done"><input type="checkbox"><span>text</span><button>✕</button></li>` aur `<small>2 open</small>`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #eef4f1; color: #14312a; font-family: system-ui, sans-serif; } .app { max-width: 380px; margin: auto; padding: 22px; border-radius: 24px; background: white; } h2 { margin: 0 0 14px; } form { display: flex; gap: 8px; } form input { flex: 1; min-width: 0; padding: 12px 14px; border: 0; border-radius: 12px; background: #eef4f1; font: inherit; } button { border: 0; border-radius: 12px; padding: 10px 15px; background: #0f766e; color: white; font: inherit; } nav { display: flex; gap: 6px; margin: 14px 0 6px; } nav button { padding: 7px 14px; background: none; color: #4a6b62; } nav .on { background: #14312a; color: white; } ul { margin: 0; padding: 0; list-style: none; } li { display: flex; gap: 11px; align-items: center; padding: 12px 0; border-bottom: 1px solid #e0ebe6; } li input { width: 20px; height: 20px; accent-color: #0f766e; } li button { margin-left: auto; background: none; color: #a3b8b0; } .done span { color: #a3b8b0; text-decoration: line-through; } small { display: block; margin-top: 12px; color: #4a6b62; }
}
</style>
`, starter: `import { useEffect, useReducer, useState } from 'react';

export function change(tasks, action) {
  switch (action.type) {
    case 'add':
      return action.text.trim()
        ? [
            ...tasks,
            { id: action.id, text: action.text.trim(), done: false },
          ]
        : tasks;
    case 'switch':
      return tasks.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      );
    case 'remove':
      return tasks.filter((t) => t.id !== action.id);
    case 'clear':
      return tasks.filter((t) => !t.done);
    default:
      return tasks;
  }
}
window.change = change; // now you can also try it in the console

export default function App() {
  const [tasks, dispatch] = useReducer(
    change,
    null,
    () => JSON.parse(localStorage.getItem('tasks')) ?? [],
  );
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('All');
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);
  const shown = tasks.filter(
    (t) => filter === 'All' || t.done === (filter === 'Done'),
  );
  return (
    <div className="app">
      <h2>My tasks</h2>
      // Step 3: write here
    </div>
  );
}`, solution: `import { useEffect, useReducer, useState } from 'react';

export function change(tasks, action) {
  switch (action.type) {
    case 'add':
      return action.text.trim()
        ? [
            ...tasks,
            { id: action.id, text: action.text.trim(), done: false },
          ]
        : tasks;
    case 'switch':
      return tasks.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      );
    case 'remove':
      return tasks.filter((t) => t.id !== action.id);
    case 'clear':
      return tasks.filter((t) => !t.done);
    default:
      return tasks;
  }
}
window.change = change; // now you can also try it in the console

export default function App() {
  const [tasks, dispatch] = useReducer(
    change,
    null,
    () => JSON.parse(localStorage.getItem('tasks')) ?? [],
  );
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('All');
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);
  const shown = tasks.filter(
    (t) => filter === 'All' || t.done === (filter === 'Done'),
  );
  return (
    <div className="app">
      <h2>My tasks</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch({ type: 'add', id: crypto.randomUUID(), text });
          setText('');
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New task"
        />
        <button>Add</button>
      </form>
      <nav>
        {['All', 'Open', 'Done'].map((f) => (
          <button
            key={f}
            className={f === filter ? 'on' : ''}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </nav>
      <ul>
        {shown.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => dispatch({ type: 'switch', id: t.id })}
            />
            <span>{t.text}</span>
            <button onClick={() => dispatch({ type: 'remove', id: t.id })}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      <small>{tasks.filter((t) => !t.done).length} open</small>
    </div>
  );
}`, test: `return jsx({"do":[["type","form input","Buy tea"],["submit","form"],["type","form input","Call Mia"],["submit","form"],["click","li:nth-child(1) input"],["x","[see('li span'), see('small'), see('.done span')]"],["click","nav button:nth-child(2)"],["x","[see('li span'), see('nav .on')]"],["wait","40"],["x","JSON.parse(localStorage.getItem('tasks')).map((t) => [t.text, t.done])"],["click","li button"],["x","[document.querySelectorAll('li').length, see('small')]"]]},["[[\\"Buy tea\\", \\"Call Mia\\"], \\"1 open\\", \\"Buy tea\\"]","[\\"Call Mia\\", \\"Open\\"]","[[\\"Buy tea\\", true], [\\"Call Mia\\", false]]","[0, \\"0 open\\"]"]);` } },
    { h: { en: 'Shop with a cart in a context', hi: 'Context mein cart wali shop' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `CartBox` keeps the cart as an object (`{ cup: 2 }`) in a state and gives `{ cart, add }` to everything inside with `<Cart value={…}>`. `add(id, n)` changes the number; at 0 the key disappears. For a start write `Count` (a `<header>` with `<h2>Shop</h2>` and `<b>3</b>`: all pieces), and `Item` and `Bill` that show nothing yet (`return null`).', hi: '**Step 1.** `CartBox` cart object (`{ cup: 2 }`) state mein rakhe aur `{ cart, add }` `<Cart value={…}>` se andar sabko de. `add(id, n)` ginti badle; 0 par key gayab. Shuru mein `Count` likho (`<header>` mein `<h2>Shop</h2>` aur `<b>3</b>`: saare pieces), `Item` aur `Bill` abhi kuch na dikhayein (`return null`).' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #201a2b; color: #f3edf9; font-family: system-ui, sans-serif; } header { display: flex; justify-content: space-between; align-items: center; } header b { padding: 7px 14px; border-radius: 99px; background: #ffc857; color: #2c2003; } .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } .card { border-radius: 18px; background: #2e263d; overflow: hidden; } .card img { display: block; width: 100%; height: 110px; object-fit: cover; } .card h3 { margin: 10px 14px 2px; font-size: 16px; } .card p { display: flex; justify-content: space-between; align-items: center; margin: 0 14px 12px; } button { padding: 7px 14px; border: 0; border-radius: 10px; background: #ffc857; color: #2c2003; font: inherit; font-weight: 700; } footer { margin-top: 16px; padding: 14px 16px; border-radius: 16px; background: #2e263d; } footer div { display: flex; align-items: center; gap: 10px; padding: 6px 0; } footer span { flex: 1; } footer button { width: 32px; padding: 5px 0; background: #44395a; color: white; }
}
</style>
`, starter: `import { createContext, useContext, useState } from 'react';

const ITEMS = [
  { id: 'cup', name: 'Black cup', price: 340 },
  { id: 'beans', name: 'Coffee beans', price: 420 },
  { id: 'croissant', name: 'Croissant', price: 110 },
];
const Cart = createContext(null);

// Step 1: write here

export default function App() {
  return (
    <CartBox>
      <Count />
      <div className="grid">
        {ITEMS.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </div>
      <Bill />
    </CartBox>
  );
}`, solution: `import { createContext, useContext, useState } from 'react';

const ITEMS = [
  { id: 'cup', name: 'Black cup', price: 340 },
  { id: 'beans', name: 'Coffee beans', price: 420 },
  { id: 'croissant', name: 'Croissant', price: 110 },
];
const Cart = createContext(null);

function CartBox({ children }) {
  const [cart, setCart] = useState({});
  const add = (id, n) =>
    setCart((old) => {
      const { [id]: now = 0, ...rest } = old;
      return now + n > 0 ? { ...old, [id]: now + n } : rest;
    });
  return <Cart value={{ cart, add }}>{children}</Cart>;
}
function Count() {
  const { cart } = useContext(Cart);
  return (
    <header>
      <h2>Shop</h2>
      <b>{Object.values(cart).reduce((a, n) => a + n, 0)}</b>
    </header>
  );
}
let Item = () => null;
let Bill = () => null;

export default function App() {
  return (
    <CartBox>
      <Count />
      <div className="grid">
        {ITEMS.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </div>
      <Bill />
    </CartBox>
  );
}`, test: `return jsx({"do":[["x","[see('h2'), see('header b')]"]],"src":[["/useContext\\\\(Cart\\\\)/","Read the context","Context padho"]]},["[\\"Shop\\", \\"0\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `Item` (now a real one): `<article className="card">` with `<img src="photos/cup.jpg" alt="Black cup" />`, `<h3>`, and `<p><span>₹340</span><button>Add</button></p>`. The button adds one.', hi: '**Step 2.** `Item` (ab asli): `<article className="card">` mein `<img src="photos/cup.jpg" alt="Black cup" />`, `<h3>`, aur `<p><span>₹340</span><button>Add</button></p>`. Button ek jode.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #201a2b; color: #f3edf9; font-family: system-ui, sans-serif; } header { display: flex; justify-content: space-between; align-items: center; } header b { padding: 7px 14px; border-radius: 99px; background: #ffc857; color: #2c2003; } .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } .card { border-radius: 18px; background: #2e263d; overflow: hidden; } .card img { display: block; width: 100%; height: 110px; object-fit: cover; } .card h3 { margin: 10px 14px 2px; font-size: 16px; } .card p { display: flex; justify-content: space-between; align-items: center; margin: 0 14px 12px; } button { padding: 7px 14px; border: 0; border-radius: 10px; background: #ffc857; color: #2c2003; font: inherit; font-weight: 700; } footer { margin-top: 16px; padding: 14px 16px; border-radius: 16px; background: #2e263d; } footer div { display: flex; align-items: center; gap: 10px; padding: 6px 0; } footer span { flex: 1; } footer button { width: 32px; padding: 5px 0; background: #44395a; color: white; }
}
</style>
`, starter: `import { createContext, useContext, useState } from 'react';

const ITEMS = [
  { id: 'cup', name: 'Black cup', price: 340 },
  { id: 'beans', name: 'Coffee beans', price: 420 },
  { id: 'croissant', name: 'Croissant', price: 110 },
];
const Cart = createContext(null);

function CartBox({ children }) {
  const [cart, setCart] = useState({});
  const add = (id, n) =>
    setCart((old) => {
      const { [id]: now = 0, ...rest } = old;
      return now + n > 0 ? { ...old, [id]: now + n } : rest;
    });
  return <Cart value={{ cart, add }}>{children}</Cart>;
}
function Count() {
  const { cart } = useContext(Cart);
  return (
    <header>
      <h2>Shop</h2>
      <b>{Object.values(cart).reduce((a, n) => a + n, 0)}</b>
    </header>
  );
}
let Item = () => null;
let Bill = () => null;

// Step 2: write here

export default function App() {
  return (
    <CartBox>
      <Count />
      <div className="grid">
        {ITEMS.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </div>
      <Bill />
    </CartBox>
  );
}`, solution: `import { createContext, useContext, useState } from 'react';

const ITEMS = [
  { id: 'cup', name: 'Black cup', price: 340 },
  { id: 'beans', name: 'Coffee beans', price: 420 },
  { id: 'croissant', name: 'Croissant', price: 110 },
];
const Cart = createContext(null);

function CartBox({ children }) {
  const [cart, setCart] = useState({});
  const add = (id, n) =>
    setCart((old) => {
      const { [id]: now = 0, ...rest } = old;
      return now + n > 0 ? { ...old, [id]: now + n } : rest;
    });
  return <Cart value={{ cart, add }}>{children}</Cart>;
}
function Count() {
  const { cart } = useContext(Cart);
  return (
    <header>
      <h2>Shop</h2>
      <b>{Object.values(cart).reduce((a, n) => a + n, 0)}</b>
    </header>
  );
}
let Item = () => null;
let Bill = () => null;

Item = function Item({ item }) {
  const { add } = useContext(Cart);
  return (
    <article className="card">
      <img src={\`photos/\${item.id}.jpg\`} alt={item.name} />
      <h3>{item.name}</h3>
      <p>
        <span>₹{item.price}</span>
        <button onClick={() => add(item.id, 1)}>Add</button>
      </p>
    </article>
  );
};

export default function App() {
  return (
    <CartBox>
      <Count />
      <div className="grid">
        {ITEMS.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </div>
      <Bill />
    </CartBox>
  );
}`, test: `return jsx({"do":[["x","[see('.card h3'), see('.card span'), document.querySelector('.card img').alt]"],["click",".card:nth-child(2) button"],["click",".card:nth-child(2) button"],["see","header b"]]},["[[\\"Black cup\\", \\"Coffee beans\\", \\"Croissant\\"], [\\"₹340\\", \\"₹420\\", \\"₹110\\"], \\"Black cup\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `Bill`: nothing while the cart is empty; otherwise a `<footer>`: per product `<div><span>Coffee beans</span><button>−</button><b>2</b><button>+</button></div>` and `<strong>Total: ₹840</strong>`.', hi: '**Step 3.** `Bill`: cart khaali ho toh kuch nahi; warna `<footer>`: har product `<div><span>Coffee beans</span><button>−</button><b>2</b><button>+</button></div>` aur `<strong>Total: ₹840</strong>`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #201a2b; color: #f3edf9; font-family: system-ui, sans-serif; } header { display: flex; justify-content: space-between; align-items: center; } header b { padding: 7px 14px; border-radius: 99px; background: #ffc857; color: #2c2003; } .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } .card { border-radius: 18px; background: #2e263d; overflow: hidden; } .card img { display: block; width: 100%; height: 110px; object-fit: cover; } .card h3 { margin: 10px 14px 2px; font-size: 16px; } .card p { display: flex; justify-content: space-between; align-items: center; margin: 0 14px 12px; } button { padding: 7px 14px; border: 0; border-radius: 10px; background: #ffc857; color: #2c2003; font: inherit; font-weight: 700; } footer { margin-top: 16px; padding: 14px 16px; border-radius: 16px; background: #2e263d; } footer div { display: flex; align-items: center; gap: 10px; padding: 6px 0; } footer span { flex: 1; } footer button { width: 32px; padding: 5px 0; background: #44395a; color: white; }
}
</style>
`, starter: `import { createContext, useContext, useState } from 'react';

const ITEMS = [
  { id: 'cup', name: 'Black cup', price: 340 },
  { id: 'beans', name: 'Coffee beans', price: 420 },
  { id: 'croissant', name: 'Croissant', price: 110 },
];
const Cart = createContext(null);

function CartBox({ children }) {
  const [cart, setCart] = useState({});
  const add = (id, n) =>
    setCart((old) => {
      const { [id]: now = 0, ...rest } = old;
      return now + n > 0 ? { ...old, [id]: now + n } : rest;
    });
  return <Cart value={{ cart, add }}>{children}</Cart>;
}
function Count() {
  const { cart } = useContext(Cart);
  return (
    <header>
      <h2>Shop</h2>
      <b>{Object.values(cart).reduce((a, n) => a + n, 0)}</b>
    </header>
  );
}
let Item = () => null;
let Bill = () => null;

Item = function Item({ item }) {
  const { add } = useContext(Cart);
  return (
    <article className="card">
      <img src={\`photos/\${item.id}.jpg\`} alt={item.name} />
      <h3>{item.name}</h3>
      <p>
        <span>₹{item.price}</span>
        <button onClick={() => add(item.id, 1)}>Add</button>
      </p>
    </article>
  );
};

// Step 3: write here

export default function App() {
  return (
    <CartBox>
      <Count />
      <div className="grid">
        {ITEMS.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </div>
      <Bill />
    </CartBox>
  );
}`, solution: `import { createContext, useContext, useState } from 'react';

const ITEMS = [
  { id: 'cup', name: 'Black cup', price: 340 },
  { id: 'beans', name: 'Coffee beans', price: 420 },
  { id: 'croissant', name: 'Croissant', price: 110 },
];
const Cart = createContext(null);

function CartBox({ children }) {
  const [cart, setCart] = useState({});
  const add = (id, n) =>
    setCart((old) => {
      const { [id]: now = 0, ...rest } = old;
      return now + n > 0 ? { ...old, [id]: now + n } : rest;
    });
  return <Cart value={{ cart, add }}>{children}</Cart>;
}
function Count() {
  const { cart } = useContext(Cart);
  return (
    <header>
      <h2>Shop</h2>
      <b>{Object.values(cart).reduce((a, n) => a + n, 0)}</b>
    </header>
  );
}
let Item = () => null;
let Bill = () => null;

Item = function Item({ item }) {
  const { add } = useContext(Cart);
  return (
    <article className="card">
      <img src={\`photos/\${item.id}.jpg\`} alt={item.name} />
      <h3>{item.name}</h3>
      <p>
        <span>₹{item.price}</span>
        <button onClick={() => add(item.id, 1)}>Add</button>
      </p>
    </article>
  );
};

Bill = function Bill() {
  const { cart, add } = useContext(Cart);
  const lines = ITEMS.filter((i) => cart[i.id]);
  if (!lines.length) return null;
  return (
    <footer>
      {lines.map((i) => (
        <div key={i.id}>
          <span>{i.name}</span>
          <button onClick={() => add(i.id, -1)}>−</button>
          <b>{cart[i.id]}</b>
          <button onClick={() => add(i.id, 1)}>+</button>
        </div>
      ))}
      <strong>
        Total: ₹{lines.reduce((s, i) => s + i.price * cart[i.id], 0)}
      </strong>
    </footer>
  );
};

export default function App() {
  return (
    <CartBox>
      <Count />
      <div className="grid">
        {ITEMS.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </div>
      <Bill />
    </CartBox>
  );
}`, test: `return jsx({"do":[["x","document.querySelectorAll('footer').length"],["click",".card:nth-child(1) button"],["click",".card:nth-child(3) button"],["click","footer div:nth-child(2) button:nth-of-type(2)"],["x","[see('footer b'), see('strong'), see('header b')]"],["click","footer div:nth-child(1) button:nth-of-type(1)"],["x","[see('footer span'), see('strong')]"]]},["0","[[\\"1\\", \\"2\\"], \\"Total: ₹560\\", \\"3\\"]","[\\"Croissant\\", \\"Total: ₹220\\"]"]);` } },
    { h: { en: 'Notes with search and colours', hi: 'Search aur rangon wale notes' } },
    { exercise: { task: { en: `\`App\`: \`.bar\` with a search field and the button \`+\` (new empty note at the front, colour \`#ffe28a\`), \`.wall\` with an \`<article style={{ background }}>\` per note: \`<textarea>\` (typing changes the note), a \`<div>\` with a \`<button>\` for each colour of \`COLORS\` (\`style={{ background }}\`, \`aria-label\` = the colour) and \`<button className="x">✕</button>\`. The search shows only fitting notes (any case); empty new notes are always shown. Start with \`[{ id: 1, text: 'Water the plants', color: '#b8e0c8' }]\`.`, hi: `\`App\`: \`.bar\` mein search field aur button \`+\` (aage naya khaali note, rang \`#ffe28a\`), \`.wall\` mein har note ka \`<article style={{ background }}>\`: \`<textarea>\` (likhna note badle), \`<div>\` mein \`COLORS\` ke har rang ka \`<button>\` (\`style={{ background }}\`, \`aria-label\` = rang) aur \`<button className="x">✕</button>\`. Search sirf fit notes dikhaye (koi bhi case); khaali naye notes hamesha dikhein. Shuru: \`[{ id: 1, text: 'Water the plants', color: '#b8e0c8' }]\`.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #f3efe6; color: #2c281f; font-family: ui-rounded, system-ui, sans-serif; } .bar { display: flex; gap: 8px; margin-bottom: 14px; } .bar input { flex: 1; min-width: 0; padding: 12px 16px; border: 0; border-radius: 99px; background: white; font: inherit; } .bar button { width: 46px; border: 0; border-radius: 50%; background: #2c281f; color: white; font-size: 22px; } .wall { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } article { display: flex; flex-direction: column; min-height: 140px; padding: 12px; border-radius: 6px 18px 18px; } textarea { flex: 1; border: 0; outline: 0; background: none; color: inherit; font: inherit; resize: none; } article div { display: flex; gap: 5px; } article button { width: 22px; height: 22px; padding: 0; border: 1.5px solid #0003; border-radius: 50%; } article .x { margin-left: auto; border: 0; background: none; }
}
</style>
`, starter: `import { useState } from 'react';

const COLORS = ['#ffe28a', '#b8e0c8', '#f7b7a3', '#b9d3f0'];

export default function App() {
  return <div className="wall"></div>;
}`, solution: `import { useState } from 'react';

const COLORS = ['#ffe28a', '#b8e0c8', '#f7b7a3', '#b9d3f0'];

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'Water the plants', color: '#b8e0c8' },
  ]);
  const [find, setFind] = useState('');
  const change = (id, more) =>
    setNotes(notes.map((n) => (n.id === id ? { ...n, ...more } : n)));
  const shown = notes.filter(
    (n) => !n.text || n.text.toLowerCase().includes(find.toLowerCase()),
  );
  return (
    <>
      <div className="bar">
        <input
          value={find}
          onChange={(e) => setFind(e.target.value)}
          placeholder="Search"
        />
        <button
          onClick={() =>
            setNotes([
              { id: crypto.randomUUID(), text: '', color: COLORS[0] },
              ...notes,
            ])
          }
        >
          +
        </button>
      </div>
      <div className="wall">
        {shown.map((n) => (
          <article key={n.id} style={{ background: n.color }}>
            <textarea
              value={n.text}
              onChange={(e) => change(n.id, { text: e.target.value })}
            />
            <div>
              {COLORS.map((c) => (
                <button
                  key={c}
                  aria-label={c}
                  style={{ background: c }}
                  onClick={() => change(n.id, { color: c })}
                />
              ))}
              <button
                className="x"
                onClick={() => setNotes(notes.filter((x) => x.id !== n.id))}
              >
                ✕
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}`, test: `return jsx({"do":[["x","[document.querySelectorAll('article').length, document.querySelector('textarea').value]"],["click",".bar button"],["type","article:nth-child(1) textarea","Buy tea"],["click","article:nth-child(1) div button:nth-child(4)"],["x","[[...document.querySelectorAll('textarea')].map((t) => t.value), document.querySelector('article').style.background]"],["type",".bar input","TEA"],["x","[...document.querySelectorAll('textarea')].map((t) => t.value)"],["click","article .x"],["type",".bar input",""],["x","[...document.querySelectorAll('textarea')].map((t) => t.value)"]]},["[1, \\"Water the plants\\"]","[[\\"Buy tea\\", \\"Water the plants\\"], \\"rgb(185, 211, 240)\\"]","[\\"Buy tea\\"]","[\\"Water the plants\\"]"]);` } },
    { h: { en: 'Expenses with a chart', hi: 'Chart wala kharcha' } },
    { exercise: { task: { en: `\`KINDS\` is given. State: a list \`[{ kind, amount }]\` (start \`[{ kind: 'Food', amount: 300 }]\`). The form (select, number field, button \`Add\`) adds one (only amounts above 0). \`<h2>₹300</h2>\` shows the sum (\`toLocaleString('en-IN')\`). Below: per kind with expenses a \`<div className="row"><span>Food</span><i style={{ width: '100%' }}></i><b>300</b></div>\`, largest first, width in percent of the largest (rounded). \`<p>Most: Food (75%)</p>\`: the share of the largest. Calculate everything with \`useMemo\` or directly, never store it in a state.`, hi: `\`KINDS\` diya hai. State: list \`[{ kind, amount }]\` (shuru \`[{ kind: 'Food', amount: 300 }]\`). Form (select, number field, button \`Add\`) ek jode (sirf 0 se upar). \`<h2>₹300</h2>\` jod (\`toLocaleString('en-IN')\`). Neeche: har kharche wale kind ka \`<div className="row"><span>Food</span><i style={{ width: '100%' }}></i><b>300</b></div>\`, bada pehle, width sabse bade ka percent (round). \`<p>Most: Food (75%)</p>\`: sabse bade ka hissa. Sab \`useMemo\` ya seedha calculate karo, state mein kabhi store nahi.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #101820; color: #e9f0f5; font-family: system-ui, sans-serif; } h2 { margin: 0; font-size: 40px; font-weight: 300; } form { display: grid; grid-template-columns: 1fr 86px auto; gap: 8px; margin: 16px 0; } select, input { min-width: 0; padding: 11px; border: 0; border-radius: 11px; background: #1d2935; color: inherit; font: inherit; } button { padding: 0 17px; border: 0; border-radius: 11px; background: #ff9f1c; font: inherit; font-weight: 700; } .row { display: grid; grid-template-columns: 74px 1fr 64px; gap: 10px; align-items: center; margin: 9px 0; } .row i { height: 14px; border-radius: 9px; background: #ff9f1c; } .row b { text-align: right; font-weight: 500; } p { color: #8fa3b3; }
}
</style>
`, starter: `import { useMemo, useState } from 'react';

const KINDS = ['Food', 'Travel', 'Fun'];

export default function App() {
  return <h2>₹0</h2>;
}`, solution: `import { useMemo, useState } from 'react';

const KINDS = ['Food', 'Travel', 'Fun'];

export default function App() {
  const [list, setList] = useState([{ kind: 'Food', amount: 300 }]);
  const [kind, setKind] = useState(KINDS[0]);
  const [amount, setAmount] = useState('');
  const sums = useMemo(() => {
    const by = Map.groupBy(list, (x) => x.kind);
    return [...by]
      .map(([k, all]) => [k, all.reduce((s, x) => s + x.amount, 0)])
      .sort((a, b) => b[1] - a[1]);
  }, [list]);
  const total = sums.reduce((s, [, n]) => s + n, 0);
  function add(event) {
    event.preventDefault();
    if (!(Number(amount) > 0)) return;
    setList([...list, { kind, amount: Number(amount) }]);
    setAmount('');
  }
  return (
    <>
      <h2>₹{total.toLocaleString('en-IN')}</h2>
      <form onSubmit={add}>
        <select value={kind} onChange={(e) => setKind(e.target.value)}>
          {KINDS.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button>Add</button>
      </form>
      {sums.map(([k, n]) => (
        <div className="row" key={k}>
          <span>{k}</span>
          <i
            style={{ width: \`\${Math.round((n / sums[0][1]) * 100)}%\` }}
          ></i>
          <b>{n}</b>
        </div>
      ))}
      <p>
        Most: {sums[0][0]} ({Math.round((sums[0][1] / total) * 100)}%)
      </p>
    </>
  );
}`, test: `return jsx({"do":[["x","[see('h2'), see('.row b'), see('p')]"],["pick","select","Travel"],["type","form input","1200"],["submit","form"],["submit","form"],["x","[see('h2'), see('.row span'), see('.row b'), [...document.querySelectorAll('.row i')].map((i) => i.style.width), see('p')]"]]},["[\\"₹300\\", \\"300\\", \\"Most: Food (100%)\\"]","[\\"₹1,500\\", [\\"Travel\\", \\"Food\\"], [\\"1200\\", \\"300\\"], [\\"100%\\", \\"25%\\"], \\"Most: Travel (80%)\\"]"]);` } },
    { h: { en: 'Student directory with the server', hi: 'Server wali student directory' } },
    { result: 9 },
    { exercise: { task: { en: `**Step 1.** Write the hook \`useApi(url)\`: it returns \`{ data, total, error }\`: \`data\` \`null\` while loading, then the JSON; \`total\` = the header \`X-Total-Count\` as a number (missing: 0); \`error\` a text for status codes that are not fine (\`Error 404\`). If \`url\` changes or the component goes away, the old request is aborted. Use a small \`App\` for trying: \`<pre>{JSON.stringify(useApi('/api/students/3'))}</pre>\`.`, hi: `**Step 1.** Hook \`useApi(url)\` likho: \`{ data, total, error }\` de: load hote waqt \`data\` \`null\`, phir JSON; \`total\` = header \`X-Total-Count\` number (na ho: 0); kharab status par \`error\` text (\`Error 404\`). \`url\` badle ya component jaaye toh purani request abort. Try ke liye chhota \`App\`: \`<pre>{JSON.stringify(useApi('/api/students/3'))}</pre>\`.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f6fc; color: #17233a; font-family: system-ui, sans-serif; } input { box-sizing: border-box; width: 100%; padding: 14px 18px; border: 0; border-radius: 16px; background: white; font: inherit; } ul { padding: 0; list-style: none; } li { display: grid; grid-template-columns: 44px 1fr auto; gap: 12px; align-items: center; padding: 11px 14px; margin-bottom: 8px; border-radius: 16px; background: white; } li i { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: #dbe7ff; color: #2350b8; font-style: normal; font-weight: 700; } .pages { display: flex; justify-content: center; align-items: center; gap: 14px; } button { padding: 9px 17px; border: 0; border-radius: 12px; background: #2350b8; color: white; font: inherit; } button:disabled { opacity: .3; } .error { color: #b42318; }
}
</style>
`, starter: `import { useEffect, useState } from 'react';

// Step 1: write here`, solution: `import { useEffect, useState } from 'react';

export function useApi(url) {
  const [state, setState] = useState({ data: null, total: 0, error: '' });
  useEffect(() => {
    const stop = new AbortController();
    setState({ data: null, total: 0, error: '' });
    fetch(url, { signal: stop.signal })
      .then(async (r) => {
        if (!r.ok) throw Error(\`Error \${r.status}\`);
        setState({
          data: await r.json(),
          total: Number(r.headers.get('X-Total-Count')),
          error: '',
        });
      })
      .catch((e) => {
        if (e.name !== 'AbortError')
          setState({ data: null, total: 0, error: e.message });
      });
    return () => stop.abort();
  }, [url]);
  return state;
}
export default function App() {
  return globalThis.Directory ? (
    <globalThis.Directory />
  ) : (
    <pre>{JSON.stringify(useApi('/api/students/3'))}</pre>
  );
}`, test: `return jsx({"do":[["wait","120"],["x","JSON.parse(see('pre'))"]],"src":[["/AbortController/","Abort the old request","Purani request abort karo"]]},[["{ data: { id: 3, name: \\"Mia\\", city: \\"Agra\\", marks: 95 }, total: 0, error: \\"\\" }","{ data: { city: \\"Agra\\", id: 3, marks: 95, name: \\"Mia\\" }, error: \\"\\", total: 0 }"]]);` } },
    { exercise: { task: { en: '**Step 2.** `Directory` (put it on `globalThis`, `App` shows it then): a search field, the students of `/api/students?limit=4&page=1&q=…` as `<li><i>A</i><span>Asha</span><small>Pune</small></li>` (`i` = first letter), and `.pages` with `‹`, `<span>1 / 3</span>` (pages from the total, at least 1), `›`; at the ends `disabled`. A new search goes back to page 1. While loading `<p>Loading …</p>`, an error in `<p className="error">`.', hi: '**Step 2.** `Directory` (`globalThis` par rakho, `App` tab dikhayega): search field, `/api/students?limit=4&page=1&q=…` ke students `<li><i>A</i><span>Asha</span><small>Pune</small></li>` (`i` = pehla letter), aur `.pages` mein `‹`, `<span>1 / 3</span>` (pages total se, kam se kam 1), `›`; kinare par `disabled`. Nayi search page 1 par. Load par `<p>Loading …</p>`, error `<p className="error">`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f6fc; color: #17233a; font-family: system-ui, sans-serif; } input { box-sizing: border-box; width: 100%; padding: 14px 18px; border: 0; border-radius: 16px; background: white; font: inherit; } ul { padding: 0; list-style: none; } li { display: grid; grid-template-columns: 44px 1fr auto; gap: 12px; align-items: center; padding: 11px 14px; margin-bottom: 8px; border-radius: 16px; background: white; } li i { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: #dbe7ff; color: #2350b8; font-style: normal; font-weight: 700; } .pages { display: flex; justify-content: center; align-items: center; gap: 14px; } button { padding: 9px 17px; border: 0; border-radius: 12px; background: #2350b8; color: white; font: inherit; } button:disabled { opacity: .3; } .error { color: #b42318; }
}
</style>
`, starter: `import { useEffect, useState } from 'react';

export function useApi(url) {
  const [state, setState] = useState({ data: null, total: 0, error: '' });
  useEffect(() => {
    const stop = new AbortController();
    setState({ data: null, total: 0, error: '' });
    fetch(url, { signal: stop.signal })
      .then(async (r) => {
        if (!r.ok) throw Error(\`Error \${r.status}\`);
        setState({
          data: await r.json(),
          total: Number(r.headers.get('X-Total-Count')),
          error: '',
        });
      })
      .catch((e) => {
        if (e.name !== 'AbortError')
          setState({ data: null, total: 0, error: e.message });
      });
    return () => stop.abort();
  }, [url]);
  return state;
}
export default function App() {
  return globalThis.Directory ? (
    <globalThis.Directory />
  ) : (
    <pre>{JSON.stringify(useApi('/api/students/3'))}</pre>
  );
}

// Step 2: write here`, solution: `import { useEffect, useState } from 'react';

export function useApi(url) {
  const [state, setState] = useState({ data: null, total: 0, error: '' });
  useEffect(() => {
    const stop = new AbortController();
    setState({ data: null, total: 0, error: '' });
    fetch(url, { signal: stop.signal })
      .then(async (r) => {
        if (!r.ok) throw Error(\`Error \${r.status}\`);
        setState({
          data: await r.json(),
          total: Number(r.headers.get('X-Total-Count')),
          error: '',
        });
      })
      .catch((e) => {
        if (e.name !== 'AbortError')
          setState({ data: null, total: 0, error: e.message });
      });
    return () => stop.abort();
  }, [url]);
  return state;
}
export default function App() {
  return globalThis.Directory ? (
    <globalThis.Directory />
  ) : (
    <pre>{JSON.stringify(useApi('/api/students/3'))}</pre>
  );
}

globalThis.Directory = function Directory() {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const { data, total, error } = useApi(
    \`/api/students?limit=4&page=\${page}&q=\${encodeURIComponent(q)}\`,
  );
  const pages = Math.max(1, Math.ceil(total / 4));
  return (
    <>
      <input
        placeholder="Name or city"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setPage(1);
        }}
      />
      {error && <p className="error">{error}</p>}
      {!data && !error && <p>Loading …</p>}
      <ul>
        {data?.map((s) => (
          <li key={s.id}>
            <i>{s.name[0]}</i>
            <span>{s.name}</span>
            <small>{s.city}</small>
          </li>
        ))}
      </ul>
      <div className="pages">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          ‹
        </button>
        <span>
          {page} / {pages}
        </span>
        <button disabled={page >= pages} onClick={() => setPage(page + 1)}>
          ›
        </button>
      </div>
    </>
  );
};`, test: `return jsx({"do":[["wait","150"],["x","[see('li span'), see('.pages span'), document.querySelector('.pages button').disabled]"],["click",".pages button:last-child"],["wait","150"],["x","[see('li span'), see('.pages span')]"],["type","input","goa"],["wait","200"],["x","[see('li span'), see('li small'), see('.pages span')]"]]},["[[\\"Asha\\", \\"Dev\\", \\"Mia\\", \\"Ravi\\"], \\"1 / 3\\", true]","[[\\"Tara\\", \\"Imran\\", \\"Zoya\\", \\"Om\\"], \\"2 / 3\\"]","[[\\"Dev\\", \\"Zoya\\"], [\\"Goa\\", \\"Goa\\"], \\"1 / 1\\"]"]);` } },
    { h: { en: 'Reviews with stars', hi: 'Stars wale reviews' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** The component `Stars` with the props `value` and `onPick`: `<span className="stars">` with five buttons `★` (`aria-label` `1 star`, `2 stars` …). As many as `value` have the class `on`; while the mouse is on a star (`onMouseEnter`), the stars up to it are lit, `onMouseLeave` of the span ends that. Without `onPick` the buttons are `disabled` and do not react. Test `App`: value in a state, start 2.', hi: '**Step 1.** Component `Stars`, props `value` aur `onPick`: `<span className="stars">` mein paanch buttons `★` (`aria-label` `1 star`, `2 stars` …). `value` jitne par class `on`; mouse star par ho (`onMouseEnter`) toh wahan tak jalein, span ka `onMouseLeave` khatam kare. Bina `onPick` buttons `disabled`, koi reaction nahi. Test `App`: value state mein, 2 se.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #fff7ed; color: #3a2415; font-family: Georgia, serif; } .sum { display: flex; gap: 18px; align-items: center; margin-bottom: 16px; } .sum b { font-size: 52px; font-weight: 400; } .stars { display: inline-flex; } .stars button { padding: 0 1px; border: 0; background: none; font-size: 30px; line-height: 1; color: #e2cdb8; } .stars .on { color: #e8890c; } form { display: grid; gap: 10px; padding: 16px; border-radius: 16px; background: white; } textarea { padding: 11px; border: 1px solid #e2cdb8; border-radius: 10px; font: inherit; } form > button { justify-self: start; padding: 11px 22px; border: 0; border-radius: 10px; background: #3a2415; color: white; font: inherit; } form > button:disabled { opacity: .35; } article { padding: 14px 0; border-bottom: 1px solid #e2cdb8; } article p { margin: 4px 0 0; }
}
</style>
`, starter: `import { useState } from 'react';

// Step 1: write here`, solution: `import { useState } from 'react';

export function Stars({ value, onPick }) {
  const [over, setOver] = useState(0);
  return (
    <span className="stars" onMouseLeave={() => setOver(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onPick}
          aria-label={\`\${n} star\${n > 1 ? 's' : ''}\`}
          className={n <= (over || value) ? 'on' : ''}
          onMouseEnter={() => onPick && setOver(n)}
          onClick={() => onPick(n)}
        >
          ★
        </button>
      ))}
    </span>
  );
}
let Page = function Try() {
  const [n, setN] = useState(2);
  return <Stars value={n} onPick={setN} />;
};
export default function App() {
  return <Page />;
}`, test: `return jsx({"do":[["x","[document.querySelectorAll('.on').length, document.querySelectorAll('.stars button')[1].getAttribute('aria-label')]"],["hover",".stars button:nth-child(4)"],["x","document.querySelectorAll('.on').length"],["leave",".stars"],["x","document.querySelectorAll('.on').length"],["click",".stars button:nth-child(5)"],["leave",".stars"],["x","document.querySelectorAll('.on').length"]]},["[2, \\"2 stars\\"]","4","2","5"]);` } },
    { exercise: { task: { en: `**Step 2.** Now \`Page\`: \`.sum\` with the average (\`<b>4.0</b>\`), \`Stars\` with the rounded average and \`<small>1 review</small>\`; a form (\`Stars\`, \`<textarea>\`, button \`Send\`, \`disabled\` until there are stars and a text); below the reviews \`<article>\` (Stars, \`<p>\`), the newest first. Start: \`[{ stars: 4, text: 'Good tea' }]\`.`, hi: `**Step 2.** Ab \`Page\`: \`.sum\` mein average (\`<b>4.0</b>\`), round average wale \`Stars\` aur \`<small>1 review</small>\`; form (\`Stars\`, \`<textarea>\`, button \`Send\`, stars aur text hone tak \`disabled\`); neeche reviews \`<article>\` (Stars, \`<p>\`), naya pehle. Shuru: \`[{ stars: 4, text: 'Good tea' }]\`.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #fff7ed; color: #3a2415; font-family: Georgia, serif; } .sum { display: flex; gap: 18px; align-items: center; margin-bottom: 16px; } .sum b { font-size: 52px; font-weight: 400; } .stars { display: inline-flex; } .stars button { padding: 0 1px; border: 0; background: none; font-size: 30px; line-height: 1; color: #e2cdb8; } .stars .on { color: #e8890c; } form { display: grid; gap: 10px; padding: 16px; border-radius: 16px; background: white; } textarea { padding: 11px; border: 1px solid #e2cdb8; border-radius: 10px; font: inherit; } form > button { justify-self: start; padding: 11px 22px; border: 0; border-radius: 10px; background: #3a2415; color: white; font: inherit; } form > button:disabled { opacity: .35; } article { padding: 14px 0; border-bottom: 1px solid #e2cdb8; } article p { margin: 4px 0 0; }
}
</style>
`, starter: `import { useState } from 'react';

export function Stars({ value, onPick }) {
  const [over, setOver] = useState(0);
  return (
    <span className="stars" onMouseLeave={() => setOver(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onPick}
          aria-label={\`\${n} star\${n > 1 ? 's' : ''}\`}
          className={n <= (over || value) ? 'on' : ''}
          onMouseEnter={() => onPick && setOver(n)}
          onClick={() => onPick(n)}
        >
          ★
        </button>
      ))}
    </span>
  );
}
let Page = function Try() {
  const [n, setN] = useState(2);
  return <Stars value={n} onPick={setN} />;
};
export default function App() {
  return <Page />;
}

// Step 2: write here`, solution: `import { useState } from 'react';

export function Stars({ value, onPick }) {
  const [over, setOver] = useState(0);
  return (
    <span className="stars" onMouseLeave={() => setOver(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onPick}
          aria-label={\`\${n} star\${n > 1 ? 's' : ''}\`}
          className={n <= (over || value) ? 'on' : ''}
          onMouseEnter={() => onPick && setOver(n)}
          onClick={() => onPick(n)}
        >
          ★
        </button>
      ))}
    </span>
  );
}
let Page = function Try() {
  const [n, setN] = useState(2);
  return <Stars value={n} onPick={setN} />;
};
export default function App() {
  return <Page />;
}

Page = function Page() {
  const [list, setList] = useState([{ stars: 4, text: 'Good tea' }]);
  const [stars, setStars] = useState(0);
  const [text, setText] = useState('');
  const average = list.reduce((s, r) => s + r.stars, 0) / list.length;
  function send(event) {
    event.preventDefault();
    setList([{ stars, text: text.trim() }, ...list]);
    setStars(0);
    setText('');
  }
  return (
    <>
      <div className="sum">
        <b>{average.toFixed(1)}</b>
        <div>
          <Stars value={Math.round(average)} />
          <br />
          <small>
            {list.length} review{list.length === 1 ? '' : 's'}
          </small>
        </div>
      </div>
      <form onSubmit={send}>
        <Stars value={stars} onPick={setStars} />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What do you think?"
        />
        <button disabled={!stars || !text.trim()}>Send</button>
      </form>
      {list.map((r, i) => (
        <article key={list.length - i}>
          <Stars value={r.stars} />
          <p>{r.text}</p>
        </article>
      ))}
    </>
  );
};`, test: `return jsx({"do":[["x","[see('.sum b'), see('.sum small'), document.querySelector('form > button').disabled]"],["click","form .stars button:nth-child(1)"],["type","textarea","Too cold"],["submit","form"],["x","[see('.sum b'), see('.sum small'), see('article p'), document.querySelectorAll('article:nth-of-type(1) .on').length, document.querySelector('textarea').value]"]]},["[\\"4.0\\", \\"1 review\\", true]","[\\"2.5\\", \\"2 reviews\\", [\\"Too cold\\", \\"Good tea\\"], 1, \\"\\"]"]);` } },
  ],
};
