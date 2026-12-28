export default {
  id: 'js-re-hooks',
  title: { en: 'More hooks: reducer, context, memo, your own', hi: 'Aur hooks: reducer, context, memo, apne' },
  blocks: [
    { en: `- \`useReducer(reducer, start)\`: for state with many actions. The reducer is a pure function \`(state, action) => newState\`, easy to test.
- \`createContext\` + \`useContext\`: hand something down to all components below, without passing it through each one (theme, language, user).
- \`useMemo(() => expensive(a), [a])\`: keep a result; \`useCallback(fn, […])\`: keep a function; \`memo(Component)\`: don't draw again with the same props. Only if you have **measured** that it is slow. The React Compiler does much of it by itself today.
- \`useTransition\`, \`useDeferredValue\`: typing stays fluent while a big list is drawn
- \`useId()\`: a unique id for \`label\` and \`input\`
- **Your own hooks**: a function whose name begins with \`use\` and that uses other hooks. The best way to reuse logic: \`useLocalStorage\`, \`useDebounce\`, \`useFetch\`.`, hi: `- \`useReducer(reducer, start)\`: kai actions wale state ke liye. Reducer pure function \`(state, action) => newState\`, test aasaan.
- \`createContext\` + \`useContext\`: neeche ke saare components ko kuch do, har ek se guzaare bina (theme, language, user).
- \`useMemo(() => expensive(a), [a])\`: result rakho; \`useCallback(fn, […])\`: function rakho; \`memo(Component)\`: same props par phir draw nahi. Sirf jab **naap** liya ho ki slow hai. React Compiler aaj bahut kuch khud karta hai.
- \`useTransition\`, \`useDeferredValue\`: badi list bante waqt typing smooth
- \`useId()\`: \`label\` aur \`input\` ke liye unique id
- **Apne hooks**: \`use\` se shuru hone wala function jo doosre hooks use karta hai. Logic reuse ka sabse achha tareeka: \`useLocalStorage\`, \`useDebounce\`, \`useFetch\`.` },
    { title: { en: 'A cart with a reducer and a theme from the context', hi: 'Reducer wala cart aur context se theme' }, code: `import { createContext, useContext, useReducer, useState } from 'react';

const Theme = createContext('light');

function cart(state, action) {
  switch (action.type) {
    case 'add': return { ...state, [action.item]: (state[action.item] ?? 0) + 1 };
    case 'remove': {
      const { [action.item]: n, ...rest } = state;
      return n > 1 ? { ...rest, [action.item]: n - 1 } : rest;
    }
    case 'clear': return {};
    default: throw new Error(\`Unknown action \${action.type}\`);
  }
}
function Cart() {
  const theme = useContext(Theme);
  const [state, dispatch] = useReducer(cart, { Tea: 1 });
  return (
    <div className={theme}>
      {Object.entries(state).map(([item, n]) => <p key={item}>{item} × {n}</p>)}
      <button onClick={() => dispatch({ type: 'add', item: 'Tea' })}>+ Tea</button>
      <button onClick={() => dispatch({ type: 'add', item: 'Cake' })}>+ Cake</button>
      <button onClick={() => dispatch({ type: 'clear' })}>Clear</button>
    </div>
  );
}
export default function App() {
  const [theme, setTheme] = useState('light');
  return (
    <Theme.Provider value={theme}>
      <Cart />
      <p><button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Theme</button></p>
    </Theme.Provider>
  );
}`, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin-right: 6px; border: 0; border-radius: 10px; background: #be185d; color: white; font: inherit; } .dark { padding: 16px; border-radius: 14px; background: #0f172a; color: white; } .light { padding: 16px; border-radius: 14px; background: #fef3c7; }
}
</style>
` },
    { exercise: { task: { en: `Write the function \`counterReducer\`. A reducer for \`{ n }\`: \`add\` (with \`by\`), \`reset\`, everything else gives the old state.

- \`counterReducer({ n: 5 }, { type: 'add', by: 3 })\` → \`{ n: 8 }\`
- \`counterReducer({ n: 5 }, { type: 'reset' })\` → \`{ n: 0 }\``, hi: `Function \`counterReducer\` likho. \`{ n }\` ka reducer: \`add\` (\`by\` ke saath), \`reset\`, baaki sab purana state.

- \`counterReducer({ n: 5 }, { type: 'add', by: 3 })\` → \`{ n: 8 }\`
- \`counterReducer({ n: 5 }, { type: 'reset' })\` → \`{ n: 0 }\`` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin-right: 6px; border: 0; border-radius: 10px; background: #be185d; color: white; font: inherit; } .dark { padding: 16px; border-radius: 14px; background: #0f172a; color: white; } .light { padding: 16px; border-radius: 14px; background: #fef3c7; }
}
</style>
`, starter: `function counterReducer(state, action) {
  
}`, solution: `function counterReducer(state, action) {
  if (action.type === 'add') return { n: state.n + action.by };
  if (action.type === 'reset') return { n: 0 };
  return state;
}`, test: `return jsx({"f":"counterReducer","args":["{ n: 5 }, { type: 'add', by: 3 }","{ n: 5 }, { type: 'reset' }","{ n: 5 }, { type: 'x' }"]},["{ n: 8 }","{ n: 0 }","{ n: 5 }"]);` } },
    { exercise: { task: { en: `Write the function \`todoReducer\`. A reducer for a list \`{ id, text, done }\`: \`add\` (\`id\`, \`text\`), \`toggle\` (\`id\`), \`delete\` (\`id\`). Never change the old list.

- \`todoReducer([], { type: 'add', id: 1, text: 'Tea' })\` → \`[{ id: 1, text: "Tea", done: false }]\`
- \`todoReducer([{ id: 1, text: 'Tea', done: false }], { type: 'toggle', id: 1 })\` → \`[{ id: 1, text: "Tea", done: true }]\``, hi: `Function \`todoReducer\` likho. List \`{ id, text, done }\` ka reducer: \`add\` (\`id\`, \`text\`), \`toggle\` (\`id\`), \`delete\` (\`id\`). Purani list kabhi mat badlo.

- \`todoReducer([], { type: 'add', id: 1, text: 'Tea' })\` → \`[{ id: 1, text: "Tea", done: false }]\`
- \`todoReducer([{ id: 1, text: 'Tea', done: false }], { type: 'toggle', id: 1 })\` → \`[{ id: 1, text: "Tea", done: true }]\`` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin-right: 6px; border: 0; border-radius: 10px; background: #be185d; color: white; font: inherit; } .dark { padding: 16px; border-radius: 14px; background: #0f172a; color: white; } .light { padding: 16px; border-radius: 14px; background: #fef3c7; }
}
</style>
`, starter: `function todoReducer(list, a) {
  
}`, solution: `function todoReducer(list, a) {
  switch (a.type) {
    case 'add':
      return [...list, { id: a.id, text: a.text, done: false }];
    case 'toggle':
      return list.map((t) => (t.id === a.id ? { ...t, done: !t.done } : t));
    case 'delete':
      return list.filter((t) => t.id !== a.id);
    default:
      return list;
  }
}`, test: `return jsx({"f":"todoReducer","args":["[], { type: 'add', id: 1, text: 'Tea' }","[{ id: 1, text: 'Tea', done: false }], { type: 'toggle', id: 1 }","[{ id: 1, text: 'Tea', done: false }, { id: 2, text: 'Milk', done: true }], { type: 'delete', id: 1 }"]},[["[{ id: 1, text: \\"Tea\\", done: false }]","[{ done: false, id: 1, text: \\"Tea\\" }]"],["[{ id: 1, text: \\"Tea\\", done: true }]","[{ done: true, id: 1, text: \\"Tea\\" }]"],["[{ id: 2, text: \\"Milk\\", done: true }]","[{ done: true, id: 2, text: \\"Milk\\" }]"]]);` } },
    { exercise: { task: { en: 'Write the hook `useToggle(start = false)`: gives `[on, toggle]`. `App` uses it for a button that shows `on` or `off`.', hi: 'Hook `useToggle(start = false)` likho: `[on, toggle]` de. `App` ise button mein use kare jo `on` ya `off` dikhaye.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin-right: 6px; border: 0; border-radius: 10px; background: #be185d; color: white; font: inherit; } .dark { padding: 16px; border-radius: 14px; background: #0f172a; color: white; } .light { padding: 16px; border-radius: 14px; background: #fef3c7; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

function useToggle(start = false) {
  const [on, setOn] = useState(start);
  return [on, () => setOn((x) => !x)];
}
export default function App() {
  const [on, toggle] = useToggle();
  return <button onClick={toggle}>{on ? 'on' : 'off'}</button>;
}`, test: 'return jsx({"do":[["see","button"],["click","button"],["see","button"],["click","button"],["see","button"]]},["\\"off\\"","\\"on\\"","\\"off\\""]);' } },
    { exercise: { task: { en: `Write the hook \`useLocalStorage(key, start)\`: like \`useState\`, but the value is stored as JSON. \`App\` has an input (key \`name\`, start \`''\`) with it.`, hi: `Hook \`useLocalStorage(key, start)\` likho: \`useState\` jaisa, par value JSON mein store. \`App\` mein iske saath input (key \`name\`, start \`''\`).` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin-right: 6px; border: 0; border-radius: 10px; background: #be185d; color: white; font: inherit; } .dark { padding: 16px; border-radius: 14px; background: #0f172a; color: white; } .light { padding: 16px; border-radius: 14px; background: #fef3c7; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useEffect, useState } from 'react';

function useLocalStorage(key, start) {
  const [value, setValue] = useState(
    () => JSON.parse(localStorage.getItem(key)) ?? start,
  );
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}
export default function App() {
  const [name, setName] = useLocalStorage('name', '');
  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}`, test: `return jsx({"do":[["type","input","Asha"],["wait","60"],["x","localStorage.getItem('name')"]]},["\\"\\\\\\"Asha\\\\\\"\\""]);` } },
    { exercise: { task: { en: 'Write the hook `useDebounce(value, ms)`: gives the value only when it has not changed for `ms`. `App`: an input and a `<p>` with the delayed text (100 ms).', hi: 'Hook `useDebounce(value, ms)` likho: value tabhi de jab `ms` tak na badle. `App`: input aur `<p>` mein der wala text (100 ms).' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin-right: 6px; border: 0; border-radius: 10px; background: #be185d; color: white; font: inherit; } .dark { padding: 16px; border-radius: 14px; background: #0f172a; color: white; } .light { padding: 16px; border-radius: 14px; background: #fef3c7; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useEffect, useState } from 'react';

function useDebounce(value, ms) {
  const [late, setLate] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setLate(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return late;
}
export default function App() {
  const [text, setText] = useState('');
  const late = useDebounce(text, 100);
  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>{late}</p>
    </>
  );
}`, test: `return jsx({"do":[["type","input","te"],["type","input","tea"],["x","document.querySelector('p').textContent.length"],["wait","300"],["see","p"]]},["0","\\"tea\\""]);` } },
    { exercise: { task: { en: 'Language for the whole app with a context: `App` keeps `lang` (`en`), a button switches to `hi`. `Hello` is somewhere below and shows `<h1>Hello</h1>` or `<h1>Namaste</h1>`, without getting a prop.', hi: 'Context se poore app ki language: `App` `lang` (`en`) rakhe, button `hi` kare. `Hello` neeche kahin hai, `<h1>Hello</h1>` ya `<h1>Namaste</h1>` dikhaye, bina prop.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } button { padding: 8px 14px; margin-right: 6px; border: 0; border-radius: 10px; background: #be185d; color: white; font: inherit; } .dark { padding: 16px; border-radius: 14px; background: #0f172a; color: white; } .light { padding: 16px; border-radius: 14px; background: #fef3c7; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { createContext, useContext, useState } from 'react';

const Lang = createContext('en');
function Hello() {
  const lang = useContext(Lang);
  return <h1>{{ en: 'Hello', hi: 'Namaste' }[lang]}</h1>;
}
const Page = () => (
  <main>
    <Hello />
  </main>
);
export default function App() {
  const [lang, setLang] = useState('en');
  return (
    <Lang.Provider value={lang}>
      <Page />
      <button onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}>
        Language
      </button>
    </Lang.Provider>
  );
}`, test: 'return jsx({"do":[["see","h1"],["click","button"],["see","h1"]],"src":[["/useContext/","Use useContext","useContext use karo"]]},["\\"Hello\\"","\\"Namaste\\""]);' } },
    { quiz: [{ q: { en: 'Which name is right for your own hook?', hi: 'Apne hook ka sahi naam?' }, options: ['`getOnline`', '`useOnline`', '`OnlineHook`'], answer: 1, why: { en: 'React and the linter recognise hooks by `use`.', hi: 'React aur linter hooks ko `use` se pehchante hain.' } }] },
  ],
};
