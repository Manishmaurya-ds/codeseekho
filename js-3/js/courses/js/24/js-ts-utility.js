export default {
  id: 'js-ts-utility',
  title: { en: 'Make types from types', hi: 'Types se types banao' },
  blocks: [
    { en: `Never write the same shape twice. TypeScript brings tools:

| Type | Gives |
|---|---|
| \`Partial<T>\` | all fields optional (for updates) |
| \`Required<T>\`, \`Readonly<T>\` | all necessary / not changeable |
| \`Pick<T, 'a' \\| 'b'>\` | only these fields |
| \`Omit<T, 'id'>\` | everything except this one (new entries without id) |
| \`Record<K, V>\` | dictionary |
| \`keyof T\` | the names of the fields as a union |
| \`T['price']\` | the type of this field |
| \`typeof value\` | the type of a value that exists |
| \`ReturnType<typeof fn>\`, \`Parameters<typeof fn>\` | what a function gives / takes |
| \`Awaited<Promise<X>>\` | X |
| \`Exclude<A, B>\`, \`Extract<A, B>\`, \`NonNullable<T>\` | work with unions |

**\`as const\`** makes a value as exact as possible: \`const SIZES = ['s', 'm'] as const; type Size = (typeof SIZES)[number];\` → \`'s' | 'm'\`. One source for the list and the type!

**\`satisfies\`** checks a value without making its type less exact.`, hi: `Same shape do baar kabhi mat likho. TypeScript tools deta hai:

| Type | Deta hai |
|---|---|
| \`Partial<T>\` | saare fields optional (updates ke liye) |
| \`Required<T>\`, \`Readonly<T>\` | sab zaroori / badal nahi sakte |
| \`Pick<T, 'a' \\| 'b'>\` | sirf ye fields |
| \`Omit<T, 'id'>\` | iske alawa sab (bina id nayi entries) |
| \`Record<K, V>\` | dictionary |
| \`keyof T\` | fields ke naam union mein |
| \`T['price']\` | is field ka type |
| \`typeof value\` | maujood value ka type |
| \`ReturnType<typeof fn>\`, \`Parameters<typeof fn>\` | function kya deta / leta hai |
| \`Awaited<Promise<X>>\` | X |
| \`Exclude<A, B>\`, \`Extract<A, B>\`, \`NonNullable<T>\` | unions ke saath |

**\`as const\`** value ko sabse exact banata hai: \`const SIZES = ['s', 'm'] as const; type Size = (typeof SIZES)[number];\` → \`'s' | 'm'\`. List aur type ka ek hi source!

**\`satisfies\`** value jaanchta hai bina type ko kam exact kiye.` },
    { title: { en: 'One shape, many types', hi: 'Ek shape, kai types' }, code: `interface User { id: number; name: string; mail: string; admin: boolean }
type NewUser = Omit<User, 'id'>;
type UserChange = Partial<NewUser>;

let next = 1;
const users: User[] = [];
const add = (u: NewUser): User => { const user = { id: next++, ...u }; users.push(user); return user; };
const change = (id: number, c: UserChange) => Object.assign(users.find((u) => u.id === id) ?? {}, c);

add({ name: 'Asha', mail: 'a@b.in', admin: false });
change(1, { admin: true });
console.log(users);

const SIZES = ['s', 'm', 'l'] as const;
type Size = (typeof SIZES)[number];
const isSize = (x: string): x is Size => (SIZES as readonly string[]).includes(x);
console.log(isSize('m'), isSize('xl'));`, lang: 'ts' },
    { exercise: { task: { en: `From \`Post\` make: \`NewPost\` (without \`id\` and \`created\`), \`PostChange\` (all fields of \`NewPost\` optional) and \`PostCard\` (only \`id\` and \`title\`). Use the tools, don't write the fields again.`, hi: '`Post` se banao: `NewPost` (bina `id`, `created`), `PostChange` (`NewPost` ke saare fields optional), `PostCard` (sirf `id`, `title`). Tools use karo, fields phir mat likho.' }, lang: 'ts', types: [['ok', `const a: NewPost = { title: 'x', text: 'y' }; const b: PostChange = {}; const c: PostCard = { id: 1, title: 'x' };`], ['bad', `const a: NewPost = { title: 'x' };`], ['bad', 'const b: PostChange = { id: 5 };'], ['bad', `const c: PostCard = { id: 1, title: 'x', text: 'y' };`]], starter: `interface Post {
  id: number;
  title: string;
  text: string;
  created: string;
}`, solution: `interface Post {
  id: number;
  title: string;
  text: string;
  created: string;
}
type NewPost = Omit<Post, 'id' | 'created'>;
type PostChange = Partial<NewPost>;
type PostCard = Pick<Post, 'id' | 'title'>;`, test: 'return jsx({"do":[],"src":[["/Omit</","Use Omit","Omit use karo"]]},[]);' } },
    { exercise: { task: { en: `\`COLORS\` is an object. Make the type \`ColorName\` from it (\`'red' | 'green'\`), and \`hexOf(name)\` that only takes these names. If a colour is added later, the type must follow by itself.`, hi: `\`COLORS\` ek object hai. Usse type \`ColorName\` banao (\`'red' | 'green'\`), aur \`hexOf(name)\` jo sirf ye naam le. Baad mein rang jude toh type khud badle.` }, lang: 'ts', types: [['ok', `const c: ColorName = 'green';`], ['bad', `hexOf('blue');`]], starter: `const COLORS = { red: '#f00', green: '#0f0' };`, solution: `const COLORS = { red: '#f00', green: '#0f0' };
type ColorName = keyof typeof COLORS;

function hexOf(name: ColorName): string {
  return COLORS[name];
}`, test: `return jsx({"do":[["x","[hexOf('red'), hexOf('green')]"]],"src":[["/keyof\\\\s+typeof\\\\s+COLORS/","Use keyof typeof COLORS","keyof typeof COLORS use karo"]]},["[\\"#f00\\", \\"#0f0\\"]"]);` } },
    { exercise: { task: { en: '`LEVELS` must be the only source: make the type `Level` from the list (`as const`) and the check `isLevel(x: string): x is Level`.', hi: '`LEVELS` hi source rahe: list se type `Level` banao (`as const`) aur jaanch `isLevel(x: string): x is Level`.' }, lang: 'ts', types: [['ok', `const l: Level = 'hard'; const s: string = 'x'; if (isLevel(s)) { const y: Level = s; }`], ['bad', `const l: Level = 'extreme';`]], starter: `const LEVELS = ['easy', 'medium', 'hard'];`, solution: `const LEVELS = ['easy', 'medium', 'hard'] as const;
type Level = (typeof LEVELS)[number];

function isLevel(x: string): x is Level {
  return (LEVELS as readonly string[]).includes(x);
}`, test: `return jsx({"do":[["x","['easy', 'extreme'].map(isLevel)"]]},["[true, false]"]);` } },
    { exercise: { task: { en: `Write the function \`updateIn\`. Generic: a copy of the object in which some fields are changed (\`Partial<T>\`).

- \`updateIn({ a: 1, b: 'x' }, { a: 5 })\` → \`{ a: 5, b: "x" }\`
- \`updateIn({ a: 1 }, {})\` → \`{ a: 1 }\``, hi: `Function \`updateIn\` likho. Generic: object ki copy jisme kuch fields badle (\`Partial<T>\`).

- \`updateIn({ a: 1, b: 'x' }, { a: 5 })\` → \`{ a: 5, b: "x" }\`
- \`updateIn({ a: 1 }, {})\` → \`{ a: 1 }\`` }, lang: 'ts', types: [['ok', `updateIn({ a: 1, b: 'x' }, { b: 'y' });`], ['bad', `updateIn({ a: 1, b: 'x' }, { b: 5 });`], ['bad', 'updateIn({ a: 1 }, { zzz: 5 });']], starter: `function updateIn<T extends object>(obj: T, change: Partial<T>): T {
  
}`, solution: `function updateIn<T extends object>(obj: T, change: Partial<T>): T {
  return { ...obj, ...change };
}`, test: `return jsx({"f":"updateIn","args":["{ a: 1, b: 'x' }, { a: 5 }","{ a: 1 }, {}"]},["{ a: 5, b: \\"x\\" }","{ a: 1 }"]);` } },
    { quiz: [{ q: { en: 'A function for changing a user gets only the fields that change. Which type fits?', hi: 'User badalne wala function sirf badalne wale fields leta hai. Kaunsa type?' }, options: ['`Required<User>`', '`Partial<User>`', '`Readonly<User>`'], answer: 1, why: { en: 'All fields optional, but each with the right type.', hi: 'Saare fields optional, par har ek sahi type ka.' } }] },
  ],
};
