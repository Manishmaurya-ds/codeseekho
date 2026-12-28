export default {
  id: 'js-ts-advanced',
  title: { en: 'For professionals: mapped, conditional, template types', hi: 'Professionals ke liye: mapped, conditional, template types' },
  blocks: [
    { en: `Types are a small language of their own:

- **Mapped**: \`{ [K in keyof T]: … }\` goes through all fields. \`Readonly<T>\` is just \`{ readonly [K in keyof T]: T[K] }\`.
- **Conditional**: \`T extends U ? A : B\`. \`infer X\` catches a part: \`T extends (infer X)[] ? X : never\` is the type of the entries of a list.
- **Template literals**: \`\` \`on\${Capitalize<Name>}\` \`\` makes names of texts.
- **Recursion**: \`type Deep<T> = { readonly [K in keyof T]: Deep<T[K]> }\`
- \`-?\` and \`-readonly\` take the sign away.

You read such types more often than you write them, for example in libraries. The exercises are checked by the compiler only.`, hi: `Types apni khud ki chhoti language hain:

- **Mapped**: \`{ [K in keyof T]: … }\` saare fields se guzarta hai. \`Readonly<T>\` bas \`{ readonly [K in keyof T]: T[K] }\`.
- **Conditional**: \`T extends U ? A : B\`. \`infer X\` ek hissa pakadta hai: \`T extends (infer X)[] ? X : never\` list ki entries ka type.
- **Template literals**: \`\` \`on\${Capitalize<Name>}\` \`\` texts se naam.
- **Recursion**: \`type Deep<T> = { readonly [K in keyof T]: Deep<T[K]> }\`
- \`-?\` aur \`-readonly\` nishaan hataate hain.

Aise types likhne se zyada padhte ho, jaise libraries mein. Exercises sirf compiler jaanchta hai.` },
    { title: { en: 'Safe events from one description', hi: 'Ek description se safe events' }, code: `interface Events { login: { user: string }; logout: undefined; pay: { amount: number } }
type Handler<K extends keyof Events> = (data: Events[K]) => void;

const handlers: { [K in keyof Events]?: Handler<K>[] } = {};
function on<K extends keyof Events>(name: K, fn: Handler<K>) {
  ((handlers[name] ??= []) as Handler<K>[]).push(fn);
}
function emit<K extends keyof Events>(name: K, data: Events[K]) {
  (handlers[name] as Handler<K>[] | undefined)?.forEach((fn) => fn(data));
}
on('pay', ({ amount }) => console.log('paid', amount.toFixed(2)));
emit('pay', { amount: 250 });

type Getters<T> = { [K in keyof T & string as \`get\${Capitalize<K>}\`]: () => T[K] };
const g: Getters<{ name: string; age: number }> = { getName: () => 'Asha', getAge: () => 21 };
console.log(g.getName(), g.getAge());`, lang: 'ts' },
    { exercise: { task: { en: 'Write `ItemOf<T>`: the type of the entries of a list; for everything else `never`.', hi: '`ItemOf<T>` likho: list ki entries ka type; baaki sab ke liye `never`.' }, lang: 'ts', types: [['ok', `const a: ItemOf<string[]> = 'x'; const b: ItemOf<{ id: number }[]> = { id: 1 };`], ['bad', 'const a: ItemOf<string[]> = 5;'], ['bad', 'const a: ItemOf<number> = 5;']], starter: '', solution: 'type ItemOf<T> = T extends (infer X)[] ? X : never;' } },
    { exercise: { task: { en: 'Write your own `MyPartial<T>` and `MyPick<T, K>` (without `Partial` and `Pick`).', hi: 'Apna `MyPartial<T>` aur `MyPick<T, K>` likho (bina `Partial`, `Pick`).' }, lang: 'ts', types: [['ok', `const a: MyPartial<{ x: number; y: string }> = { y: 'a' }; const b: MyPick<{ x: number; y: string }, 'x'> = { x: 1 };`], ['bad', `const a: MyPartial<{ x: number }> = { x: 'a' };`], ['bad', `const b: MyPick<{ x: number; y: string }, 'x'> = { x: 1, y: 'a' };`], ['bad', `type Z = MyPick<{ x: number }, 'zzz'>;`]], starter: '', solution: `type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };`, test: 'return jsx({"do":[],"src":[["!/\\\\b(Partial|Pick)\\\\s*</","Write them yourself","Khud likho"]]},[]);' } },
    { exercise: { task: { en: 'Write `Mutable<T>`: takes `readonly` away from all fields.', hi: '`Mutable<T>` likho: saare fields se `readonly` hataye.' }, lang: 'ts', types: [['ok', 'const a: Mutable<{ readonly x: number }> = { x: 1 }; a.x = 2;'], ['bad', `const a: Mutable<{ readonly x: number }> = { x: 'a' };`]], starter: '', solution: 'type Mutable<T> = { -readonly [K in keyof T]: T[K] };' } },
    { exercise: { task: { en: 'Write `DeepReadonly<T>`: nothing can be changed, also deep inside.', hi: '`DeepReadonly<T>` likho: andar gehraai tak kuch na badle.' }, lang: 'ts', types: [['ok', 'const a: DeepReadonly<{ x: { y: number } }> = { x: { y: 1 } }; const n: number = a.x.y;'], ['bad', 'const a: DeepReadonly<{ x: { y: number } }> = { x: { y: 1 } }; a.x.y = 2;'], ['bad', 'const a: DeepReadonly<{ x: { y: number } }> = { x: { y: 1 } }; a.x = { y: 3 };']], starter: '', solution: `type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};` } },
    { exercise: { task: { en: 'Write `Handlers<T>`: from `{ click: number; close: string }` becomes `{ onClick: (data: number) => void; onClose: (data: string) => void }`.', hi: '`Handlers<T>` likho: `{ click: number; close: string }` se `{ onClick: (data: number) => void; onClose: (data: string) => void }`.' }, lang: 'ts', types: [['ok', 'const h: Handlers<{ click: number; close: string }> = { onClick: (n) => { n.toFixed(); }, onClose: (s) => { s.trim(); } };'], ['bad', 'const h: Handlers<{ click: number }> = { click: () => {} };'], ['bad', 'const h: Handlers<{ click: number }> = { onClick: (n: string) => {} };']], starter: '', solution: `type Handlers<T> = {
  [K in keyof T & string as \`on\${Capitalize<K>}\`]: (data: T[K]) => void;
};` } },
    { exercise: { task: { en: `Write \`RouteParams<P>\`: the names behind \`:\` in a path. \`RouteParams<'/user/:id/post/:n'>\` is \`'id' | 'n'\`.`, hi: `\`RouteParams<P>\` likho: path mein \`:\` ke baad ke naam. \`RouteParams<'/user/:id/post/:n'>\` = \`'id' | 'n'\`.` }, lang: 'ts', types: [['ok', `const a: RouteParams<'/user/:id/post/:n'> = 'id'; const b: RouteParams<'/user/:id/post/:n'> = 'n';`], ['bad', `const a: RouteParams<'/user/:id/post/:n'> = 'user';`], ['bad', `const a: RouteParams<'/about'> = 'about';`]], starter: '', solution: `type RouteParams<P extends string> =
  P extends \`\${string}:\${infer Name}/\${infer Rest}\`
    ? Name | RouteParams<Rest>
    : P extends \`\${string}:\${infer Name}\`
      ? Name
      : never;` } },
  ],
};
