export default {
  id: 'js-toolchain',
  title: { en: 'Bundler, linter, formatter, transpiler', hi: 'Bundler, linter, formatter, transpiler' },
  blocks: [
    { en: `Around the language stands a workshop full of tools:

- **Bundler** (Vite, esbuild, Rollup, webpack): packs hundreds of files into a few small ones, removes unused code (**tree shaking**), shrinks names (**minify**), starts a development server that shows changes at once.
- **Transpiler** (Babel, TypeScript, SWC): turns newer code into code for older browsers. **Polyfill**: adds a missing function afterwards.
- **Linter** (ESLint): finds likely mistakes: unused variables, \`==\`, a forgotten \`await\`.
- **Formatter** (Prettier): writes everybody's code in the same style. No more discussions.
- **Source map**: lets the DevTools show your original code although the browser runs the packed one.
- **Git hooks and CI**: linter and tests run at each commit; broken code does not get in.

To understand what they do, you build tiny versions yourself.`, hi: `Language ke aas-paas tools ki workshop hai:

- **Bundler** (Vite, esbuild, Rollup, webpack): saikdon files ko kuch chhoti mein pack, unused code hatata hai (**tree shaking**), naam chhote (**minify**), development server jo badlaav turant dikhaye.
- **Transpiler** (Babel, TypeScript, SWC): naye code ko purane browsers ke code mein. **Polyfill**: missing function baad mein jodta hai.
- **Linter** (ESLint): sambhav galtiyan: unused variables, \`==\`, bhoola \`await\`.
- **Formatter** (Prettier): sabka code ek style mein. Behes khatam.
- **Source map**: DevTools mein original code dikhta hai jabki browser packed chalata hai.
- **Git hooks aur CI**: har commit par linter aur tests; toota code andar nahi aata.

Samajhne ke liye tum khud chhote version banaoge.` },
    { exercise: { task: { en: 'Write a polyfill: `polyfillAt(ArrayClass)` adds the method `at(i)` to the prototype, but only if it is missing.', hi: 'Polyfill likho: `polyfillAt(ArrayClass)` prototype mein `at(i)` jode, par sirf agar na ho.' }, starter: '', solution: `function polyfillAt(ArrayClass) {
  if (ArrayClass.prototype.at) return;
  ArrayClass.prototype.at = function (i) {
    return this[i < 0 ? this.length + i : i];
  };
}`, test: `return jsx({"do":[["x","(() => { class Old { constructor(...x) { this.length = x.length; x.forEach((v, i) => { this[i] = v; }); } } polyfillAt(Old); const o = new Old('a', 'b'); return [o.at(-1), o.at(0)]; })()"],["x","(() => { class Has { at() { return 'old one'; } } polyfillAt(Has); return new Has().at(0); })()","An existing at must not be replaced","Pehle se maujood at mat badlo"]]},["[\\"b\\", \\"a\\"]","\\"old one\\""]);` } },
    { exercise: { task: { en: `Write the function \`findImports\`. The bundler's first step: all file names in \`import … from './x.js'\` and \`import './x.js'\`.

- \`findImports("import a from './a.js';\\nimport { b } from './b.js';\\nimport './c.css';")\` → \`["./a.js", "./b.js", "./c.css"]\`
- \`findImports('let x = 1;')\` → \`[]\``, hi: `Function \`findImports\` likho. Bundler ka pehla kadam: \`import … from './x.js'\` aur \`import './x.js'\` ke saare file names.

- \`findImports("import a from './a.js';\\nimport { b } from './b.js';\\nimport './c.css';")\` → \`["./a.js", "./b.js", "./c.css"]\`
- \`findImports('let x = 1;')\` → \`[]\`` }, starter: `function findImports(code) {
  
}`, solution: `function findImports(code) {
  return [
    ...code.matchAll(/import\\s+(?:[^'"]*?from\\s+)?['"]([^'"]+)['"]/g),
  ].map((m) => m[1]);
}`, test: `return jsx({"f":"findImports","args":["\\"import a from './a.js';\\\\nimport { b } from './b.js';\\\\nimport './c.css';\\"","'let x = 1;'"]},["[\\"./a.js\\", \\"./b.js\\", \\"./c.css\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`bundleOrder\`. \`files\` is name → list of imported names. The order in which they are packed, beginning from \`entry\`; files that nobody imports are left out.

- \`bundleOrder({ main: ['a', 'b'], a: ['b'], b: [], unused: [] }, 'main')\` → \`["b", "a", "main"]\`
- \`bundleOrder({ x: [] }, 'x')\` → \`["x"]\``, hi: `Function \`bundleOrder\` likho. \`files\` naam → import kiye naamon ki list. \`entry\` se shuru, kis order mein pack; jo koi import nahi karta wo chhodo.

- \`bundleOrder({ main: ['a', 'b'], a: ['b'], b: [], unused: [] }, 'main')\` → \`["b", "a", "main"]\`
- \`bundleOrder({ x: [] }, 'x')\` → \`["x"]\`` }, starter: `function bundleOrder(files, entry) {
  
}`, solution: `function bundleOrder(files, entry) {
  const order = [];
  const visit = (n) => {
    if (order.includes(n)) return;
    for (const d of files[n]) visit(d);
    order.push(n);
  };
  visit(entry);
  return order;
}`, test: `return jsx({"f":"bundleOrder","args":["{ main: ['a', 'b'], a: ['b'], b: [], unused: [] }, 'main'","{ x: [] }, 'x'"]},["[\\"b\\", \\"a\\", \\"main\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`minify\`. A tiny minifier: removes \`//\` comments, empty lines and spaces at the beginning and end of lines, and joins everything with \`\\n\`.

- \`minify('  let a = 1; // one\\n\\n  a++;  ')\` → \`"let a = 1;\\na++;"\`
- \`minify('// only')\` → \`""\``, hi: `Function \`minify\` likho. Chhota minifier: \`//\` comments, khaali lines, lines ke shuru-ant ke spaces hataye, \`\\n\` se jode.

- \`minify('  let a = 1; // one\\n\\n  a++;  ')\` → \`"let a = 1;\\na++;"\`
- \`minify('// only')\` → \`""\`` }, starter: `function minify(code) {
  
}`, solution: `function minify(code) {
  return code
    .split('\\n')
    .map((l) => l.replace(/\\/\\/.*$/, '').trim())
    .filter(Boolean)
    .join('\\n');
}`, test: `return jsx({"f":"minify","args":["'  let a = 1; // one\\\\n\\\\n  a++;  '","'// only'"]},["\\"let a = 1;\\\\na++;\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`lintUnused\`. A tiny linter: names made with \`const\` or \`let\` that appear only once in the code.

- \`lintUnused('const a = 1;\\nlet b = 2;\\nconsole.log(a);')\` → \`["b"]\`
- \`lintUnused('const x = 1; f(x);')\` → \`[]\``, hi: `Function \`lintUnused\` likho. Chhota linter: \`const\` ya \`let\` se bane naam jo code mein sirf ek baar aate hain.

- \`lintUnused('const a = 1;\\nlet b = 2;\\nconsole.log(a);')\` → \`["b"]\`
- \`lintUnused('const x = 1; f(x);')\` → \`[]\`` }, starter: `function lintUnused(code) {
  
}`, solution: `function lintUnused(code) {
  return [...code.matchAll(/\\b(?:const|let)\\s+(\\w+)/g)]
    .map((m) => m[1])
    .filter((n) => code.match(new RegExp(\`\\\\b\${n}\\\\b\`, 'g')).length === 1);
}`, test: `return jsx({"f":"lintUnused","args":["'const a = 1;\\\\nlet b = 2;\\\\nconsole.log(a);'","'const x = 1; f(x);'"]},["[\\"b\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`lintEquals\`. The numbers of the lines (from 1) that contain \`==\` or \`!=\` with only two signs.

- \`lintEquals('if (a == b) {}\\nif (a === b) {}\\nx != y')\` → \`[1, 3]\`
- \`lintEquals('a = 1')\` → \`[]\``, hi: `Function \`lintEquals\` likho. Un lines ke numbers (1 se) jinme sirf do sign wala \`==\` ya \`!=\`.

- \`lintEquals('if (a == b) {}\\nif (a === b) {}\\nx != y')\` → \`[1, 3]\`
- \`lintEquals('a = 1')\` → \`[]\`` }, starter: `function lintEquals(code) {
  
}`, solution: `function lintEquals(code) {
  return code
    .split('\\n')
    .flatMap((l, i) => (/(^|[^=!<>])[=!]=([^=]|$)/.test(l) ? [i + 1] : []));
}`, test: `return jsx({"f":"lintEquals","args":["'if (a == b) {}\\\\nif (a === b) {}\\\\nx != y'","'a = 1'"]},["[1, 3]","[]"]);` } },
    { quiz: [{ q: { en: 'What does "tree shaking" do?', hi: '"Tree shaking" kya karta hai?' }, options: [{ en: 'It leaves out exported code that nobody imports', hi: 'Export kiya code jo koi import nahi karta use chhod deta hai' }, { en: 'It sorts the files', hi: 'Files sort karta hai' }, { en: 'It tests the program', hi: 'Program test karta hai' }], answer: 0, why: { en: 'That is one of the reasons for ES modules: what is used can be seen without running the code.', hi: 'ES modules ka ek fayda: bina chalaye pata chalta hai kya use hua.' } }] },
  ],
};
