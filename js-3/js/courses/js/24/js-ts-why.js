export default {
  id: 'js-ts-why',
  title: { en: 'What TypeScript is and why companies use it', hi: 'TypeScript kya hai, companies kyun use karti hain' },
  blocks: [
    { en: `TypeScript is JavaScript plus **types**. You say (or the computer finds out) what kind of value belongs where, and mistakes are shown **while you write**, not at night when a customer clicks.

\`\`\`
function price(net: number, percent: number): number {
  return net * (1 + percent / 100);
}
price('100', 18);   // error: a text is no number
\`\`\`

- Every JavaScript program is also a TypeScript program. You learn only something new, nothing else changes.
- The types are removed before running. In the browser plain JavaScript arrives.
- Files end in \`.ts\` (with React \`.tsx\`). Checking: \`npx tsc --noEmit\`. New projects (Vite, Next.js) bring it along, Node runs \`.ts\` files directly.
- The editor knows everything: suggestions, renaming everywhere, "where is this used?"

**In this section the real TypeScript compiler checks your code.** The first time it has to be loaded (about 2 MB). Red lines such as \`Line 4: Type 'string' is not assignable to type 'number'.\` come from it.`, hi: `TypeScript = JavaScript + **types**. Tum batate ho (ya computer khud samajhta hai) kis jagah kis tarah ki value, aur galtiyan **likhte waqt** dikhti hain, raat ko customer ke click par nahi.

\`\`\`
function price(net: number, percent: number): number {
  return net * (1 + percent / 100);
}
price('100', 18);   // error: a text is no number
\`\`\`

- Har JavaScript program TypeScript bhi hai. Sirf kuch naya seekhna hai.
- Chalne se pehle types hat jaate hain. Browser mein plain JavaScript pahunchta hai.
- Files \`.ts\` (React ke saath \`.tsx\`). Jaanch: \`npx tsc --noEmit\`. Naye projects (Vite, Next.js) mein saath aata hai, Node \`.ts\` seedha chalata hai.
- Editor sab jaanta hai: suggestions, har jagah rename, "ye kahan use hota hai?"

**Is section mein asli TypeScript compiler tumhara code jaanchta hai.** Pehli baar load hota hai (lagbhag 2 MB). Laal lines jaise \`Line 4: Type 'string' is not assignable to type 'number'.\` wahi deta hai.` },
    { title: { en: 'Your first types', hi: 'Pehle types' }, code: `const city: string = 'Pune';
let visitors: number = 120;
const open: boolean = true;
const marks: number[] = [88, 74, 95];

visitors = visitors + 1;
console.log(city.toUpperCase(), visitors, open, marks.length);

// Without a type TypeScript finds it out by itself: this is a number.
const total = marks.reduce((a, b) => a + b, 0);
console.log(total);`, lang: 'ts' },
    { title: { en: 'TypeScript finds a mistake', hi: 'TypeScript galti pakadta hai' }, code: `// error on purpose: read the red line. The program still runs.
let age: number = 20;
age = 'twenty';
console.log(age);`, lang: 'ts' },
    { exercise: { task: { en: 'Give the three variables their types (written out): `title` a text, `pages` a number, `tags` a list of texts.', hi: 'Teeno variables ko types do (likhkar): `title` text, `pages` number, `tags` texts ki list.' }, lang: 'ts', types: [['ok', `title = 'x'; pages = 1; tags = [];`], ['bad', 'title = 5;'], ['bad', 'tags = [1];']], starter: `let title = 'Tea';
let pages = 120;
let tags = ['food'];`, solution: `let title: string = 'Tea';
let pages: number = 120;
let tags: string[] = ['food'];`, test: 'return jsx({"do":[],"src":[["/title:\\\\s*string/","Write the type behind the name: title: string","Type naam ke peeche: title: string"],["/pages:\\\\s*number/","Write the type of pages","pages ka type likho"],["/tags:\\\\s*(string\\\\[\\\\]|Array<string>)/","Write the type of tags","tags ka type likho"]]},[]);' } },
    { exercise: { task: { en: `Write the function \`addTax\`. \`net\` and \`percent\` are numbers, the result is a number, rounded to two digits.

- \`addTax(100, 18)\` → \`118\`
- \`addTax(49.99, 5)\` → \`52.49\``, hi: `Function \`addTax\` likho. \`net\` aur \`percent\` numbers, result number, do digits tak.

- \`addTax(100, 18)\` → \`118\`
- \`addTax(49.99, 5)\` → \`52.49\`` }, lang: 'ts', types: [['bad', `addTax('100', 18);`], ['bad', 'const x: string = addTax(1, 2);']], starter: `function addTax(net: number, percent: number): number {
  
}`, solution: `function addTax(net: number, percent: number): number {
  return Math.round(net * (100 + percent)) / 100;
}`, test: 'return jsx({"f":"addTax","args":["100, 18","49.99, 5"]},["118","52.49"]);' } },
    { exercise: { task: { en: `Write the function \`greet3\`. \`name\` is a text, \`loud\` is optional (\`loud?: boolean\`). \`Hello Asha\` or \`HELLO ASHA\`.

- \`greet3('Asha')\` → \`"Hello Asha"\`
- \`greet3('Asha', true)\` → \`"HELLO ASHA"\``, hi: `Function \`greet3\` likho. \`name\` text, \`loud\` optional (\`loud?: boolean\`). \`Hello Asha\` ya \`HELLO ASHA\`.

- \`greet3('Asha')\` → \`"Hello Asha"\`
- \`greet3('Asha', true)\` → \`"HELLO ASHA"\`` }, lang: 'ts', types: [['ok', `greet3('A'); greet3('A', false);`], ['bad', 'greet3();'], ['bad', `greet3('A', 'yes');`]], starter: `function greet3(name: string, loud?: boolean): string {
  
}`, solution: `function greet3(name: string, loud?: boolean): string {
  const text = \`Hello \${name}\`;
  return loud ? text.toUpperCase() : text;
}`, test: `return jsx({"f":"greet3","args":["'Asha'","'Asha', true"]},["\\"Hello Asha\\"","\\"HELLO ASHA\\""]);` } },
    { quiz: [{ q: { en: 'When does TypeScript find a wrong type?', hi: 'TypeScript galat type kab pakadta hai?' }, options: [{ en: 'While you write, before the program runs', hi: 'Likhte waqt, chalne se pehle' }, { en: 'When the user clicks', hi: 'User ke click par' }, { en: 'Never, it only looks nicer', hi: 'Kabhi nahi, bas sundar dikhta hai' }], answer: 0, why: { en: 'After that the types are gone; the browser gets plain JavaScript.', hi: 'Uske baad types gayab; browser ko plain JavaScript milta hai.' } }] },
  ],
};
