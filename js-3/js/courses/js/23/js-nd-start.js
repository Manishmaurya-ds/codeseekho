export default {
  id: 'js-nd-start',
  title: { en: 'What Node.js is', hi: 'Node.js kya hai' },
  blocks: [
    { en: `**Node.js** runs JavaScript without a browser: on your computer, on a server, in small devices. There is no page and no \`document\`. Instead there are files, the network, processes.

1. Install it from the official website nodejs.org (take the **LTS** version).
2. Write a file \`hello.js\` with \`console.log('Hello')\`.
3. In the terminal: \`node hello.js\`. Restart by itself after each change: \`node --watch hello.js\`.

- \`process.argv\`: what stands behind the command (\`node add.js 3 4\` → from index 2: \`'3'\`, \`'4'\`, always texts)
- \`process.env.PORT\`: settings from outside (environment variables)
- \`process.exit(1)\`: stop with an error; \`process.on('SIGINT', …)\`: Ctrl + C was pressed
- Built-in modules: \`import fs from 'node:fs/promises'\`

In these lessons a **small Node in the browser** runs your code: the same commands, files only in memory. So you can learn it on the phone, too.`, hi: `**Node.js** bina browser JavaScript chalata hai: computer, server, chhote devices par. Page nahi, \`document\` nahi. Uski jagah files, network, processes.

1. Official website nodejs.org se install karo (**LTS** version).
2. File \`hello.js\` mein \`console.log('Hello')\` likho.
3. Terminal mein: \`node hello.js\`. Har badlaav par khud restart: \`node --watch hello.js\`.

- \`process.argv\`: command ke peeche kya hai (\`node add.js 3 4\` → index 2 se: \`'3'\`, \`'4'\`, hamesha text)
- \`process.env.PORT\`: bahar se settings (environment variables)
- \`process.exit(1)\`: error ke saath band; \`process.on('SIGINT', …)\`: Ctrl + C dabaya
- Built-in modules: \`import fs from 'node:fs/promises'\`

In lessons mein **browser ka chhota Node** tumhara code chalata hai: commands same, files sirf memory mein. Isliye phone par bhi seekh sakte ho.` },
    { title: { en: 'A look around', hi: 'Aas paas dekho' }, code: `import os from 'node:os';
import path from 'node:path';

console.log(process.version, process.platform);
console.log(process.argv.length, path.basename(process.argv[1]));
console.log(process.env.PORT ?? 'no port');
console.log(os.cpus().length, 'processors');
console.log(process.cwd());` },
    { exercise: { task: { en: 'The command was `node add.js 3 4 5` (the first line sets this). Print the sum of all numbers behind the file name.', hi: 'Command `node add.js 3 4 5` tha (pehli line ye set karti hai). File naam ke baad ke saare numbers ka jod print karo.' }, starter: `process.argv = ['node', 'add.js', '3', '4', '5'];`, solution: `process.argv = ['node', 'add.js', '3', '4', '5'];
console.log(process.argv.slice(2).reduce((sum, n) => sum + Number(n), 0));`, test: 'return jsx({"do":[["log",""]]},["\\"12\\""]);' } },
    { exercise: { task: { en: 'Write `getPort(env)`: the number in `env.PORT`, or 8080 if it is missing or no whole number from 1 to 65535.', hi: '`getPort(env)` likho: `env.PORT` ka number, ya 8080 agar na ho ya 1 se 65535 poora number na ho.' }, starter: '', solution: `function getPort(env) {
  const port = Number(env.PORT);
  return Number.isInteger(port) && port >= 1 && port <= 65535 ? port : 8080;
}`, test: `return jsx({"do":[["x","[getPort({ PORT: '3000' }), getPort({}), getPort({ PORT: 'abc' }), getPort({ PORT: '99999' }), getPort({ PORT: '0' })]"]]},["[3000, 8080, 8080, 8080, 8080]"]);` } },
    { exercise: { task: { en: `Write the function \`parseFlags\`. Turn arguments into an object: \`['--port=80', '--fast', 'file.txt']\` → \`{ port: '80', fast: true, _: ['file.txt'] }\`.

- \`parseFlags(['--port=80', '--fast', 'file.txt'])\` → \`{ _: ["file.txt"], port: "80", fast: true }\`
- \`parseFlags([])\` → \`{ _: [] }\``, hi: `Function \`parseFlags\` likho. Arguments ko object: \`['--port=80', '--fast', 'file.txt']\` → \`{ port: '80', fast: true, _: ['file.txt'] }\`.

- \`parseFlags(['--port=80', '--fast', 'file.txt'])\` → \`{ _: ["file.txt"], port: "80", fast: true }\`
- \`parseFlags([])\` → \`{ _: [] }\`` }, starter: `function parseFlags(args) {
  
}`, solution: `function parseFlags(args) {
  const out = { _: [] };
  for (const a of args) {
    if (!a.startsWith('--')) {
      out._.push(a);
      continue;
    }
    const i = a.indexOf('=');
    if (i < 0) out[a.slice(2)] = true;
    else out[a.slice(2, i)] = a.slice(i + 1);
  }
  return out;
}`, test: `return jsx({"f":"parseFlags","args":["['--port=80', '--fast', 'file.txt']","[]","['a', 'b', '--x=1=2']"]},[["{ _: [\\"file.txt\\"], port: \\"80\\", fast: true }","{ _: [\\"file.txt\\"], fast: true, port: \\"80\\" }"],"{ _: [] }","{ _: [\\"a\\", \\"b\\"], x: \\"1=2\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`parseEnv\`. Read the text of an \`.env\` file: lines \`KEY=value\`; empty lines and lines with \`#\` are skipped, spaces around and quotes around the value removed.

- \`parseEnv('PORT=3000\\n# comment\\n\\nNAME="My App"')\` → \`{ PORT: "3000", NAME: "My App" }\`
- \`parseEnv('A = b')\` → \`{ A: "b" }\``, hi: `Function \`parseEnv\` likho. \`.env\` file ka text padho: lines \`KEY=value\`; khaali aur \`#\` wali lines chhodo, aas paas ke spaces aur value ke quotes hatao.

- \`parseEnv('PORT=3000\\n# comment\\n\\nNAME="My App"')\` → \`{ PORT: "3000", NAME: "My App" }\`
- \`parseEnv('A = b')\` → \`{ A: "b" }\`` }, starter: `function parseEnv(text) {
  
}`, solution: `function parseEnv(text) {
  const out = {};
  for (const line of text.split('\\n')) {
    const m = line.match(/^\\s*([\\w.]+)\\s*=\\s*(.*?)\\s*$/);
    if (m) out[m[1]] = m[2].replace(/^(["'])(.*)\\1$/, '$2');
  }
  return out;
}`, test: `return jsx({"f":"parseEnv","args":["'PORT=3000\\\\n# comment\\\\n\\\\nNAME=\\"My App\\"'","'A = b'","''"]},[["{ PORT: \\"3000\\", NAME: \\"My App\\" }","{ NAME: \\"My App\\", PORT: \\"3000\\" }"],"{ A: \\"b\\" }","{}"]);` } },
    { quiz: [{ q: { en: 'What is **not** there in Node?', hi: 'Node mein kya **nahi** hai?' }, options: ['`setTimeout`', '`document`', '`console.log`'], answer: 1, why: { en: 'There is no page. `fetch`, `URL`, timers and `console` exist on both sides.', hi: 'Page nahi hai. `fetch`, `URL`, timers aur `console` dono taraf hain.' } }, { q: { en: 'Where do secret keys belong?', hi: 'Secret keys kahan rakhein?' }, options: [{ en: 'Into the code', hi: 'Code mein' }, { en: 'Into environment variables; `.env` is never uploaded', hi: 'Environment variables mein; `.env` kabhi upload nahi' }, { en: 'Into the README', hi: 'README mein' }], answer: 1, why: { en: 'Write `.env` into `.gitignore`. Bots search public code for keys all day long.', hi: '`.gitignore` mein `.env` likho. Bots din bhar public code mein keys dhoondhte hain.' } }] },
  ],
};
