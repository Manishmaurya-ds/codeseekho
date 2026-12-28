export default {
  id: 'js-ts-project',
  title: { en: 'TypeScript in real projects', hi: 'Asli projects mein TypeScript' },
  blocks: [
    { en: `\`\`\`
npm create vite@latest my-app -- --template vanilla-ts
npm install -D typescript
npx tsc --init
npx tsc --noEmit        # only check
\`\`\`

The most important lines in \`tsconfig.json\`:

\`\`\`
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "target": "ES2022",
    "module": "NodeNext",
    "skipLibCheck": true
  }
}
\`\`\`

- \`strict\` always on. \`noUncheckedIndexedAccess\`: \`list[5]\` may be \`undefined\`, very healthy.
- Libraries bring their types along, or you install them: \`npm i -D @types/express\`
- \`.d.ts\` files contain only types. \`declare\` says: "this exists somewhere".
- \`import type { User } from './types'\`: only the type, nothing at run time
- **Moving an old project**: \`allowJs\`, rename one file after the other to \`.ts\`, first \`strict: false\`, then tighten. In plain \`.js\` files, comments work: \`/** @param {number} x */\` with \`// @ts-check\` at the top.
- The page: \`document.querySelector<HTMLInputElement>('#name')\` gives \`HTMLInputElement | null\``, hi: `\`\`\`
npm create vite@latest my-app -- --template vanilla-ts
npm install -D typescript
npx tsc --init
npx tsc --noEmit        # only check
\`\`\`

\`tsconfig.json\` ki sabse zaroori lines:

\`\`\`
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "target": "ES2022",
    "module": "NodeNext",
    "skipLibCheck": true
  }
}
\`\`\`

- \`strict\` hamesha on. \`noUncheckedIndexedAccess\`: \`list[5]\` \`undefined\` ho sakta hai, bahut achha.
- Libraries types saath laati hain, ya install karo: \`npm i -D @types/express\`
- \`.d.ts\` files mein sirf types. \`declare\` kehta hai: "ye kahin hai".
- \`import type { User } from './types'\`: sirf type, chalte waqt kuch nahi
- **Purana project le jaana**: \`allowJs\`, ek ek file \`.ts\` mein rename, pehle \`strict: false\`, phir sakht. Plain \`.js\` mein comments chalte hain: \`/** @param {number} x */\`, upar \`// @ts-check\`.
- Page: \`document.querySelector<HTMLInputElement>('#name')\` \`HTMLInputElement | null\` deta hai` },
    { title: { en: 'The page with types', hi: 'Types wala page' }, code: `const input = document.querySelector<HTMLInputElement>('#name');
const out = document.querySelector<HTMLParagraphElement>('#out');
const button = document.querySelector<HTMLButtonElement>('#go');
if (!input || !out || !button) throw new Error('The page is not complete');

button.addEventListener('click', (event: MouseEvent) => {
  out.textContent = \`Hello \${input.value}! (\${event.type})\`;
});
button.click();
console.log(out.textContent);`, lang: 'ts', html: '<input id="name" value="Asha"><button id="go">Greet</button><p id="out"></p>' },
    { exercise: { task: { en: 'Write `must<T extends Element>(selector: string): T`: the element, or an error `Not found: #x`. So nobody has to think of `null` any more.', hi: '`must<T extends Element>(selector: string): T` likho: element, ya error `Not found: #x`. Phir `null` ki chinta nahi.' }, lang: 'ts', types: [['ok', `const i: HTMLInputElement = must<HTMLInputElement>('#name'); i.value.trim();`], ['bad', `must<number>('#x');`]], html: '<input id="name" value="Asha"><button id="go">Greet</button><p id="out"></p>', starter: '', solution: `function must<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(\`Not found: \${selector}\`);
  return element;
}`, test: `return jsx({"do":[["x","must('#name').value"],["x","(() => { try { must('#nope'); } catch (e) { return e.message; } return 'no error'; })()"]]},["\\"Asha\\"","\\"Not found: #nope\\""]);` } },
    { exercise: { task: { en: 'Type the API: write `Todo` (`id` number, `text` text, `done` boolean) and `parseTodos(json: string): Todo[]`, which checks at run time: everything that is no list gives `[]`, entries of the wrong shape are left out.', hi: 'API ko type do: `Todo` (`id` number, `text` text, `done` boolean) aur `parseTodos(json: string): Todo[]`, chalte waqt jaanche: list na ho toh `[]`, galat shape wali entries chhode.' }, lang: 'ts', types: [['ok', `const l: Todo[] = parseTodos('[]');`]], starter: '', solution: `interface Todo {
  id: number;
  text: string;
  done: boolean;
}
function isTodo(x: unknown): x is Todo {
  if (typeof x !== 'object' || x === null) return false;
  const t = x as Record<string, unknown>;
  return (
    typeof t.id === 'number' &&
    typeof t.text === 'string' &&
    typeof t.done === 'boolean'
  );
}
function parseTodos(json: string): Todo[] {
  const data: unknown = JSON.parse(json);
  return Array.isArray(data) ? data.filter(isTodo) : [];
}`, test: `return jsx({"do":[["x","parseTodos('[{\\"id\\":1,\\"text\\":\\"a\\",\\"done\\":true},{\\"id\\":\\"2\\",\\"text\\":\\"b\\",\\"done\\":true},5,null]')"],["x","parseTodos('{\\"id\\":1}').length"]],"src":[["!/\\\\bany\\\\b/","Solve it without any","any ke bina karo"]]},[["[{ id: 1, text: \\"a\\", done: true }]","[{ done: true, id: 1, text: \\"a\\" }]"],"0"]);` } },
    { quiz: [{ q: { en: 'An old JavaScript project with 300 files. How do you begin?', hi: '300 files ka purana JavaScript project. Kaise shuru?' }, options: [{ en: 'Rewrite everything at the weekend', hi: 'Weekend mein sab phir se' }, { en: 'File by file, with `allowJs`', hi: 'File by file, `allowJs` ke saath' }, { en: 'Put `any` everywhere and finish', hi: 'Har jagah `any`, bas' }], answer: 1, why: { en: 'It works all the time, and each file gets better.', hi: 'Har waqt chalta rehta hai, aur har file behtar hoti hai.' } }] },
  ],
};
