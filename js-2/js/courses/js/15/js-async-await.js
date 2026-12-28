export default {
  id: 'js-async-await',
  title: { en: 'async and await: read it like normal code', hi: 'async aur await: normal code ki tarah padho' },
  blocks: [
    { en: `\`await promise\` waits until the promise is there and gives its value. The code reads from top to bottom, without \`then\`. It is allowed inside of functions that begin with \`async\` (and at the top level of modules).

- An \`async\` function **always** gives a promise.
- Errors are caught with the normal \`try … catch\`.
- While it waits, the rest of the page goes on. Only **this function** pauses.

**The most common mistake**: forgetting \`await\`. Then you hold a promise instead of the value: \`[object Promise]\`, or an error that nobody catches.

**The second**: waiting one after the other for things that do not depend on each other. Start them together with \`Promise.all\`.`, hi: `\`await promise\` promise aane tak rukta hai aur value deta hai. Code upar se neeche padhta hai, bina \`then\`. \`async\` se shuru hone wale functions ke andar allowed (aur modules ke top level par).

- \`async\` function **hamesha** promise deta hai.
- Errors normal \`try … catch\` se.
- Rukte waqt baaki page chalta hai. Sirf **ye function** rukta hai.

**Sabse aam galti**: \`await\` bhoolna. Tab haath mein value ki jagah promise: \`[object Promise]\`, ya error jo koi nahi pakadta.

**Doosri**: jo cheezein ek doosre par nirbhar nahi unka ek ke baad ek intezaar. \`Promise.all\` se saath shuru karo.` },
    { title: { en: 'One after the other, and together', hi: 'Ek ke baad ek, aur saath' }, code: `const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function breakfast() {
  const start = performance.now();
  const tea = await wait(100, 'tea');
  const toast = await wait(100, 'toast');
  console.log(tea, toast, 'slow:', Math.round((performance.now() - start) / 100) * 100);

  const again = performance.now();
  const both = await Promise.all([wait(100, 'tea'), wait(100, 'toast')]);
  console.log(both.join(' '), 'fast:', Math.round((performance.now() - again) / 100) * 100);
}
breakfast();` },
    { exercise: { task: { en: `Write the function \`sumOfTwo\`. Two promises for numbers: their sum. Use \`async\` and \`await\`.

- \`sumOfTwo(Promise.resolve(2), Promise.resolve(3))\` → \`5\`
- \`sumOfTwo(1, 2)\` → \`3\``, hi: `Function \`sumOfTwo\` likho. Do numbers ke promises: unka jod. \`async\` aur \`await\`.

- \`sumOfTwo(Promise.resolve(2), Promise.resolve(3))\` → \`5\`
- \`sumOfTwo(1, 2)\` → \`3\`` }, starter: `async function sumOfTwo(a, b) {
  
}`, solution: `async function sumOfTwo(a, b) {
  return (await a) + (await b);
}`, test: 'return jsx({"f":"sumOfTwo","args":["Promise.resolve(2), Promise.resolve(3)","1, 2"]},[{"soon":"5"},{"soon":"3"}]);' } },
    { exercise: { task: { en: `Write the function \`loadName\`. \`load(id)\` gives a promise for \`{ name }\`. Give the name, or \`'unknown'\` when loading fails.

- \`loadName(async (id) => ({ name: \`user \${id}\` }), 7)\` → \`"user 7"\`
- \`loadName(async () => { throw new Error('no net'); }, 1)\` → \`"unknown"\``, hi: `Function \`loadName\` likho. \`load(id)\` \`{ name }\` ka promise deta hai. Naam do, load fail ho toh \`'unknown'\`.

- \`loadName(async (id) => ({ name: \`user \${id}\` }), 7)\` → \`"user 7"\`
- \`loadName(async () => { throw new Error('no net'); }, 1)\` → \`"unknown"\`` }, starter: `async function loadName(load, id) {
  
}`, solution: `async function loadName(load, id) {
  try {
    const user = await load(id);
    return user.name;
  } catch {
    return 'unknown';
  }
}`, test: `return jsx({"f":"loadName","args":["async (id) => ({ name: \`user \${id}\` }), 7","async () => { throw new Error('no net'); }, 1"]},[{"soon":"\\"user 7\\""},{"soon":"\\"unknown\\""}]);` } },
    { exercise: { task: { en: `Write the function \`allInOrder\`. \`load(id)\` for each id, one after the other, results in a list.

- \`allInOrder([1, 2, 3], async (n) => n * 10)\` → \`[10, 20, 30]\`
- \`allInOrder([], async () => 1)\` → \`[]\``, hi: `Function \`allInOrder\` likho. Har id ke liye \`load(id)\`, ek ke baad ek, results list mein.

- \`allInOrder([1, 2, 3], async (n) => n * 10)\` → \`[10, 20, 30]\`
- \`allInOrder([], async () => 1)\` → \`[]\`` }, starter: `async function allInOrder(ids, load) {
  
}`, solution: `async function allInOrder(ids, load) {
  const list = [];
  for (const id of ids) list.push(await load(id));
  return list;
}`, test: 'return jsx({"f":"allInOrder","args":["[1, 2, 3], async (n) => n * 10","[], async () => 1"],"do":[["x","(async () => { let now = 0, most = 0; await allInOrder([1, 2, 3], async () => { now++; most = Math.max(most, now); await wait(5); now--; }); return most; })()","Only one at a time","Ek waqt mein ek hi"]]},[{"soon":"[10, 20, 30]"},{"soon":"[]"},"1"]);' } },
    { exercise: { task: { en: `Write the function \`allTogether\`. The same, but all at the same time with \`Promise.all\`.

- \`allTogether([1, 2, 3], async (n) => n * 10)\` → \`[10, 20, 30]\`
- \`allTogether([], async () => 1)\` → \`[]\``, hi: `Function \`allTogether\` likho. Same, par sab ek saath \`Promise.all\` se.

- \`allTogether([1, 2, 3], async (n) => n * 10)\` → \`[10, 20, 30]\`
- \`allTogether([], async () => 1)\` → \`[]\`` }, starter: `async function allTogether(ids, load) {
  
}`, solution: `async function allTogether(ids, load) {
  return Promise.all(ids.map((id) => load(id)));
}`, test: 'return jsx({"f":"allTogether","args":["[1, 2, 3], async (n) => n * 10","[], async () => 1"],"do":[["x","(async () => { let now = 0, most = 0; await allTogether([1, 2, 3], async () => { now++; most = Math.max(most, now); await wait(5); now--; }); return most; })()","All of them should run at the same time","Sab ek saath chalein"]]},[{"soon":"[10, 20, 30]"},{"soon":"[]"},"3"]);' } },
    { exercise: { task: { en: `Write the function \`totalOfOrders\`. \`loadUser(id)\` gives \`{ orders: [ids] }\`, \`loadOrder(id)\` gives \`{ amount }\`. The sum of all amounts of a user; the orders are loaded at the same time.

- \`totalOfOrders(1, async () => ({ orders: [5, 6] }), async (id) => ({ amount: id * 100 }))\` → \`1100\`
- \`totalOfOrders(2, async () => ({ orders: [] }), async () => ({ amount: 1 }))\` → \`0\``, hi: `Function \`totalOfOrders\` likho. \`loadUser(id)\` \`{ orders: [ids] }\` deta hai, \`loadOrder(id)\` \`{ amount }\`. User ke saare amounts ka jod; orders ek saath load.

- \`totalOfOrders(1, async () => ({ orders: [5, 6] }), async (id) => ({ amount: id * 100 }))\` → \`1100\`
- \`totalOfOrders(2, async () => ({ orders: [] }), async () => ({ amount: 1 }))\` → \`0\`` }, starter: `async function totalOfOrders(id, loadUser, loadOrder) {
  
}`, solution: `async function totalOfOrders(id, loadUser, loadOrder) {
  const { orders } = await loadUser(id);
  const list = await Promise.all(orders.map(loadOrder));
  return list.reduce((s, o) => s + o.amount, 0);
}`, test: 'return jsx({"f":"totalOfOrders","args":["1, async () => ({ orders: [5, 6] }), async (id) => ({ amount: id * 100 })","2, async () => ({ orders: [] }), async () => ({ amount: 1 })"]},[{"soon":"1100"},{"soon":"0"}]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`greetUser\`: waits for the user and greets.

- \`greetUser(async () => ({ name: 'Asha' }))\` → \`"Hello Asha"\`
- \`greetUser(async () => ({ name: 'Dev' }))\` → \`"Hello Dev"\``, hi: `**Galti dhoondho.** \`greetUser\`: user ka intezaar karke greet kare.

- \`greetUser(async () => ({ name: 'Asha' }))\` → \`"Hello Asha"\`
- \`greetUser(async () => ({ name: 'Dev' }))\` → \`"Hello Dev"\`` }, starter: `async function greetUser(load) {
  const user = load();
  return \`Hello \${user.name}\`;
}`, solution: `async function greetUser(load) {
  const user = await load();
  return \`Hello \${user.name}\`;
}`, test: `return jsx({"f":"greetUser","args":["async () => ({ name: 'Asha' })","async () => ({ name: 'Dev' })"]},[{"soon":"\\"Hello Asha\\""},{"soon":"\\"Hello Dev\\""}]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`saveAll\`: saves all items and gives how many were saved.

- \`saveAll([1, 2, 3, 4], async () => true)\` → \`4\`
- \`saveAll([1, 2, 3], async (x) => x !== 2)\` → \`2\``, hi: `**Galti dhoondho.** \`saveAll\`: saare items save karke ginti de.

- \`saveAll([1, 2, 3, 4], async () => true)\` → \`4\`
- \`saveAll([1, 2, 3], async (x) => x !== 2)\` → \`2\`` }, starter: `async function saveAll(items, save) {
  let n = 0;
  for (const x of items) {
    if (save(x)) n++;
  }
  return n;
}`, solution: `async function saveAll(items, save) {
  let n = 0;
  for (const x of items) {
    if (await save(x)) n++;
  }
  return n;
}`, test: 'return jsx({"f":"saveAll","args":["[1, 2, 3, 4], async () => true","[1, 2, 3], async (x) => x !== 2"]},[{"soon":"4"},{"soon":"2"}]);' } },
    { quiz: [{ q: { en: '`async function f() { return 5; }` What does `f()` give?', hi: '`async function f() { return 5; }` `f()` kya deta hai?' }, options: ['5', { en: 'A promise for 5', hi: '5 ka promise' }, 'undefined'], answer: 1, why: { en: 'async wraps every result into a promise.', hi: 'async har result promise mein lapetta hai.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `async function f() {
  console.log('1');
  await null;
  console.log('3');
}
f();
console.log('2');`, out: true, answer: `1
2
3`, why: { en: 'After `await` the rest becomes a microtask.', hi: '`await` ke baad ka hissa microtask ban jaata hai.' } }] },
  ],
};
