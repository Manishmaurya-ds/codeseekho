export default {
  id: 'js-ts-guards',
  title: { en: 'unknown, any, never and your own guards', hi: 'unknown, any, never aur apne guards' },
  blocks: [
    { en: `- \`any\` switches TypeScript off. Everything is allowed, nothing is checked. Avoid it.
- \`unknown\` is the honest one: "I don't know what it is". You must check before using it. The right type for everything from outside: \`JSON.parse\`, network, \`catch (e)\`.
- \`never\`: this can't happen. With it, TypeScript reminds you of a forgotten case:

\`\`\`
default: {
  const forgotten: never = shape;   // error if a case is missing
  return forgotten;
}
\`\`\`

- **Type guard**: a function with the result \`x is User\`. After \`if (isUser(x))\` TypeScript believes you.
- \`asserts x is User\`: throws, or it is right afterwards.
- \`value as User\` only **claims** something. It checks nothing. \`value!\` claims "is not null". Both can lie.

The network doesn't know your types. That is why professionals check data at the border, by hand or with a library such as **Zod**: \`const User = z.object({ name: z.string() }); type User = z.infer<typeof User>\`.`, hi: `- \`any\` TypeScript band kar deta hai. Sab chalega, kuch nahi jaancha jaata. Bacho.
- \`unknown\` imaandaar: "pata nahi kya hai". Use se pehle jaanchna padega. Bahar se aane wali har cheez ka sahi type: \`JSON.parse\`, network, \`catch (e)\`.
- \`never\`: ho hi nahi sakta. Isse TypeScript bhoola case yaad dilata hai:

\`\`\`
default: {
  const forgotten: never = shape;   // error if a case is missing
  return forgotten;
}
\`\`\`

- **Type guard**: result \`x is User\` wala function. \`if (isUser(x))\` ke baad TypeScript maanta hai.
- \`asserts x is User\`: throw karta hai, ya uske baad sahi.
- \`value as User\` sirf **daava** hai. Kuch nahi jaanchta. \`value!\` daava "null nahi". Dono jhooth bol sakte hain.

Network tumhare types nahi jaanta. Isliye professionals border par data jaanchte hain, haath se ya **Zod** jaisi library se: \`const User = z.object({ name: z.string() }); type User = z.infer<typeof User>\`.` },
    { title: { en: 'Data from outside', hi: 'Bahar ka data' }, code: `interface User { name: string; age: number }

function isUser(x: unknown): x is User {
  return typeof x === 'object' && x !== null
    && 'name' in x && typeof x.name === 'string'
    && 'age' in x && typeof x.age === 'number';
}
for (const text of ['{"name":"Asha","age":21}', '{"name":"Dev"}', '5']) {
  const data: unknown = JSON.parse(text);
  console.log(isUser(data) ? \`\${data.name} is \${data.age}\` : 'this is no user');
}
try {
  throw new RangeError('too much');
} catch (e: unknown) {
  console.log(e instanceof Error ? e.message : String(e));
}`, lang: 'ts' },
    { exercise: { task: { en: 'Write `isStringList(x: unknown): x is string[]`.', hi: '`isStringList(x: unknown): x is string[]` likho.' }, lang: 'ts', types: [['ok', 'const x: unknown = 5; if (isStringList(x)) { const n: number = x.length; x[0].toUpperCase(); }'], ['bad', 'const x: unknown = 5; x.length;']], starter: '', solution: `function isStringList(x: unknown): x is string[] {
  return Array.isArray(x) && x.every((y) => typeof y === 'string');
}`, test: `return jsx({"do":[["x","[['a', 'b'], [], ['a', 1], 'ab', null].map((x) => isStringList(x))"]],"src":[["!/\\\\bany\\\\b/","Solve it without any","any ke bina karo"]]},["[true, true, false, false, false]"]);` } },
    { exercise: { task: { en: `Write \`errorMessage(e: unknown): string\`: for an \`Error\` its message, for a text the text itself, for objects with a text \`message\` that one, otherwise \`'Unknown error'\`.`, hi: `\`errorMessage(e: unknown): string\` likho: \`Error\` ka message, text ho toh text, text \`message\` wala object ho toh wo, warna \`'Unknown error'\`.` }, lang: 'ts', starter: '', solution: `function errorMessage(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (typeof e === 'string') return e;
  if (
    typeof e === 'object' &&
    e !== null &&
    'message' in e &&
    typeof e.message === 'string'
  ) {
    return e.message;
  }
  return 'Unknown error';
}`, test: `return jsx({"do":[["x","[errorMessage(new Error('a')), errorMessage('b'), errorMessage({ message: 'c' }), errorMessage({ message: 5 }), errorMessage(null), errorMessage(7)]"]],"src":[["!/\\\\bany\\\\b/","Solve it without any","any ke bina karo"]]},["[\\"a\\", \\"b\\", \\"c\\", \\"Unknown error\\", \\"Unknown error\\", \\"Unknown error\\"]"]);` } },
    { exercise: { task: { en: `\`price(size)\` forgets a case, but nobody notices it. Add the missing case \`'xl'\` (400) and a \`default\` with \`never\`, so that TypeScript complains the next time.`, hi: `\`price(size)\` ek case bhool gaya, kisi ko pata nahi. Case \`'xl'\` (400) jodo aur \`never\` wala \`default\`, taaki agli baar TypeScript bole.` }, lang: 'ts', types: [['ok', `const n: number = price('xl');`]], starter: `type Size = 's' | 'm' | 'xl';

function price(size: Size) {
  switch (size) {
    case 's':
      return 100;
    case 'm':
      return 200;
  }
}`, solution: `type Size = 's' | 'm' | 'xl';

function price(size: Size): number {
  switch (size) {
    case 's':
      return 100;
    case 'm':
      return 200;
    case 'xl':
      return 400;
    default: {
      const forgotten: never = size;
      return forgotten;
    }
  }
}`, test: `return jsx({"do":[["x","['s', 'm', 'xl'].map(price)"]],"src":[["/:\\\\s*never\\\\b/","Add a default with the type never","never type wala default jodo"]]},["[100, 200, 400]"]);` } },
    { quiz: [{ q: { en: 'What does `data as User` do at run time?', hi: '`data as User` chalte waqt kya karta hai?' }, options: [{ en: 'It checks the data', hi: 'Data jaanchta hai' }, { en: 'It converts the data', hi: 'Data badalta hai' }, { en: 'Nothing at all', hi: 'Kuch bhi nahi' }], answer: 2, why: { en: 'It is only a promise to the compiler. If it is wrong, the program breaks later.', hi: 'Sirf compiler se vaada. Galat ho toh program baad mein tootta hai.' } }] },
  ],
};
