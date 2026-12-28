export default {
  id: 'js-re-more',
  title: { en: 'Practice 2: parts of real apps with React', hi: 'Practice 2: asli apps ke hisse React se' },
  blocks: [
    { en: 'The question that decides everything in React: **which values must be state, and which can be calculated?** Whatever can be calculated is not state.', hi: 'React ka sabse bada sawaal: **kaunsi values state hon, kaunsi calculate ho sakti hain?** Jo calculate ho sake woh state nahi.' },
    { exercise: { task: { en: 'A stepper for people: `−`, number (`#n`), `+`, between 1 and 8; at the borders the button is `disabled`; below `₹450 each` (1800 divided by the people, rounded).', hi: 'Logon ka stepper: `−`, number (`#n`), `+`, 1 se 8; kinare par button `disabled`; neeche `₹450 each` (1800 bhaag log, rounded).' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 14px; color: #1f2937; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } button:disabled { opacity: .4; } input { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1; } li { padding: 4px 0; } .on { background: #ea580c; } .bad { color: #b91c1c; } .bar { height: 12px; border-radius: 99px; background: #0f766e; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

export default function App() {
  const [n, setN] = useState(4);
  return (
    <>
      <button onClick={() => setN(n - 1)} disabled={n === 1}>
        −
      </button>
      <b id="n">{n}</b>
      <button onClick={() => setN(n + 1)} disabled={n === 8}>
        +
      </button>
      <p>₹{Math.round(1800 / n)} each</p>
    </>
  );
}`, test: `return jsx({"do":[["see","p"],["click","button:last-of-type"],["x","[see('#n'), see('p')]"],["x","(async () => { for (let i = 0; i < 6; i++) { document.querySelector('button').click(); await new Promise((r) => setTimeout(r, 15)); } return [see('#n'), document.querySelector('button').disabled]; })()"]]},["\\"₹450 each\\"","[\\"5\\", \\"₹360 each\\"]","[\\"1\\", true]"]);` } },
    { exercise: { task: { en: 'Password field with a switch: the button says `Show` / `Hide` and changes the `type` of the input; below stands a list with the rules that are not yet fulfilled: `8 signs`, `one digit`.', hi: 'Password field switch ke saath: button `Show` / `Hide`, input ka `type` badle; neeche na poore hue rules ki list: `8 signs`, `one digit`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 14px; color: #1f2937; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } button:disabled { opacity: .4; } input { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1; } li { padding: 4px 0; } .on { background: #ea580c; } .bad { color: #b91c1c; } .bar { height: 12px; border-radius: 99px; background: #0f766e; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const missing = [
    text.length < 8 && '8 signs',
    !/\\d/.test(text) && 'one digit',
  ].filter(Boolean);
  return (
    <>
      <input
        type={open ? 'text' : 'password'}
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Password"
      />
      <button onClick={() => setOpen(!open)}>
        {open ? 'Hide' : 'Show'}
      </button>
      <ul>
        {missing.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    </>
  );
}`, test: `return jsx({"do":[["x","[document.querySelector('input').type, document.querySelectorAll('li').length]"],["click","button"],["type","input","abc1"],["x","[document.querySelector('input').type, see('button'), [...document.querySelectorAll('li')].map((l) => l.textContent)]"],["type","input","abcdefg1"],["x","document.querySelectorAll('li').length"]]},["[\\"password\\", 2]","[\\"text\\", \\"Hide\\", [\\"8 signs\\"]]","0"]);` } },
    { exercise: { task: { en: 'Shopping cart total with a discount code: `items` are given; an input `#code`; `TEA10` (any spelling) takes 10 % off. `<p>` shows `Total: 540`, a wrong code shows `<span className="bad">Unknown code</span>`, an empty one nothing.', hi: 'Cart ka total discount code ke saath: `items` diye; input `#code`; `TEA10` (kaise bhi likha) 10 % kam. `<p>` `Total: 540`, galat code `<span className="bad">Unknown code</span>`, khaali kuch nahi.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 14px; color: #1f2937; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } button:disabled { opacity: .4; } input { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1; } li { padding: 4px 0; } .on { background: #ea580c; } .bad { color: #b91c1c; } .bar { height: 12px; border-radius: 99px; background: #0f766e; }
}
</style>
`, starter: `import { useState } from 'react';

const items = [
  { name: 'Teapot', price: 450 },
  { name: 'Cup', price: 150 },
];

export default function App() {
  return <p>Total: </p>;
}`, solution: `import { useState } from 'react';

const items = [
  { name: 'Teapot', price: 450 },
  { name: 'Cup', price: 150 },
];

export default function App() {
  const [code, setCode] = useState('');
  const sum = items.reduce((s, x) => s + x.price, 0);
  const clean = code.trim().toUpperCase();
  const right = clean === 'TEA10';
  return (
    <>
      <input
        id="code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        aria-label="Code"
      />
      {clean && !right && <span className="bad">Unknown code</span>}
      <p>Total: {right ? sum * 0.9 : sum}</p>
    </>
  );
}`, test: `return jsx({"do":[["see","p"],["type","#code","tea10"],["x","[see('p'), document.querySelectorAll('.bad').length]"],["type","#code","milk"],["x","[see('p'), see('.bad')]"]]},["\\"Total: 600\\"","[\\"Total: 540\\", 0]","[\\"Total: 600\\", \\"Unknown code\\"]"]);` } },
    { exercise: { task: { en: 'Pages: 23 entries `Entry 1` …, 5 per page as `<li>`; buttons `Back`, `Next`, between them `<b>Page 1 of 5</b>`; disabled at the ends.', hi: 'Pages: 23 entries `Entry 1` …, 5 per page `<li>` mein; buttons `Back`, `Next`, beech mein `<b>Page 1 of 5</b>`; kinare par disabled.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 14px; color: #1f2937; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } button:disabled { opacity: .4; } input { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1; } li { padding: 4px 0; } .on { background: #ea580c; } .bad { color: #b91c1c; } .bar { height: 12px; border-radius: 99px; background: #0f766e; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

const all = Array.from({ length: 23 }, (_, i) => \`Entry \${i + 1}\`);
const SIZE = 5;

export default function App() {
  const [page, setPage] = useState(1);
  const pages = Math.ceil(all.length / SIZE);
  return (
    <>
      <ul>
        {all.slice((page - 1) * SIZE, page * SIZE).map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Back
      </button>
      <b>
        Page {page} of {pages}
      </b>
      <button onClick={() => setPage(page + 1)} disabled={page === pages}>
        Next
      </button>
    </>
  );
}`, test: `return jsx({"do":[["x","[document.querySelectorAll('li').length, see('b')]"],["click","button:last-of-type"],["see","li"],["x","(async () => { for (let i = 0; i < 3; i++) { document.querySelector('button:last-of-type').click(); await new Promise((r) => setTimeout(r, 15)); } return [document.querySelectorAll('li').length, see('b'), document.querySelector('button:last-of-type').disabled]; })()"]]},["[5, \\"Page 1 of 5\\"]","[\\"Entry 6\\", \\"Entry 7\\", \\"Entry 8\\", \\"Entry 9\\", \\"Entry 10\\"]","[3, \\"Page 5 of 5\\", true]"]);` } },
    { exercise: { task: { en: 'Edit in place: a click on the `<h2>` turns it into an input with the text; Enter saves, Escape throws away.', hi: 'Wahin edit: `<h2>` par click use text wale input mein badle; Enter save, Escape chhod de.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 14px; color: #1f2937; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } button:disabled { opacity: .4; } input { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1; } li { padding: 4px 0; } .on { background: #ea580c; } .bad { color: #b91c1c; } .bar { height: 12px; border-radius: 99px; background: #0f766e; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

export default function App() {
  const [title, setTitle] = useState('My trip');
  const [draft, setDraft] = useState(null);
  if (draft === null)
    return <h2 onClick={() => setDraft(title)}>{title}</h2>;
  const key = (e) => {
    if (e.key === 'Enter') setTitle(draft);
    if (e.key === 'Enter' || e.key === 'Escape') setDraft(null);
  };
  return (
    <input
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={key}
      aria-label="Title"
      autoFocus
    />
  );
}`, test: `return jsx({"do":[["click","h2"],["x","document.querySelector('input').value"],["type","input","Goa 2026"],["key","input","Escape"],["see","h2"],["click","h2"],["type","input","Goa 2026"],["key","input","Enter"],["see","h2"]]},["\\"My trip\\"","\\"My trip\\"","\\"Goa 2026\\""]);` } },
    { exercise: { task: { en: 'A poll: three buttons with the options `Tea`, `Coffee`, `Juice`; a click votes; under each stands a `<div className="bar">` whose width is the share in percent, and `<small>` with `2 votes`.', hi: 'Poll: teen buttons `Tea`, `Coffee`, `Juice`; click vote kare; har ek ke neeche `<div className="bar">`, width percent mein hissa, aur `<small>` `2 votes`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 14px; color: #1f2937; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } button:disabled { opacity: .4; } input { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1; } li { padding: 4px 0; } .on { background: #ea580c; } .bad { color: #b91c1c; } .bar { height: 12px; border-radius: 99px; background: #0f766e; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

const OPTIONS = ['Tea', 'Coffee', 'Juice'];

export default function App() {
  const [votes, setVotes] = useState([0, 0, 0]);
  const total = votes.reduce((a, b) => a + b, 0) || 1;
  return OPTIONS.map((o, i) => (
    <section key={o}>
      <button
        onClick={() => setVotes(votes.map((v, k) => (k === i ? v + 1 : v)))}
      >
        {o}
      </button>
      <div
        className="bar"
        style={{ width: \`\${(votes[i] / total) * 100}%\` }}
      />
      <small>{votes[i]} votes</small>
    </section>
  ));
}`, test: `return jsx({"do":[["click","section:nth-of-type(1) button"],["click","section:nth-of-type(1) button"],["click","section:nth-of-type(1) button"],["click","section:nth-of-type(3) button"],["x","[[...document.querySelectorAll('.bar')].map((b) => b.style.width), see('section small')]"]]},["[[\\"75%\\", \\"0%\\", \\"25%\\"], [\\"3 votes\\", \\"0 votes\\", \\"1 votes\\"]]"]);` } },
    { exercise: { task: { en: 'The hook `useOnline()`: gives true or false and follows the events `online` and `offline` of `window` (and cleans up). `App` shows `<p>` with `online` or `offline`.', hi: 'Hook `useOnline()`: true ya false, `window` ke events `online`, `offline` follow kare (aur saaf kare). `App` `<p>` mein `online` ya `offline`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 14px; color: #1f2937; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } button:disabled { opacity: .4; } input { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1; } li { padding: 4px 0; } .on { background: #ea580c; } .bad { color: #b91c1c; } .bar { height: 12px; border-radius: 99px; background: #0f766e; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useEffect, useState } from 'react';

function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const yes = () => setOnline(true);
    const no = () => setOnline(false);
    window.addEventListener('online', yes);
    window.addEventListener('offline', no);
    return () => {
      window.removeEventListener('online', yes);
      window.removeEventListener('offline', no);
    };
  }, []);
  return online;
}

export default function App() {
  return <p>{useOnline() ? 'online' : 'offline'}</p>;
}`, test: `return jsx({"do":[["x","(async () => { const say = async (t) => { window.dispatchEvent(new Event(t)); await new Promise((r) => setTimeout(r, 30)); return see('p'); }; return [await say('offline'), await say('online')]; })()"]]},["[\\"offline\\", \\"online\\"]"]);` } },
    { exercise: { task: { en: 'Tree view: the component `Folder` shows a name as a button; a click opens or closes its children (`<ul>` with `Folder` again). Files (without `children`) are plain `<span>`.', hi: 'Tree view: component `Folder` naam button mein; click children (`<ul>` mein phir `Folder`) khole-band kare. Files (bina `children`) sirf `<span>`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 14px; color: #1f2937; } button { padding: 8px 14px; margin: 3px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } button:disabled { opacity: .4; } input { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1; } li { padding: 4px 0; } .on { background: #ea580c; } .bad { color: #b91c1c; } .bar { height: 12px; border-radius: 99px; background: #0f766e; }
}
</style>
`, starter: `import { useState } from 'react';

const tree = {
  name: 'src',
  children: [
    { name: 'js', children: [{ name: 'app.js' }] },
    { name: 'index.html' },
  ],
};

export default function App() {
  return null;
}`, solution: `import { useState } from 'react';

const tree = {
  name: 'src',
  children: [
    { name: 'js', children: [{ name: 'app.js' }] },
    { name: 'index.html' },
  ],
};

function Folder({ node }) {
  const [open, setOpen] = useState(false);
  if (!node.children) return <span>{node.name}</span>;
  return (
    <>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>
        {node.name}
      </button>
      {open && (
        <ul>
          {node.children.map((child) => (
            <li key={child.name}>
              <Folder node={child} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function App() {
  return <Folder node={tree} />;
}`, test: `return jsx({"do":[["x","document.querySelectorAll('li').length"],["click","button"],["x","[document.querySelectorAll('li').length, see('span')]"],["click","li button"],["x","[...document.querySelectorAll('span')].map((s) => s.textContent)"],["click","button"],["x","document.querySelectorAll('li').length"]]},["0","[2, \\"index.html\\"]","[\\"app.js\\", \\"index.html\\"]","0"]);` } },
  ],
};
