export default {
  id: 'js-nd-real',
  title: { en: 'Real servers: queues, caching, scheduling, deployment', hi: 'Asli servers: queues, caching, scheduling, deployment' },
  blocks: [
    { en: `What comes after "it works on my computer":

- **Database**: PostgreSQL (\`pg\`), SQLite (\`node:sqlite\`), MongoDB; or an ORM such as Prisma or Drizzle
- **Cache** (Redis): expensive answers are kept for some seconds
- **Queue**: slow work (mails, pictures) is done later by another process, with retries
- **Cron**: "every night at 2"
- **Several processes**: \`node:cluster\`, \`worker_threads\`, PM2, containers (Docker)
- **Shutting down gently**: on \`SIGTERM\` take no new requests, finish the old ones, close the database
- **Watching**: logs as JSON, metrics, \`/health\`, alarms
- **Where?** A small server (VPS), a platform (Render, Railway, Fly.io), serverless functions (Vercel, AWS Lambda, Cloudflare Workers)

The exercises are the hearts of these things, small enough to write yourself.`, hi: `"Mere computer par chalta hai" ke baad kya aata hai:

- **Database**: PostgreSQL (\`pg\`), SQLite (\`node:sqlite\`), MongoDB; ya ORM jaise Prisma, Drizzle
- **Cache** (Redis): mehnge jawab kuch second rakhe jaate hain
- **Queue**: slow kaam (mails, pictures) baad mein doosra process, retries ke saath
- **Cron**: "har raat 2 baje"
- **Kai processes**: \`node:cluster\`, \`worker_threads\`, PM2, containers (Docker)
- **Aaram se band hona**: \`SIGTERM\` par nayi requests nahi, purani poori, database band
- **Nazar**: logs JSON mein, metrics, \`/health\`, alarms
- **Kahan?** Chhota server (VPS), platform (Render, Railway, Fly.io), serverless functions (Vercel, AWS Lambda, Cloudflare Workers)

Exercises inhi cheezon ke dil hain, khud likhne jitne chhote.` },
    { exercise: { task: { en: 'Write a class `TtlCache(ms)`: `set(key, value)`, `get(key)` (undefined when it is older than `ms`), `size` (only fresh ones). The clock comes in as a function, for testing: `new TtlCache(100, () => time)`.', hi: 'Class `TtlCache(ms)` likho: `set(key, value)`, `get(key)` (`ms` se purana ho toh undefined), `size` (sirf taaza). Test ke liye ghadi function mein: `new TtlCache(100, () => time)`.' }, starter: '', solution: `class TtlCache {
  #map = new Map();
  constructor(ms, now = Date.now) {
    this.ms = ms;
    this.now = now;
  }
  set(key, value) {
    this.#map.set(key, { value, until: this.now() + this.ms });
  }
  get(key) {
    const item = this.#map.get(key);
    if (!item || item.until <= this.now()) {
      this.#map.delete(key);
      return undefined;
    }
    return item.value;
  }
  get size() {
    for (const key of [...this.#map.keys()]) this.get(key);
    return this.#map.size;
  }
}`, test: `return jsx({"do":[["x","(() => { let t = 0; const c = new TtlCache(100, () => t); c.set('a', 1); t = 50; c.set('b', 2); const x = [c.get('a'), c.size]; t = 120; return [x, c.get('a') === undefined, c.get('b'), c.size]; })()"]]},["[[1, 2], true, 2, 1]"]);` } },
    { exercise: { task: { en: 'Write a class `Queue(limit)`: `add(job)` (an async function) gives a promise with its result; never more than `limit` jobs run at the same time, the others wait in line.', hi: 'Class `Queue(limit)` likho: `add(job)` (async function) uske result ka promise de; ek saath `limit` se zyada jobs nahi, baaki line mein.' }, starter: '', solution: `class Queue {
  #waiting = [];
  #running = 0;
  constructor(limit) {
    this.limit = limit;
  }
  add(job) {
    return new Promise((resolve, reject) => {
      this.#waiting.push({ job, resolve, reject });
      this.#next();
    });
  }
  #next() {
    if (this.#running >= this.limit || !this.#waiting.length) return;
    const { job, resolve, reject } = this.#waiting.shift();
    this.#running++;
    Promise.resolve()
      .then(job)
      .then(resolve, reject)
      .finally(() => {
        this.#running--;
        this.#next();
      });
  }
}`, test: `return jsx({"do":[["x","(async () => { const q = new Queue(2); let now = 0; let most = 0; const job = (n) => async () => { now++; most = Math.max(most, now); await new Promise((r) => setTimeout(r, 10)); now--; return n * 2; }; const all = await Promise.all([1, 2, 3, 4, 5].map((n) => q.add(job(n)))); return [all, most]; })()"],["x","(async () => { const q = new Queue(1); const bad = await q.add(async () => { throw new Error('no'); }).catch((e) => e.message); return [bad, await q.add(async () => 'still works')]; })()"]]},["[[2, 4, 6, 8, 10], 2]","[\\"no\\", \\"still works\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`cronMatches\`. Does a time fit a cron rule \`'minute hour day month weekday'\`? Each part is \`*\`, a number, a list \`1,2\`, a range \`1-5\` or \`*/n\`. The time comes as \`[minute, hour, day, month, weekday]\`.

- \`cronMatches('0 2 * * *', [0, 2, 15, 6, 3])\` → \`true\`
- \`cronMatches('*/15 9-17 * * 1-5', [30, 12, 1, 1, 5])\` → \`true\``, hi: `Function \`cronMatches\` likho. Kya time cron rule \`'minute hour day month weekday'\` mein fit hai? Har hissa \`*\`, number, list \`1,2\`, range \`1-5\` ya \`*/n\`. Time \`[minute, hour, day, month, weekday]\`.

- \`cronMatches('0 2 * * *', [0, 2, 15, 6, 3])\` → \`true\`
- \`cronMatches('*/15 9-17 * * 1-5', [30, 12, 1, 1, 5])\` → \`true\`` }, starter: `function cronMatches(rule, time) {
  
}`, solution: `function cronMatches(rule, time) {
  return rule.split(' ').every((part, i) =>
    part.split(',').some((p) => {
      if (p === '*') return true;
      if (p.startsWith('*/')) return time[i] % Number(p.slice(2)) === 0;
      const [a, b = a] = p.split('-').map(Number);
      return time[i] >= a && time[i] <= b;
    }),
  );
}`, test: `return jsx({"f":"cronMatches","args":["'0 2 * * *', [0, 2, 15, 6, 3]","'*/15 9-17 * * 1-5', [30, 12, 1, 1, 5]","'*/15 9-17 * * 1-5', [30, 12, 1, 1, 6]","'5,35 * * * *', [35, 0, 1, 1, 0]"]},["true","true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`logLine\`. One line of JSON for the log: \`level\`, \`msg\`, then the other fields; the values of \`password\` and \`token\` are replaced by \`'***'\`.

- \`logLine('info', 'login', { user: 1, password: 'tea' })\` → \`"{\\"level\\":\\"info\\",\\"msg\\":\\"login\\",\\"user\\":1,\\"password\\":\\"***\\"}"\`
- \`logLine('error', 'x', {})\` → \`"{\\"level\\":\\"error\\",\\"msg\\":\\"x\\"}"\``, hi: `Function \`logLine\` likho. Log ke liye JSON ki ek line: \`level\`, \`msg\`, phir baaki fields; \`password\` aur \`token\` ki values \`'***'\`.

- \`logLine('info', 'login', { user: 1, password: 'tea' })\` → \`"{\\"level\\":\\"info\\",\\"msg\\":\\"login\\",\\"user\\":1,\\"password\\":\\"***\\"}"\`
- \`logLine('error', 'x', {})\` → \`"{\\"level\\":\\"error\\",\\"msg\\":\\"x\\"}"\`` }, starter: `function logLine(level, msg, fields) {
  
}`, solution: `function logLine(level, msg, fields) {
  return JSON.stringify({
    level,
    msg,
    ...Object.fromEntries(
      Object.entries(fields).map(([k, v]) => [
        k,
        ['password', 'token'].includes(k) ? '***' : v,
      ]),
    ),
  });
}`, test: `return jsx({"f":"logLine","args":["'info', 'login', { user: 1, password: 'tea' }","'error', 'x', {}"]},["\\"{\\\\\\"level\\\\\\":\\\\\\"info\\\\\\",\\\\\\"msg\\\\\\":\\\\\\"login\\\\\\",\\\\\\"user\\\\\\":1,\\\\\\"password\\\\\\":\\\\\\"***\\\\\\"}\\"","\\"{\\\\\\"level\\\\\\":\\\\\\"error\\\\\\",\\\\\\"msg\\\\\\":\\\\\\"x\\\\\\"}\\""]);` } },
    { exercise: { task: { en: `Write the function \`tokenBucket\`. Rate limit with a bucket: it holds \`size\` tokens, gets one new token every \`every\` ms (never more than \`size\`), each request takes one. Which requests (times in ms, ascending) are allowed?

- \`tokenBucket([0, 1, 2, 3], 2, 1000)\` → \`[true, true, false, false]\`
- \`tokenBucket([0, 500, 1000, 1500, 2000], 1, 1000)\` → \`[true, false, true, false, true]\``, hi: `Function \`tokenBucket\` likho. Bucket se rate limit: \`size\` tokens, har \`every\` ms ek naya (\`size\` se zyada nahi), har request ek leti hai. Kaunsi requests (time ms, badhte) allowed?

- \`tokenBucket([0, 1, 2, 3], 2, 1000)\` → \`[true, true, false, false]\`
- \`tokenBucket([0, 500, 1000, 1500, 2000], 1, 1000)\` → \`[true, false, true, false, true]\`` }, starter: `function tokenBucket(times, size, every) {
  
}`, solution: `function tokenBucket(times, size, every) {
  let tokens = size;
  let last = 0;
  return times.map((t) => {
    tokens = Math.min(size, tokens + (t - last) / every);
    last = t;
    if (tokens < 1) return false;
    tokens--;
    return true;
  });
}`, test: 'return jsx({"f":"tokenBucket","args":["[0, 1, 2, 3], 2, 1000","[0, 500, 1000, 1500, 2000], 1, 1000"]},["[true, true, false, false]","[true, false, true, false, true]"]);' } },
    { exercise: { task: { en: `Write the function \`pickServer\`. A load balancer: send each of \`n\` requests to the server with the fewest so far (the first of equals); servers that are \`down\` get nothing. Give the counts.

- \`pickServer(5, [{ name: 'a' }, { name: 'b' }])\` → \`{ a: 3, b: 2 }\`
- \`pickServer(4, [{ name: 'a' }, { name: 'b', down: true }, { name: 'c' }])\` → \`{ a: 2, b: 0, c: 2 }\``, hi: `Function \`pickServer\` likho. Load balancer: \`n\` requests mein har ek sabse kam wale server ko (barabar ho toh pehla); \`down\` wale ko kuch nahi. Ginti do.

- \`pickServer(5, [{ name: 'a' }, { name: 'b' }])\` → \`{ a: 3, b: 2 }\`
- \`pickServer(4, [{ name: 'a' }, { name: 'b', down: true }, { name: 'c' }])\` → \`{ a: 2, b: 0, c: 2 }\`` }, starter: `function pickServer(n, servers) {
  
}`, solution: `function pickServer(n, servers) {
  const count = Object.fromEntries(servers.map((s) => [s.name, 0]));
  const up = servers.filter((s) => !s.down).map((s) => s.name);
  for (let i = 0; i < n; i++)
    count[up.reduce((m, s) => (count[s] < count[m] ? s : m))]++;
  return count;
}`, test: `return jsx({"f":"pickServer","args":["5, [{ name: 'a' }, { name: 'b' }]","4, [{ name: 'a' }, { name: 'b', down: true }, { name: 'c' }]"]},["{ a: 3, b: 2 }","{ a: 2, b: 0, c: 2 }"]);` } },
    { exercise: { task: { en: `Write the function \`retryDelays\`. Waiting times before each new try: \`base\`, doubled each time, at most \`max\`, \`tries\` numbers.

- \`retryDelays(100, 1000, 5)\` → \`[100, 200, 400, 800, 1000]\`
- \`retryDelays(50, 60, 3)\` → \`[50, 60, 60]\``, hi: `Function \`retryDelays\` likho. Har nayi koshish se pehle ka intezaar: \`base\`, har baar double, zyada se zyada \`max\`, \`tries\` numbers.

- \`retryDelays(100, 1000, 5)\` → \`[100, 200, 400, 800, 1000]\`
- \`retryDelays(50, 60, 3)\` → \`[50, 60, 60]\`` }, starter: `function retryDelays(base, max, tries) {
  
}`, solution: `function retryDelays(base, max, tries) {
  return Array.from({ length: tries }, (_, i) =>
    Math.min(max, base * 2 ** i),
  );
}`, test: 'return jsx({"f":"retryDelays","args":["100, 1000, 5","50, 60, 3"]},["[100, 200, 400, 800, 1000]","[50, 60, 60]"]);' } },
    { quiz: [{ q: { en: 'Sending the welcome mail takes 4 seconds. What does a good server do?', hi: 'Welcome mail bhejne mein 4 second. Achha server kya karta hai?' }, options: [{ en: 'The user waits 4 seconds', hi: 'User 4 second ruke' }, { en: 'It answers at once and puts the mail into a queue', hi: 'Turant jawab, mail queue mein' }, { en: 'It sends no mail', hi: 'Mail nahi bhejta' }], answer: 1, why: { en: 'If the mail server is down, the queue tries again later.', hi: 'Mail server band ho toh queue baad mein phir try karti hai.' } }] },
  ],
};
