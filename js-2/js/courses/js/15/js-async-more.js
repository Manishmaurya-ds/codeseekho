export default {
  id: 'js-async-more',
  title: { en: 'Practice 2: waiting in every form', hi: 'Practice 2: har tarah ka intezaar' },
  blocks: [
    { en: 'Say aloud for each task: what may run at the same time, and what has to wait? This one question solves most async problems.', hi: 'Har task par bolo: kya ek saath chal sakta hai, kisko rukna hai? Yahi ek sawaal zyadatar async problems hal karta hai.' },
    { exercise: { task: { en: `Write the function \`slowestOf\`. All run at the same time: \`jobs\` are durations in ms. How long does everything take together, and how long one after the other? No real waiting.

- \`slowestOf([30, 10, 20])\` → \`[30, 60]\`
- \`slowestOf([])\` → \`[0, 0]\``, hi: `Function \`slowestOf\` likho. Sab ek saath: \`jobs\` durations ms mein. Saath mein kul kitna, aur ek ke baad ek kitna? Asli waiting nahi.

- \`slowestOf([30, 10, 20])\` → \`[30, 60]\`
- \`slowestOf([])\` → \`[0, 0]\`` }, starter: `function slowestOf(jobs) {
  
}`, solution: `function slowestOf(jobs) {
  return [Math.max(0, ...jobs), jobs.reduce((a, b) => a + b, 0)];
}`, test: 'return jsx({"f":"slowestOf","args":["[30, 10, 20]","[]"]},["[30, 60]","[0, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`settleOrder\`. \`[name, ms]\` are started at the same moment; give the names in the order in which they finish (really wait).

- \`settleOrder([['a', 30], ['b', 5], ['c', 15]])\` → \`["b", "c", "a"]\`
- \`settleOrder([])\` → \`[]\``, hi: `Function \`settleOrder\` likho. \`[name, ms]\` ek saath shuru; jis order mein khatam hon us order mein naam do (sach mein ruko).

- \`settleOrder([['a', 30], ['b', 5], ['c', 15]])\` → \`["b", "c", "a"]\`
- \`settleOrder([])\` → \`[]\`` }, starter: `async function settleOrder(jobs) {
  
}`, solution: `async function settleOrder(jobs) {
  const order = [];
  await Promise.all(
    jobs.map(async ([name, ms]) => {
      await new Promise((r) => setTimeout(r, ms));
      order.push(name);
    }),
  );
  return order;
}`, test: `return jsx({"f":"settleOrder","args":["[['a', 30], ['b', 5], ['c', 15]]","[]"]},[{"soon":"[\\"b\\", \\"c\\", \\"a\\"]"},{"soon":"[]"}]);` } },
    { exercise: { task: { en: `Write the function \`firstTwo\`. The values of the first two promises that succeed, in the order in which they arrive; fewer than two: what there is.

- \`firstTwo([Promise.resolve(1), Promise.reject(2)])\` → \`[1]\``, hi: `Function \`firstTwo\` likho. Pehle do safal promises ki values, aane ke order mein; do se kam: jo hain.

- \`firstTwo([Promise.resolve(1), Promise.reject(2)])\` → \`[1]\`` }, starter: `function firstTwo(promises) {
  
}`, solution: `function firstTwo(promises) {
  return new Promise((resolve) => {
    const good = [];
    let left = promises.length;
    const step = () => {
      left--;
      if (good.length === 2 || left === 0) resolve(good.slice(0, 2));
    };
    for (const p of promises) {
      p.then((x) => {
        good.push(x);
        step();
      }, step);
    }
  });
}`, test: `return jsx({"f":"firstTwo","args":["[new Promise((r) => setTimeout(() => r('slow'), 40)), Promise.reject('x'), new Promise((r) => setTimeout(() => r('a'), 5)), new Promise((r) => setTimeout(() => r('b'), 15))]","[Promise.resolve(1), Promise.reject(2)]"]},[{"soon":"[\\"a\\", \\"b\\"]"},{"soon":"[1]"}]);` } },
    { exercise: { task: { en: `Write the function \`stepsWithLog\`. Run async steps \`{ name, run }\` in order and note \`'start a'\`, \`'end a'\`, on an error \`'fail b'\` and stop.

- \`stepsWithLog([])\` → \`[]\``, hi: `Function \`stepsWithLog\` likho. Async steps \`{ name, run }\` order mein, \`'start a'\`, \`'end a'\` likho, error par \`'fail b'\` aur ruko.

- \`stepsWithLog([])\` → \`[]\`` }, starter: `async function stepsWithLog(steps) {
  
}`, solution: `async function stepsWithLog(steps) {
  const log = [];
  for (const { name, run } of steps) {
    log.push(\`start \${name}\`);
    try {
      await run();
      log.push(\`end \${name}\`);
    } catch {
      log.push(\`fail \${name}\`);
      break;
    }
  }
  return log;
}`, test: `return jsx({"f":"stepsWithLog","args":["[{ name: 'a', run: async () => 1 }, { name: 'b', run: async () => { throw 1; } }, { name: 'c', run: async () => 1 }]","[]"]},[{"soon":"[\\"start a\\", \\"end a\\", \\"start b\\", \\"fail b\\"]"},{"soon":"[]"}]);` } },
    { exercise: { task: { en: `Write the function \`chainThen\`. Without \`async\`/\`await\`: apply the functions one after the other to the start value with \`then\` (\`reduce\` over promises).

- \`chainThen(2, [(x) => x + 1, async (x) => x * 10])\` → \`30\`
- \`chainThen('a', [])\` → \`"a"\``, hi: `Function \`chainThen\` likho. \`async\`/\`await\` ke bina: functions ek ke baad ek start value par \`then\` se (promises par \`reduce\`).

- \`chainThen(2, [(x) => x + 1, async (x) => x * 10])\` → \`30\`
- \`chainThen('a', [])\` → \`"a"\`` }, starter: `function chainThen(start, fs) {
  
}`, solution: `function chainThen(start, fs) {
  return fs.reduce((p, f) => p.then(f), Promise.resolve(start));
}`, test: `return jsx({"f":"chainThen","args":["2, [(x) => x + 1, async (x) => x * 10]","'a', []"],"src":[["!/async|await/","Without \`async\` and \`await\`","Bina \`async\` aur \`await\`"]]},[{"soon":"30"},{"soon":"\\"a\\""}]);` } },
    { exercise: { task: { en: `Write the function \`cachedFor\`. Results are remembered for \`ms\` milliseconds (time is handed over): calls \`[key, time]\`; how often was \`load\` really called, and with which keys?

- \`cachedFor([['a', 0], ['a', 50], ['b', 60], ['a', 120]], 100)\` → \`["a", "b", "a"]\`
- \`cachedFor([], 10)\` → \`[]\``, hi: `Function \`cachedFor\` likho. Results \`ms\` milliseconds yaad (time diya jaata hai): calls \`[key, time]\`; \`load\` sach mein kaunsi keys par chala?

- \`cachedFor([['a', 0], ['a', 50], ['b', 60], ['a', 120]], 100)\` → \`["a", "b", "a"]\`
- \`cachedFor([], 10)\` → \`[]\`` }, starter: `function cachedFor(calls, ms) {
  
}`, solution: `function cachedFor(calls, ms) {
  const until = new Map();
  const loaded = [];
  for (const [key, time] of calls) {
    if (time < (until.get(key) ?? -Infinity)) continue;
    loaded.push(key);
    until.set(key, time + ms);
  }
  return loaded;
}`, test: `return jsx({"f":"cachedFor","args":["[['a', 0], ['a', 50], ['b', 60], ['a', 120]], 100","[], 10"]},["[\\"a\\", \\"b\\", \\"a\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`produceConsume\`. A producer puts numbers into a queue every 2 ms, a consumer takes them with \`await\` and doubles them; \`null\` ends it. Results.

- \`produceConsume([1, 2, 3])\` → \`[2, 4, 6]\`
- \`produceConsume([])\` → \`[]\``, hi: `Function \`produceConsume\` likho. Producer har 2 ms number queue mein daale, consumer \`await\` se le aur double kare; \`null\` khatam. Results.

- \`produceConsume([1, 2, 3])\` → \`[2, 4, 6]\`
- \`produceConsume([])\` → \`[]\`` }, starter: `async function produceConsume(numbers) {
  
}`, solution: `async function produceConsume(numbers) {
  const queue = [];
  let wake = () => {};
  const put = (x) => {
    queue.push(x);
    wake();
  };
  const take = async () => {
    while (!queue.length) {
      await new Promise((r) => {
        wake = r;
      });
    }
    return queue.shift();
  };
  (async () => {
    for (const n of numbers) {
      await new Promise((r) => setTimeout(r, 2));
      put(n);
    }
    put(null);
  })();
  const out = [];
  for (let x; (x = await take()) !== null;) out.push(x * 2);
  return out;
}`, test: 'return jsx({"f":"produceConsume","args":["[1, 2, 3]","[]"]},[{"soon":"[2, 4, 6]"},{"soon":"[]"}]);' } },
    { exercise: { task: { en: `Write the function \`abortAfter\`. An async job with 5 steps of 10 ms each looks at a signal before every step. It is cancelled after \`ms\`: give \`'done'\` or \`'stopped after n steps'\` for a job that is cancelled at once (0) or never (null).

- \`abortAfter(null)\` → \`"done"\`
- \`abortAfter(0)\` → \`"stopped after 0 steps"\``, hi: `Function \`abortAfter\` likho. 5 steps (10 ms) wala async kaam har step se pehle signal dekhe. \`ms\` baad cancel: turant (0) ya kabhi nahi (null) ke liye \`'done'\` ya \`'stopped after n steps'\`.

- \`abortAfter(null)\` → \`"done"\`
- \`abortAfter(0)\` → \`"stopped after 0 steps"\`` }, starter: `async function abortAfter(ms) {
  
}`, solution: `async function abortAfter(ms) {
  const controller = new AbortController();
  if (ms !== null) setTimeout(() => controller.abort(), ms);
  await new Promise((r) => setTimeout(r, 5));
  for (let step = 0; step < 5; step++) {
    if (controller.signal.aborted) return \`stopped after \${step} steps\`;
    await new Promise((r) => setTimeout(r, 10));
  }
  return 'done';
}`, test: 'return jsx({"f":"abortAfter","args":["null","0"]},[{"soon":"\\"done\\""},{"soon":"\\"stopped after 0 steps\\""}]);' } },
    { exercise: { task: { en: `Write the function \`roundTrips\`. A page needs \`n\` pieces, each request takes \`ms\`. The browser opens at most \`k\` connections. Total time?

- \`roundTrips(10, 100, 6)\` → \`200\`
- \`roundTrips(6, 100, 6)\` → \`100\``, hi: `Function \`roundTrips\` likho. Page ko \`n\` tukde chahiye, har request \`ms\`. Browser zyada se zyada \`k\` connections. Kul time?

- \`roundTrips(10, 100, 6)\` → \`200\`
- \`roundTrips(6, 100, 6)\` → \`100\`` }, starter: `function roundTrips(n, ms, k) {
  
}`, solution: `function roundTrips(n, ms, k) {
  return Math.ceil(n / k) * ms;
}`, test: 'return jsx({"f":"roundTrips","args":["10, 100, 6","6, 100, 6","0, 50, 2"]},["200","100","0"]);' } },
    { exercise: { task: { en: `Write the function \`fanIn\`. Merge several async generators into one list in the order in which the values arrive. Sources: lists of \`[value, ms to wait before it]\`.

- \`fanIn([[['a1', 5], ['a2', 40]], [['b1', 20], ['b2', 60]]])\` → \`["a1", "b1", "a2", "b2"]\`
- \`fanIn([])\` → \`[]\``, hi: `Function \`fanIn\` likho. Kai async generators ko ek list mein, values ke aane ke order mein. Sources: \`[value, pehle ka wait ms]\` ki lists.

- \`fanIn([[['a1', 5], ['a2', 40]], [['b1', 20], ['b2', 60]]])\` → \`["a1", "b1", "a2", "b2"]\`
- \`fanIn([])\` → \`[]\`` }, starter: `async function fanIn(sources) {
  
}`, solution: `async function fanIn(sources) {
  const out = [];
  async function* play(list) {
    for (const [value, ms] of list) {
      await new Promise((r) => setTimeout(r, ms));
      yield value;
    }
  }
  await Promise.all(
    sources.map(async (list) => {
      for await (const x of play(list)) out.push(x);
    }),
  );
  return out;
}`, test: `return jsx({"f":"fanIn","args":["[[['a1', 5], ['a2', 40]], [['b1', 20], ['b2', 60]]]","[]"]},[{"soon":"[\\"a1\\", \\"b1\\", \\"a2\\", \\"b2\\"]"},{"soon":"[]"}]);` } },
  ],
};
