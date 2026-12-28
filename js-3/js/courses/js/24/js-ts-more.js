export default {
  id: 'js-ts-more',
  title: { en: 'Practice 2: types for real data', hi: 'Practice 2: asli data ke types' },
  blocks: [
    { en: 'Types are a description of your data that the computer checks. Write the type first, then the function: often the function then writes itself.', hi: 'Types tumhare data ka description hain jise computer check karta hai. Pehle type likho, phir function: aksar function phir khud ban jaata hai.' },
    { exercise: { task: { en: `Write the function \`tsFullName\`. \`first\` and \`last\` are texts, \`middle\` is optional: join what is there with spaces.

- \`tsFullName('Mia', 'Rao')\` → \`"Mia Rao"\`
- \`tsFullName('Mia', 'Rao', 'K.')\` → \`"Mia K. Rao"\``, hi: `Function \`tsFullName\` likho. \`first\`, \`last\` texts, \`middle\` optional: jo ho use spaces se jodo.

- \`tsFullName('Mia', 'Rao')\` → \`"Mia Rao"\`
- \`tsFullName('Mia', 'Rao', 'K.')\` → \`"Mia K. Rao"\`` }, lang: 'ts', types: [['bad', `tsFullName('Mia');`]], starter: `function tsFullName(first: string, last: string, middle?: string): string {
  
}`, solution: `function tsFullName(first: string, last: string, middle?: string): string {
  return [first, middle, last].filter(Boolean).join(' ');
}`, test: `return jsx({"f":"tsFullName","args":["'Mia', 'Rao'","'Mia', 'Rao', 'K.'"]},["\\"Mia Rao\\"","\\"Mia K. Rao\\""]);` } },
    { exercise: { task: { en: `Write the function \`tsAverage\`. A list of numbers, result \`number\` or \`null\` for an empty list (not \`NaN\`).

- \`tsAverage([1, 2, 6])\` → \`3\`
- \`tsAverage([])\` → \`null\``, hi: `Function \`tsAverage\` likho. Numbers ki list, result \`number\` ya khaali list par \`null\` (\`NaN\` nahi).

- \`tsAverage([1, 2, 6])\` → \`3\`
- \`tsAverage([])\` → \`null\`` }, lang: 'ts', types: [['bad', 'tsAverage([1]).toFixed(1);'], ['ok', 'tsAverage([1])?.toFixed(1);']], starter: `function tsAverage(list: number[]): number | null {
  
}`, solution: `function tsAverage(list: number[]): number | null {
  return list.length ? list.reduce((a, b) => a + b, 0) / list.length : null;
}`, test: 'return jsx({"f":"tsAverage","args":["[1, 2, 6]","[]"]},["3","null"]);' } },
    { exercise: { task: { en: `Write the function \`tsCountBy\`. Generic: how many elements belong to each key that \`key\` gives: \`Record<string, number>\`.

- \`tsCountBy(['tea', 'cup', 'toy'], (w) => w[0])\` → \`{ t: 2, c: 1 }\`
- \`tsCountBy([], () => '')\` → \`{}\``, hi: `Function \`tsCountBy\` likho. Generic: \`key\` jo key de us har ek ke kitne elements: \`Record<string, number>\`.

- \`tsCountBy(['tea', 'cup', 'toy'], (w) => w[0])\` → \`{ t: 2, c: 1 }\`
- \`tsCountBy([], () => '')\` → \`{}\`` }, lang: 'ts', types: [['bad', 'tsCountBy([1], (x) => x);']], starter: `function tsCountBy<T>(
  list: T[],
  key: (item: T) => string,
): Record<string, number> {
  
}`, solution: `function tsCountBy<T>(
  list: T[],
  key: (item: T) => string,
): Record<string, number> {
  const out: Record<string, number> = {};
  for (const x of list) out[key(x)] = (out[key(x)] ?? 0) + 1;
  return out;
}`, test: `return jsx({"f":"tsCountBy","args":["['tea', 'cup', 'toy'], (w) => w[0]","[], () => ''"]},[["{ t: 2, c: 1 }","{ c: 1, t: 2 }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`tsFirstOf\`. Generic: the first element that passes the test, or the substitute of the same type (so never \`undefined\`).

- \`tsFirstOf([1, 5, 9], (x) => x > 4, 0)\` → \`5\`
- \`tsFirstOf([], () => true, 'none')\` → \`"none"\``, hi: `Function \`tsFirstOf\` likho. Generic: test pass karne wala pehla element, ya usi type ka substitute (kabhi \`undefined\` nahi).

- \`tsFirstOf([1, 5, 9], (x) => x > 4, 0)\` → \`5\`
- \`tsFirstOf([], () => true, 'none')\` → \`"none"\`` }, lang: 'ts', types: [['ok', 'const n: number = tsFirstOf([1], (x) => x > 0, 0);'], ['bad', `tsFirstOf([1], (x) => x > 0, 'none');`]], starter: `function tsFirstOf<T>(
  list: T[],
  test: (x: T) => boolean,
  substitute: T,
): T {
  
}`, solution: `function tsFirstOf<T>(
  list: T[],
  test: (x: T) => boolean,
  substitute: T,
): T {
  return list.find(test) ?? substitute;
}`, test: `return jsx({"f":"tsFirstOf","args":["[1, 5, 9], (x) => x > 4, 0","[], () => true, 'none'"]},["5","\\"none\\""]);` } },
    { exercise: { task: { en: `Write the function \`tsSwap\`. Generic: swap keys and values of an object whose values are texts: \`Record<string, string>\`.

- \`tsSwap({ a: 'x', b: 'y' })\` → \`{ x: "a", y: "b" }\`
- \`tsSwap({})\` → \`{}\``, hi: `Function \`tsSwap\` likho. Generic: texts value wale object ki keys aur values badlo: \`Record<string, string>\`.

- \`tsSwap({ a: 'x', b: 'y' })\` → \`{ x: "a", y: "b" }\`
- \`tsSwap({})\` → \`{}\`` }, lang: 'ts', types: [['bad', 'tsSwap({ a: 1 });']], starter: `function tsSwap(o: Record<string, string>): Record<string, string> {
  
}`, solution: `function tsSwap(o: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
}`, test: `return jsx({"f":"tsSwap","args":["{ a: 'x', b: 'y' }","{}"]},["{ x: \\"a\\", y: \\"b\\" }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`tsRange\`. A tuple as input: \`[from, to]\` (both numbers), and an optional step (1).

- \`tsRange([1, 4])\` → \`[1, 2, 3, 4]\`
- \`tsRange([0, 10], 5)\` → \`[0, 5, 10]\``, hi: `Function \`tsRange\` likho. Input tuple: \`[from, to]\` (dono numbers), optional step (1).

- \`tsRange([1, 4])\` → \`[1, 2, 3, 4]\`
- \`tsRange([0, 10], 5)\` → \`[0, 5, 10]\`` }, lang: 'ts', types: [['bad', 'tsRange([1, 2, 3]);']], starter: `function tsRange([from, to]: [number, number], step: number = 1): number[] {
  
}`, solution: `function tsRange([from, to]: [number, number], step: number = 1): number[] {
  const out: number[] = [];
  for (let i = from; i <= to; i += step) out.push(i);
  return out;
}`, test: 'return jsx({"f":"tsRange","args":["[1, 4]","[0, 10], 5"]},["[1, 2, 3, 4]","[0, 5, 10]"]);' } },
    { exercise: { task: { en: `The type \`Result<T>\`: either \`{ ok: true; value: T }\` or \`{ ok: false; error: string }\`. Write it and \`toNumber(text: string): Result<number>\` (\`'abc'\` → error \`'no number'\`).`, hi: `Type \`Result<T>\`: ya \`{ ok: true; value: T }\` ya \`{ ok: false; error: string }\`. Likho, aur \`toNumber(text: string): Result<number>\` (\`'abc'\` → error \`'no number'\`).` }, lang: 'ts', types: [['ok', `const r = toNumber('1'); if (r.ok) r.value.toFixed(); else r.error.length;`], ['bad', `toNumber('1').value;`]], starter: '', solution: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };
function toNumber(text: string): Result<number> {
  const n = Number(text);
  return text.trim() === '' || Number.isNaN(n)
    ? { ok: false, error: 'no number' }
    : { ok: true, value: n };
}`, test: `return jsx({"do":[["x","[toNumber('42'), toNumber('abc'), toNumber(' ')]"]]},[["[{ ok: true, value: 42 }, { ok: false, error: \\"no number\\" }, { ok: false, error: \\"no number\\" }]","[{ ok: true, value: 42 }, { error: \\"no number\\", ok: false }, { error: \\"no number\\", ok: false }]"]]);` } },
    { exercise: { task: { en: `Orders: \`Order\` has \`id: number\`, \`status\` (\`'open'|'paid'|'sent'\`) and \`items: Item[]\` (\`Item\`: \`name\`, \`price\`, optional \`count\`). Write both types and \`openTotal(orders)\`: the sum of all open orders (\`count\` missing: 1).`, hi: `Orders: \`Order\`: \`id: number\`, \`status\` (\`'open'|'paid'|'sent'\`), \`items: Item[]\` (\`Item\`: \`name\`, \`price\`, optional \`count\`). Dono types aur \`openTotal(orders)\`: saare open orders ka jod (\`count\` na ho: 1).` }, lang: 'ts', types: [['bad', `openTotal([{ id: 1, status: 'lost', items: [] }]);`], ['bad', `openTotal([{ id: '1', status: 'open', items: [] }]);`]], starter: '', solution: `type Item = { name: string; price: number; count?: number };
type Order = {
  id: number;
  status: 'open' | 'paid' | 'sent';
  items: Item[];
};
function openTotal(orders: Order[]): number {
  return orders
    .filter((o) => o.status === 'open')
    .flatMap((o) => o.items)
    .reduce((sum, { price, count = 1 }) => sum + price * count, 0);
}`, test: `return jsx({"do":[["x","openTotal([{ id: 1, status: 'open', items: [{ name: 'a', price: 10, count: 3 }, { name: 'b', price: 5 }] }, { id: 2, status: 'paid', items: [{ name: 'c', price: 99 }] }])"]]},["35"]);` } },
    { exercise: { task: { en: '`EventMap`: `{ login: { name: string }; logout: undefined }`. Write `on<K extends keyof EventMap>(type: K, f: (data: EventMap[K]) => void)` and `emit(type, data)` with fitting types.', hi: '`EventMap`: `{ login: { name: string }; logout: undefined }`. `on<K extends keyof EventMap>(type: K, f: (data: EventMap[K]) => void)` aur `emit(type, data)` sahi types ke saath.' }, lang: 'ts', types: [['ok', `on('login', (d) => d.name.length);`], ['bad', `emit('login', { name: 5 });`], ['bad', `on('click', () => {});`]], starter: '', solution: `type EventMap = { login: { name: string }; logout: undefined };
const listeners: {
  [K in keyof EventMap]: ((data: EventMap[K]) => void)[];
} = { login: [], logout: [] };
function on<K extends keyof EventMap>(
  type: K,
  f: (data: EventMap[K]) => void,
): void {
  listeners[type].push(f);
}
function emit<K extends keyof EventMap>(type: K, data: EventMap[K]): void {
  for (const f of listeners[type]) f(data);
}`, test: `return jsx({"do":[["x","(() => { const log = []; on('login', (d) => log.push(d.name)); on('logout', (d) => log.push(String(d))); emit('login', { name: 'Mia' }); emit('logout', undefined); return log; })()"]]},["[\\"Mia\\", \\"undefined\\"]"]);` } },
    { exercise: { task: { en: `\`Path<T>\`: all keys of an object, for nested objects also with a dot: \`Path<{ a: { b: number }; c: string }>\` is \`'a'|'a.b'|'c'\`. Then \`read(object, path)\` that gives the value.`, hi: `\`Path<T>\`: object ki saari keys, nested ke liye dot ke saath: \`Path<{ a: { b: number }; c: string }>\` = \`'a'|'a.b'|'c'\`. Phir \`read(object, path)\` value de.` }, lang: 'ts', types: [['ok', `read({ a: { b: 5 } }, 'a.b');`], ['bad', `read({ a: { b: 5 } }, 'a.x');`]], starter: '', solution: `type Path<T> = {
  [K in keyof T & string]: T[K] extends object
    ? K | \`\${K}.\${Path<T[K]>}\`
    : K;
}[keyof T & string];
function read<T extends object>(object: T, path: Path<T>): unknown {
  return path.split('.').reduce<any>((value, key) => value?.[key], object);
}`, test: `return jsx({"do":[["x","[read({ a: { b: 5 }, c: 'x' }, 'a.b'), read({ a: { b: 5 }, c: 'x' }, 'c')]"]]},["[5, \\"x\\"]"]);` } },
    { exercise: { task: { en: `Branded types: a \`UserId\` and an \`OrderId\` are both numbers and must not be mixed up. \`type UserId = number & { readonly kind: 'user' }\`. Write both, \`userId(n)\`, \`orderId(n)\` and \`findUser(id: UserId): string\` (\`'user 7'\`).`, hi: `Branded types: \`UserId\` aur \`OrderId\` dono numbers, par mix nahi hone chahiye. \`type UserId = number & { readonly kind: 'user' }\`. Dono, \`userId(n)\`, \`orderId(n)\`, aur \`findUser(id: UserId): string\` (\`'user 7'\`).` }, lang: 'ts', types: [['bad', 'findUser(orderId(7));'], ['bad', 'findUser(7);']], starter: '', solution: `type UserId = number & { readonly kind: 'user' };
type OrderId = number & { readonly kind: 'order' };
const userId = (n: number): UserId => n as UserId;
const orderId = (n: number): OrderId => n as OrderId;
const findUser = (id: UserId): string => \`user \${id}\`;`, test: 'return jsx({"do":[["x","findUser(userId(7))"]]},["\\"user 7\\""]);' } },
  ],
};
