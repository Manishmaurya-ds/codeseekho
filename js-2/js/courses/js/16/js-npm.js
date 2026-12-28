export default {
  id: 'js-npm',
  title: { en: 'npm and package.json', hi: 'npm aur package.json' },
  blocks: [
    { en: `**npm** is the world's biggest store of ready-made JavaScript: more than two million packages, all free. It comes with Node.js.

\`\`\`
npm init -y                 a new project (makes package.json)
npm install dayjs           a package for the program
npm install -D vite         a tool, only for development
npm run dev                 runs the script "dev"
npm update                  newer versions
npm audit                   looks for known security holes
npx cowsay hi               runs a package without installing it
\`\`\`

**package.json** describes the project: name, version, scripts, dependencies. **package-lock.json** notes the exact version of everything: commit it, so that everybody gets the same. **node_modules** holds the code: never commit it (\`.gitignore\`), \`npm install\` or \`npm ci\` makes it again.

Before you install: does it still get care? How many weekly downloads? How big is it? For three lines of code you need no package.`, hi: `**npm** ready-made JavaScript ka duniya ka sabse bada store: bees lakh se zyada packages, sab free. Node.js ke saath aata hai.

\`\`\`
npm init -y                 naya project (package.json banata hai)
npm install dayjs           program ke liye package
npm install -D vite         tool, sirf development ke liye
npm run dev                 script "dev" chalata hai
npm update                  naye versions
npm audit                   security holes dhoondhta hai
npx cowsay hi               bina install package chalata hai
\`\`\`

**package.json** project batata hai: naam, version, scripts, dependencies. **package-lock.json** har cheez ka exact version: commit karo, taaki sabko same mile. **node_modules** mein code: kabhi commit mat karo (\`.gitignore\`), \`npm install\` ya \`npm ci\` phir bana deta hai.

Install se pehle: dekhbhaal hoti hai? Weekly downloads? Kitna bada? Teen lines ke code ke liye package nahi chahiye.` },
    { title: { en: 'A typical package.json', hi: 'Aam package.json' }, code: `{
  "name": "my-shop",
  "version": "1.2.0",
  "type": "module",
  "scripts": { "dev": "vite", "build": "vite build", "test": "vitest" },
  "dependencies": { "dayjs": "^1.11.0" },
  "devDependencies": { "vite": "^7.0.0", "vitest": "~4.0.0" }
}`, run: false, lang: 'json' },
    { en: `**Versions** have three numbers: \`2.4.1\` = major.minor.patch. Patch: a mistake was repaired. Minor: something new, nothing breaks. Major: old things may break.

- \`^2.4.1\` allows everything below 3.0.0 (new minor and patch)
- \`~2.4.1\` allows only new patches: below 2.5.0
- \`2.4.1\` exactly this one`, hi: `**Versions** ke teen number: \`2.4.1\` = major.minor.patch. Patch: galti theek. Minor: kuch naya, kuch nahi tootta. Major: purani cheezein toot sakti hain.

- \`^2.4.1\` 3.0.0 se neeche sab (naya minor aur patch)
- \`~2.4.1\` sirf naye patches: 2.5.0 se neeche
- \`2.4.1\` theek yahi` },
    { exercise: { task: { en: `Write the function \`compareVersions\`. Compares two versions: -1 when \`a\` is older, 1 when newer, 0 when equal. Compare the numbers, not the text!

- \`compareVersions('1.9.0', '1.10.0')\` → \`-1\`
- \`compareVersions('2.0.0', '1.9.9')\` → \`1\``, hi: `Function \`compareVersions\` likho. Do versions compare: \`a\` purana ho toh -1, naya 1, barabar 0. Numbers compare karo, text nahi!

- \`compareVersions('1.9.0', '1.10.0')\` → \`-1\`
- \`compareVersions('2.0.0', '1.9.9')\` → \`1\`` }, starter: `function compareVersions(a, b) {
  
}`, solution: `function compareVersions(a, b) {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  }
  return 0;
}`, test: `return jsx({"f":"compareVersions","args":["'1.9.0', '1.10.0'","'2.0.0', '1.9.9'","'1.2.3', '1.2.3'"]},["-1","1","0"]);` } },
    { exercise: { task: { en: `Write the function \`bumpVersion\`. Raises a version: \`'major'\`, \`'minor'\` or \`'patch'\`. The numbers behind it become 0.

- \`bumpVersion('1.4.7', 'minor')\` → \`"1.5.0"\`
- \`bumpVersion('1.4.7', 'major')\` → \`"2.0.0"\``, hi: `Function \`bumpVersion\` likho. Version badhaye: \`'major'\`, \`'minor'\` ya \`'patch'\`. Peeche ke numbers 0.

- \`bumpVersion('1.4.7', 'minor')\` → \`"1.5.0"\`
- \`bumpVersion('1.4.7', 'major')\` → \`"2.0.0"\`` }, starter: `function bumpVersion(version, part) {
  
}`, solution: `function bumpVersion(version, part) {
  let [a, b, c] = version.split('.').map(Number);
  if (part === 'major') [a, b, c] = [a + 1, 0, 0];
  else if (part === 'minor') [b, c] = [b + 1, 0];
  else c++;
  return [a, b, c].join('.');
}`, test: `return jsx({"f":"bumpVersion","args":["'1.4.7', 'minor'","'1.4.7', 'major'","'1.4.7', 'patch'"]},["\\"1.5.0\\"","\\"2.0.0\\"","\\"1.4.8\\""]);` } },
    { exercise: { task: { en: `Write the function \`fitsRange\`. Does a version fit \`'^1.2.3'\`, \`'~1.2.3'\` or \`'1.2.3'\`? (major above 0)

- \`fitsRange('1.9.0', '^1.2.3')\` → \`true\`
- \`fitsRange('2.0.0', '^1.2.3')\` → \`false\``, hi: `Function \`fitsRange\` likho. Kya version \`'^1.2.3'\`, \`'~1.2.3'\` ya \`'1.2.3'\` mein fit? (major 0 se upar)

- \`fitsRange('1.9.0', '^1.2.3')\` → \`true\`
- \`fitsRange('2.0.0', '^1.2.3')\` → \`false\`` }, starter: `function fitsRange(version, range) {
  
}`, solution: `function fitsRange(version, range) {
  const v = version.split('.').map(Number);
  const r = range
    .replace(/^[\\^~]/, '')
    .split('.')
    .map(Number);
  const notOlder =
    v[0] !== r[0]
      ? v[0] > r[0]
      : v[1] !== r[1]
        ? v[1] > r[1]
        : v[2] >= r[2];
  if (range[0] === '^') return v[0] === r[0] && notOlder;
  if (range[0] === '~') return v[0] === r[0] && v[1] === r[1] && notOlder;
  return version === range;
}`, test: `return jsx({"f":"fitsRange","args":["'1.9.0', '^1.2.3'","'2.0.0', '^1.2.3'","'1.2.9', '~1.2.3'","'1.3.0', '~1.2.3'","'1.2.2', '^1.2.3'","'1.2.3', '1.2.3'"]},["true","false","true","false","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`newestFitting\`. From a list of versions the newest that fits the range (\`^\` only), or null.

- \`newestFitting(['1.0.0', '1.4.2', '1.10.0', '2.0.0'], '^1.2.0')\` → \`"1.10.0"\`
- \`newestFitting(['0.9.0'], '^1.0.0')\` → \`null\``, hi: `Function \`newestFitting\` likho. Versions ki list se range (\`^\` hi) mein fit sabse naya, ya null.

- \`newestFitting(['1.0.0', '1.4.2', '1.10.0', '2.0.0'], '^1.2.0')\` → \`"1.10.0"\`
- \`newestFitting(['0.9.0'], '^1.0.0')\` → \`null\`` }, starter: `function newestFitting(versions, range) {
  
}`, solution: `function newestFitting(versions, range) {
  const [M, m, p] = range.slice(1).split('.').map(Number);
  const key = (v) => v.split('.').map(Number);
  return (
    versions
      .filter((v) => {
        const [a, b, c] = key(v);
        return a === M && (b > m || (b === m && c >= p));
      })
      .sort((x, y) => {
        const a = key(x);
        const b = key(y);
        return b[1] - a[1] || b[2] - a[2];
      })[0] ?? null
  );
}`, test: `return jsx({"f":"newestFitting","args":["['1.0.0', '1.4.2', '1.10.0', '2.0.0'], '^1.2.0'","['0.9.0'], '^1.0.0'"]},["\\"1.10.0\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`installOrder\`. Packages with their dependencies \`{ app: ['ui'], ui: ['core'], core: [] }\`: the order in which they must be installed (first what others need). Same level: alphabet.

- \`installOrder({ app: ['ui'], ui: ['core'], core: [] })\` → \`["core", "ui", "app"]\`
- \`installOrder({ b: [], a: [] })\` → \`["a", "b"]\``, hi: `Function \`installOrder\` likho. Packages aur unki dependencies: kis order mein install (pehle jo doosron ko chahiye). Same level: alphabet.

- \`installOrder({ app: ['ui'], ui: ['core'], core: [] })\` → \`["core", "ui", "app"]\`
- \`installOrder({ b: [], a: [] })\` → \`["a", "b"]\`` }, starter: `function installOrder(packages) {
  
}`, solution: `function installOrder(packages) {
  const done = [];
  const visit = (n) => {
    if (done.includes(n)) return;
    for (const d of [...packages[n]].sort()) visit(d);
    done.push(n);
  };
  for (const n of Object.keys(packages).sort()) visit(n);
  return done;
}`, test: `return jsx({"f":"installOrder","args":["{ app: ['ui'], ui: ['core'], core: [] }","{ b: [], a: [] }","{ x: ['y', 'z'], y: ['z'], z: [] }"]},["[\\"core\\", \\"ui\\", \\"app\\"]","[\\"a\\", \\"b\\"]","[\\"z\\", \\"y\\", \\"x\\"]"]);` } },
    { quiz: [{ q: { en: 'What must not be committed?', hi: 'Kya commit nahi karna?' }, options: ['`package.json`', '`package-lock.json`', '`node_modules`'], answer: 2, why: { en: 'It is huge and can be made again at any time.', hi: 'Bahut bada hai aur kabhi bhi phir ban sakta hai.' } }, { q: { en: '`^3.1.0`: which version will NOT be installed?', hi: '`^3.1.0`: kaunsa version install NAHI hoga?' }, options: ['3.1.5', '3.9.0', '4.0.0'], answer: 2, why: { en: 'The caret keeps the major number.', hi: 'Caret major number wahi rakhta hai.' } }] },
  ],
};
