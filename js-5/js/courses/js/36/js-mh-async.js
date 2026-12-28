export default {
  id: 'js-mh-async',
  title: { en: 'Asynchronous code under pressure', hi: 'Async code dabaav mein' },
  blocks: [
    { en: 'Networks are slow, fail, and answer in the wrong order. These tools are part of every big application. In the tests the functions themselves give promises.', hi: 'Networks slow hain, fail hote hain, galat order mein jawab dete hain. Ye tools har badi application mein hain. Tests mein functions khud promises dete hain.' },
    { exercise: { task: { en: `Write the function \`mapLimited\`. Work through a list with an async function, but never more than \`limit\` at once; results in the order of the list.

- \`mapLimited([30, 10, 20], 2, (ms) => new Promise((r) => setTimeout(() => r(ms * 2), ms)))\` → \`[60, 20, 40]\`
- \`mapLimited([], 3, async (x) => x)\` → \`[]\``, hi: `Function \`mapLimited\` likho. Async function se list par kaam, par ek saath \`limit\` se zyada nahi; results list ke order mein.

- \`mapLimited([30, 10, 20], 2, (ms) => new Promise((r) => setTimeout(() => r(ms * 2), ms)))\` → \`[60, 20, 40]\`
- \`mapLimited([], 3, async (x) => x)\` → \`[]\`` }, starter: `async function mapLimited(list, limit, f) {
  
}`, solution: `async function mapLimited(list, limit, f) {
  const out = [];
  let next = 0;
  const worker = async () => {
    while (next < list.length) {
      const i = next++;
      out[i] = await f(list[i], i);
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(limit, list.length) }, worker),
  );
  return out;
}`, test: 'return jsx({"f":"mapLimited","args":["[30, 10, 20], 2, (ms) => new Promise((r) => setTimeout(() => r(ms * 2), ms))","[], 3, async (x) => x"]},[{"soon":"[60, 20, 40]"},{"soon":"[]"}]);' } },
    { exercise: { task: { en: `Write the function \`retryUntil\`. Call \`f(attempt)\` (1, 2, …) until it succeeds, at most \`max\` times; after each failure wait 5 ms, then 10, 20 … All failed: \`'gave up: '\` plus the last message.

- \`retryUntil(async (n) => { if (n < 3) throw Error('busy'); return \`ok after \${n}\`; }, 5)\` → \`"ok after 3"\`
- \`retryUntil(async () => { throw Error('down'); }, 2)\` → \`"gave up: down"\``, hi: `Function \`retryUntil\` likho. \`f(attempt)\` (1, 2, …) tab tak bulao jab tak chale, zyada se zyada \`max\` baar; har fail ke baad 5 ms, phir 10, 20 … Sab fail: \`'gave up: '\` plus aakhri message.

- \`retryUntil(async (n) => { if (n < 3) throw Error('busy'); return \`ok after \${n}\`; }, 5)\` → \`"ok after 3"\`
- \`retryUntil(async () => { throw Error('down'); }, 2)\` → \`"gave up: down"\`` }, starter: `async function retryUntil(f, max) {
  
}`, solution: `async function retryUntil(f, max) {
  let last;
  for (let n = 1; n <= max; n++) {
    try {
      return await f(n);
    } catch (error) {
      last = error;
      if (n < max)
        await new Promise((r) => setTimeout(r, 5 * 2 ** (n - 1)));
    }
  }
  return \`gave up: \${last.message}\`;
}`, test: `return jsx({"f":"retryUntil","args":["async (n) => { if (n < 3) throw Error('busy'); return \`ok after \${n}\`; }, 5","async () => { throw Error('down'); }, 2"]},[{"soon":"\\"ok after 3\\""},{"soon":"\\"gave up: down\\""}]);` } },
    { exercise: { task: { en: `Write the function \`firstGood\`. Ask several servers one after the other: start the next one if the earlier ones have not answered within \`ms\`, or at once if one fails. The first good answer wins; all failed: \`null\`.

- \`firstGood([async () => { throw Error('x'); }, async () => 'second'], 500)\` → \`"second"\`
- \`firstGood([async () => { throw Error('x'); }], 5)\` → \`null\``, hi: `Function \`firstGood\` likho. Kai servers se ek ke baad ek poochho: pichhle \`ms\` mein jawab na dein toh agla shuru, fail ho toh turant. Pehla achha jawab jeete; sab fail: \`null\`.

- \`firstGood([async () => { throw Error('x'); }, async () => 'second'], 500)\` → \`"second"\`
- \`firstGood([async () => { throw Error('x'); }], 5)\` → \`null\`` }, starter: `function firstGood(servers, ms) {
  
}`, solution: `function firstGood(servers, ms) {
  return new Promise((resolve) => {
    let next = 0;
    let failed = 0;
    let timer;
    const start = () => {
      clearTimeout(timer);
      if (next >= servers.length) return;
      const ask = servers[next++];
      timer = setTimeout(start, ms);
      ask().then(
        (x) => {
          clearTimeout(timer);
          next = servers.length;
          resolve(x);
        },
        () => {
          failed++;
          if (failed === servers.length) resolve(null);
          else start();
        },
      );
    };
    start();
  });
}`, test: `return jsx({"f":"firstGood","args":["[() => new Promise((r) => setTimeout(() => r('slow'), 80)), () => new Promise((r) => setTimeout(() => r('fast'), 5))], 15","[async () => { throw Error('x'); }, async () => 'second'], 500","[async () => { throw Error('x'); }], 5"]},[{"soon":"\\"fast\\""},{"soon":"\\"second\\""},{"soon":"null"}]);` } },
    { exercise: { task: { en: `Write the function \`sharedCalls\`. Many parts of a page ask for the same thing at the same time: make \`once(load)\` so that equal keys that are still on the way share **one** request; later calls ask again. Give the results of \`keys\` and how often \`load\` ran.

- \`sharedCalls(['a', 'b', 'a', 'a'])\` → \`[["A", "B", "A", "A"], 2]\`
- \`sharedCalls([])\` → \`[[], 0]\``, hi: `Function \`sharedCalls\` likho. Page ke kai hisse ek hi cheez ek saath maangte hain: raaste mein same keys **ek** request baantein; baad mein phir poochho. \`keys\` ke results aur \`load\` kitni baar.

- \`sharedCalls(['a', 'b', 'a', 'a'])\` → \`[["A", "B", "A", "A"], 2]\`
- \`sharedCalls([])\` → \`[[], 0]\`` }, starter: `async function sharedCalls(keys) {
  
}`, solution: `async function sharedCalls(keys) {
  let calls = 0;
  const load = async (key) => {
    calls++;
    await new Promise((r) => setTimeout(r, 5));
    return key.toUpperCase();
  };
  const running = new Map();
  const once = (key) => {
    if (!running.has(key))
      running.set(
        key,
        load(key).finally(() => running.delete(key)),
      );
    return running.get(key);
  };
  const results = await Promise.all(keys.map(once));
  return [results, calls];
}`, test: `return jsx({"f":"sharedCalls","args":["['a', 'b', 'a', 'a']","[]"]},[{"soon":"[[\\"A\\", \\"B\\", \\"A\\", \\"A\\"], 2]"},{"soon":"[[], 0]"}]);` } },
    { exercise: { task: { en: `Write the function \`latestOnly\`. Somebody types \`t\`, \`te\`, \`tea\`: answers arrive in any order, but only the answer to the **newest** question may be shown. \`[text, delay]\`, all started one after the other without waiting; give the list of what is shown.

- \`latestOnly([['t', 30], ['te', 5], ['tea', 15]])\` → \`["tea"]\`
- \`latestOnly([['a', 1]])\` → \`["a"]\``, hi: `Function \`latestOnly\` likho. Koi \`t\`, \`te\`, \`tea\` type karta hai: jawab kisi bhi order mein, par sirf **sabse naye** sawaal ka jawab dikhe. \`[text, delay]\`, sab bina ruke shuru; jo dikha uski list do.

- \`latestOnly([['t', 30], ['te', 5], ['tea', 15]])\` → \`["tea"]\`
- \`latestOnly([['a', 1]])\` → \`["a"]\`` }, starter: `async function latestOnly(questions) {
  
}`, solution: `async function latestOnly(questions) {
  const shown = [];
  let newest = 0;
  const ask = async ([text, delay]) => {
    const mine = ++newest;
    await new Promise((r) => setTimeout(r, delay));
    if (mine === newest) shown.push(text);
  };
  await Promise.all(questions.map(ask));
  return shown;
}`, test: `return jsx({"f":"latestOnly","args":["[['t', 30], ['te', 5], ['tea', 15]]","[['a', 1]]"]},[{"soon":"[\\"tea\\"]"},{"soon":"[\\"a\\"]"}]);` } },
    { exercise: { task: { en: `Write the function \`batchLoads\`. The *data loader* trick: \`load(id)\` is called many times in one moment, but one single request with all ids (without doubles) goes out (\`queueMicrotask\`). Give the results and the lists of ids that were sent.

- \`batchLoads([3, 1, 3, 2])\` → \`[["user 3", "user 1", "user 3", "user 2"], [[3, 1, 2]]]\`
- \`batchLoads([7])\` → \`[["user 7"], [[7]]]\``, hi: `Function \`batchLoads\` likho. *Data loader* trick: \`load(id)\` ek pal mein kai baar, par saari ids (bina double) ki ek hi request (\`queueMicrotask\`). Results aur bheji gayi id lists do.

- \`batchLoads([3, 1, 3, 2])\` → \`[["user 3", "user 1", "user 3", "user 2"], [[3, 1, 2]]]\`
- \`batchLoads([7])\` → \`[["user 7"], [[7]]]\`` }, starter: `async function batchLoads(ids) {
  
}`, solution: `async function batchLoads(ids) {
  const sent = [];
  const askServer = async (list) => {
    sent.push(list);
    return Object.fromEntries(list.map((id) => [id, \`user \${id}\`]));
  };
  let waiting = null;
  const load = (id) => {
    if (!waiting) {
      const batch = { ids: new Set() };
      batch.answer = new Promise((resolve) => {
        queueMicrotask(() => {
          waiting = null;
          resolve(askServer([...batch.ids]));
        });
      });
      waiting = batch;
    }
    waiting.ids.add(id);
    return waiting.answer.then((all) => all[id]);
  };
  return [await Promise.all(ids.map(load)), sent];
}`, test: 'return jsx({"f":"batchLoads","args":["[3, 1, 3, 2]","[7]"]},[{"soon":"[[\\"user 3\\", \\"user 1\\", \\"user 3\\", \\"user 2\\"], [[3, 1, 2]]]"},{"soon":"[[\\"user 7\\"], [[7]]]"}]);' } },
    { exercise: { task: { en: `Write the function \`mutexOrder\`. Two async functions read and write the same balance and disturb each other. Build a lock \`run(task)\` that lets one after the other in. Result of taking all \`amounts\` from \`balance\` (each time: read, wait 2 ms, write).

- \`mutexOrder(100, [10, 20, 30])\` → \`40\`
- \`mutexOrder(5, [])\` → \`5\``, hi: `Function \`mutexOrder\` likho. Do async functions ek hi balance padhte-likhte hain aur gadbad. Lock \`run(task)\` banao jo ek-ek ko andar jaane de. \`balance\` se saare \`amounts\` nikalne ka result (har baar: padho, 2 ms ruko, likho).

- \`mutexOrder(100, [10, 20, 30])\` → \`40\`
- \`mutexOrder(5, [])\` → \`5\`` }, starter: `async function mutexOrder(balance, amounts) {
  
}`, solution: `async function mutexOrder(balance, amounts) {
  let last = Promise.resolve();
  const run = (task) => {
    const mine = last.then(task);
    last = mine.catch(() => {});
    return mine;
  };
  const take = async (x) => {
    const now = balance;
    await new Promise((r) => setTimeout(r, 2));
    balance = now - x;
  };
  await Promise.all(amounts.map((x) => run(() => take(x))));
  return balance;
}`, test: 'return jsx({"f":"mutexOrder","args":["100, [10, 20, 30]","5, []"]},[{"soon":"40"},{"soon":"5"}]);' } },
    { exercise: { task: { en: `Write the function \`circuitBreaker\`. After \`limit\` failures in a row nobody asks the broken server any more: the **circuit breaker** answers \`'closed shop'\` at once until \`rest\` calls have passed; then one test call is allowed. \`answers\`: true/false per real call. List of what each of \`n\` calls gives: \`'ok'\`, \`'failed'\`, \`'closed shop'\`.

- \`circuitBreaker([true, false, false, true], 2, 2, 7)\` → \`["ok", "failed", "failed", "closed shop", "closed shop", "ok", "ok"]\`
- \`circuitBreaker([true, true], 1, 1, 2)\` → \`["ok", "ok"]\``, hi: `Function \`circuitBreaker\` likho. Lagataar \`limit\` fail ke baad toote server se koi nahi poochhta: **circuit breaker** \`rest\` calls tak turant \`'closed shop'\` de; phir ek test call. \`answers\`: har asli call ka true/false. \`n\` calls ke results.

- \`circuitBreaker([true, false, false, true], 2, 2, 7)\` → \`["ok", "failed", "failed", "closed shop", "closed shop", "ok", "ok"]\`
- \`circuitBreaker([true, true], 1, 1, 2)\` → \`["ok", "ok"]\`` }, starter: `function circuitBreaker(answers, limit, rest, n) {
  
}`, solution: `function circuitBreaker(answers, limit, rest, n) {
  let real = 0;
  let failures = 0;
  let blocked = 0;
  return Array.from({ length: n }, () => {
    if (blocked > 0) {
      blocked--;
      return 'closed shop';
    }
    if (answers[real++ % answers.length]) {
      failures = 0;
      return 'ok';
    }
    failures++;
    if (failures >= limit) blocked = rest;
    return 'failed';
  });
}`, test: 'return jsx({"f":"circuitBreaker","args":["[true, false, false, true], 2, 2, 7","[true, true], 1, 1, 2"]},["[\\"ok\\", \\"failed\\", \\"failed\\", \\"closed shop\\", \\"closed shop\\", \\"ok\\", \\"ok\\"]","[\\"ok\\", \\"ok\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`pipeStream\`. Async generators as a pipe: \`numbers\` → only even ones → squared → at most \`n\`. The source must stop when nobody needs more. Give \`[results, how many were read]\`.

- \`pipeStream([1, 2, 3, 4, 5, 6, 7, 8], 2)\` → \`[[4, 16], 4]\`
- \`pipeStream([1, 3], 5)\` → \`[[], 2]\``, hi: `Function \`pipeStream\` likho. Async generators ki pipe: \`numbers\` → sirf even → square → zyada se zyada \`n\`. Zaroorat khatam toh source bhi ruke. \`[results, kitne padhe]\` do.

- \`pipeStream([1, 2, 3, 4, 5, 6, 7, 8], 2)\` → \`[[4, 16], 4]\`
- \`pipeStream([1, 3], 5)\` → \`[[], 2]\`` }, starter: `async function pipeStream(numbers, n) {
  
}`, solution: `async function pipeStream(numbers, n) {
  let read = 0;
  async function* source() {
    for (const x of numbers) {
      read++;
      yield x;
    }
  }
  async function* even(input) {
    for await (const x of input) if (x % 2 === 0) yield x;
  }
  async function* square(input) {
    for await (const x of input) yield x * x;
  }
  const out = [];
  if (n > 0) {
    for await (const x of square(even(source()))) {
      out.push(x);
      if (out.length === n) break;
    }
  }
  return [out, read];
}`, test: 'return jsx({"f":"pipeStream","args":["[1, 2, 3, 4, 5, 6, 7, 8], 2","[1, 3], 5"]},[{"soon":"[[4, 16], 4]"},{"soon":"[[], 2]"}]);' } },
  ],
};
