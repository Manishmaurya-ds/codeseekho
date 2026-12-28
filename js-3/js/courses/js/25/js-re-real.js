export default {
  id: 'js-re-real',
  title: { en: 'React in real projects', hi: 'Asli projects mein React' },
  blocks: [
    { en: `What belongs to a real React app today:

| Task | Usual choice |
|---|---|
| Start, build | **Vite**; with server: **Next.js**, React Router framework, Astro |
| Pages | React Router, TanStack Router, or the folders of Next.js |
| Data from the server | **TanStack Query** (cache, retry, loading states), or Server Components |
| State for the whole app | \`useContext\`, **Zustand**, Redux Toolkit |
| Forms | React 19 actions, React Hook Form + Zod |
| Look | Tailwind CSS, CSS Modules, component collections such as shadcn/ui, MUI |
| Tests | Vitest, Testing Library, Playwright |
| Phone apps | **React Native**, Expo |

**React 19** brought forms with actions: \`<form action={async (data) => …}>\`, \`useActionState\` (result and "is running"), \`useOptimistic\` (show the result before the server answers), \`use(promise)\` with \`<Suspense fallback={…}>\`, \`ref\` as an ordinary prop.

**Server Components** run on the server only: they may read the database directly, and send no JavaScript to the browser. With \`'use client'\` a file goes to the browser.

**Error boundaries** catch crashes of a part, so that the rest of the page stays alive.`, hi: `Aaj ke asli React app mein kya hota hai:

| Kaam | Aam pasand |
|---|---|
| Shuru, build | **Vite**; server ke saath: **Next.js**, React Router framework, Astro |
| Pages | React Router, TanStack Router, ya Next.js ke folders |
| Server ka data | **TanStack Query** (cache, retry, loading states), ya Server Components |
| Poore app ka state | \`useContext\`, **Zustand**, Redux Toolkit |
| Forms | React 19 actions, React Hook Form + Zod |
| Look | Tailwind CSS, CSS Modules, shadcn/ui, MUI jaise components |
| Tests | Vitest, Testing Library, Playwright |
| Phone apps | **React Native**, Expo |

**React 19** actions wale forms laaya: \`<form action={async (data) => …}>\`, \`useActionState\` (result aur "chal raha hai"), \`useOptimistic\` (server ke jawab se pehle result), \`use(promise)\` + \`<Suspense fallback={…}>\`, \`ref\` normal prop.

**Server Components** sirf server par: database seedha padhte hain, browser ko JavaScript nahi bhejte. \`'use client'\` se file browser mein.

**Error boundaries** ek hisse ka crash pakadte hain, baaki page zinda.` },
    { title: { en: 'A form with an action', hi: 'Action wala form' }, code: `import { useActionState } from 'react';

async function signUp(before, data) {
  await new Promise((done) => setTimeout(done, 600));
  const mail = data.get('mail');
  return mail.includes('@') ? { ok: \`Welcome, \${mail}\` } : { error: 'This is no e-mail' };
}
export default function App() {
  const [state, action, pending] = useActionState(signUp, {});
  return (
    <form action={action}>
      <input name="mail" placeholder="E-mail" />
      <button disabled={pending}>{pending ? 'Sending …' : 'Sign up'}</button>
      <p>{state.ok ?? state.error}</p>
    </form>
  );
}`, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: grid; gap: 8px; max-width: 280px; } input { padding: 9px; border: 1px solid #cbd5e1; border-radius: 9px; font: inherit; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #15803d; color: white; font: inherit; } button:disabled { opacity: .5; }
}
</style>
` },
    { title: { en: 'Loading with Suspense', hi: 'Suspense se loading' }, code: `import { Suspense, use } from 'react';

const students = fetch('/api/students?limit=4').then((r) => r.json());

function Names() {
  return <ul>{use(students).map((s) => <li key={s.id}>{s.name}, {s.city}</li>)}</ul>;
}
export default function App() {
  return <Suspense fallback={<p>Loading …</p>}><Names /></Suspense>;
}`, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: grid; gap: 8px; max-width: 280px; } input { padding: 9px; border: 1px solid #cbd5e1; border-radius: 9px; font: inherit; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #15803d; color: white; font: inherit; } button:disabled { opacity: .5; }
}
</style>
` },
    { exercise: { task: { en: 'A form with `useActionState`: `save` waits 60 ms and gives `Saved: Tea` for the field `item`. While it runs, the button is `disabled`. The result is in `<p>`.', hi: '`useActionState` wala form: `save` 60 ms ruke aur field `item` ke liye `Saved: Tea` de. Chalte waqt button `disabled`. Result `<p>` mein.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: grid; gap: 8px; max-width: 280px; } input { padding: 9px; border: 1px solid #cbd5e1; border-radius: 9px; font: inherit; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #15803d; color: white; font: inherit; } button:disabled { opacity: .5; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useActionState } from 'react';

async function save(before, data) {
  await new Promise((done) => setTimeout(done, 60));
  return \`Saved: \${data.get('item')}\`;
}
export default function App() {
  const [message, action, pending] = useActionState(save, '');
  return (
    <form action={action}>
      <input name="item" />
      <button disabled={pending}>Save</button>
      <p>{message}</p>
    </form>
  );
}`, test: `return jsx({"do":[["type","input","Tea"],["submit","form"],["wait","10"],["x","document.querySelector('button').disabled"],["wait","250"],["x","[document.querySelector('button').disabled, see('p')]"]]},["true","[false, \\"Saved: Tea\\"]"]);` } },
    { exercise: { task: { en: 'Write the error boundary `Safe` (a class with `getDerivedStateFromError`): if something inside crashes, it shows `<p>Sorry, this part is broken</p>`; the `<h1>Shop</h1>` outside stays. `Broken` is given.', hi: 'Error boundary `Safe` likho (class, `getDerivedStateFromError`): andar crash ho toh `<p>Sorry, this part is broken</p>`; bahar ka `<h1>Shop</h1>` rahe. `Broken` diya hai.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } form { display: grid; gap: 8px; max-width: 280px; } input { padding: 9px; border: 1px solid #cbd5e1; border-radius: 9px; font: inherit; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #15803d; color: white; font: inherit; } button:disabled { opacity: .5; }
}
</style>
`, starter: `function Broken() {
  throw new Error('crash');
}`, solution: `import { Component } from 'react';

function Broken() {
  throw new Error('crash');
}
class Safe extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p>Sorry, this part is broken</p>
    ) : (
      this.props.children
    );
  }
}
export default function App() {
  return (
    <>
      <h1>Shop</h1>
      <Safe>
        <Broken />
      </Safe>
    </>
  );
}`, test: `return jsx({"do":[["x","[see('h1'), see('p')]"]],"calm":1},["[\\"Shop\\", \\"Sorry, this part is broken\\"]"]);` } },
    { quiz: [{ q: { en: 'The same list from the server is needed on five pages. What do pros use?', hi: 'Server ki same list paanch pages par chahiye. Pros kya use karte hain?' }, options: [{ en: '`useEffect` + `fetch` five times', hi: 'paanch baar `useEffect` + `fetch`' }, { en: 'TanStack Query or Server Components', hi: 'TanStack Query ya Server Components' }, '`localStorage`'], answer: 1, why: { en: 'They solve cache, retry, refreshing and race conditions for you.', hi: 'Cache, retry, refresh aur race conditions wo sambhalte hain.' } }] },
  ],
};
