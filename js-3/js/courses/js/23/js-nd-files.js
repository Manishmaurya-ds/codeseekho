export default {
  id: 'js-nd-files',
  title: { en: 'Files: read, write, folders', hi: 'Files: padhna, likhna, folders' },
  blocks: [
    { en: `\`\`\`
import fs from 'node:fs/promises';
const text = await fs.readFile('notes.txt', 'utf8');
await fs.writeFile('copy.txt', text);
await fs.appendFile('log.txt', 'one more line\\n');
\`\`\`

- Without \`'utf8'\` you get a \`Buffer\` (bytes) instead of a text
- \`readdir(folder)\`, \`mkdir(folder, { recursive: true })\`, \`rm(folder, { recursive: true, force: true })\`, \`rename\`, \`copyFile\`, \`stat(file)\` (size, date)
- Not there: an error with \`error.code === 'ENOENT'\`
- Three kinds: \`node:fs/promises\` (take this), \`fs.readFileSync\` (waits: good for small tools, bad for servers), \`fs.readFile(name, callback)\` (old)
- Put paths together with \`path.join('data', name)\`, never with \`+ '/' +\``, hi: `\`\`\`
import fs from 'node:fs/promises';
const text = await fs.readFile('notes.txt', 'utf8');
await fs.writeFile('copy.txt', text);
await fs.appendFile('log.txt', 'one more line\\n');
\`\`\`

- \`'utf8'\` ke bina text ki jagah \`Buffer\` (bytes)
- \`readdir(folder)\`, \`mkdir(folder, { recursive: true })\`, \`rm(folder, { recursive: true, force: true })\`, \`rename\`, \`copyFile\`, \`stat(file)\` (size, date)
- Na ho: error jiska \`error.code === 'ENOENT'\`
- Teen tarah: \`node:fs/promises\` (yahi lo), \`fs.readFileSync\` (rukta hai: chhote tools ke liye achha, servers ke liye bura), \`fs.readFile(name, callback)\` (purana)
- Paths \`path.join('data', name)\` se jodo, \`+ '/' +\` se kabhi nahi` },
    { title: { en: 'The practice folder', hi: 'Practice folder' }, code: `import fs from 'node:fs/promises';

console.log(await fs.readdir('.'));
const text = await fs.readFile('notes.txt', 'utf8');
console.log(text.split('\\n').length, 'lines');

const students = JSON.parse(await fs.readFile('data/students.json', 'utf8'));
console.log(students.map((s) => s.name));

await fs.mkdir('out', { recursive: true });
await fs.writeFile('out/names.txt', students.map((s) => s.name).join('\\n'));
console.log((await fs.stat('out/names.txt')).size, 'bytes');

try {
  await fs.readFile('missing.txt', 'utf8');
} catch (error) {
  console.log(error.code);
}` },
    { exercise: { task: { en: 'Read `notes.txt` and write `numbered.txt` with `1. Buy milk`, `2. …`.', hi: '`notes.txt` padho aur `numbered.txt` likho: `1. Buy milk`, `2. …`.' }, starter: '', solution: `import fs from 'node:fs/promises';

const text = await fs.readFile('notes.txt', 'utf8');
const lines = text.split('\\n').map((line, i) => \`\${i + 1}. \${line}\`);
await fs.writeFile('numbered.txt', lines.join('\\n'));`, test: `return jsx({"do":[["x","require('fs').readFileSync('numbered.txt', 'utf8')"]]},["\\"1. Buy milk\\\\n2. Call Mia\\\\n3. Learn Node\\""]);` } },
    { exercise: { task: { en: 'Write `readJson(file, fallback)`: the data of a JSON file; if the file is missing, `fallback`. Other errors (broken JSON) must go through.', hi: '`readJson(file, fallback)` likho: JSON file ka data; file na ho toh `fallback`. Baaki errors (toota JSON) aage jaayein.' }, starter: '', solution: `const fs = require('node:fs/promises');

async function readJson(file, fallback) {
  let text;
  try {
    text = await fs.readFile(file, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return fallback;
    throw error;
  }
  return JSON.parse(text);
}`, test: `return jsx({"do":[["x","readJson('data/students.json', []).then((l) => l.length)"],["x","readJson('nothing.json', ['x'])"],["x","readJson('notes.txt', []).catch((e) => e.name)"]]},["3","[\\"x\\"]","\\"SyntaxError\\""]);` } },
    { exercise: { task: { en: '`data/sales.csv` has the columns `day,amount`. Print the total and the best day, as `Total: 3600, best: Wed`.', hi: '`data/sales.csv` mein columns `day,amount`. Total aur sabse achha din print karo: `Total: 3600, best: Wed`.' }, starter: '', solution: `const fs = require('node:fs');

const rows = fs
  .readFileSync('data/sales.csv', 'utf8')
  .trim()
  .split('\\n')
  .slice(1)
  .map((line) => line.split(','))
  .map(([day, amount]) => ({ day, amount: Number(amount) }));
const total = rows.reduce((sum, r) => sum + r.amount, 0);
const best = rows.reduce((a, b) => (b.amount > a.amount ? b : a));
console.log(\`Total: \${total}, best: \${best.day}\`);`, test: 'return jsx({"do":[["log",""]]},["\\"Total: 3600, best: Wed\\""]);' } },
    { exercise: { task: { en: 'Write `findFiles(folder, ending)`: all files below the folder (also in subfolders) with this ending, as sorted paths such as `data/sales.csv`.', hi: '`findFiles(folder, ending)` likho: folder ke neeche (subfolders bhi) is ending ki saari files, sorted paths jaise `data/sales.csv`.' }, starter: '', solution: `const fs = require('node:fs');
const path = require('node:path');

function findFiles(folder, ending) {
  const found = [];
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) found.push(...findFiles(full, ending));
    else if (entry.name.endsWith(ending)) found.push(full);
  }
  return found.sort();
}`, test: `return jsx({"do":[["x","findFiles('.', '.json')"],["x","findFiles('data', '.csv')"],["x","(() => { const f = require('fs'); f.mkdirSync('a/b/c', { recursive: true }); f.writeFileSync('a/b/c/x.csv', ''); f.writeFileSync('a/y.csv', ''); return findFiles('a', '.csv'); })()"]]},["[\\"data/students.json\\", \\"package.json\\"]","[\\"data/sales.csv\\"]","[\\"a/b/c/x.csv\\", \\"a/y.csv\\"]"]);` } },
    { exercise: { task: { en: 'Write a tiny diary: `log(text)` appends the line `1 text`, `2 text` … to `diary.txt` (the number goes on, also if the file already exists).', hi: 'Chhoti diary: `log(text)` `diary.txt` mein line `1 text`, `2 text` … jode (number aage chale, file pehle se ho tab bhi).' }, starter: '', solution: `const fs = require('node:fs');

function log(text) {
  const old = fs.existsSync('diary.txt')
    ? fs.readFileSync('diary.txt', 'utf8')
    : '';
  const n = old.split('\\n').filter(Boolean).length + 1;
  fs.appendFileSync('diary.txt', \`\${n} \${text}\\n\`);
}`, test: `return jsx({"do":[["x","(() => { log('Tea'); log('Rain'); return require('fs').readFileSync('diary.txt', 'utf8'); })()"],["x","(() => { require('fs').writeFileSync('diary.txt', '1 a\\\\n2 b\\\\n3 c\\\\n'); log('d'); return require('fs').readFileSync('diary.txt', 'utf8').split('\\\\n').at(-2); })()"]]},["\\"1 Tea\\\\n2 Rain\\\\n\\"","\\"4 d\\""]);` } },
    { exercise: { task: { en: `Write the function \`extOf\`. The ending in small letters with the point (\`'.jpg'\`), nothing for names without one or hidden files (\`'.env'\`).

- \`extOf('a/b/PIC.JPG')\` → \`".jpg"\`
- \`extOf('.env')\` → \`""\``, hi: `Function \`extOf\` likho. Ending chhote akshar mein point ke saath (\`'.jpg'\`), na ho ya hidden file (\`'.env'\`) toh kuch nahi.

- \`extOf('a/b/PIC.JPG')\` → \`".jpg"\`
- \`extOf('.env')\` → \`""\`` }, starter: `function extOf(file) {
  
}`, solution: `function extOf(file) {
  const name = file.split('/').pop();
  const i = name.lastIndexOf('.');
  return i > 0 ? name.slice(i).toLowerCase() : '';
}`, test: `return jsx({"f":"extOf","args":["'a/b/PIC.JPG'","'.env'","'readme'","'x.tar.gz'"]},["\\".jpg\\"","\\"\\"","\\"\\"","\\".gz\\""]);` } },
    { exercise: { task: { en: `Write the function \`safeName\`. Turn a title into a file name: small letters, everything except \`a-z 0-9\` becomes one hyphen, none at the edges, then \`.md\`.

- \`safeName('My First Post!')\` → \`"my-first-post.md"\`
- \`safeName('  Tea & Coffee ')\` → \`"tea-coffee.md"\``, hi: `Function \`safeName\` likho. Title se file naam: chhote akshar, \`a-z 0-9\` ke alawa sab ek hyphen, kinare par nahi, phir \`.md\`.

- \`safeName('My First Post!')\` → \`"my-first-post.md"\`
- \`safeName('  Tea & Coffee ')\` → \`"tea-coffee.md"\`` }, starter: `function safeName(title) {
  
}`, solution: `function safeName(title) {
  return \`\${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}.md\`;
}`, test: `return jsx({"f":"safeName","args":["'My First Post!'","'  Tea & Coffee '","'10 % off'"]},["\\"my-first-post.md\\"","\\"tea-coffee.md\\"","\\"10-off.md\\""]);` } },
    { exercise: { task: { en: `Write the function \`staysInside\`. Security: does the wished path stay inside of the folder \`/app/public\`? (\`../secret\` must not work.) Give the resolved path or null.

- \`staysInside('a/b.txt')\` → \`"/app/public/a/b.txt"\`
- \`staysInside('../.env')\` → \`null\``, hi: `Function \`staysInside\` likho. Security: kya maanga path \`/app/public\` ke andar rehta hai? (\`../secret\` na chale.) Resolved path do ya null.

- \`staysInside('a/b.txt')\` → \`"/app/public/a/b.txt"\`
- \`staysInside('../.env')\` → \`null\`` }, starter: `function staysInside(wish) {
  
}`, solution: `function staysInside(wish) {
  const parts = ['app', 'public'];
  for (const p of wish.split('/')) {
    if (p === '..') parts.pop();
    else if (p && p !== '.') parts.push(p);
  }
  const full = \`/\${parts.join('/')}\`;
  return full.startsWith('/app/public/') ? full : null;
}`, test: `return jsx({"f":"staysInside","args":["'a/b.txt'","'../.env'","'x/../y.txt'","'../public2/a'"]},["\\"/app/public/a/b.txt\\"","null","\\"/app/public/y.txt\\"","null"]);` } },
    { quiz: [{ q: { en: 'Why not `readFileSync` in a web server?', hi: 'Web server mein `readFileSync` kyun nahi?' }, options: [{ en: 'While it reads, the server answers nobody', hi: 'Padhte waqt server kisi ko jawab nahi deta' }, { en: 'It is forbidden', hi: 'Mana hai' }, { en: 'It can only read text', hi: 'Sirf text padhta hai' }], answer: 0, why: { en: 'Node has one main thread for everybody.', hi: 'Node ke paas sabke liye ek main thread hai.' } }] },
  ],
};
