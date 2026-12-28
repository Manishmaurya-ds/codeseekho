export default {
  id: 'js-rare-stack',
  title: { en: 'Node, React and Vue: the missing names', hi: 'Node, React aur Vue: bache hue naam' },
  blocks: [
    { en: `Small things that every project needs once.

| Name | What for |
|---|---|
| \`path.extname('a.txt')\`, \`path.dirname('/x/a.txt')\` | \`.txt\`, \`/x\` |
| \`createHash('sha256').update(text).digest('hex')\` | fingerprint of a text or a file |
| \`scrypt(password, salt, 64, callback)\` | slow on purpose, for passwords (\`scryptSync\` waits) |
| \`createRoot(element).render(<App />)\` | starts React in the page |
| \`<Fragment key={id}>\`, short \`<>…</>\` | several elements without an extra \`div\` |
| \`watchEffect(() => …)\` | Vue: runs again when anything it reads changes |
| \`defineProps(['name'])\`, \`defineEmits(['save'])\` | Vue components: what comes in, what goes out |`, hi: `Chhoti cheezein jo har project mein ek baar chahiye.

| Naam | Kis liye |
|---|---|
| \`path.extname('a.txt')\`, \`path.dirname('/x/a.txt')\` | \`.txt\`, \`/x\` |
| \`createHash('sha256').update(text).digest('hex')\` | text ya file ka fingerprint |
| \`scrypt(password, salt, 64, callback)\` | jaan-boojhkar slow, passwords ke liye (\`scryptSync\` rukta hai) |
| \`createRoot(element).render(<App />)\` | page mein React shuru |
| \`<Fragment key={id}>\`, short \`<>…</>\` | kai elements bina extra \`div\` |
| \`watchEffect(() => …)\` | Vue: jo padhta hai woh badle toh phir chale |
| \`defineProps(['name'])\`, \`defineEmits(['save'])\` | Vue components: kya andar aaye, kya bahar jaaye |` },
    { exercise: { task: { en: `Write the function \`typeByName\`. The MIME type through the ending of a file (\`path.extname\`): \`.html\` → \`text/html\`, \`.css\` → \`text/css\`, \`.js\` → \`text/javascript\`, \`.png\` → \`image/png\`, others \`application/octet-stream\`. Big letters do not matter.

- \`typeByName('/a/b/index.html')\` → \`"text/html"\`
- \`typeByName('LOGO.PNG')\` → \`"image/png"\``, hi: `Function \`typeByName\` likho. File ending (\`path.extname\`) se MIME type: \`.html\` → \`text/html\`, \`.css\` → \`text/css\`, \`.js\` → \`text/javascript\`, \`.png\` → \`image/png\`, baaki \`application/octet-stream\`. Bade letters same.

- \`typeByName('/a/b/index.html')\` → \`"text/html"\`
- \`typeByName('LOGO.PNG')\` → \`"image/png"\`` }, starter: `function typeByName(name) {
  
}`, solution: `function typeByName(name) {
  const base = name.split('/').at(-1);
  const at = base.lastIndexOf('.');
  const ending = at > 0 ? base.slice(at).toLowerCase() : '';
  return (
    {
      '.html': 'text/html',
      '.css': 'text/css',
      '.js': 'text/javascript',
      '.png': 'image/png',
    }[ending] ?? 'application/octet-stream'
  );
}`, test: `return jsx({"f":"typeByName","args":["'/a/b/index.html'","'LOGO.PNG'","'README'","'a.min.js'"]},["\\"text/html\\"","\\"image/png\\"","\\"application/octet-stream\\"","\\"text/javascript\\""]);` } },
    { exercise: { task: { en: `Write the function \`folderOf\`. \`path.dirname\` yourself: the folder of a path; in the main folder \`'/'\`, without a folder \`'.'\`.

- \`folderOf('/home/mia/a.txt')\` → \`"/home/mia"\`
- \`folderOf('/a.txt')\` → \`"/"\``, hi: `Function \`folderOf\` likho. \`path.dirname\` khud: path ka folder; main folder mein \`'/'\`, folder na ho \`'.'\`.

- \`folderOf('/home/mia/a.txt')\` → \`"/home/mia"\`
- \`folderOf('/a.txt')\` → \`"/"\`` }, starter: `function folderOf(path) {
  
}`, solution: `function folderOf(path) {
  const i = path.lastIndexOf('/');
  return i < 0 ? '.' : i === 0 ? '/' : path.slice(0, i);
}`, test: `return jsx({"f":"folderOf","args":["'/home/mia/a.txt'","'/a.txt'","'a.txt'"]},["\\"/home/mia\\"","\\"/\\"","\\".\\""]);` } },
    { exercise: { task: { en: `Write the function \`sameContent\`. Find files with the same content by their fingerprint: \`files\` = \`{ name: text }\`. As fingerprint take SHA-256 (\`crypto.subtle.digest\`). Groups of names with more than one, in order.

- \`sameContent({ a: 'tea', b: 'cup', c: 'tea' })\` → \`[["a", "c"]]\`
- \`sameContent({ x: '1' })\` → \`[]\``, hi: `Function \`sameContent\` likho. Same content wali files fingerprint se: \`files\` = \`{ name: text }\`. Fingerprint SHA-256 (\`crypto.subtle.digest\`). Ek se zyada naam wale groups, order mein.

- \`sameContent({ a: 'tea', b: 'cup', c: 'tea' })\` → \`[["a", "c"]]\`
- \`sameContent({ x: '1' })\` → \`[]\`` }, starter: `async function sameContent(files) {
  
}`, solution: `async function sameContent(files) {
  const groups = new Map();
  for (const [name, text] of Object.entries(files)) {
    const hash = new Uint8Array(
      await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)),
    ).toHex();
    if (!groups.has(hash)) groups.set(hash, []);
    groups.get(hash).push(name);
  }
  return [...groups.values()].filter((g) => g.length > 1);
}`, test: `return jsx({"f":"sameContent","args":["{ a: 'tea', b: 'cup', c: 'tea' }","{ x: '1' }"]},[{"soon":"[[\\"a\\", \\"c\\"]]"},{"soon":"[]"}]);` } },
  ],
};
