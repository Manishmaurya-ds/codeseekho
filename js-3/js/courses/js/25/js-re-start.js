export default {
  id: 'js-re-start',
  title: { en: 'React: the page as a function of the data', hi: 'React: page data ka function' },
  blocks: [
    { en: `**React** is the best-known tool for user interfaces. The idea: you no longer say "find this element and change it", you describe **how the page looks for this data**. When the data changes, React changes the page.

\`\`\`
import { useState } from 'react';

export default function App() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(likes + 1)}>♥ {likes}</button>;
}
\`\`\`

- A **component** is a function with a **big first letter** that gives JSX.
- **JSX** looks like HTML but is JavaScript: \`{…}\` holds any expression, \`className\` instead of \`class\`, \`htmlFor\` instead of \`for\`, each tag must be closed (\`<img />\`), and exactly **one** thing is given back (\`<>…</>\` wraps several).
- Starting a real project: \`npm create vite@latest my-app -- --template react\`, then \`npm run dev\`.

In these lessons the file is called \`App.jsx\`, and what \`App\` gives is shown below the code.`, hi: `**React** user interfaces ka sabse mashhoor tool. Idea: ab ye nahi kehte "ye element dhoondho aur badlo", balki batate ho **is data ke liye page kaisa dikhe**. Data badla toh React page badalta hai.

\`\`\`
import { useState } from 'react';

export default function App() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(likes + 1)}>♥ {likes}</button>;
}
\`\`\`

- **Component** ek function hai jiska **pehla akshar bada** aur jo JSX deta hai.
- **JSX** HTML jaisa dikhta hai par JavaScript hai: \`{…}\` mein koi bhi expression, \`class\` ki jagah \`className\`, \`for\` ki jagah \`htmlFor\`, har tag band (\`<img />\`), aur theek **ek** cheez wapas (\`<>…</>\` kai ko lapet-ta hai).
- Asli project: \`npm create vite@latest my-app -- --template react\`, phir \`npm run dev\`.

In lessons mein file ka naam \`App.jsx\`, aur \`App\` jo deta hai wo code ke neeche dikhta hai.` },
    { title: { en: 'Values in JSX', hi: 'JSX mein values' }, code: `const user = { name: 'Asha Rao', city: 'Pune', skills: ['Python', 'SQL', 'JavaScript'] };

export default function App() {
  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p>{user.city.toUpperCase()} · {user.skills.length} skills</p>
      <p style={{ color: '#fbbf24' }}>{user.skills.join(', ')}</p>
    </div>
  );
}`, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .card { max-width: 260px; padding: 18px; border-radius: 16px; background: #0f172a; color: #e2e8f0; } .card h2 { margin: 0 0 4px; } .card p { margin: 4px 0; color: #94a3b8; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #2563eb; color: white; font: inherit; }
}
</style>
` },
    { exercise: { task: { en: 'Write a component `App` that shows a `<h1>` with `Hello React` and a `<p className="sum">` with the result of 19 × 7 (let JavaScript calculate).', hi: 'Component `App` likho jo `<h1>` mein `Hello React` aur `<p className="sum">` mein 19 × 7 ka result dikhaye (JavaScript calculate kare).' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .card { max-width: 260px; padding: 18px; border-radius: 16px; background: #0f172a; color: #e2e8f0; } .card h2 { margin: 0 0 4px; } .card p { margin: 4px 0; color: #94a3b8; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #2563eb; color: white; font: inherit; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `export default function App() {
  return (
    <>
      <h1>Hello React</h1>
      <p className="sum">{19 * 7}</p>
    </>
  );
}`, test: 'return jsx({"do":[["see","h1"],["see",".sum"]],"src":[["/19\\\\s*\\\\*\\\\s*7|7\\\\s*\\\\*\\\\s*19/","Let JavaScript calculate inside of { }","{ } mein JavaScript se calculate karwao"]]},["\\"Hello React\\"","\\"133\\""]);' } },
    { exercise: { task: { en: 'A like button: starts with `♥ 0`, each click adds one.', hi: 'Like button: `♥ 0` se shuru, har click ek jode.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .card { max-width: 260px; padding: 18px; border-radius: 16px; background: #0f172a; color: #e2e8f0; } .card h2 { margin: 0 0 4px; } .card p { margin: 4px 0; color: #94a3b8; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #2563eb; color: white; font: inherit; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `import { useState } from 'react';

export default function App() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(likes + 1)}>♥ {likes}</button>;
}`, test: 'return jsx({"do":[["see","button"],["click","button"],["click","button"],["see","button"]]},["\\"♥ 0\\"","\\"♥ 2\\""]);' } },
    { exercise: { task: { en: 'Three mistakes of beginners in one component. Repair it: it must show a card with the title `Tea` and an image with the `alt` text `Cup`.', hi: 'Beginners ki teen galtiyan ek component mein. Theek karo: title `Tea` wala card aur `alt` text `Cup` wali image dikhe.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .card { max-width: 260px; padding: 18px; border-radius: 16px; background: #0f172a; color: #e2e8f0; } .card h2 { margin: 0 0 4px; } .card p { margin: 4px 0; color: #94a3b8; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #2563eb; color: white; font: inherit; }
}
</style>
`, starter: `export default function App() {
  return (
    <div class="card">
      <h2>Tea</h2>
      <img alt="Cup">
    </div>
    <p>Hot</p>
  );
}`, solution: `export default function App() {
  return (
    <>
      <div className="card">
        <h2>Tea</h2>
        <img alt="Cup" />
      </div>
      <p>Hot</p>
    </>
  );
}`, test: `return jsx({"do":[["x","[see('.card h2'), document.querySelector('.card img').alt, see('p')]"]],"src":[["/className/","It is called className","Iska naam className hai"]]},["[\\"Tea\\", \\"Cup\\", \\"Hot\\"]"]);` } },
    { quiz: [{ q: { en: 'What is wrong with `function button() { return <b>Hi</b>; }` used as `<button />`?', hi: '`function button() { return <b>Hi</b>; }` ko `<button />` ki tarah use karna: kya galat?' }, options: [{ en: 'Components need a big first letter, otherwise React takes the HTML tag', hi: 'Component ka pehla akshar bada, warna React HTML tag leta hai' }, { en: 'The function has no parameters', hi: 'Function mein parameters nahi' }, { en: '`<b>` is not allowed', hi: '`<b>` mana hai' }], answer: 0, why: { en: '`<Button />` is yours, `<button>` is HTML.', hi: '`<Button />` tumhara, `<button>` HTML.' } }] },
  ],
};
