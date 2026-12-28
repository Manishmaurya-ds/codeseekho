export default {
  id: 'js-re-effects',
  title: { en: 'Effects and refs: talk to the outside world', hi: 'Effects aur refs: bahar ki duniya se baat' },
  blocks: [
    { en: `\`useEffect(() => { …; return () => { … } }, [a, b])\`: runs **after** drawing, when \`a\` or \`b\` has changed. For connections to the outside: timers, \`document.title\`, WebSocket, a map library, loading data.

- \`[]\`: only once, at the beginning. No list at all: after each drawing (almost never right).
- The function that is given back **cleans up**: \`clearInterval\`, \`removeEventListener\`, \`abort()\`.
- **You often don't need an effect**: calculating from props → directly in the component. Reacting to a click → in the click function.

\`useRef(start)\`: a box (\`ref.current\`) that survives drawings but does not cause any. For elements: \`<input ref={box} />\` → \`box.current.focus()\`, and for timer ids.`, hi: `\`useEffect(() => { …; return () => { … } }, [a, b])\`: drawing ke **baad** chalta hai, jab \`a\` ya \`b\` badla. Bahar se jodne ke liye: timers, \`document.title\`, WebSocket, map library, data load.

- \`[]\`: sirf ek baar, shuru mein. List hi nahi: har drawing ke baad (lagbhag kabhi sahi nahi).
- Wapas diya function **saaf** karta hai: \`clearInterval\`, \`removeEventListener\`, \`abort()\`.
- **Aksar effect ki zaroorat nahi**: props se calculate → seedha component mein. Click par reaction → click function mein.

\`useRef(start)\`: ek dabba (\`ref.current\`) jo drawings ke paar rehta hai par drawing nahi karwata. Elements ke liye: \`<input ref={box} />\` → \`box.current.focus()\`, aur timer ids ke liye.` },
    { title: { en: 'A stopwatch', hi: 'Stopwatch' }, code: `import { useEffect, useState } from 'react';

export default function App() {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const start = Date.now() - ms;
    const id = setInterval(() => setMs(Date.now() - start), 50);
    return () => clearInterval(id);
  }, [running]);

  return (
    <>
      <p className="clock">{(ms / 1000).toFixed(1)}</p>
      <button onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Start'}</button>
      <button onClick={() => { setRunning(false); setMs(0); }}>Reset</button>
    </>
  );
}`, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .clock { font: 700 44px ui-monospace, monospace; } button { padding: 9px 16px; margin-right: 8px; border: 0; border-radius: 10px; background: #7c3aed; color: white; font: inherit; }
}
</style>
` },
    { exercise: { task: { en: 'Load the students from `/api/students?limit=3` at the start. First show `<p>Loading …</p>`, then their names as `<li>`.', hi: 'Shuru mein `/api/students?limit=3` load karo. Pehle `<p>Loading …</p>`, phir naam `<li>` mein.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .clock { font: 700 44px ui-monospace, monospace; } button { padding: 9px 16px; margin-right: 8px; border: 0; border-radius: 10px; background: #7c3aed; color: white; font: inherit; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useEffect, useState } from 'react';

export default function App() {
  const [students, setStudents] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch('/api/students?limit=3')
      .then((r) => r.json())
      .then((list) => alive && setStudents(list));
    return () => {
      alive = false;
    };
  }, []);
  if (!students) return <p>Loading …</p>;
  return (
    <ul>
      {students.map((s) => (
        <li key={s.id}>{s.name}</li>
      ))}
    </ul>
  );
}`, test: `return jsx({"do":[["wait","200"],["x","[see('li'), document.querySelectorAll('p').length]"],["x","window.__requests.length"]],"src":[["/\\\\[\\\\]\\\\s*,?\\\\s*\\\\)/","The effect must run only once: []","Effect sirf ek baar: []"]]},["[[\\"Asha\\", \\"Dev\\", \\"Mia\\"], 0]","1"]);` } },
    { exercise: { task: { en: 'The buttons `Pune` and `Goa` choose a city; the names of its students (`/api/students?city=…`) appear in a `<p>`, joined with `, `. At the start `Pune`.', hi: 'Buttons `Pune` aur `Goa` city chunte hain; uske students (`/api/students?city=…`) ke naam `<p>` mein `, ` se jude. Shuru mein `Pune`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .clock { font: 700 44px ui-monospace, monospace; } button { padding: 9px 16px; margin-right: 8px; border: 0; border-radius: 10px; background: #7c3aed; color: white; font: inherit; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useEffect, useState } from 'react';

export default function App() {
  const [city, setCity] = useState('Pune');
  const [names, setNames] = useState([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch(\`/api/students?city=\${city}\`, { signal: controller.signal })
      .then((r) => r.json())
      .then((list) => setNames(list.map((s) => s.name)))
      .catch((e) => {
        if (e.name !== 'AbortError') throw e;
      });
    return () => controller.abort();
  }, [city]);
  return (
    <>
      {['Pune', 'Goa'].map((c) => (
        <button key={c} onClick={() => setCity(c)}>
          {c}
        </button>
      ))}
      <p>{names.join(', ')}</p>
    </>
  );
}`, test: 'return jsx({"do":[["wait","200"],["see","p"],["click","button:nth-of-type(2)"],["wait","200"],["see","p"]]},["\\"Asha, Ravi, Lina, Arjun\\"","\\"Dev, Zoya\\""]);' } },
    { exercise: { task: { en: 'A click on the button puts the focus into the input (with `useRef`).', hi: 'Button click input par focus le jaaye (`useRef` se).' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .clock { font: 700 44px ui-monospace, monospace; } button { padding: 9px 16px; margin-right: 8px; border: 0; border-radius: 10px; background: #7c3aed; color: white; font: inherit; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useRef } from 'react';

export default function App() {
  const box = useRef(null);
  return (
    <>
      <input ref={box} />
      <button onClick={() => box.current.focus()}>Search</button>
    </>
  );
}`, test: 'return jsx({"do":[["click","button"],["x","document.activeElement.tagName"]],"src":[["/useRef/","Use useRef","useRef use karo"]]},["\\"INPUT\\""]);' } },
    { exercise: { task: { en: 'A clock that counts up every 50 ms and can be hidden with the button `Hide`. When it is hidden, its timer must stop (`window.ticks` counts all ticks).', hi: 'Ghadi jo har 50 ms ginti hai, button `Hide` se chhupti hai. Chhupne par timer ruke (`window.ticks` saare ticks ginta hai).' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .clock { font: 700 44px ui-monospace, monospace; } button { padding: 9px 16px; margin-right: 8px; border: 0; border-radius: 10px; background: #7c3aed; color: white; font: inherit; }
}
</style>
`, starter: `import { useEffect, useState } from 'react';

window.ticks = 0;
function Clock() {
  const [n, setN] = useState(0);
  useEffect(() => {
    setInterval(() => {
      window.ticks++;
      setN((x) => x + 1);
    }, 50);
  }, []);
  return <p>{n}</p>;
}
export default function App() {
  const [show, setShow] = useState(true);
  return (
    <>
      {show && <Clock />}
      <button onClick={() => setShow(!show)}>Hide</button>
    </>
  );
}`, solution: `import { useEffect, useState } from 'react';

window.ticks = 0;
function Clock() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      window.ticks++;
      setN((x) => x + 1);
    }, 50);
    return () => clearInterval(id);
  }, []);
  return <p>{n}</p>;
}
export default function App() {
  const [show, setShow] = useState(true);
  return (
    <>
      {show && <Clock />}
      <button onClick={() => setShow(!show)}>Hide</button>
    </>
  );
}`, test: `return jsx({"do":[["wait","220"],["x","Number(document.querySelector('p').textContent) > 1"],["click","button"],["wait","80"],["x","(() => { window.__before = window.ticks; return document.querySelectorAll('p').length; })()"],["wait","200"],["x","window.ticks === window.__before","The timer after hiding","Chhupne ke baad timer"]]},["true","0","true"]);` } },
    { quiz: [{ q: { en: '`const [total, setTotal] = useState(0); useEffect(() => setTotal(price * count), [price, count])`. Better?', hi: '`const [total, setTotal] = useState(0); useEffect(() => setTotal(price * count), [price, count])`. Behtar?' }, options: ['`const total = price * count;`', '`useRef`', { en: '`useEffect` without a list', hi: 'bina list `useEffect`' }], answer: 0, why: { en: 'What can be calculated is no state and needs no effect.', hi: 'Jo calculate ho sake wo state nahi, effect bhi nahi.' } }] },
  ],
};
