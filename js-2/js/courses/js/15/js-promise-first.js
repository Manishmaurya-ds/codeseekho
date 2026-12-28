export default {
  id: 'js-promise-first',
  title: { en: 'Promises: a value that comes later', hi: 'Promises: baad mein aane wali value' },
  blocks: [
    { en: `A **promise** is an object that stands for a result that is not there yet, like a parcel number for a parcel. It is always in one of three states:

- **pending**: still on the way
- **fulfilled**: arrived, there is a value
- **rejected**: failed, there is a reason (an error)

Once decided, it never changes again.

- \`promise.then(value => …)\`: when it is there
- \`promise.catch(error => …)\`: when it failed
- \`promise.finally(() => …)\`: in any case
- \`then\` gives a **new** promise. So you can build chains: what you return is the value of the next \`then\`. If you return a promise, the chain waits for it.

You make one yourself with \`new Promise((resolve, reject) => { … })\`.`, hi: `**Promise** wo object hai jo abhi na aaye result ki jagah khada hai, jaise parcel ka number. Hamesha teen mein se ek state:

- **pending**: raaste mein
- **fulfilled**: aa gaya, value hai
- **rejected**: fail, wajah (error) hai

Ek baar tay hua toh kabhi nahi badalta.

- \`promise.then(value => …)\`: jab aa jaaye
- \`promise.catch(error => …)\`: jab fail ho
- \`promise.finally(() => …)\`: dono mein
- \`then\` **naya** promise deta hai. Isliye chains: jo return karo wo agle \`then\` ki value. Promise return karo toh chain uska intezaar karti hai.

Khud banao: \`new Promise((resolve, reject) => { … })\`.` },
    { title: { en: 'Order, wait, eat', hi: 'Order, intezaar, khana' }, code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function cook(dish) {
  return new Promise((resolve, reject) => {
    setTimeout(() => (dish === 'pizza' ? reject(new Error('no oven')) : resolve(\`hot \${dish}\`)), 60);
  });
}
cook('dosa')
  .then((food) => { console.log(food); return food.length; })
  .then((n) => { console.log(n); return cook('pizza'); })
  .then(() => console.log('never printed'))
  .catch((error) => console.log('Sorry:', error.message))
  .finally(() => console.log('kitchen closed'));
console.log('ordered');` },
    { how: { en: 'An error jumps over all `then` to the next `catch`. After the `catch` the chain goes on normally.', hi: 'Error saare `then` chhodkar agle `catch` par jaata hai. `catch` ke baad chain normal chalti hai.' } },
    { exercise: { task: { en: `Write the function \`waitFor\`. Gives a promise that is fulfilled with \`value\` after \`ms\` milliseconds.

- \`waitFor(20, 'done')\` → \`"done"\`
- \`waitFor(0, 5)\` → \`5\``, hi: `Function \`waitFor\` likho. Promise de jo \`ms\` millisecond baad \`value\` se poora ho.

- \`waitFor(20, 'done')\` → \`"done"\`
- \`waitFor(0, 5)\` → \`5\`` }, starter: `function waitFor(ms, value) {
  
}`, solution: `function waitFor(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}`, test: `return jsx({"f":"waitFor","args":["20, 'done'","0, 5"]},[{"soon":"\\"done\\""},{"soon":"5"}]);` } },
    { exercise: { task: { en: `Write the function \`checkAge\`. From 18 on a promise with \`'welcome'\`, below it is rejected with an \`Error\` (\`'too young'\`).

- \`checkAge(20)\` → \`"welcome"\`
- \`checkAge(10)\` → \`throws Error\``, hi: `Function \`checkAge\` likho. 18 se \`'welcome'\` wala promise, neeche \`Error\` (\`'too young'\`) se reject.

- \`checkAge(20)\` → \`"welcome"\`
- \`checkAge(10)\` → \`throws Error\`` }, starter: `function checkAge(age) {
  
}`, solution: `function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) resolve('welcome');
    else reject(new Error('too young'));
  });
}`, test: 'return jsx({"f":"checkAge","args":["20","10","18"]},[{"soon":"\\"welcome\\""},{"soon":"throws Error"},{"soon":"\\"welcome\\""}]);' } },
    { exercise: { task: { en: `Write the function \`doubleLater\`. Gets a promise for a number and gives a promise for the double. Use \`then\`.

- \`doubleLater(Promise.resolve(4))\` → \`8\`
- \`doubleLater(Promise.resolve(0))\` → \`0\``, hi: `Function \`doubleLater\` likho. Number ka promise le, dugne ka promise de. \`then\` use karo.

- \`doubleLater(Promise.resolve(4))\` → \`8\`
- \`doubleLater(Promise.resolve(0))\` → \`0\`` }, starter: `function doubleLater(promise) {
  
}`, solution: `function doubleLater(promise) {
  return promise.then((n) => n * 2);
}`, test: 'return jsx({"f":"doubleLater","args":["Promise.resolve(4)","Promise.resolve(0)"]},[{"soon":"8"},{"soon":"0"}]);' } },
    { exercise: { task: { en: `Write the function \`orElse\`. If the promise fails, \`fallback\` becomes the value.

- \`orElse(Promise.resolve(1), 9)\` → \`1\`
- \`orElse(Promise.reject(new Error('x')), 9)\` → \`9\``, hi: `Function \`orElse\` likho. Promise fail ho toh \`fallback\` value bane.

- \`orElse(Promise.resolve(1), 9)\` → \`1\`
- \`orElse(Promise.reject(new Error('x')), 9)\` → \`9\`` }, starter: `function orElse(promise, fallback) {
  
}`, solution: `function orElse(promise, fallback) {
  return promise.catch(() => fallback);
}`, test: `return jsx({"f":"orElse","args":["Promise.resolve(1), 9","Promise.reject(new Error('x')), 9"]},[{"soon":"1"},{"soon":"9"}]);` } },
    { exercise: { task: { en: 'Turn a callback function into one with a promise: `promisify(fn)`. `fn` expects `(…values, (error, result) => …)`.', hi: 'Callback function ko promise wala banao: `promisify(fn)`. `fn` ko `(…values, (error, result) => …)` chahiye.' }, starter: '', solution: `function promisify(fn) {
  return (...args) =>
    new Promise((resolve, reject) => {
      fn(...args, (error, result) =>
        error ? reject(error) : resolve(result),
      );
    });
}`, test: `return jsx({"do":[["x","promisify((a, b, cb) => setTimeout(() => cb(null, a + b), 10))(2, 3)"],["x","promisify((cb) => cb(new Error('bad')))().catch((e) => e.message)"]]},["5","\\"bad\\""]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`priceWithTax\`: adds 18 % to a price that comes from \`load()\` (a promise).

- \`priceWithTax(() => Promise.resolve(100))\` → \`118\`
- \`priceWithTax(() => Promise.resolve(50))\` → \`59\``, hi: `**Galti dhoondho.** \`priceWithTax\`: \`load()\` (promise) se aayi price mein 18 % jode.

- \`priceWithTax(() => Promise.resolve(100))\` → \`118\`
- \`priceWithTax(() => Promise.resolve(50))\` → \`59\`` }, starter: `function priceWithTax(load) {
  return load().then((p) => {
    p * 1.18;
  });
}`, solution: `function priceWithTax(load) {
  return load().then((p) => {
    return p * 1.18;
  });
}`, test: 'return jsx({"f":"priceWithTax","args":["() => Promise.resolve(100)","() => Promise.resolve(50)"]},[{"soon":"118"},{"soon":"59"}]);' } },
    { quiz: [{ q: { en: `What is wrong with \`const data = fetch('/api'); console.log(data.name)\`?`, hi: `\`const data = fetch('/api'); console.log(data.name)\` mein kya galat?` }, options: [{ en: '`data` is a promise, not the data', hi: '`data` promise hai, data nahi' }, { en: '`fetch` is spelled wrong', hi: '`fetch` ki spelling galat' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 0, why: { en: 'You need `then` or `await`.', hi: '`then` ya `await` chahiye.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `Promise.reject(1)
  .then(() => console.log('a'))
  .catch(() => console.log('b'))
  .then(() => console.log('c'));`, out: true, answer: `b
c`, why: { en: 'An error jumps to the next catch, then it goes on.', hi: 'Error agle catch par, phir aage.' } }] },
  ],
};
