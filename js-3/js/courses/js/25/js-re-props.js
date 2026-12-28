export default {
  id: 'js-re-props',
  title: { en: 'Props, children, lists', hi: 'Props, children, lists' },
  blocks: [
    { en: `- **Props** are the parameters of a component: \`<Price amount={60} currency="₹" />\` → \`function Price({ amount, currency = '₹' })\`. They only flow **down** and must never be changed.
- \`children\` is what stands between the tags.
- **Lists**: \`items.map((item) => <li key={item.id}>{item.name}</li>)\`. Each entry needs a \`key\`: something that belongs to it for ever (an id), not the index if the list is sorted or something is deleted.
- **Conditions**: \`{open && <p>…</p>}\` or \`{open ? <A /> : <B />}\`. Attention: \`{count && …}\` shows a \`0\` if count is 0. Better \`{count > 0 && …}\`.`, hi: `- **Props** component ke parameters: \`<Price amount={60} currency="₹" />\` → \`function Price({ amount, currency = '₹' })\`. Sirf **neeche** jaate hain, kabhi badalna nahi.
- \`children\` tags ke beech ka content.
- **Lists**: \`items.map((item) => <li key={item.id}>{item.name}</li>)\`. Har entry ko \`key\` chahiye: jo hamesha uska rahe (id), index nahi agar list sort ho ya kuch delete ho.
- **Conditions**: \`{open && <p>…</p>}\` ya \`{open ? <A /> : <B />}\`. Dhyaan: \`{count && …}\` count 0 par \`0\` dikhata hai. Behtar \`{count > 0 && …}\`.` },
    { title: { en: 'Small parts, put together', hi: 'Chhote hisse, jude hue' }, code: `const products = [
  { id: 1, name: 'Mug', price: 240, stock: 5 },
  { id: 2, name: 'Lamp', price: 850, stock: 0 },
  { id: 3, name: 'Rug', price: 1900, stock: 2 },
];
const Badge = ({ children }) => <span className="badge">{children}</span>;

function Product({ name, price, stock }) {
  return (
    <div className={stock ? 'product' : 'product out'}>
      <b>{name}</b> ₹{price.toLocaleString('en-IN')} {stock === 0 && <Badge>Sold out</Badge>}
    </div>
  );
}
export default function App() {
  return <div className="grid">{products.map((p) => <Product key={p.id} {...p} />)}</div>;
}`, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; } .product { padding: 14px; border-radius: 14px; background: #f5f3ff; } .product b { display: block; } .out { opacity: .5; } .badge { padding: 2px 8px; border-radius: 20px; background: #dc2626; color: white; font-size: 12px; }
}
</style>
` },
    { exercise: { task: { en: 'Write the component `Greeting` with the props `name` and `loud` (default `false`). `App` shows `<Greeting name="Asha" />` and `<Greeting name="Dev" loud />`: `<p>Hello Asha</p>` and `<p>HELLO DEV</p>`.', hi: 'Component `Greeting` likho, props `name` aur `loud` (default `false`). `App` `<Greeting name="Asha" />` aur `<Greeting name="Dev" loud />` dikhaye: `<p>Hello Asha</p>` aur `<p>HELLO DEV</p>`.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; } .product { padding: 14px; border-radius: 14px; background: #f5f3ff; } .product b { display: block; } .out { opacity: .5; } .badge { padding: 2px 8px; border-radius: 20px; background: #dc2626; color: white; font-size: 12px; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `function Greeting({ name, loud = false }) {
  const text = \`Hello \${name}\`;
  return <p>{loud ? text.toUpperCase() : text}</p>;
}
export default function App() {
  return (
    <>
      <Greeting name="Asha" />
      <Greeting name="Dev" loud />
    </>
  );
}`, test: 'return jsx({"do":[["see","p"]]},["[\\"Hello Asha\\", \\"HELLO DEV\\"]"]);' } },
    { exercise: { task: { en: 'Show `todos` as `<li>`: finished ones with the class `done`. If the list is empty, show `<p>Nothing to do</p>` instead. The component is called `TodoList` and gets `todos`; `App` shows it with the given list and once with an empty one.', hi: '`todos` ko `<li>` mein dikhao: poore hue class `done` ke saath. Khaali list par `<p>Nothing to do</p>`. Component `TodoList`, prop `todos`; `App` diye list ke saath aur ek baar khaali list ke saath dikhaye.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; } .product { padding: 14px; border-radius: 14px; background: #f5f3ff; } .product b { display: block; } .out { opacity: .5; } .badge { padding: 2px 8px; border-radius: 20px; background: #dc2626; color: white; font-size: 12px; }
}
</style>
`, starter: `const todos = [
  { id: 1, text: 'Milk', done: true },
  { id: 2, text: 'Tea', done: false },
];`, solution: `const todos = [
  { id: 1, text: 'Milk', done: true },
  { id: 2, text: 'Tea', done: false },
];
function TodoList({ todos }) {
  if (todos.length === 0) return <p>Nothing to do</p>;
  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id} className={t.done ? 'done' : ''}>
          {t.text}
        </li>
      ))}
    </ul>
  );
}
export default function App() {
  return (
    <>
      <TodoList todos={todos} />
      <TodoList todos={[]} />
    </>
  );
}`, test: `return jsx({"do":[["x","[see('li'), see('.done'), see('p')]"]],"src":[["/key=/","Each entry of the list needs a key","List ki har entry ko key chahiye"]]},["[[\\"Milk\\", \\"Tea\\"], \\"Milk\\", \\"Nothing to do\\"]"]);` } },
    { exercise: { task: { en: 'Write `Card` with a `title` and anything inside (`children`): `<section><h2>…</h2>…</section>`. `App` shows a card `Tea` with a `<p>` in it and a card `Rice` with a `<button>`.', hi: '`Card` likho, `title` aur andar kuch bhi (`children`): `<section><h2>…</h2>…</section>`. `App` card `Tea` mein `<p>`, card `Rice` mein `<button>` dikhaye.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; } .product { padding: 14px; border-radius: 14px; background: #f5f3ff; } .product b { display: block; } .out { opacity: .5; } .badge { padding: 2px 8px; border-radius: 20px; background: #dc2626; color: white; font-size: 12px; }
}
</style>
`, starter: `export default function App() {
  return <p>Your page</p>;
}`, solution: `function Card({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export default function App() {
  return (
    <>
      <Card title="Tea">
        <p>Hot</p>
      </Card>
      <Card title="Rice">
        <button>Buy</button>
      </Card>
    </>
  );
}`, test: `return jsx({"do":[["x","[see('section h2'), see('section:nth-of-type(1) p'), see('section:nth-of-type(2) button')]"]]},["[[\\"Tea\\", \\"Rice\\"], \\"Hot\\", \\"Buy\\"]"]);` } },
    { quiz: [{ q: { en: 'Why is the index a bad `key` for a list that can be sorted?', hi: 'Sort hone wali list mein index `key` kyun bura?' }, options: [{ en: 'React then mixes up the entries, for example the text in an input stays at the wrong row', hi: 'React entries gadbad karta hai, jaise input ka text galat row mein' }, { en: 'The index is a number', hi: 'Index number hai' }, { en: 'It is slow', hi: 'Slow hai' }], answer: 0, why: { en: 'The key says "this is still the same entry". The index says only "this is the third place".', hi: 'Key kehti hai "ye wahi entry hai". Index sirf "teesri jagah".' } }] },
  ],
};
