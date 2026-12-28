export default {
  id: 'js-nd-test',
  title: { en: 'Test, npm, command line tools', hi: 'Test, npm, command line tools' },
  blocks: [
    { en: `**npm** is the store for packages, and \`package.json\` describes your project:

\`\`\`
{
  "name": "tea-shop",
  "type": "module",
  "scripts": { "start": "node server.js", "dev": "node --watch server.js", "test": "node --test" },
  "dependencies": { "express": "^5.0.0" }
}
\`\`\`

- \`npm init -y\`, \`npm install express\`, \`npm install -D eslint\` (only for development), \`npm run dev\`, \`npx tool\`
- \`^5.1.0\`: everything below 6.0.0. \`~5.1.0\`: only 5.1.x. Versions: major.minor.patch, "major" may break something.
- \`package-lock.json\` belongs into Git, \`node_modules\` does not.

**Testing** is built in:

\`\`\`
import test from 'node:test';
import assert from 'node:assert/strict';

test('adds', () => {
  assert.equal(add(2, 3), 5);
});
\`\`\``, hi: `**npm** packages ki dukaan, aur \`package.json\` project ka parichay:

\`\`\`
{
  "name": "tea-shop",
  "type": "module",
  "scripts": { "start": "node server.js", "dev": "node --watch server.js", "test": "node --test" },
  "dependencies": { "express": "^5.0.0" }
}
\`\`\`

- \`npm init -y\`, \`npm install express\`, \`npm install -D eslint\` (sirf development), \`npm run dev\`, \`npx tool\`
- \`^5.1.0\`: 6.0.0 se neeche sab. \`~5.1.0\`: sirf 5.1.x. Versions: major.minor.patch, "major" kuch tod sakta hai.
- \`package-lock.json\` Git mein, \`node_modules\` nahi.

**Testing** built-in hai:

\`\`\`
import test from 'node:test';
import assert from 'node:assert/strict';

test('adds', () => {
  assert.equal(add(2, 3), 5);
});
\`\`\`` },
    { title: { en: 'Tests for a price function', hi: 'Price function ke tests' }, code: `import test from 'node:test';
import assert from 'node:assert/strict';

function price(net, percent) {
  if (net < 0) throw new RangeError('negative');
  return Math.round(net * (100 + percent)) / 100;
}
test('adds the tax', () => assert.equal(price(100, 18), 118));
test('rounds to two digits', () => assert.equal(price(9.99, 5), 10.49));
test('refuses negative prices', () => assert.throws(() => price(-1, 5), RangeError));
test('this one shows a mistake', () => assert.equal(price(10, 10), 12));` },
    { exercise: { task: { en: `Write three tests with \`node:test\` for the given function \`slug\`: \`'Hello World'\` → \`'hello-world'\`, \`' Tea '\` → \`'tea'\`, \`''\` → \`''\`. All must pass.`, hi: `Diye function \`slug\` ke \`node:test\` se teen tests: \`'Hello World'\` → \`'hello-world'\`, \`' Tea '\` → \`'tea'\`, \`''\` → \`''\`. Sab pass hon.` }, starter: `const test = require('node:test');
const assert = require('node:assert/strict');

const slug = (t) => t.trim().toLowerCase().replaceAll(' ', '-');`, solution: `const test = require('node:test');
const assert = require('node:assert/strict');

const slug = (t) => t.trim().toLowerCase().replaceAll(' ', '-');
test('joins words', () => assert.equal(slug('Hello World'), 'hello-world'));
test('trims', () => assert.equal(slug(' Tea '), 'tea'));
test('empty text', () => assert.equal(slug(''), ''));`, test: 'return jsx({"do":[["wait","80"],["x","window.__tests","The number of tests (pass, fail)","Tests ki ginti (pass, fail)"]],"src":[["/assert/","Compare with assert","assert se milao"]]},[["{ pass: 3, fail: 0 }","{ fail: 0, pass: 3 }"]]);' } },
    { exercise: { task: { en: `Write the function \`cmpVersions\`. Compare two versions: −1, 0 or 1 (\`'1.10.0'\` is newer than \`'1.9.9'\`).

- \`cmpVersions('1.10.0', '1.9.9')\` → \`1\`
- \`cmpVersions('2.0.0', '2.0.0')\` → \`0\``, hi: `Function \`cmpVersions\` likho. Do versions milao: −1, 0 ya 1 (\`'1.10.0'\` \`'1.9.9'\` se naya).

- \`cmpVersions('1.10.0', '1.9.9')\` → \`1\`
- \`cmpVersions('2.0.0', '2.0.0')\` → \`0\`` }, starter: `function cmpVersions(a, b) {
  
}`, solution: `function cmpVersions(a, b) {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++)
    if (x[i] !== y[i]) return x[i] > y[i] ? 1 : -1;
  return 0;
}`, test: `return jsx({"f":"cmpVersions","args":["'1.10.0', '1.9.9'","'2.0.0', '2.0.0'","'0.9.1', '1.0.0'"]},["1","0","-1"]);` } },
    { exercise: { task: { en: `Write the function \`satisfies\`. Does the version fit \`^a.b.c\` (same major, at least this) or \`~a.b.c\` (same major and minor, at least this patch) or exactly? For majors from 1 on.

- \`satisfies('1.4.2', '^1.2.0')\` → \`true\`
- \`satisfies('2.0.0', '^1.2.0')\` → \`false\``, hi: `Function \`satisfies\` likho. Kya version \`^a.b.c\` (same major, kam se kam ye), \`~a.b.c\` (same major aur minor, kam se kam ye patch) ya theek fit hai? Major 1 se.

- \`satisfies('1.4.2', '^1.2.0')\` → \`true\`
- \`satisfies('2.0.0', '^1.2.0')\` → \`false\`` }, starter: `function satisfies(version, range) {
  
}`, solution: `function satisfies(version, range) {
  const v = version.split('.').map(Number);
  const r = range.replace(/^[~^]/, '').split('.').map(Number);
  const least = v[0] - r[0] || v[1] - r[1] || v[2] - r[2];
  if (range[0] === '^') return v[0] === r[0] && least >= 0;
  if (range[0] === '~') return v[0] === r[0] && v[1] === r[1] && least >= 0;
  return least === 0;
}`, test: `return jsx({"f":"satisfies","args":["'1.4.2', '^1.2.0'","'2.0.0', '^1.2.0'","'1.2.9', '~1.2.3'","'1.3.0', '~1.2.3'","'1.2.3', '1.2.3'"]},["true","false","true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`bump\`. Raise a version: \`'patch'\`, \`'minor'\` or \`'major'\`; the smaller parts become 0.

- \`bump('1.2.3', 'patch')\` → \`"1.2.4"\`
- \`bump('1.2.3', 'minor')\` → \`"1.3.0"\``, hi: `Function \`bump\` likho. Version badhao: \`'patch'\`, \`'minor'\` ya \`'major'\`; chhote hisse 0.

- \`bump('1.2.3', 'patch')\` → \`"1.2.4"\`
- \`bump('1.2.3', 'minor')\` → \`"1.3.0"\`` }, starter: `function bump(version, kind) {
  
}`, solution: `function bump(version, kind) {
  const [a, b, c] = version.split('.').map(Number);
  return {
    patch: \`\${a}.\${b}.\${c + 1}\`,
    minor: \`\${a}.\${b + 1}.0\`,
    major: \`\${a + 1}.0.0\`,
  }[kind];
}`, test: `return jsx({"f":"bump","args":["'1.2.3', 'patch'","'1.2.3', 'minor'","'1.2.3', 'major'"]},["\\"1.2.4\\"","\\"1.3.0\\"","\\"2.0.0\\""]);` } },
    { exercise: { task: { en: `Write the function \`textTable\`. Output of a tool: rows as a table; each column as wide as its longest cell, two spaces between, no spaces at the end of a line.

- \`textTable([['name', 'size'], ['a.txt', '5'], ['picture.png', '1200']])\` → \`"name         size\\na.txt        5\\npicture.png  1200"\`
- \`textTable([['x']])\` → \`"x"\``, hi: `Function \`textTable\` likho. Tool ka output: rows table mein; har column sabse lambe cell jitna, beech mein do spaces, line ke end mein space nahi.

- \`textTable([['name', 'size'], ['a.txt', '5'], ['picture.png', '1200']])\` → \`"name         size\\na.txt        5\\npicture.png  1200"\`
- \`textTable([['x']])\` → \`"x"\`` }, starter: `function textTable(rows) {
  
}`, solution: `function textTable(rows) {
  const w = rows[0].map((_, i) =>
    Math.max(...rows.map((r) => r[i].length)),
  );
  return rows
    .map((r) =>
      r
        .map((c, i) => c.padEnd(w[i]))
        .join('  ')
        .trimEnd(),
    )
    .join('\\n');
}`, test: `return jsx({"f":"textTable","args":["[['name', 'size'], ['a.txt', '5'], ['picture.png', '1200']]","[['x']]"]},["\\"name         size\\\\na.txt        5\\\\npicture.png  1200\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`loadingBar\`. \`loadingBar(3, 10, 20)\` → \`'[######--------------] 30%'\`: part, whole, width.

- \`loadingBar(3, 10, 20)\` → \`"[######--------------] 30%"\`
- \`loadingBar(0, 5, 10)\` → \`"[----------] 0%"\``, hi: `Function \`loadingBar\` likho. \`loadingBar(3, 10, 20)\` → \`'[######--------------] 30%'\`: hissa, poora, width.

- \`loadingBar(3, 10, 20)\` → \`"[######--------------] 30%"\`
- \`loadingBar(0, 5, 10)\` → \`"[----------] 0%"\`` }, starter: `function loadingBar(done, all, width) {
  
}`, solution: `function loadingBar(done, all, width) {
  const n = Math.round((done / all) * width);
  return \`[\${'#'.repeat(n)}\${'-'.repeat(width - n)}] \${Math.round((done / all) * 100)}%\`;
}`, test: 'return jsx({"f":"loadingBar","args":["3, 10, 20","0, 5, 10","5, 5, 4"]},["\\"[######--------------] 30%\\"","\\"[----------] 0%\\"","\\"[####] 100%\\""]);' } },
    { quiz: [{ q: { en: 'What belongs into Git?', hi: 'Git mein kya jaata hai?' }, options: ['`node_modules`', '`.env`', '`package-lock.json`'], answer: 2, why: { en: 'It makes sure that everybody gets exactly the same versions.', hi: 'Isse sabko theek same versions milte hain.' } }] },
  ],
};
