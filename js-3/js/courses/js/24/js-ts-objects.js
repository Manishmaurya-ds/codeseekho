export default {
  id: 'js-ts-objects',
  title: { en: 'Objects: type and interface', hi: 'Objects: type aur interface' },
  blocks: [
    { en: `\`\`\`
interface Student {
  id: number;
  name: string;
  city?: string;            // may be missing
  readonly joined: string;  // must not be changed
}
type Point = { x: number; y: number };
\`\`\`

Both describe the shape of an object. Rule of thumb: \`interface\` for objects and classes (\`extends\`), \`type\` for everything, also unions (\`type Size = 's' | 'm'\`).

- Lists: \`Student[]\`, a fixed form (tuple): \`[string, number]\`
- Dictionaries: \`Record<string, number>\` or \`{ [name: string]: number }\`
- Functions: \`(a: number) => string\`

TypeScript compares the **shape**, not the name: whoever has \`x\` and \`y\` is a \`Point\`.`, hi: `\`\`\`
interface Student {
  id: number;
  name: string;
  city?: string;            // may be missing
  readonly joined: string;  // must not be changed
}
type Point = { x: number; y: number };
\`\`\`

Dono object ka shape batate hain. Rule: \`interface\` objects aur classes ke liye (\`extends\`), \`type\` sab ke liye, unions bhi (\`type Size = 's' | 'm'\`).

- Lists: \`Student[]\`, fixed form (tuple): \`[string, number]\`
- Dictionaries: \`Record<string, number>\` ya \`{ [name: string]: number }\`
- Functions: \`(a: number) => string\`

TypeScript **shape** milata hai, naam nahi: jiske paas \`x\` aur \`y\` wo \`Point\`.` },
    { title: { en: 'A list of students', hi: 'Students ki list' }, code: `interface Student {
  id: number;
  name: string;
  marks: number[];
  city?: string;
}
const students: Student[] = [
  { id: 1, name: 'Asha', marks: [80, 90], city: 'Pune' },
  { id: 2, name: 'Dev', marks: [70] },
];
const best = (s: Student): number => Math.max(...s.marks);

for (const s of students) console.log(s.name, best(s), s.city?.toUpperCase() ?? 'no city');

const stock: Record<string, number> = { pen: 5, mug: 0 };
stock.lamp = 3;
console.log(Object.keys(stock).length);`, lang: 'ts' },
    { exercise: { task: { en: 'Write the interface `Product`: `name` text, `price` number, `tags` list of texts, `note` optional text.', hi: 'Interface `Product` likho: `name` text, `price` number, `tags` texts ki list, `note` optional text.' }, lang: 'ts', types: [['ok', `const a: Product = { name: 'Pen', price: 10, tags: [] };`], ['ok', `const a: Product = { name: 'Pen', price: 10, tags: ['x'], note: 'blue' };`], ['bad', `const a: Product = { name: 'Pen', price: 10 };`], ['bad', `const a: Product = { name: 'Pen', price: '10', tags: [] };`], ['bad', `const a: Product = { name: 'Pen', price: 10, tags: [], colour: 'red' };`]], starter: '', solution: `interface Product {
  name: string;
  price: number;
  tags: string[];
  note?: string;
}` } },
    { exercise: { task: { en: 'Write the type `Cart` as a list of `{ item: string; count: number; price: number }`, and the function `cartTotal(cart)` with types.', hi: 'Type `Cart` likho: `{ item: string; count: number; price: number }` ki list, aur types ke saath function `cartTotal(cart)`.' }, lang: 'ts', types: [['ok', `const c: Cart = [{ item: 'a', count: 1, price: 2 }]; const n: number = cartTotal(c);`], ['bad', `cartTotal([{ item: 'a', count: '1', price: 2 }]);`], ['bad', `cartTotal({ item: 'a', count: 1, price: 2 });`]], starter: '', solution: `type Line = { item: string; count: number; price: number };
type Cart = Line[];

function cartTotal(cart: Cart): number {
  return cart.reduce((sum, { count, price }) => sum + count * price, 0);
}`, test: `return jsx({"do":[["x","cartTotal([{ item: 'Pen', count: 3, price: 10 }, { item: 'Mug', count: 1, price: 240 }])"],["x","cartTotal([])"]]},["270","0"]);` } },
    { exercise: { task: { en: '`Employee` is everything that `Person` (`name`, `age`) has, plus `job` and `readonly id: number`. Use `extends`.', hi: '`Employee` mein `Person` (`name`, `age`) ka sab, plus `job` aur `readonly id: number`. `extends` use karo.' }, lang: 'ts', types: [['ok', `const e: Employee = { id: 1, name: 'A', age: 30, job: 'Cook' }; const p: Person = e; e.job = 'Chef';`], ['bad', `const e: Employee = { id: 1, name: 'A', age: 30, job: 'Cook' }; e.id = 2;`], ['bad', `const e: Employee = { id: 1, job: 'Cook' };`]], starter: '', solution: `interface Person {
  name: string;
  age: number;
}
interface Employee extends Person {
  job: string;
  readonly id: number;
}`, test: 'return jsx({"do":[],"src":[["/interface\\\\s+Employee\\\\s+extends\\\\s+Person/","Use interface Employee extends Person","interface Employee extends Person use karo"]]},[]);' } },
    { exercise: { task: { en: `Write the function \`minMaxTuple\`. The smallest and the biggest number as the tuple \`[number, number]\`.

- \`minMaxTuple([3, 1, 2])\` → \`[1, 3]\`
- \`minMaxTuple([5])\` → \`[5, 5]\``, hi: `Function \`minMaxTuple\` likho. Sabse chhota aur sabse bada number, tuple \`[number, number]\`.

- \`minMaxTuple([3, 1, 2])\` → \`[1, 3]\`
- \`minMaxTuple([5])\` → \`[5, 5]\`` }, lang: 'ts', types: [['ok', 'const [a, b] = minMaxTuple([1]); const c: number = a + b;'], ['bad', 'const three = minMaxTuple([1])[2];']], starter: `function minMaxTuple(list: number[]): [number, number] {
  
}`, solution: `function minMaxTuple(list: number[]): [number, number] {
  return [Math.min(...list), Math.max(...list)];
}`, test: 'return jsx({"f":"minMaxTuple","args":["[3, 1, 2]","[5]"]},["[1, 3]","[5, 5]"]);' } },
    { quiz: [{ q: { en: '`interface A { x: number }` and an object `{ x: 1, y: 2 }` in a variable `p`. Is `const a: A = p` allowed?', hi: '`interface A { x: number }` aur variable `p` mein `{ x: 1, y: 2 }`. `const a: A = p` chalega?' }, options: [{ en: 'Yes: it has everything A needs', hi: 'Haan: A ko jo chahiye sab hai' }, { en: 'No: `y` is too much', hi: 'Nahi: `y` zyada hai' }, { en: 'Only with `as`', hi: 'Sirf `as` ke saath' }], answer: 0, why: { en: 'Too many properties are only refused if you write the object directly in this place.', hi: 'Zyada properties tabhi mana hain jab object seedha wahin likho.' } }] },
  ],
};
