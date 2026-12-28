export default {
  id: 'js-nd-more',
  title: { en: 'Practice 2: what servers do all day', hi: 'Practice 2: servers din bhar kya karte hain' },
  blocks: [
    { en: 'A server gets text, checks it, asks a database, answers with text. The functions here are the small wheels inside. Test each with wrong input, too: on the internet, wrong input is the normal case.', hi: 'Server ko text milta hai, check karta hai, database se poochhta hai, text mein jawab. Yahan ke functions andar ke chhote pahiye. Har ek ko galat input se bhi test karo: internet par galat input hi normal hai.' },
    { exercise: { task: { en: `Write the function \`parseBody\`. Read a form body \`name=Mia+Rao&city=Pune%2C+India\`: \`+\` is a space, \`%2C\` a comma. Object.

- \`parseBody('name=Mia+Rao&city=Pune%2C+India')\` → \`{ name: "Mia Rao", city: "Pune, India" }\`
- \`parseBody('')\` → \`{}\``, hi: `Function \`parseBody\` likho. Form body \`name=Mia+Rao&city=Pune%2C+India\` padho: \`+\` space, \`%2C\` comma. Object.

- \`parseBody('name=Mia+Rao&city=Pune%2C+India')\` → \`{ name: "Mia Rao", city: "Pune, India" }\`
- \`parseBody('')\` → \`{}\`` }, starter: `function parseBody(body) {
  
}`, solution: `function parseBody(body) {
  return Object.fromEntries(new URLSearchParams(body));
}`, test: `return jsx({"f":"parseBody","args":["'name=Mia+Rao&city=Pune%2C+India'","''"]},[["{ name: \\"Mia Rao\\", city: \\"Pune, India\\" }","{ city: \\"Pune, India\\", name: \\"Mia Rao\\" }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`readCookies\`. The header \`Cookie: a=1; theme=dark%20blue\` as an object (values decoded).

- \`readCookies('a=1; theme=dark%20blue')\` → \`{ a: "1", theme: "dark blue" }\`
- \`readCookies('')\` → \`{}\``, hi: `Function \`readCookies\` likho. Header \`Cookie: a=1; theme=dark%20blue\` object mein (values decoded).

- \`readCookies('a=1; theme=dark%20blue')\` → \`{ a: "1", theme: "dark blue" }\`
- \`readCookies('')\` → \`{}\`` }, starter: `function readCookies(header) {
  
}`, solution: `function readCookies(header) {
  return Object.fromEntries(
    header
      .split(/;\\s*/)
      .filter(Boolean)
      .map((p) => {
        const i = p.indexOf('=');
        return [p.slice(0, i), decodeURIComponent(p.slice(i + 1))];
      }),
  );
}`, test: `return jsx({"f":"readCookies","args":["'a=1; theme=dark%20blue'","''"]},["{ a: \\"1\\", theme: \\"dark blue\\" }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`bestType\`. \`Accept: text/html;q=0.8, application/json\`: which of the offered types does the browser like best (missing \`q\` = 1, \`*/*\` fits all)? Nothing fits: null.

- \`bestType('text/html;q=0.8, application/json', ['text/html', 'application/json'])\` → \`"application/json"\`
- \`bestType('text/*;q=0.5', ['text/plain'])\` → \`"text/plain"\``, hi: `Function \`bestType\` likho. \`Accept: text/html;q=0.8, application/json\`: offered types mein browser ko sabse pasand kaunsa (\`q\` na ho = 1, \`*/*\` sab)? Kuch fit nahi: null.

- \`bestType('text/html;q=0.8, application/json', ['text/html', 'application/json'])\` → \`"application/json"\`
- \`bestType('text/*;q=0.5', ['text/plain'])\` → \`"text/plain"\`` }, starter: `function bestType(accept, offered) {
  
}`, solution: `function bestType(accept, offered) {
  const wishes = accept.split(',').map((part) => {
    const [type, ...rest] = part.trim().split(';');
    const q = rest.find((r) => r.trim().startsWith('q='));
    return { type: type.trim(), q: q ? Number(q.trim().slice(2)) : 1 };
  });
  const value = (offer) =>
    Math.max(
      0,
      ...wishes
        .filter(
          ({ type }) =>
            type === '*/*' ||
            type === offer ||
            (type.endsWith('/*') && offer.startsWith(type.slice(0, -1))),
        )
        .map((w) => w.q),
    );
  const best = offered.reduce((a, b) => (value(b) > value(a) ? b : a));
  return value(best) > 0 ? best : null;
}`, test: `return jsx({"f":"bestType","args":["'text/html;q=0.8, application/json', ['text/html', 'application/json']","'text/*;q=0.5', ['text/plain']","'image/png', ['text/html']"]},["\\"application/json\\"","\\"text/plain\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`statusOf\`. Choose the status: \`{ user, owner, exists, valid }\`: not logged in 401, does not exist 404, not the owner 403, invalid data 422, otherwise 200. In this order.

- \`statusOf({ user: 1, owner: 1, exists: true, valid: true })\` → \`200\`
- \`statusOf({ exists: true })\` → \`401\``, hi: `Function \`statusOf\` likho. Status chuno: \`{ user, owner, exists, valid }\`: login nahi 401, hai hi nahi 404, owner nahi 403, galat data 422, warna 200. Isi order mein.

- \`statusOf({ user: 1, owner: 1, exists: true, valid: true })\` → \`200\`
- \`statusOf({ exists: true })\` → \`401\`` }, starter: `function statusOf({ user, owner, exists, valid }) {
  
}`, solution: `function statusOf({ user, owner, exists, valid }) {
  return !user
    ? 401
    : !exists
      ? 404
      : user !== owner
        ? 403
        : !valid
          ? 422
          : 200;
}`, test: 'return jsx({"f":"statusOf","args":["{ user: 1, owner: 1, exists: true, valid: true }","{ exists: true }","{ user: 1, exists: false }","{ user: 1, owner: 2, exists: true, valid: true }","{ user: 1, owner: 1, exists: true, valid: false }"]},["200","401","404","403","422"]);' } },
    { exercise: { task: { en: `Write the function \`rangeBytes\`. A video player asks for a part: \`Range: bytes=0-499\` of a file with \`size\` bytes. \`[from, to]\`; \`bytes=500-\` up to the end, \`bytes=-200\` the last 200; impossible: null.

- \`rangeBytes('bytes=0-499', 1000)\` → \`[0, 499]\`
- \`rangeBytes('bytes=500-', 1000)\` → \`[500, 999]\``, hi: `Function \`rangeBytes\` likho. Video player hissa maangta hai: \`Range: bytes=0-499\`, file \`size\` bytes. \`[from, to]\`; \`bytes=500-\` ant tak, \`bytes=-200\` aakhri 200; mumkin nahi: null.

- \`rangeBytes('bytes=0-499', 1000)\` → \`[0, 499]\`
- \`rangeBytes('bytes=500-', 1000)\` → \`[500, 999]\`` }, starter: `function rangeBytes(header, size) {
  
}`, solution: `function rangeBytes(header, size) {
  const [, a, b] = header.match(/^bytes=(\\d*)-(\\d*)$/) ?? [];
  if (!a && !b) return null;
  const from = a ? Number(a) : Math.max(0, size - Number(b));
  const to = a && b ? Math.min(Number(b), size - 1) : size - 1;
  return from < size && from <= to ? [from, to] : null;
}`, test: `return jsx({"f":"rangeBytes","args":["'bytes=0-499', 1000","'bytes=500-', 1000","'bytes=-200', 1000","'bytes=2000-', 1000"]},["[0, 499]","[500, 999]","[800, 999]","null"]);` } },
    { exercise: { task: { en: `Write the function \`logCount\`. Lines of a server log \`'GET /tea 200 12ms'\`: per path the number of calls and the slowest time: \`{ '/tea': [2, 30] }\`.

- \`logCount(['GET /tea 200 12ms', 'POST /tea 201 30ms', 'GET / 200 3ms'])\` → \`{ "/tea": [2, 30], "/": [1, 3] }\`
- \`logCount([])\` → \`{}\``, hi: `Function \`logCount\` likho. Server log ki lines \`'GET /tea 200 12ms'\`: har path ke calls aur sabse slow time: \`{ '/tea': [2, 30] }\`.

- \`logCount(['GET /tea 200 12ms', 'POST /tea 201 30ms', 'GET / 200 3ms'])\` → \`{ "/tea": [2, 30], "/": [1, 3] }\`
- \`logCount([])\` → \`{}\`` }, starter: `function logCount(lines) {
  
}`, solution: `function logCount(lines) {
  const out = {};
  for (const l of lines) {
    const [, path, , ms] = l.split(' ');
    const e = (out[path] ??= [0, 0]);
    e[0]++;
    e[1] = Math.max(e[1], parseInt(ms));
  }
  return out;
}`, test: `return jsx({"f":"logCount","args":["['GET /tea 200 12ms', 'POST /tea 201 30ms', 'GET / 200 3ms']","[]"]},[["{ \\"/tea\\": [2, 30], \\"/\\": [1, 3] }","{ \\"/\\": [1, 3], \\"/tea\\": [2, 30] }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`cacheHeader\`. The header \`Cache-Control\` by file name: names with a fingerprint (\`app.3f9a1c2b.js\`, 8 hex signs) \`'public, max-age=31536000, immutable'\`, \`.html\` \`'no-cache'\`, others \`'public, max-age=3600'\`.

- \`cacheHeader('app.3f9a1c2b.js')\` → \`"public, max-age=31536000, immutable"\`
- \`cacheHeader('index.html')\` → \`"no-cache"\``, hi: `Function \`cacheHeader\` likho. File naam se header \`Cache-Control\`: fingerprint wale (\`app.3f9a1c2b.js\`, 8 hex signs) \`'public, max-age=31536000, immutable'\`, \`.html\` \`'no-cache'\`, baaki \`'public, max-age=3600'\`.

- \`cacheHeader('app.3f9a1c2b.js')\` → \`"public, max-age=31536000, immutable"\`
- \`cacheHeader('index.html')\` → \`"no-cache"\`` }, starter: `function cacheHeader(name) {
  
}`, solution: `function cacheHeader(name) {
  return /\\.[\\da-f]{8}\\.\\w+$/.test(name)
    ? 'public, max-age=31536000, immutable'
    : name.endsWith('.html')
      ? 'no-cache'
      : 'public, max-age=3600';
}`, test: `return jsx({"f":"cacheHeader","args":["'app.3f9a1c2b.js'","'index.html'","'logo.png'"]},["\\"public, max-age=31536000, immutable\\"","\\"no-cache\\"","\\"public, max-age=3600\\""]);` } },
    { exercise: { task: { en: `Write the function \`envCheck\`. At the start a server should check its settings: which of the \`needed\` variables are missing or empty in \`env\`? Give the text \`'Missing: A, B'\` or \`'ok'\`.

- \`envCheck({ PORT: '80', KEY: '' }, ['PORT', 'KEY', 'DB'])\` → \`"Missing: KEY, DB"\`
- \`envCheck({ A: '1' }, ['A'])\` → \`"ok"\``, hi: `Function \`envCheck\` likho. Start par server settings check kare: \`needed\` mein se kaunse variables \`env\` mein nahi ya khaali? Text \`'Missing: A, B'\` ya \`'ok'\`.

- \`envCheck({ PORT: '80', KEY: '' }, ['PORT', 'KEY', 'DB'])\` → \`"Missing: KEY, DB"\`
- \`envCheck({ A: '1' }, ['A'])\` → \`"ok"\`` }, starter: `function envCheck(env, needed) {
  
}`, solution: `function envCheck(env, needed) {
  const gone = needed.filter((k) => !env[k]);
  return gone.length ? \`Missing: \${gone.join(', ')}\` : 'ok';
}`, test: `return jsx({"f":"envCheck","args":["{ PORT: '80', KEY: '' }, ['PORT', 'KEY', 'DB']","{ A: '1' }, ['A']"]},["\\"Missing: KEY, DB\\"","\\"ok\\""]);` } },
    { exercise: { task: { en: `Write the function \`chooseServer\`. Three servers with \`{ name, load, up }\`: send the request to the one that is up and has the least load (equal: the first); none: null.

- \`chooseServer([{ name: 'a', load: 5, up: true }, { name: 'b', load: 1, up: false }, { name: 'c', load: 2, up: true }])\` → \`"c"\`
- \`chooseServer([{ name: 'a', load: 1, up: false }])\` → \`null\``, hi: `Function \`chooseServer\` likho. Teen servers \`{ name, load, up }\`: request us par jo up ho aur sabse kam load (barabar: pehla); koi nahi: null.

- \`chooseServer([{ name: 'a', load: 5, up: true }, { name: 'b', load: 1, up: false }, { name: 'c', load: 2, up: true }])\` → \`"c"\`
- \`chooseServer([{ name: 'a', load: 1, up: false }])\` → \`null\`` }, starter: `function chooseServer(servers) {
  
}`, solution: `function chooseServer(servers) {
  return (
    servers
      .filter((s) => s.up)
      .reduce((best, s) => (!best || s.load < best.load ? s : best), null)
      ?.name ?? null
  );
}`, test: `return jsx({"f":"chooseServer","args":["[{ name: 'a', load: 5, up: true }, { name: 'b', load: 1, up: false }, { name: 'c', load: 2, up: true }]","[{ name: 'a', load: 1, up: false }]"]},["\\"c\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`migrationPlan\`. Database changes are numbered files (\`'003-add-mail.sql'\`). \`done\` is the last number that was run: which are still to run, in order?

- \`migrationPlan(['003-c.sql', '001-a.sql', '002-b.sql', '010-d.sql'], 1)\` → \`["002-b.sql", "003-c.sql", "010-d.sql"]\`
- \`migrationPlan(['001-a.sql'], 1)\` → \`[]\``, hi: `Function \`migrationPlan\` likho. Database badlaav numbered files (\`'003-add-mail.sql'\`). \`done\` aakhri chala number: kaunse baaki, order mein?

- \`migrationPlan(['003-c.sql', '001-a.sql', '002-b.sql', '010-d.sql'], 1)\` → \`["002-b.sql", "003-c.sql", "010-d.sql"]\`
- \`migrationPlan(['001-a.sql'], 1)\` → \`[]\`` }, starter: `function migrationPlan(files, done) {
  
}`, solution: `function migrationPlan(files, done) {
  return files
    .filter((f) => parseInt(f, 10) > done)
    .sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
}`, test: `return jsx({"f":"migrationPlan","args":["['003-c.sql', '001-a.sql', '002-b.sql', '010-d.sql'], 1","['001-a.sql'], 1"]},["[\\"002-b.sql\\", \\"003-c.sql\\", \\"010-d.sql\\"]","[]"]);` } },
  ],
};
