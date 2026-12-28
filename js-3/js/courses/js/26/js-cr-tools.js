export default {
  id: 'js-cr-tools',
  title: { en: 'Tools: npm, Vite, Git, debugging, AI', hi: 'Tools: npm, Vite, Git, debugging, AI' },
  blocks: [
    { en: `A normal project of today:

\`\`\`
npm create vite@latest shop        # new project
cd shop && npm install
npm run dev                        # with instant updates
npm run build                      # small, fast files in dist/
npx eslint . && npx prettier . --check
npx vitest                         # tests
\`\`\`

- **Bundlers** (Vite with Rolldown/esbuild, webpack) put modules together, remove unused parts (*tree shaking*), shrink everything
- **Git**: small commits with a message that says why; a branch for each task
- **Debugging**: \`debugger;\` stops the program there; in *Sources*: breakpoints, step by step, watch variables; \`console.table\`, \`console.trace\`, \`console.time\`
- **Source maps** show the original code instead of the shrunk one
- **CI**: with every push tests, linter and types run by themselves (GitHub Actions)
- **AI helpers** write quickly but not always right: read each line, test it, understand it. What you cannot explain does not go into the project.`, hi: `Aaj ka normal project:

\`\`\`
npm create vite@latest shop        # new project
cd shop && npm install
npm run dev                        # with instant updates
npm run build                      # small, fast files in dist/
npx eslint . && npx prettier . --check
npx vitest                         # tests
\`\`\`

- **Bundlers** (Vite + Rolldown/esbuild, webpack) modules jodte hain, unused hisse hatate hain (*tree shaking*), sab chhota
- **Git**: chhote commits, message mein kyun; har task ki branch
- **Debugging**: \`debugger;\` wahin rokta hai; *Sources* mein: breakpoints, step by step, variables; \`console.table\`, \`console.trace\`, \`console.time\`
- **Source maps** chhote code ki jagah asli dikhate hain
- **CI**: har push par tests, linter, types khud (GitHub Actions)
- **AI helpers** jaldi likhte hain par hamesha sahi nahi: har line padho, test karo, samjho. Jo samjha na sako wo project mein nahi.` },
    { exercise: { task: { en: `Write the function \`commitType\`. Commit messages such as \`feat(cart): add coupons\` or \`fix: total\`: give \`{ type, scope, text }\`; without brackets \`scope\` is null; a message of another form gives null.

- \`commitType('feat(cart): add coupons')\` → \`{ type: "feat", scope: "cart", text: "add coupons" }\`
- \`commitType('fix: total')\` → \`{ type: "fix", scope: null, text: "total" }\``, hi: `Function \`commitType\` likho. Commit messages jaise \`feat(cart): add coupons\` ya \`fix: total\`: \`{ type, scope, text }\`; bina brackets \`scope\` null; doosra form null.

- \`commitType('feat(cart): add coupons')\` → \`{ type: "feat", scope: "cart", text: "add coupons" }\`
- \`commitType('fix: total')\` → \`{ type: "fix", scope: null, text: "total" }\`` }, starter: `function commitType(message) {
  
}`, solution: `function commitType(message) {
  const m = message.match(/^(\\w+)(?:\\(([^)]+)\\))?: (.+)$/);
  return m ? { type: m[1], scope: m[2] ?? null, text: m[3] } : null;
}`, test: `return jsx({"f":"commitType","args":["'feat(cart): add coupons'","'fix: total'","'changed something'"]},[["{ type: \\"feat\\", scope: \\"cart\\", text: \\"add coupons\\" }","{ scope: \\"cart\\", text: \\"add coupons\\", type: \\"feat\\" }"],["{ type: \\"fix\\", scope: null, text: \\"total\\" }","{ scope: null, text: \\"total\\", type: \\"fix\\" }"],"null"]);` } },
    { exercise: { task: { en: `Write the function \`changelog\`. From commit messages of this form a list for people: \`{ Added: [...], Fixed: [...] }\` from \`feat\` and \`fix\`; others are left out.

- \`changelog(['feat: search', 'fix(cart): total', 'chore: deps', 'feat(ui): icons'])\` → \`{ Added: ["search", "icons"], Fixed: ["total"] }\`
- \`changelog([])\` → \`{ Added: [], Fixed: [] }\``, hi: `Function \`changelog\` likho. Aise commit messages se logon ke liye list: \`feat\` aur \`fix\` se \`{ Added: [...], Fixed: [...] }\`; baaki chhodo.

- \`changelog(['feat: search', 'fix(cart): total', 'chore: deps', 'feat(ui): icons'])\` → \`{ Added: ["search", "icons"], Fixed: ["total"] }\`
- \`changelog([])\` → \`{ Added: [], Fixed: [] }\`` }, starter: `function changelog(messages) {
  
}`, solution: `function changelog(messages) {
  const out = { Added: [], Fixed: [] };
  for (const m of messages) {
    const [, type, text] =
      m.match(/^(feat|fix)(?:\\([^)]+\\))?: (.+)$/) ?? [];
    if (type) out[type === 'feat' ? 'Added' : 'Fixed'].push(text);
  }
  return out;
}`, test: `return jsx({"f":"changelog","args":["['feat: search', 'fix(cart): total', 'chore: deps', 'feat(ui): icons']","[]"]},["{ Added: [\\"search\\", \\"icons\\"], Fixed: [\\"total\\"] }","{ Added: [], Fixed: [] }"]);` } },
    { exercise: { task: { en: `Write the function \`stackLine\`. Find the first line of **your** code in an error stack: the first one that does not contain \`node_modules\`; give \`{ file, line }\`.

- \`stackLine('Error: x\\n  at run (/app/node_modules/lib/a.js:5:1)\\n  at total (/app/src/cart.js:42:7)')\` → \`{ file: "/app/src/cart.js", line: 42 }\`
- \`stackLine('Error\\n  at /app/main.js:1:2')\` → \`{ file: "/app/main.js", line: 1 }\``, hi: `Function \`stackLine\` likho. Error stack mein **tumhare** code ki pehli line: pehli jisme \`node_modules\` nahi; \`{ file, line }\` do.

- \`stackLine('Error: x\\n  at run (/app/node_modules/lib/a.js:5:1)\\n  at total (/app/src/cart.js:42:7)')\` → \`{ file: "/app/src/cart.js", line: 42 }\`
- \`stackLine('Error\\n  at /app/main.js:1:2')\` → \`{ file: "/app/main.js", line: 1 }\`` }, starter: `function stackLine(stack) {
  
}`, solution: `function stackLine(stack) {
  for (const line of stack.split('\\n').slice(1)) {
    const m =
      !line.includes('node_modules') &&
      line.match(/([^\\s(]+):(\\d+):\\d+\\)?$/);
    if (m) return { file: m[1], line: Number(m[2]) };
  }
  return null;
}`, test: `return jsx({"f":"stackLine","args":["'Error: x\\\\n  at run (/app/node_modules/lib/a.js:5:1)\\\\n  at total (/app/src/cart.js:42:7)'","'Error\\\\n  at /app/main.js:1:2'"]},["{ file: \\"/app/src/cart.js\\", line: 42 }","{ file: \\"/app/main.js\\", line: 1 }"]);` } },
    { exercise: { task: { en: `Write the function \`importedNames\`. All names that a line like \`import cart, { add as put, total } from './cart.js'\` brings into the file: \`['cart', 'put', 'total']\`.

- \`importedNames("import cart, { add as put, total } from './cart.js'")\` → \`["cart", "put", "total"]\`
- \`importedNames("import * as math from './math.js'")\` → \`["math"]\``, hi: `Function \`importedNames\` likho. \`import cart, { add as put, total } from './cart.js'\` jaisi line file mein jo naam laati hai: \`['cart', 'put', 'total']\`.

- \`importedNames("import cart, { add as put, total } from './cart.js'")\` → \`["cart", "put", "total"]\`
- \`importedNames("import * as math from './math.js'")\` → \`["math"]\`` }, starter: `function importedNames(line) {
  
}`, solution: `function importedNames(line) {
  const m = line.match(/^import\\s+(.+?)\\s+from\\s/);
  if (!m) return [];
  return m[1]
    .replace(/[{}]/g, ',')
    .split(',')
    .map((p) =>
      p
        .trim()
        .split(/\\s+as\\s+/)
        .at(-1),
    )
    .filter(Boolean);
}`, test: `return jsx({"f":"importedNames","args":["\\"import cart, { add as put, total } from './cart.js'\\"","\\"import * as math from './math.js'\\"","\\"import './style.css'\\""]},["[\\"cart\\", \\"put\\", \\"total\\"]","[\\"math\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`changedFiles\`. For the build: files are \`{ name: hash }\`. Give \`{ added, removed, changed }\` with sorted names.

- \`changedFiles({ a: 1, b: 2 }, { b: 3, c: 4 })\` → \`{ added: ["c"], removed: ["a"], changed: ["b"] }\`
- \`changedFiles({}, { x: 1 })\` → \`{ added: ["x"], removed: [], changed: [] }\``, hi: `Function \`changedFiles\` likho. Build ke liye: files \`{ name: hash }\`. \`{ added, removed, changed }\` sorted naam.

- \`changedFiles({ a: 1, b: 2 }, { b: 3, c: 4 })\` → \`{ added: ["c"], removed: ["a"], changed: ["b"] }\`
- \`changedFiles({}, { x: 1 })\` → \`{ added: ["x"], removed: [], changed: [] }\`` }, starter: `function changedFiles(before, after) {
  
}`, solution: `function changedFiles(before, after) {
  return {
    added: Object.keys(after)
      .filter((k) => !(k in before))
      .sort(),
    removed: Object.keys(before)
      .filter((k) => !(k in after))
      .sort(),
    changed: Object.keys(after)
      .filter((k) => k in before && before[k] !== after[k])
      .sort(),
  };
}`, test: 'return jsx({"f":"changedFiles","args":["{ a: 1, b: 2 }, { b: 3, c: 4 }","{}, { x: 1 }"]},[["{ added: [\\"c\\"], removed: [\\"a\\"], changed: [\\"b\\"] }","{ added: [\\"c\\"], changed: [\\"b\\"], removed: [\\"a\\"] }"],["{ added: [\\"x\\"], removed: [], changed: [] }","{ added: [\\"x\\"], changed: [], removed: [] }"]]);' } },
    { exercise: { task: { en: `Write the function \`buildOrder\`. Modules and what they import: \`{ app: ['cart', 'ui'], cart: ['ui'], ui: [] }\`. Give an order in which each comes after everything it needs (names at the same time alphabetically). A circle: \`null\`.

- \`buildOrder({ app: ['cart', 'ui'], cart: ['ui'], ui: [] })\` → \`["ui", "cart", "app"]\`
- \`buildOrder({ a: ['b'], b: ['a'] })\` → \`null\``, hi: `Function \`buildOrder\` likho. Modules aur unke imports: \`{ app: ['cart', 'ui'], cart: ['ui'], ui: [] }\`. Aisa order ki har ek apni zaroorat ke baad (ek saath wale alphabetically). Circle: \`null\`.

- \`buildOrder({ app: ['cart', 'ui'], cart: ['ui'], ui: [] })\` → \`["ui", "cart", "app"]\`
- \`buildOrder({ a: ['b'], b: ['a'] })\` → \`null\`` }, starter: `function buildOrder(deps) {
  
}`, solution: `function buildOrder(deps) {
  const out = [];
  const left = new Set(Object.keys(deps));
  while (left.size) {
    const free = [...left]
      .filter((m) => deps[m].every((d) => out.includes(d)))
      .sort();
    if (!free.length) return null;
    out.push(free[0]);
    left.delete(free[0]);
  }
  return out;
}`, test: `return jsx({"f":"buildOrder","args":["{ app: ['cart', 'ui'], cart: ['ui'], ui: [] }","{ a: ['b'], b: ['a'] }","{ x: [], a: [] }"]},["[\\"ui\\", \\"cart\\", \\"app\\"]","null","[\\"a\\", \\"x\\"]"]);` } },
    { quiz: [{ q: { en: 'An AI gives you 80 lines that work. What now?', hi: 'AI ne chalne wali 80 lines di. Ab?' }, options: [{ en: 'Put them in at once', hi: 'Turant daal do' }, { en: 'Read, understand, test the edges, then take them', hi: 'Padho, samjho, edge cases test karo, phir lo' }, { en: 'Throw them away', hi: 'Phenk do' }], answer: 1, why: { en: 'You are responsible for the code, whoever wrote it.', hi: 'Code ki zimmedari tumhari, likha kisi ne ho.' } }] },
  ],
};
