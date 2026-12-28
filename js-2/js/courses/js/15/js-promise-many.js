export default {
  id: 'js-promise-many',
  title: { en: 'Several promises: all, allSettled, race, any', hi: 'Kai promises: all, allSettled, race, any' },
  blocks: [
    { en: `| Call | Fulfilled when | Rejected when |
|---|---|---|
| \`Promise.all(list)\` | **all** are there: a list of values | the first one fails |
| \`Promise.allSettled(list)\` | all are decided: \`{ status, value }\` or \`{ status, reason }\` | never |
| \`Promise.race(list)\` | the first one is decided (good or bad) | the first one failed |
| \`Promise.any(list)\` | the first **good** one | all fail: \`AggregateError\` |

\`all\` for "I need everything". \`allSettled\` for "show what worked". \`race\` for time limits. \`any\` for "several servers, the fastest wins".

Also useful: \`Promise.resolve(x)\`, \`Promise.reject(e)\`, \`Promise.withResolvers()\` (gives promise, resolve and reject in one), \`Promise.try(fn)\` (a function that may be async or not).`, hi: `| Call | Poora kab | Reject kab |
|---|---|---|
| \`Promise.all(list)\` | **saare** aa gaye: values ki list | pehla fail |
| \`Promise.allSettled(list)\` | sab tay: \`{ status, value }\` ya \`{ status, reason }\` | kabhi nahi |
| \`Promise.race(list)\` | pehla tay hua (achha ya bura) | pehla fail hua |
| \`Promise.any(list)\` | pehla **achha** | sab fail: \`AggregateError\` |

\`all\` "sab chahiye". \`allSettled\` "jo chala wo dikhao". \`race\` time limit ke liye. \`any\` "kai servers, sabse tez jeete".

Kaam ke: \`Promise.resolve(x)\`, \`Promise.reject(e)\`, \`Promise.withResolvers()\` (promise, resolve, reject ek saath), \`Promise.try(fn)\` (async ho ya na ho).` },
    { title: { en: 'Four ways to wait', hi: 'Intezaar ke chaar tareeke' }, code: `const wait = (ms, v) => new Promise((ok) => setTimeout(() => ok(v), ms));
const fail = (ms, t) => new Promise((_, no) => setTimeout(() => no(new Error(t)), ms));

console.log(await Promise.all([wait(30, 'a'), wait(10, 'b')]));
console.log((await Promise.allSettled([wait(10, 'a'), fail(10, 'x')])).map((r) => r.status));
console.log(await Promise.race([wait(50, 'slow'), wait(10, 'fast')]));
console.log(await Promise.any([fail(5, 'x'), wait(20, 'good')]));
const { promise, resolve } = Promise.withResolvers();
setTimeout(resolve, 10, 'from outside');
console.log(await promise);
console.log(await Promise.try(() => 7));` },
    { exercise: { task: { en: `Write the function \`onlyWorking\`. The values of all promises that worked, the others are left out.

- \`onlyWorking([Promise.resolve(1), Promise.reject(new Error('x')), Promise.resolve(3)])\` → \`[1, 3]\`
- \`onlyWorking([])\` → \`[]\``, hi: `Function \`onlyWorking\` likho. Jo promises chale unki values, baaki chhodo.

- \`onlyWorking([Promise.resolve(1), Promise.reject(new Error('x')), Promise.resolve(3)])\` → \`[1, 3]\`
- \`onlyWorking([])\` → \`[]\`` }, starter: `async function onlyWorking(promises) {
  
}`, solution: `async function onlyWorking(promises) {
  return (await Promise.allSettled(promises))
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);
}`, test: `return jsx({"f":"onlyWorking","args":["[Promise.resolve(1), Promise.reject(new Error('x')), Promise.resolve(3)]","[]"]},[{"soon":"[1, 3]"},{"soon":"[]"}]);` } },
    { exercise: { task: { en: `Write the function \`reasonsOf\`. The messages of all that failed.

- \`reasonsOf([Promise.resolve(1), Promise.reject(new Error('x'))])\` → \`["x"]\`
- \`reasonsOf([Promise.resolve(1)])\` → \`[]\``, hi: `Function \`reasonsOf\` likho. Jo fail hue unke messages.

- \`reasonsOf([Promise.resolve(1), Promise.reject(new Error('x'))])\` → \`["x"]\`
- \`reasonsOf([Promise.resolve(1)])\` → \`[]\`` }, starter: `async function reasonsOf(promises) {
  
}`, solution: `async function reasonsOf(promises) {
  return (await Promise.allSettled(promises))
    .filter((r) => r.status === 'rejected')
    .map((r) => r.reason.message);
}`, test: `return jsx({"f":"reasonsOf","args":["[Promise.resolve(1), Promise.reject(new Error('x'))]","[Promise.resolve(1)]"]},[{"soon":"[\\"x\\"]"},{"soon":"[]"}]);` } },
    { exercise: { task: { en: `Write \`withLimit(promise, ms)\`: if the promise takes longer than \`ms\`, it is rejected with an \`Error('too slow')\`.`, hi: `\`withLimit(promise, ms)\` likho: promise \`ms\` se zyada le toh \`Error('too slow')\` se reject.` }, starter: '', solution: `function withLimit(promise, ms) {
  const clock = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('too slow')), ms);
  });
  return Promise.race([promise, clock]);
}`, test: `return jsx({"do":[["x","withLimit(Promise.resolve('ok'), 50)"],["x","withLimit(new Promise(() => {}), 30).catch((e) => e.message)"]]},["\\"ok\\"","\\"too slow\\""]);` } },
    { exercise: { task: { en: 'Write your own `promiseAll(list)` without `Promise.all`: the order of the results is that of the list; normal values are allowed; the first error rejects.', hi: 'Apna `promiseAll(list)` bina `Promise.all`: results list ke order mein; normal values allowed; pehla error reject kare.' }, starter: '', solution: `function promiseAll(list) {
  return new Promise((resolve, reject) => {
    const results = [];
    let open = list.length;
    if (!open) resolve(results);
    list.forEach((item, i) => {
      Promise.resolve(item).then((value) => {
        results[i] = value;
        if (--open === 0) resolve(results);
      }, reject);
    });
  });
}`, test: `return jsx({"do":[["x","promiseAll([wait(20).then(() => 'a'), 'b', Promise.resolve('c')])"],["x","promiseAll([])"],["x","promiseAll([Promise.reject(new Error('no')), wait(5)]).catch((e) => e.message)"]],"src":[["!/Promise\\\\.all\\\\b/","Without Promise.all","Bina Promise.all"]]},["[\\"a\\", \\"b\\", \\"c\\"]","[]","\\"no\\""]);` } },
    { exercise: { task: { en: 'Write your own `promiseAny(list)`: the first good value; if all fail, reject with a list of the messages.', hi: 'Apna `promiseAny(list)`: pehli achhi value; sab fail ho toh messages ki list se reject.' }, starter: '', solution: `function promiseAny(list) {
  return new Promise((resolve, reject) => {
    const reasons = [];
    let open = list.length;
    list.forEach((p, i) => {
      Promise.resolve(p).then(resolve, (error) => {
        reasons[i] = error.message;
        if (--open === 0) reject(reasons);
      });
    });
  });
}`, test: `return jsx({"do":[["x","promiseAny([Promise.reject(new Error('a')), wait(10).then(() => 'good')])"],["x","promiseAny([Promise.reject(new Error('a')), Promise.reject(new Error('b'))]).catch((r) => r)"]],"src":[["!/Promise\\\\.any\\\\b/","Without Promise.any","Bina Promise.any"]]},["\\"good\\"","[\\"a\\", \\"b\\"]"]);` } },
    { quiz: [{ q: { en: 'You load weather, news and prices for a page. If the news fail, the rest should still appear.', hi: 'Page ke liye weather, news, prices load. News fail ho toh baaki dikhe.' }, options: ['`Promise.all`', '`Promise.allSettled`', '`Promise.race`'], answer: 1, why: { en: 'With `all` one failure would lose everything.', hi: '`all` mein ek failure se sab kho jaata.' } }] },
  ],
};
