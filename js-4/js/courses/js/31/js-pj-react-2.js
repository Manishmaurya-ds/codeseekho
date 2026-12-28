export default {
  id: 'js-pj-react-2',
  title: { en: 'React apps: pictures, games, forms', hi: 'React apps: photos, games, forms' },
  blocks: [
    { h: { en: 'Photo gallery with a big view', hi: 'Bade view wali photo gallery' } },
    { exercise: { task: { en: '`PICS` is given. `.grid` shows a button per picture (`<img src="photos/….jpg" alt="sea" />`). A click opens `<div className="big">`: `<button aria-label="Back">‹</button>`, the picture, `<button aria-label="Next">›</button>` and `<p>2 / 6</p>`. The arrows and the keys `ArrowLeft`/`ArrowRight` go round, `Escape` and a click on the dark area (not on the picture or buttons) close it. The key listener on `document` only exists while it is open.', hi: '`PICS` diya hai. `.grid` har photo ka button (`<img src="photos/….jpg" alt="sea" />`). Click `<div className="big">` khole: `<button aria-label="Back">‹</button>`, photo, `<button aria-label="Next">›</button>` aur `<p>2 / 6</p>`. Arrows aur keys `ArrowLeft`/`ArrowRight` gol ghoomein, `Escape` aur kaali jagah par click (photo ya buttons par nahi) band kare. `document` ka key listener sirf khula hone par ho.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 14px; background: #111; color: white; font-family: system-ui, sans-serif; } .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; } .grid button { padding: 0; border: 0; border-radius: 10px; overflow: hidden; } .grid img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; } .big { position: fixed; inset: 0; display: grid; grid-template-columns: 50px 1fr 50px; align-items: center; background: #000d; } .big img { width: 100%; max-height: 75vh; border-radius: 14px; object-fit: contain; } .big button { height: 60px; border: 0; background: none; color: white; font-size: 34px; } .big p { grid-column: 1 / 4; margin: 0; text-align: center; }
}
</style>
`, starter: `import { useEffect, useState } from 'react';

const PICS = ['sea', 'hills', 'city', 'forest', 'peaks', 'moon'];

export default function App() {
  return <div className="grid"></div>;
}`, solution: `import { useEffect, useState } from 'react';

const PICS = ['sea', 'hills', 'city', 'forest', 'peaks', 'moon'];

export default function App() {
  const [open, setOpen] = useState(null);
  const isOpen = open !== null;
  const go = (by) => setOpen((i) => (i + by + PICS.length) % PICS.length);
  useEffect(() => {
    if (!isOpen) return;
    const key = (event) => {
      if (event.key === 'Escape') setOpen(null);
      if (event.key === 'ArrowLeft') go(-1);
      if (event.key === 'ArrowRight') go(1);
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [isOpen]);
  return (
    <>
      <div className="grid">
        {PICS.map((p, i) => (
          <button key={p} onClick={() => setOpen(i)}>
            <img src={\`photos/\${p}.jpg\`} alt={p} />
          </button>
        ))}
      </div>
      {isOpen && (
        <div
          className="big"
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        >
          <button aria-label="Back" onClick={() => go(-1)}>
            ‹
          </button>
          <img src={\`photos/\${PICS[open]}.jpg\`} alt={PICS[open]} />
          <button aria-label="Next" onClick={() => go(1)}>
            ›
          </button>
          <p>
            {open + 1} / {PICS.length}
          </p>
        </div>
      )}
    </>
  );
}`, test: `return jsx({"do":[["click",".grid button:nth-child(1)"],["x","[see('.big p'), document.querySelector('.big img').alt]"],["click",".big [aria-label=\\"Back\\"]"],["see",".big p"],["key","page","ArrowRight"],["key","page","ArrowRight"],["x","[see('.big p'), document.querySelector('.big img').alt]"],["click",".big img"],["x","document.querySelectorAll('.big').length"],["click",".big"],["x","document.querySelectorAll('.big').length"],["click",".grid button:nth-child(3)"],["key","page","Escape"],["x","document.querySelectorAll('.big').length"]]},["[\\"1 / 6\\", \\"sea\\"]","\\"6 / 6\\"","[\\"2 / 6\\", \\"hills\\"]","1","0","0"]);` } },
    { h: { en: 'Memory game', hi: 'Memory game' } },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`deck(signs, random = Math.random)\` gives the shuffled list of cards \`{ id, sign }\` (each sign twice, \`id\` 0, 1, 2 … by the final place), Fisher–Yates with \`random()\`. \`App\` shows the signs of \`deck(['🍎', '🍋'])\` as buttons in \`.board\` (only for trying).`, hi: `**Step 1.** \`deck(signs, random = Math.random)\` shuffle kiye cards \`{ id, sign }\` de (har sign do baar, \`id\` 0, 1, 2 … aakhri jagah se), Fisher–Yates \`random()\` se. \`App\` \`deck(['🍎', '🍋'])\` ke signs \`.board\` mein buttons (sirf try).` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: linear-gradient(150deg, #4338ca, #9333ea); min-height: 100vh; box-sizing: border-box; color: white; font-family: ui-rounded, system-ui, sans-serif; } .top { display: flex; justify-content: space-between; margin-bottom: 14px; font-size: 18px; } .board { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; max-width: 360px; } .board button { aspect-ratio: 1; border: 0; border-radius: 16px; background: #ffffff26; color: white; font-size: 32px; } .board .open { background: white; } .board .won { background: #a7f3d0; } .again { margin-top: 18px; padding: 12px 24px; border: 0; border-radius: 99px; background: white; font: inherit; font-weight: 700; }
}
</style>
`, starter: `import { useEffect, useState } from 'react';

// Step 1: write here
window.deck = deck; // now you can also try it in the console`, solution: `import { useEffect, useState } from 'react';

export function deck(signs, random = Math.random) {
  const list = [...signs, ...signs];
  for (let i = list.length - 1; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [list[i], list[k]] = [list[k], list[i]];
  }
  return list.map((sign, id) => ({ id, sign }));
}
let Game = () => (
  <div className="board">
    {deck(['🍎', '🍋']).map((c) => (
      <button key={c.id}>{c.sign}</button>
    ))}
  </div>
);
export default function App() {
  return <Game />;
}
window.deck = deck; // now you can also try it in the console`, test: `return jsx({"do":[["x","[deck(['a', 'b'], () => 0), deck(['a', 'b', 'c']).length, see('.board button').toSorted()]"]]},["[[{ id: 0, sign: \\"b\\" }, { id: 1, sign: \\"a\\" }, { id: 2, sign: \\"b\\" }, { id: 3, sign: \\"a\\" }], 6, [\\"🍋\\", \\"🍋\\", \\"🍎\\", \\"🍎\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** `Game`: a state with the deck (6 signs, or `window.CARDS` if it exists), the open ids (at most two), the found signs and the number of tries. A closed card shows `?`, an open one its sign (class `open`), a found one `won`. Two equal ones are found at once; two different ones close after 150 ms, and until then no click counts. `.top` shows `<span>3 tries</span><span>1 of 6</span>` (`1 try`). When all are found, `<button className="again">Play again</button>` appears and starts anew.', hi: '**Step 2.** `Game`: state mein deck (6 signs, ya `window.CARDS` ho toh wo), khule ids (max do), mile signs, tries. Band card `?`, khula apna sign (class `open`), mila `won`. Do same turant mile; do alag 150 ms baad band, tab tak click nahi ginta. `.top` mein `<span>3 tries</span><span>1 of 6</span>` (`1 try`). Sab mile toh `<button className="again">Play again</button>` aaye aur naya shuru.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: linear-gradient(150deg, #4338ca, #9333ea); min-height: 100vh; box-sizing: border-box; color: white; font-family: ui-rounded, system-ui, sans-serif; } .top { display: flex; justify-content: space-between; margin-bottom: 14px; font-size: 18px; } .board { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; max-width: 360px; } .board button { aspect-ratio: 1; border: 0; border-radius: 16px; background: #ffffff26; color: white; font-size: 32px; } .board .open { background: white; } .board .won { background: #a7f3d0; } .again { margin-top: 18px; padding: 12px 24px; border: 0; border-radius: 99px; background: white; font: inherit; font-weight: 700; }
}
</style>
`, starter: `import { useEffect, useState } from 'react';

export function deck(signs, random = Math.random) {
  const list = [...signs, ...signs];
  for (let i = list.length - 1; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [list[i], list[k]] = [list[k], list[i]];
  }
  return list.map((sign, id) => ({ id, sign }));
}
let Game = () => (
  <div className="board">
    {deck(['🍎', '🍋']).map((c) => (
      <button key={c.id}>{c.sign}</button>
    ))}
  </div>
);
export default function App() {
  return <Game />;
}
window.deck = deck; // now you can also try it in the console

// Step 2: write here`, solution: `import { useEffect, useState } from 'react';

export function deck(signs, random = Math.random) {
  const list = [...signs, ...signs];
  for (let i = list.length - 1; i > 0; i--) {
    const k = Math.floor(random() * (i + 1));
    [list[i], list[k]] = [list[k], list[i]];
  }
  return list.map((sign, id) => ({ id, sign }));
}
let Game = () => (
  <div className="board">
    {deck(['🍎', '🍋']).map((c) => (
      <button key={c.id}>{c.sign}</button>
    ))}
  </div>
);
export default function App() {
  return <Game />;
}
window.deck = deck; // now you can also try it in the console

const SIGNS = ['🍎', '🍋', '🍇', '🥕', '🌽', '🍄'];
const start = () => ({
  cards: window.CARDS ?? deck(SIGNS),
  open: [],
  won: [],
  tries: 0,
});
Game = function Game() {
  const [game, setGame] = useState(start);
  const { cards, open, won, tries } = game;
  const all = cards.length / 2;
  useEffect(() => {
    if (open.length < 2) return;
    const timer = setTimeout(
      () => setGame((g) => ({ ...g, open: [] })),
      150,
    );
    return () => clearTimeout(timer);
  }, [open]);
  function turn(card) {
    if (
      open.length === 2 ||
      open.includes(card.id) ||
      won.includes(card.sign)
    )
      return;
    if (!open.length) return setGame({ ...game, open: [card.id] });
    const same = cards.find((c) => c.id === open[0]).sign === card.sign;
    setGame({
      ...game,
      tries: tries + 1,
      open: same ? [] : [...open, card.id],
      won: same ? [...won, card.sign] : won,
    });
  }
  return (
    <>
      <div className="top">
        <span>
          {tries} {tries === 1 ? 'try' : 'tries'}
        </span>
        <span>
          {won.length} of {all}
        </span>
      </div>
      <div className="board">
        {cards.map((c) => {
          const kind = won.includes(c.sign)
            ? 'won'
            : open.includes(c.id)
              ? 'open'
              : '';
          return (
            <button key={c.id} className={kind} onClick={() => turn(c)}>
              {kind ? c.sign : '?'}
            </button>
          );
        })}
      </div>
      {won.length === all && (
        <button className="again" onClick={() => setGame(start())}>
          Play again
        </button>
      )}
    </>
  );
};`, test: `return jsx({"do":[["x","[document.querySelectorAll('.board button').length, see('.top span'), new Set(see('.board button')).size]"],["x","(async () => { const pause = (ms) => new Promise((r) => setTimeout(r, ms)); const b = () => [...document.querySelectorAll('.board button')]; const r = []; for (let i = 1; i < 12; i++) { if (!b()[0].className) b()[0].click(); await pause(5); const a = b()[0].textContent; b()[i].click(); await pause(5); if (b()[i].textContent === a) continue; r.push(a !== '?', document.querySelectorAll('.open').length); const third = b().findIndex((x) => !x.className); b()[third].click(); await pause(5); r.push(document.querySelectorAll('.open').length); break; } return r; })()"],["x","(async () => { const pause = (ms) => new Promise((r) => setTimeout(r, ms)); await pause(230); const b = () => [...document.querySelectorAll('.board button')]; const at = {}; for (let guard = 0; guard < 80 && !document.querySelector('.again'); guard++) { const closed = b().map((x, i) => [x, i]).filter(([x]) => x.className === ''); const pair = Object.values(at).find((l) => l.length === 2 && l.every((i) => !b()[i].className.includes('won'))); const pick = pair ?? closed.filter(([, i]) => !Object.values(at).flat().includes(i)).slice(0, 2).map(([, i]) => i); if (document.querySelectorAll('.open').length) { await pause(60); continue; } for (const i of pick.length === 2 ? pick : closed.slice(0, 2).map(([, i]) => i)) { b()[i].click(); await pause(10); const s = b()[i].textContent; if (s !== '?') at[s] = [...new Set([...(at[s] ?? []), i])]; } await pause(20); } return [see('.top span:nth-child(2)'), see('.again'), document.querySelectorAll('.won').length]; })()"],["click",".again"],["x","[see('.top span'), document.querySelectorAll('.won').length]"]]},["[12, [\\"0 tries\\", \\"0 of 6\\"], 1]","[true, 2, 2]","[\\"6 of 6\\", \\"Play again\\", 12]","[[\\"0 tries\\", \\"0 of 6\\"], 0]"]);` } },
    { h: { en: 'Form in three steps', hi: 'Teen steps wala form' } },
    { exercise: { task: { en: `\`STEPS\` describes the questions with a \`check\` that returns an error text or \`''\`. \`App\`: \`<ol>\` with an \`<li>\` per step (class \`on\` up to the present one), the question as \`<label>\` with the field (its \`name\`), \`<p className="bad">\` with the error (only after \`Next\` was pressed on a wrong value; typing takes it away), \`Back\` (class \`back\`, not on the first step) and \`Next\`. After the last step: \`<h2>All right?</h2>\` and a \`<dl>\` with \`<dt>name</dt><dd>Mia</dd>\` for all. All answers stay while going back.`, hi: `\`STEPS\` sawaal bataata hai, \`check\` error text ya \`''\` deta hai. \`App\`: \`<ol>\` mein har step ka \`<li>\` (abhi tak wale \`on\`), sawaal \`<label>\` field ke saath (\`name\`), \`<p className="bad">\` mein error (sirf galat value par \`Next\` dabane ke baad; likhne par hate), \`Back\` (class \`back\`, pehle step par nahi) aur \`Next\`. Aakhri ke baad: \`<h2>All right?</h2>\` aur \`<dl>\` mein sabke \`<dt>name</dt><dd>Mia</dd>\`. Peeche jaane par jawab rahein.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 20px; background: #eaf0f7; color: #16253b; font-family: system-ui, sans-serif; } .box { max-width: 380px; margin: auto; padding: 24px; border-radius: 24px; background: white; } ol { display: flex; gap: 6px; margin: 0 0 20px; padding: 0; list-style: none; } ol li { flex: 1; height: 6px; border-radius: 6px; background: #d8e1ec; } ol .on { background: #1f6feb; } label { display: grid; gap: 6px; font-weight: 600; } input, select { padding: 13px; border: 1.5px solid #d8e1ec; border-radius: 12px; font: inherit; } .bad { min-height: 22px; color: #c0341d; } .foot { display: flex; justify-content: space-between; } button { padding: 12px 24px; border: 0; border-radius: 12px; background: #1f6feb; color: white; font: inherit; font-weight: 600; } .back { background: none; color: #1f6feb; } dl { display: grid; grid-template-columns: auto 1fr; gap: 8px 16px; } dd { margin: 0; font-weight: 600; }
}
</style>
`, starter: `import { useState } from 'react';

const STEPS = [
  {
    name: 'name',
    ask: 'What is your name?',
    check: (v) => (v.trim() ? '' : 'Please tell us your name'),
  },
  {
    name: 'mail',
    ask: 'Your e-mail?',
    check: (v) =>
      /^\\S+@\\S+\\.\\S+$/.test(v) ? '' : 'This is no e-mail address',
  },
  {
    name: 'age',
    ask: 'How old are you?',
    check: (v) => (Number(v) >= 13 ? '' : 'You must be 13 or older'),
  },
];

export default function App() {
  return <div className="box"></div>;
}`, solution: `import { useState } from 'react';

const STEPS = [
  {
    name: 'name',
    ask: 'What is your name?',
    check: (v) => (v.trim() ? '' : 'Please tell us your name'),
  },
  {
    name: 'mail',
    ask: 'Your e-mail?',
    check: (v) =>
      /^\\S+@\\S+\\.\\S+$/.test(v) ? '' : 'This is no e-mail address',
  },
  {
    name: 'age',
    ask: 'How old are you?',
    check: (v) => (Number(v) >= 13 ? '' : 'You must be 13 or older'),
  },
];

export default function App() {
  const [values, setValues] = useState({});
  const [at, setAt] = useState(0);
  const [bad, setBad] = useState('');
  const step = STEPS[at];
  function next(event) {
    event.preventDefault();
    const error = step.check(values[step.name] ?? '');
    setBad(error);
    if (!error) setAt(at + 1);
  }
  if (!step) {
    return (
      <div className="box">
        <h2>All right?</h2>
        <dl>
          {STEPS.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd>{values[s.name]}</dd>
            </div>
          ))}
        </dl>
        <button className="back" onClick={() => setAt(at - 1)}>
          Back
        </button>
      </div>
    );
  }
  return (
    <form className="box" onSubmit={next} noValidate>
      <ol>
        {STEPS.map((s, i) => (
          <li key={s.name} className={i <= at ? 'on' : ''} />
        ))}
      </ol>
      <label>
        {step.ask}
        <input
          name={step.name}
          value={values[step.name] ?? ''}
          onChange={(e) => {
            setValues({ ...values, [step.name]: e.target.value });
            setBad('');
          }}
        />
      </label>
      <p className="bad">{bad}</p>
      <div className="foot">
        {at > 0 && (
          <button
            type="button"
            className="back"
            onClick={() => setAt(at - 1)}
          >
            Back
          </button>
        )}
        <button>Next</button>
      </div>
    </form>
  );
}`, test: `return jsx({"do":[["submit","form"],["x","[see('.bad'), document.querySelectorAll('ol .on').length, document.querySelectorAll('.back').length]"],["type","input","Mia"],["see",".bad"],["submit","form"],["type","input","mia"],["submit","form"],["x","[see('.bad'), document.querySelector('input').name]"],["type","input","mia@example.com"],["submit","form"],["click",".back"],["x","[document.querySelector('input').value, document.querySelectorAll('ol .on').length]"],["submit","form"],["type","input","21"],["submit","form"],["x","[see('h2'), see('dt'), see('dd')]"]]},["[\\"Please tell us your name\\", 1, 0]","\\"\\"","[\\"This is no e-mail address\\", \\"mail\\"]","[\\"mia@example.com\\", 2]","[\\"All right?\\", [\\"name\\", \\"mail\\", \\"age\\"], [\\"Mia\\", \\"mia@example.com\\", \\"21\\"]]"]);` } },
    { h: { en: 'Pixel painter with undo', hi: 'Undo wala pixel painter' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** The hook `useHistory(start)` gives `{ value, set, undo, redo, canUndo, canRedo }`: `set(next)` stores a new state (the same value again does nothing), `undo`/`redo` go back and forth; a new `set` after `undo` forgets the undone ones. `App` for trying: a number with the buttons `#add` (+1), `#undo`, `#redo` and a `<p>`.', hi: '**Step 1.** Hook `useHistory(start)` `{ value, set, undo, redo, canUndo, canRedo }` de: `set(next)` naya state rakhe (same value kuch nahi), `undo`/`redo` aage-peeche; `undo` ke baad naya `set` hataye hue bhoole. Try wala `App`: number, buttons `#add` (+1), `#undo`, `#redo` aur `<p>`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #26313c; color: white; font-family: system-ui, sans-serif; } .sheet { display: grid; grid-template-columns: repeat(8, 1fr); max-width: 330px; border: 5px solid white; border-radius: 10px; overflow: hidden; } .sheet button { aspect-ratio: 1; padding: 0; border: 1px solid #0001; } .tools { display: flex; gap: 8px; margin: 14px 0; } .tools button { width: 38px; height: 38px; border: 3px solid transparent; border-radius: 12px; } .tools .on { border-color: white; } .foot button { padding: 10px 18px; margin-right: 8px; border: 0; border-radius: 10px; background: white; color: #26313c; font: inherit; } .foot button:disabled { opacity: .35; }
}
</style>
`, starter: `import { useState } from 'react';

// Step 1: write here`, solution: `import { useState } from 'react';

export function useHistory(start) {
  const [{ list, at }, setState] = useState({ list: [start], at: 0 });
  const value = list[at];
  const go = (by) =>
    setState((s) => ({
      ...s,
      at: Math.min(s.list.length - 1, Math.max(0, s.at + by)),
    }));
  return {
    value,
    set: (next) =>
      next !== value &&
      setState({ list: [...list.slice(0, at + 1), next], at: at + 1 }),
    undo: () => go(-1),
    redo: () => go(1),
    canUndo: at > 0,
    canRedo: at < list.length - 1,
  };
}
let Painter = function Try() {
  const h = useHistory(0);
  return (
    <>
      <button id="add" onClick={() => h.set(h.value + 1)}>
        +
      </button>
      <button id="undo" disabled={!h.canUndo} onClick={h.undo}>
        ↶
      </button>
      <button id="redo" disabled={!h.canRedo} onClick={h.redo}>
        ↷
      </button>
      <p>{h.value}</p>
    </>
  );
};
export default function App() {
  return <Painter />;
}`, test: `return jsx({"do":[["click","#add"],["click","#add"],["click","#undo"],["x","[see('p'), document.querySelector('#redo').disabled]"],["click","#redo"],["click","#undo"],["click","#undo"],["click","#add"],["x","[see('p'), document.querySelector('#redo').disabled, document.querySelector('#undo').disabled]"]]},["[\\"1\\", false]","[\\"1\\", true, false]"]);` } },
    { exercise: { task: { en: `**Step 2.** \`Painter\`: 8 × 8 buttons in \`.sheet\` (background = colour, start \`#ffffff\`), \`.tools\` a button per colour of \`['#1d3557', '#e63946', '#f4a261', '#2a9d8f', '#ffffff']\` (chosen one \`on\`), \`.foot\` with \`Undo\` and \`Redo\` (\`disabled\` if there is nothing). A click paints a pixel; the whole picture (a list of 64 colours) goes through \`useHistory\`.`, hi: `**Step 2.** \`Painter\`: \`.sheet\` mein 8 × 8 buttons (background = rang, shuru \`#ffffff\`), \`.tools\` mein \`['#1d3557', '#e63946', '#f4a261', '#2a9d8f', '#ffffff']\` ke har rang ka button (chuna \`on\`), \`.foot\` mein \`Undo\` aur \`Redo\` (kuch na ho toh \`disabled\`). Click pixel paint kare; poori tasveer (64 rangon ki list) \`useHistory\` se.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #26313c; color: white; font-family: system-ui, sans-serif; } .sheet { display: grid; grid-template-columns: repeat(8, 1fr); max-width: 330px; border: 5px solid white; border-radius: 10px; overflow: hidden; } .sheet button { aspect-ratio: 1; padding: 0; border: 1px solid #0001; } .tools { display: flex; gap: 8px; margin: 14px 0; } .tools button { width: 38px; height: 38px; border: 3px solid transparent; border-radius: 12px; } .tools .on { border-color: white; } .foot button { padding: 10px 18px; margin-right: 8px; border: 0; border-radius: 10px; background: white; color: #26313c; font: inherit; } .foot button:disabled { opacity: .35; }
}
</style>
`, starter: `import { useState } from 'react';

export function useHistory(start) {
  const [{ list, at }, setState] = useState({ list: [start], at: 0 });
  const value = list[at];
  const go = (by) =>
    setState((s) => ({
      ...s,
      at: Math.min(s.list.length - 1, Math.max(0, s.at + by)),
    }));
  return {
    value,
    set: (next) =>
      next !== value &&
      setState({ list: [...list.slice(0, at + 1), next], at: at + 1 }),
    undo: () => go(-1),
    redo: () => go(1),
    canUndo: at > 0,
    canRedo: at < list.length - 1,
  };
}
let Painter = function Try() {
  const h = useHistory(0);
  return (
    <>
      <button id="add" onClick={() => h.set(h.value + 1)}>
        +
      </button>
      <button id="undo" disabled={!h.canUndo} onClick={h.undo}>
        ↶
      </button>
      <button id="redo" disabled={!h.canRedo} onClick={h.redo}>
        ↷
      </button>
      <p>{h.value}</p>
    </>
  );
};
export default function App() {
  return <Painter />;
}

// Step 2: write here`, solution: `import { useState } from 'react';

export function useHistory(start) {
  const [{ list, at }, setState] = useState({ list: [start], at: 0 });
  const value = list[at];
  const go = (by) =>
    setState((s) => ({
      ...s,
      at: Math.min(s.list.length - 1, Math.max(0, s.at + by)),
    }));
  return {
    value,
    set: (next) =>
      next !== value &&
      setState({ list: [...list.slice(0, at + 1), next], at: at + 1 }),
    undo: () => go(-1),
    redo: () => go(1),
    canUndo: at > 0,
    canRedo: at < list.length - 1,
  };
}
let Painter = function Try() {
  const h = useHistory(0);
  return (
    <>
      <button id="add" onClick={() => h.set(h.value + 1)}>
        +
      </button>
      <button id="undo" disabled={!h.canUndo} onClick={h.undo}>
        ↶
      </button>
      <button id="redo" disabled={!h.canRedo} onClick={h.redo}>
        ↷
      </button>
      <p>{h.value}</p>
    </>
  );
};
export default function App() {
  return <Painter />;
}

const COLORS = ['#1d3557', '#e63946', '#f4a261', '#2a9d8f', '#ffffff'];
Painter = function Painter() {
  const picture = useHistory(Array(64).fill('#ffffff'));
  const [color, setColor] = useState(COLORS[0]);
  return (
    <>
      <div className="sheet">
        {picture.value.map((c, i) => (
          <button
            key={i}
            aria-label={\`Pixel \${i + 1}\`}
            style={{ background: c }}
            onClick={() =>
              c !== color && picture.set(picture.value.with(i, color))
            }
          />
        ))}
      </div>
      <div className="tools">
        {COLORS.map((c) => (
          <button
            key={c}
            aria-label={c}
            className={c === color ? 'on' : ''}
            style={{ background: c }}
            onClick={() => setColor(c)}
          />
        ))}
      </div>
      <div className="foot">
        <button disabled={!picture.canUndo} onClick={picture.undo}>
          Undo
        </button>
        <button disabled={!picture.canRedo} onClick={picture.redo}>
          Redo
        </button>
      </div>
    </>
  );
};`, test: `return jsx({"do":[["x","[document.querySelectorAll('.sheet button').length, document.querySelectorAll('.foot button:disabled').length]"],["click",".tools button:nth-child(2)"],["click",".sheet button:nth-child(10)"],["click",".sheet button:nth-child(11)"],["x","[10, 11, 12].map((i) => document.querySelector(\`.sheet button:nth-child(\${i})\`).style.background)"],["click",".foot button:nth-child(1)"],["x","[document.querySelector('.sheet button:nth-child(11)').style.background, document.querySelector('.foot button:nth-child(2)').disabled]"],["click",".foot button:nth-child(2)"],["x","document.querySelector('.sheet button:nth-child(11)').style.background"]]},["[64, 2]","[\\"rgb(230, 57, 70)\\", \\"rgb(230, 57, 70)\\", \\"rgb(255, 255, 255)\\"]","[\\"rgb(255, 255, 255)\\", false]","\\"rgb(230, 57, 70)\\""]);` } },
    { h: { en: 'Messages that go away: toasts', hi: 'Khud jaane wale messages: toasts' } },
    { exercise: { task: { en: `\`ToastBox\` gives a function \`say(text, kind = '')\` to everything inside (context) and shows the messages with \`createPortal\` directly in \`document.body\`: \`<div className="toasts"><div className="toast bad">text<button>✕</button></div></div>\`. Each message goes away after 150 ms or with ✕; at most 3 at once (the oldest goes first). \`App\`: two buttons \`Save\` (\`say('Saved')\`) and \`Break\` (\`say('Broken', 'bad')\`).`, hi: `\`ToastBox\` andar sabko function \`say(text, kind = '')\` de (context) aur messages \`createPortal\` se seedha \`document.body\` mein dikhaye: \`<div className="toasts"><div className="toast bad">text<button>✕</button></div></div>\`. Har message 150 ms baad ya ✕ se jaaye; max 3 ek saath (sabse purana pehle jaaye). \`App\`: do buttons \`Save\` (\`say('Saved')\`) aur \`Break\` (\`say('Broken', 'bad')\`).` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 24px; min-height: 260px; background: #e6f0ee; font-family: system-ui, sans-serif; } button { padding: 11px 18px; margin-right: 8px; border: 0; border-radius: 12px; background: #0b3b36; color: white; font: inherit; } .toasts { position: fixed; right: 14px; bottom: 14px; display: grid; gap: 8px; width: 250px; } .toast { display: flex; justify-content: space-between; padding: 13px 16px; border-radius: 14px; background: #0b3b36; color: white; } .toast.bad { background: #b3261e; } .toast button { padding: 0; margin: 0; background: none; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';

const Say = createContext(() => {});

function ToastBox({ children }) {
  const [list, setList] = useState([]);
  const remove = (id) => setList((old) => old.filter((t) => t.id !== id));
  function say(text, kind = '') {
    const id = crypto.randomUUID();
    setList((old) => [...old, { id, text, kind }].slice(-3));
    setTimeout(() => remove(id), 150);
  }
  return (
    <Say value={say}>
      {children}
      {createPortal(
        <div className="toasts" role="status">
          {list.map((t) => (
            <div key={t.id} className={\`toast \${t.kind}\`}>
              {t.text}
              <button onClick={() => remove(t.id)}>✕</button>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </Say>
  );
}
function Buttons() {
  const say = useContext(Say);
  return (
    <>
      <button onClick={() => say('Saved')}>Save</button>
      <button onClick={() => say('Broken', 'bad')}>Break</button>
    </>
  );
}
export default function App() {
  return (
    <ToastBox>
      <Buttons />
    </ToastBox>
  );
}`, test: `return jsx({"do":[["x","(async () => { const pause = (ms) => new Promise((r) => setTimeout(r, ms)); const [a, b] = [...document.querySelectorAll('button')]; for (const x of [a, a, a, b]) { x.click(); await pause(10); } const r = [document.querySelectorAll('.toast').length, document.querySelectorAll('.bad').length, document.querySelector('.toasts').parentElement.tagName]; document.querySelector('.toast button').click(); await pause(10); r.push(document.querySelectorAll('.toast').length); await pause(220); return [...r, document.querySelectorAll('.toast').length]; })()"]],"src":[["/createPortal\\\\(/","Use createPortal","createPortal use karo"]]},["[3, 1, \\"BODY\\", 2, 0]"]);` } },
    { h: { en: 'Light and dark for the whole app', hi: 'Poore app ka light aur dark' } },
    { exercise: { task: { en: `\`useTheme()\`: gives \`[theme, next]\`: the theme is \`system\`, \`light\` or \`dark\` (stored under \`theme\`, start \`system\`), \`next()\` goes round in this order. What is really shown (\`light\` or \`dark\`) for \`system\` follows \`matchMedia('(prefers-color-scheme: dark)')\`, also when it changes. \`App\`: \`<div className="page dark">\` with a button \`<button><span>Theme: system</span></button>\` and \`<div className="card">Hello</div>\`.`, hi: `\`useTheme()\`: \`[theme, next]\` de: theme \`system\`, \`light\` ya \`dark\` (\`theme\` ke neeche store, shuru \`system\`), \`next()\` isi order mein ghoome. \`system\` par asal (\`light\` ya \`dark\`) \`matchMedia('(prefers-color-scheme: dark)')\` se, badalne par bhi. \`App\`: \`<div className="page dark">\` mein button \`<button><span>Theme: system</span></button>\` aur \`<div className="card">Hello</div>\`.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  .page { min-height: 230px; padding: 22px; border-radius: 20px; font-family: system-ui, sans-serif; transition: background .3s, color .3s; } .light { background: #faf6ee; color: #2a2419; } .dark { background: #161a22; color: #e8ecf4; } .page button { padding: 11px 18px; border: 0; border-radius: 99px; background: currentColor; font: inherit; } .page button span { color: #faf6ee; } .dark button span { color: #161a22; } .card { margin-top: 18px; padding: 18px; border: 1px solid currentColor; border-radius: 16px; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useEffect, useState } from 'react';

const ORDER = ['system', 'light', 'dark'];

function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') ?? 'system',
  );
  const [night, setNight] = useState(
    () => matchMedia('(prefers-color-scheme: dark)').matches,
  );
  useEffect(() => localStorage.setItem('theme', theme), [theme]);
  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)');
    const change = (event) => setNight(event.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);
  const next = () => setTheme(ORDER[(ORDER.indexOf(theme) + 1) % 3]);
  return [
    theme,
    next,
    theme === 'system' ? (night ? 'dark' : 'light') : theme,
  ];
}

export default function App() {
  const [theme, next, shown] = useTheme();
  return (
    <div className={\`page \${shown}\`}>
      <button onClick={next}>
        <span>Theme: {theme}</span>
      </button>
      <div className="card">Hello</div>
    </div>
  );
}`, test: `return jsx({"do":[["x","[see('button'), document.querySelector('.page').className]"],["click","button"],["click","button"],["wait","30"],["x","[see('button'), document.querySelector('.page').className, localStorage.getItem('theme')]"],["click","button"],["see","button"]],"src":[["/prefers-color-scheme: dark/","Ask the system","System se poochho"]]},["[\\"Theme: system\\", \\"page light\\"]","[\\"Theme: dark\\", \\"page dark\\", \\"dark\\"]","\\"Theme: system\\""]);` } },
  ],
};
