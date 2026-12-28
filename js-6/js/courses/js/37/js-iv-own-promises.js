export default {
  id: 'js-iv-own-promises',
  title: { en: 'Rebuild the Promise helpers', hi: 'Promise helpers khud banao' },
  blocks: [
    { exercise: { task: { en: `Write the function \`ownAll\`. \`Promise.all\` from scratch: the results in the order of the list; the first rejection rejects. (Rejected: give its message with \`catch\`.)

- \`ownAll([new Promise((r) => setTimeout(() => r(1), 9)), 2, Promise.resolve(3)])\` → \`[1, 2, 3]\`
- \`ownAll([])\` → \`[]\``, hi: `Function \`ownAll\` likho. \`Promise.all\` zero se: results list ke order mein; pehla rejection reject. (Reject: \`catch\` se message do.)

- \`ownAll([new Promise((r) => setTimeout(() => r(1), 9)), 2, Promise.resolve(3)])\` → \`[1, 2, 3]\`
- \`ownAll([])\` → \`[]\`` }, starter: `function ownAll(list) {
  
}`, solution: `function ownAll(list) {
  return new Promise((resolve, reject) => {
    const out = [];
    let left = list.length;
    if (!left) resolve(out);
    list.forEach((p, i) =>
      Promise.resolve(p).then((x) => {
        out[i] = x;
        if (--left === 0) resolve(out);
      }, reject),
    );
  }).catch((e) => e.message);
}`, test: `return jsx({"f":"ownAll","args":["[new Promise((r) => setTimeout(() => r(1), 9)), 2, Promise.resolve(3)]","[]","[Promise.resolve(1), Promise.reject(Error('no'))]"],"src":[["!/Promise\\\\.all/","Without \`Promise.all\`","Bina \`Promise.all\`"]]},[{"soon":"[1, 2, 3]"},{"soon":"[]"},{"soon":"\\"no\\""}]);` } },
    { exercise: { task: { en: `Write the function \`ownSettled\`. \`Promise.allSettled\` from scratch: \`{ status: 'fulfilled', value }\` or \`{ status: 'rejected', reason }\` for each.

- \`ownSettled([Promise.resolve(1), Promise.reject('bad'), 3])\` → \`[{ status: "fulfilled", value: 1 }, { status: "rejected", reason: "bad" }, { status: "fulfilled", value: 3 }]\`
- \`ownSettled([])\` → \`[]\``, hi: `Function \`ownSettled\` likho. \`Promise.allSettled\` zero se: har ek \`{ status: 'fulfilled', value }\` ya \`{ status: 'rejected', reason }\`.

- \`ownSettled([Promise.resolve(1), Promise.reject('bad'), 3])\` → \`[{ status: "fulfilled", value: 1 }, { status: "rejected", reason: "bad" }, { status: "fulfilled", value: 3 }]\`
- \`ownSettled([])\` → \`[]\`` }, starter: `async function ownSettled(list) {
  
}`, solution: `async function ownSettled(list) {
  const out = [];
  for (const p of list.map((x) =>
    Promise.resolve(x).then(
      (value) => ({ status: 'fulfilled', value }),
      (reason) => ({ status: 'rejected', reason }),
    ),
  ))
    out.push(await p);
  return out;
}`, test: `return jsx({"f":"ownSettled","args":["[Promise.resolve(1), Promise.reject('bad'), 3]","[]"],"src":[["!/allSettled/","Without \`allSettled\`","Bina \`allSettled\`"]]},[{"soon":["[{ status: \\"fulfilled\\", value: 1 }, { status: \\"rejected\\", reason: \\"bad\\" }, { status: \\"fulfilled\\", value: 3 }]","[{ status: \\"fulfilled\\", value: 1 }, { reason: \\"bad\\", status: \\"rejected\\" }, { status: \\"fulfilled\\", value: 3 }]"]},{"soon":"[]"}]);` } },
    { exercise: { task: { en: `Write the function \`ownAny\`. \`Promise.any\` from scratch: the first success wins; all failed: the text \`'all failed: '\` plus the reasons joined with \`, \`.

- \`ownAny([Promise.reject('a'), new Promise((r) => setTimeout(() => r('late'), 9))])\` → \`"late"\`
- \`ownAny([Promise.reject('a'), Promise.reject('b')])\` → \`"all failed: a, b"\``, hi: `Function \`ownAny\` likho. \`Promise.any\` zero se: pehli safalta jeete; sab fail: \`'all failed: '\` plus reasons \`, \` se jude.

- \`ownAny([Promise.reject('a'), new Promise((r) => setTimeout(() => r('late'), 9))])\` → \`"late"\`
- \`ownAny([Promise.reject('a'), Promise.reject('b')])\` → \`"all failed: a, b"\`` }, starter: `function ownAny(list) {
  
}`, solution: `function ownAny(list) {
  return new Promise((resolve) => {
    const reasons = [];
    let failed = 0;
    list.forEach((p, i) =>
      Promise.resolve(p).then(resolve, (reason) => {
        reasons[i] = reason;
        if (++failed === list.length)
          resolve(\`all failed: \${reasons.join(', ')}\`);
      }),
    );
  });
}`, test: `return jsx({"f":"ownAny","args":["[Promise.reject('a'), new Promise((r) => setTimeout(() => r('late'), 9))]","[Promise.reject('a'), Promise.reject('b')]"],"src":[["!/Promise\\\\.any/","Without \`Promise.any\`","Bina \`Promise.any\`"]]},[{"soon":"\\"late\\""},{"soon":"\\"all failed: a, b\\""}]);` } },
    { exercise: { task: { en: `Write the function \`withTimeout\`. Give the result of the promise, or \`'too late'\` after \`ms\` milliseconds.

- \`withTimeout(new Promise((r) => setTimeout(() => r('tea'), 5)), 60)\` → \`"tea"\`
- \`withTimeout(new Promise((r) => setTimeout(() => r('tea'), 90)), 10)\` → \`"too late"\``, hi: `Function \`withTimeout\` likho. Promise ka result, ya \`ms\` milliseconds baad \`'too late'\`.

- \`withTimeout(new Promise((r) => setTimeout(() => r('tea'), 5)), 60)\` → \`"tea"\`
- \`withTimeout(new Promise((r) => setTimeout(() => r('tea'), 90)), 10)\` → \`"too late"\`` }, starter: `function withTimeout(promise, ms) {
  
}`, solution: `function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((r) => {
      setTimeout(() => r('too late'), ms);
    }),
  ]);
}`, test: `return jsx({"f":"withTimeout","args":["new Promise((r) => setTimeout(() => r('tea'), 5)), 60","new Promise((r) => setTimeout(() => r('tea'), 90)), 10"]},[{"soon":"\\"tea\\""},{"soon":"\\"too late\\""}]);` } },
    { exercise: { task: { en: `Write the function \`promisified\`. Old functions take a callback \`(error, result)\` as the last argument. Turn such a function into one that gives a promise, and call it with the arguments; error: its message.

- \`promisified((a, b, done) => done(null, a + b), 2, 3)\` → \`5\`
- \`promisified((done) => done(Error('no file')))\` → \`"no file"\``, hi: `Function \`promisified\` likho. Purane functions aakhri argument mein callback \`(error, result)\` lete hain. Aisa function promise dene wala banao, arguments se bulao; error: message.

- \`promisified((a, b, done) => done(null, a + b), 2, 3)\` → \`5\`
- \`promisified((done) => done(Error('no file')))\` → \`"no file"\`` }, starter: `function promisified(f, ...args) {
  
}`, solution: `function promisified(f, ...args) {
  const promisify =
    (g) =>
    (...given) =>
      new Promise((resolve, reject) => {
        g(...given, (error, result) =>
          error ? reject(error) : resolve(result),
        );
      });
  return promisify(f)(...args).catch((e) => e.message);
}`, test: `return jsx({"f":"promisified","args":["(a, b, done) => done(null, a + b), 2, 3","(done) => done(Error('no file'))"]},[{"soon":"5"},{"soon":"\\"no file\\""}]);` } },
    { exercise: { task: { en: `Write the function \`inSeries\`. Run async functions strictly one after the other, each gets the result of the one before (\`start\` for the first).

- \`inSeries([async (x) => x + 1, async (x) => x * 10], 1)\` → \`20\`
- \`inSeries([], 7)\` → \`7\``, hi: `Function \`inSeries\` likho. Async functions ek ke baad ek, har ek ko pichhle ka result (pehle ko \`start\`).

- \`inSeries([async (x) => x + 1, async (x) => x * 10], 1)\` → \`20\`
- \`inSeries([], 7)\` → \`7\`` }, starter: `async function inSeries(steps, start) {
  
}`, solution: `async function inSeries(steps, start) {
  let x = start;
  for (const f of steps) x = await f(x);
  return x;
}`, test: 'return jsx({"f":"inSeries","args":["[async (x) => x + 1, async (x) => x * 10], 1","[], 7"]},[{"soon":"20"},{"soon":"7"}]);' } },
    { exercise: { task: { en: `Write the function \`pollUntil\`. Ask every 3 ms until the answer is \`'done'\`, at most \`max\` times. How many questions were needed? Never: -1.

- \`pollUntil(['wait', 'wait', 'done'], 5)\` → \`3\`
- \`pollUntil(['wait', 'wait', 'wait'], 2)\` → \`-1\``, hi: `Function \`pollUntil\` likho. Har 3 ms mein poochho jab tak jawab \`'done'\`, zyada se zyada \`max\` baar. Kitne sawaal? Kabhi nahi: -1.

- \`pollUntil(['wait', 'wait', 'done'], 5)\` → \`3\`
- \`pollUntil(['wait', 'wait', 'wait'], 2)\` → \`-1\`` }, starter: `async function pollUntil(answers, max) {
  
}`, solution: `async function pollUntil(answers, max) {
  for (let n = 1; n <= max; n++) {
    if (answers[n - 1] === 'done') return n;
    await new Promise((r) => setTimeout(r, 3));
  }
  return -1;
}`, test: `return jsx({"f":"pollUntil","args":["['wait', 'wait', 'done'], 5","['wait', 'wait', 'wait'], 2"]},[{"soon":"3"},{"soon":"-1"}]);` } },
  ],
};
