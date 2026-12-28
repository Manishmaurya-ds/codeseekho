export default {
  id: 'js-this',
  title: { en: 'this: who is speaking?', hi: 'this: kaun bol raha hai?' },
  blocks: [
    { en: `\`this\` is a hidden parameter: the object **on which** a function is called. It is decided at the call, not where the function was written.

| Call | \`this\` is |
|---|---|
| \`user.hello()\` | the object before the point: \`user\` |
| \`hello()\` | nothing: \`undefined\` in strict mode (otherwise the global object) |
| \`new User()\` | the new object |
| \`hello.call(x)\`, \`.apply(x)\`, \`.bind(x)()\` | \`x\` |
| arrow function | the \`this\` of the place where it was **written** |
| event handler with \`function\` | the element |

The classic mistake: \`const h = user.hello; h();\`. The object before the point is lost, and so is \`this\`. The same happens with \`setTimeout(user.hello, 100)\`. Solutions: \`() => user.hello()\` or \`user.hello.bind(user)\`.`, hi: `\`this\` chhupa hua parameter hai: wo object **jis par** function bulaya gaya. Ye call par tay hota hai, likhne ki jagah par nahi.

| Call | \`this\` |
|---|---|
| \`user.hello()\` | point se pehle ka object: \`user\` |
| \`hello()\` | kuch nahi: strict mode mein \`undefined\` (warna global object) |
| \`new User()\` | naya object |
| \`hello.call(x)\`, \`.apply(x)\`, \`.bind(x)()\` | \`x\` |
| arrow function | jahan **likha** gaya wahan ka \`this\` |
| \`function\` wala event handler | element |

Classic galti: \`const h = user.hello; h();\`. Point se pehle ka object kho gaya, \`this\` bhi. \`setTimeout(user.hello, 100)\` mein bhi yahi. Solution: \`() => user.hello()\` ya \`user.hello.bind(user)\`.` },
    { title: { en: 'The object before the point', hi: 'Point se pehle ka object' }, code: `const user = {
  name: 'Tara',
  hello() {
    return \`I am \${this.name}\`;
  },
  friends: ['Dev', 'Mia'],
  list() {
    return this.friends.map((f) => \`\${this.name} knows \${f}\`); // arrow: this stays
  },
};
console.log(user.hello());
console.log(user.list());

const lost = user.hello;
try { console.log(lost.call(undefined)); } catch (e) { console.log(e.name); }
console.log(lost.call({ name: 'Somebody else' }));` },
    { exercise: { task: { en: 'Make an object `account` with `balance: 100` and a method `deposit(n)` that adds to the balance (with `this`) and gives the new balance.', hi: 'Object `account` banao: `balance: 100` aur method `deposit(n)` jo balance mein jode (`this` se) aur naya balance de.' }, starter: '', solution: `const account = {
  balance: 100,
  deposit(n) {
    this.balance += n;
    return this.balance;
  },
};`, test: 'return jsx({"do":[["x","account.deposit(50)"],["x","account.balance"]],"src":[["/this\\\\./","Use this","this use karo"]]},["150","150"]);' } },
    { exercise: { task: { en: 'The method uses an arrow function, so `this` is not the object. Repair it: `cart.total()` should give 90.', hi: 'Method arrow function hai, isliye `this` object nahi. Theek karo: `cart.total()` 90 de.' }, starter: `const cart = {
  prices: [40, 50],
  total: () => {
    let sum = 0;
    for (const p of this.prices) sum += p;
    return sum;
  },
};`, solution: `const cart = {
  prices: [40, 50],
  total() {
    let sum = 0;
    for (const p of this.prices) sum += p;
    return sum;
  },
};`, test: 'return jsx({"do":[["x","cart.total()"],["x","(() => { cart.prices.push(10); return cart.total(); })()"]]},["90","100"]);' } },
    { exercise: { task: { en: `\`getName\` lost its object. Repair the second statement with \`bind\`, so that \`getName()\` gives \`'Printer 3000'\`.`, hi: `\`getName\` ka object kho gaya. Doosra statement \`bind\` se theek karo, taaki \`getName()\` \`'Printer 3000'\` de.` }, starter: `const device = {
  name: 'Printer 3000',
  title() {
    return this.name;
  },
};
const getName = device.title;`, solution: `const device = {
  name: 'Printer 3000',
  title() {
    return this.name;
  },
};
const getName = device.title.bind(device);`, test: 'return jsx({"do":[["x","getName()"]],"src":[["/\\\\.bind\\\\(/","Use bind","bind use karo"]]},["\\"Printer 3000\\""]);' } },
    { quiz: [{ q: { en: 'What is `this` in `shop.open()`?', hi: '`shop.open()` mein `this` kya hai?' }, options: ['`shop`', '`open`', { en: 'the browser window', hi: 'browser window' }], answer: 0, why: { en: 'The object before the point.', hi: 'Point se pehle ka object.' } }, { q: { en: 'Which functions have no `this` of their own?', hi: 'Kin functions ka apna `this` nahi hota?' }, options: ['Arrow functions', 'Methods', 'Function declarations'], answer: 0, why: { en: 'They take the `this` of the place where they are written. That is perfect inside of `map` or `setTimeout`, and wrong as a method.', hi: 'Jahan likhe gaye wahan ka `this` lete hain. `map` ya `setTimeout` ke andar perfect, method ki tarah galat.' } }] },
  ],
};
