export default {
  id: 'js-ts-unions',
  title: { en: 'Either … or: unions and narrowing', hi: 'Ya ye ya wo: unions aur narrowing' },
  blocks: [
    { en: `\`string | number\` means: one or the other. Before you may use it, you must find out which. TypeScript follows your \`if\`:

\`\`\`
function show(value: string | number): string {
  if (typeof value === 'string') return value.toUpperCase();   // here: string
  return value.toFixed(2);                                      // here: number
}
\`\`\`

- **Literal types**: \`type Size = 's' | 'm' | 'l'\`: only these three texts. Typing mistakes are found at once.
- **Missing values**: \`User | null\`, \`string | undefined\`. TypeScript forces you to think of it. That kills the most common error of all.
- **Discriminated unions**: each form has a field with its name. The best tool for states:

\`\`\`
type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'done'; items: string[] };
\`\`\`

In \`switch (state.status)\` TypeScript knows in each case which fields exist.`, hi: `\`string | number\` matlab: ya ye ya wo. Use se pehle pata karna padega kaunsa. TypeScript tumhare \`if\` ko samajhta hai:

\`\`\`
function show(value: string | number): string {
  if (typeof value === 'string') return value.toUpperCase();   // here: string
  return value.toFixed(2);                                      // here: number
}
\`\`\`

- **Literal types**: \`type Size = 's' | 'm' | 'l'\`: sirf ye teen texts. Typing galti turant pakdi jaati hai.
- **Na hone wali values**: \`User | null\`, \`string | undefined\`. TypeScript sochne par majboor karta hai. Isse sabse aam error khatam.
- **Discriminated unions**: har form mein uska naam wala field. States ke liye sabse achha tool:

\`\`\`
type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'done'; items: string[] };
\`\`\`

\`switch (state.status)\` mein TypeScript har case mein jaanta hai kaunse fields hain.` },
    { title: { en: 'The state of a page', hi: 'Page ka state' }, code: `type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'done'; items: string[] };

function text(state: State): string {
  switch (state.status) {
    case 'loading': return 'Please wait …';
    case 'error': return \`Sorry: \${state.message}\`;
    case 'done': return \`\${state.items.length} hits\`;
  }
}
console.log(text({ status: 'loading' }));
console.log(text({ status: 'error', message: 'no network' }));
console.log(text({ status: 'done', items: ['a', 'b'] }));`, lang: 'ts' },
    { exercise: { task: { en: `Write the function \`lengthOf\`. A text or a list of texts: give its length; for a number the number of its digits.

- \`lengthOf('tea')\` → \`3\`
- \`lengthOf(['a', 'b'])\` → \`2\``, hi: `Function \`lengthOf\` likho. Text ya texts ki list: length; number ho toh digits ki ginti.

- \`lengthOf('tea')\` → \`3\`
- \`lengthOf(['a', 'b'])\` → \`2\`` }, lang: 'ts', types: [['bad', 'lengthOf(true);']], starter: `function lengthOf(x: string | string[] | number): number {
  
}`, solution: `function lengthOf(x: string | string[] | number): number {
  return typeof x === 'number' ? String(x).length : x.length;
}`, test: `return jsx({"f":"lengthOf","args":["'tea'","['a', 'b']","1234"]},["3","2","4"]);` } },
    { exercise: { task: { en: `Write the type \`Direction\` with exactly four texts (\`'up'\`, \`'down'\`, \`'left'\`, \`'right'\`) and \`move(x, y, direction)\`, which gives the new \`[x, y]\` (up: y − 1).`, hi: `Type \`Direction\` theek chaar texts (\`'up'\`, \`'down'\`, \`'left'\`, \`'right'\`) aur \`move(x, y, direction)\`, naya \`[x, y]\` (up: y − 1).` }, lang: 'ts', types: [['ok', `const d: Direction = 'left'; move(0, 0, d);`], ['bad', `move(0, 0, 'Up');`], ['bad', `const d: Direction = 'back';`]], starter: '', solution: `type Direction = 'up' | 'down' | 'left' | 'right';

function move(
  x: number,
  y: number,
  direction: Direction,
): [number, number] {
  switch (direction) {
    case 'up':
      return [x, y - 1];
    case 'down':
      return [x, y + 1];
    case 'left':
      return [x - 1, y];
    case 'right':
      return [x + 1, y];
  }
}`, test: `return jsx({"do":[["x","[move(5, 5, 'up'), move(5, 5, 'down'), move(5, 5, 'left'), move(5, 5, 'right')]"]]},["[[5, 4], [5, 6], [4, 5], [6, 5]]"]);` } },
    { exercise: { task: { en: `Shapes as a discriminated union: \`Shape\` is a circle (\`kind: 'circle'\`, \`r\`), a square (\`kind: 'square'\`, \`side\`) or a rectangle (\`kind: 'rect'\`, \`w\`, \`h\`). \`area(shape)\` gives the area (circle rounded to two digits).`, hi: `Shapes discriminated union mein: \`Shape\` circle (\`kind: 'circle'\`, \`r\`), square (\`kind: 'square'\`, \`side\`) ya rectangle (\`kind: 'rect'\`, \`w\`, \`h\`). \`area(shape)\` area de (circle do digits).` }, lang: 'ts', types: [['ok', `const s: Shape = { kind: 'circle', r: 1 };`], ['bad', `const s: Shape = { kind: 'circle', side: 1 };`], ['bad', `area({ kind: 'triangle', a: 1 });`]], starter: '', solution: `type Shape =
  | { kind: 'circle'; r: number }
  | { kind: 'square'; side: number }
  | { kind: 'rect'; w: number; h: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.round(Math.PI * shape.r ** 2 * 100) / 100;
    case 'square':
      return shape.side ** 2;
    case 'rect':
      return shape.w * shape.h;
  }
}`, test: `return jsx({"do":[["x","[area({ kind: 'circle', r: 2 }), area({ kind: 'square', side: 3 }), area({ kind: 'rect', w: 2, h: 5 })]"]]},["[12.57, 9, 10]"]);` } },
    { exercise: { task: { en: `Write the function \`firstUpper\`. The text may be \`null\` or \`undefined\`: then give \`''\`. Otherwise the first sign in big.

- \`firstUpper('tea')\` → \`"Tea"\`
- \`firstUpper(null)\` → \`""\``, hi: `Function \`firstUpper\` likho. Text \`null\` ya \`undefined\` ho sakta hai: tab \`''\`. Warna pehla akshar bada.

- \`firstUpper('tea')\` → \`"Tea"\`
- \`firstUpper(null)\` → \`""\`` }, lang: 'ts', types: [['ok', 'firstUpper(null); firstUpper(undefined);']], starter: `function firstUpper(text: string | null | undefined): string {
  
}`, solution: `function firstUpper(text: string | null | undefined): string {
  return text ? text[0].toUpperCase() + text.slice(1) : '';
}`, test: `return jsx({"f":"firstUpper","args":["'tea'","null","undefined","''"]},["\\"Tea\\"","\\"\\"","\\"\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Here TypeScript complains, because \`find\` may find nothing. Repair the function so that it gives \`'unknown'\` then, without \`!\` and without \`any\`.`, hi: `Yahan TypeScript shikayat karta hai, kyunki \`find\` ko kuch na mile. Function theek karo ki tab \`'unknown'\` de, bina \`!\` aur bina \`any\`.` }, lang: 'ts', types: [['ok', 'const n: string = nameOf([], 1);']], starter: `type User = { id: number; name: string };

function nameOf(users: User[], id: number): string {
  return users.find((u) => u.id === id).name;
}`, solution: `type User = { id: number; name: string };

function nameOf(users: User[], id: number): string {
  return users.find((u) => u.id === id)?.name ?? 'unknown';
}`, test: `return jsx({"do":[["x","[nameOf([{ id: 1, name: 'A' }], 1), nameOf([], 5)]"]],"src":[["!/\\\\bany\\\\b|\\\\)!|as\\\\s/","Solve it without any, ! and as","any, ! aur as ke bina karo"]]},["[\\"A\\", \\"unknown\\"]"]);` } },
    { quiz: [{ q: { en: `\`type Size = 's' | 'm'\`. Someone writes \`const x: Size = 'S'\`.`, hi: `\`type Size = 's' | 'm'\`. Koi likhta hai \`const x: Size = 'S'\`.` }, options: [{ en: `An error: \`'S'\` is not one of the two`, hi: `Error: \`'S'\` do mein se nahi` }, { en: 'Allowed, it is a text', hi: 'Chalega, text hai' }, { en: `It becomes \`'s'\``, hi: `\`'s'\` ban jaata hai` }], answer: 0, why: { en: 'Literal types find typing mistakes.', hi: 'Literal types typing galtiyan pakadte hain.' } }] },
  ],
};
