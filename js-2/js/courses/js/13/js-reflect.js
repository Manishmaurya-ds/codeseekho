export default {
  id: 'js-reflect',
  title: { en: 'Reflect and all traps', hi: 'Reflect aur saare traps' },
  blocks: [
    { en: 'Here is the complete list. For each trap there is a function in `Reflect` with the same name. `Reflect` is also useful without a proxy: its functions give true or false instead of throwing errors.', hi: 'Ye poori list hai. Har trap ke liye `Reflect` mein same naam ka function. `Reflect` bina proxy ke bhi kaam ka: error phenkne ki jagah true/false deta hai.' },
    { en: `| You write | What it does |
|---|---|
| \`Reflect.get(o, key, receiver)\` | reads a property (trap \`get\`) |
| \`Reflect.set(o, key, value, receiver)\` | writes; true if it worked (trap \`set\`) |
| \`Reflect.has(o, key)\` | like \`key in o\` (trap \`has\`) |
| \`Reflect.deleteProperty(o, key)\` | like \`delete\` (trap \`deleteProperty\`) |
| \`Reflect.ownKeys(o)\` | all own keys, also hidden ones and symbols (trap \`ownKeys\`) |
| \`Reflect.apply(fn, thisArg, args)\` | calls a function (trap \`apply\`) |
| \`Reflect.construct(Class, args)\` | like \`new\` (trap \`construct\`) |
| \`Reflect.defineProperty(o, key, d)\` | true or false instead of an error (trap \`defineProperty\`) |
| \`Reflect.getOwnPropertyDescriptor(o, key)\` | the switches of a property |
| \`Reflect.getPrototypeOf(o), setPrototypeOf(o, p)\` | read or change the prototype |
| \`Reflect.isExtensible(o), preventExtensions(o)\` | may things be added? lock it |
| \`Proxy.revocable(o, traps)\` | a proxy that can be switched off |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`Reflect.get(o, key, receiver)\` | property padhe (trap \`get\`) |
| \`Reflect.set(o, key, value, receiver)\` | likhe; ho gaya toh true (trap \`set\`) |
| \`Reflect.has(o, key)\` | \`key in o\` jaisa (trap \`has\`) |
| \`Reflect.deleteProperty(o, key)\` | \`delete\` jaisa (trap \`deleteProperty\`) |
| \`Reflect.ownKeys(o)\` | saari apni keys, chhupi aur symbols bhi (trap \`ownKeys\`) |
| \`Reflect.apply(fn, thisArg, args)\` | function bulaye (trap \`apply\`) |
| \`Reflect.construct(Class, args)\` | \`new\` jaisa (trap \`construct\`) |
| \`Reflect.defineProperty(o, key, d)\` | error ki jagah true/false (trap \`defineProperty\`) |
| \`Reflect.getOwnPropertyDescriptor(o, key)\` | property ke switches |
| \`Reflect.getPrototypeOf(o), setPrototypeOf(o, p)\` | prototype padhe ya badle |
| \`Reflect.isExtensible(o), preventExtensions(o)\` | jod sakte hain? lock karo |
| \`Proxy.revocable(o, traps)\` | band hone wala proxy |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const o = { a: 1 };
class P {
  constructor(x) {
    this.x = x;
  }
}

console.log(Reflect.get(o, 'a'));
console.log(Reflect.set(o, 'b', 2));
console.log(Reflect.set(Object.freeze({}), 'x', 1));
console.log(Reflect.has(o, 'a'));
console.log(Reflect.deleteProperty(o, 'b'));
console.log(Reflect.ownKeys([5]));
console.log(Reflect.apply(Math.max, null, [3, 9]));
console.log(Reflect.construct(P, [5]).x);
console.log(Reflect.defineProperty(o, 'h', { value: 1 }));
console.log(Reflect.getOwnPropertyDescriptor(o, 'a').writable);
console.log(Reflect.getPrototypeOf([]) === Array.prototype);
console.log(Reflect.setPrototypeOf({}, null));
console.log(Reflect.preventExtensions({}));
console.log(Reflect.isExtensible(o));
const r = Proxy.revocable({ a: 1 }, {});
console.log(r.proxy.a);
console.log(r.revoke() ?? 'off');` },
    { quiz: [{ q: { en: 'Which one do you need? Writes; true if it worked (trap `set`).', hi: 'Kaunsa chahiye? Likhe; ho gaya toh true (trap `set`).' }, options: ['`Reflect.set(o, key, value, receiver)`', '`Reflect.has(o, key)`', '`Reflect.deleteProperty(o, key)`', '`Reflect.ownKeys(o)`'], answer: 0, why: { en: '`Reflect.set(o, key, value, receiver)`: writes; true if it worked (trap `set`).', hi: '`Reflect.set(o, key, value, receiver)`: likhe; ho gaya toh true (trap `set`).' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const o = { a: 1 };
class P {
  constructor(x) {
    this.x = x;
  }
}
console.log(Reflect.ownKeys([5]));`, out: true, answer: '["0", "length"]', why: { en: '`Reflect.ownKeys(o)`: all own keys, also hidden ones and symbols (trap `ownKeys`).', hi: '`Reflect.ownKeys(o)`: saari apni keys, chhupi aur symbols bhi (trap `ownKeys`).' } }] },
    { exercise: { task: { en: 'Write `hideKeys(object, keys)`: these keys are invisible: reading gives undefined, `in` says false, `Object.keys` does not show them.', hi: '`hideKeys(object, keys)` likho: ye keys gayab: padhne par undefined, `in` false, `Object.keys` mein nahi.' }, starter: '', solution: `function hideKeys(object, keys) {
  const hidden = (k) => keys.includes(k);
  return new Proxy(object, {
    get: (t, k, r) => (hidden(k) ? undefined : Reflect.get(t, k, r)),
    has: (t, k) => !hidden(k) && Reflect.has(t, k),
    ownKeys: (t) => Reflect.ownKeys(t).filter((k) => !hidden(k)),
  });
}`, test: `return jsx({"do":[["x","(() => { const p = hideKeys({ a: 1, pin: 5 }, ['pin']); return [p.a, p.pin === undefined, 'pin' in p, Object.keys(p)]; })()"]]},["[1, true, false, [\\"a\\"]]"]);` } },
    { exercise: { task: { en: `Write \`logCalls(fn, log)\`: a proxy for a function that writes a text like \`'add(2, 3) = 5'\` into the list \`log\` at each call.`, hi: `\`logCalls(fn, log)\` likho: function ka proxy jo har call par \`log\` list mein \`'add(2, 3) = 5'\` jaisa text likhe.` }, starter: '', solution: `function logCalls(fn, log) {
  return new Proxy(fn, {
    apply(target, thisArg, args) {
      const result = Reflect.apply(target, thisArg, args);
      log.push(\`\${target.name}(\${args.join(', ')}) = \${result}\`);
      return result;
    },
  });
}`, test: 'return jsx({"do":[["x","(() => { const log = []; const add = logCalls(function add(a, b) { return a + b; }, log); add(2, 3); add(1, 1); return log; })()"]]},["[\\"add(2, 3) = 5\\", \\"add(1, 1) = 2\\"]"]);' } },
    { exercise: { task: { en: 'Write `singleton(Class)`: `new` on the proxy always gives the same instance (trap `construct`).', hi: '`singleton(Class)` likho: proxy par `new` hamesha wahi instance de (trap `construct`).' }, starter: '', solution: `function singleton(Class) {
  let instance = null;
  return new Proxy(Class, {
    construct(target, args) {
      instance ??= Reflect.construct(target, args);
      return instance;
    },
  });
}`, test: 'return jsx({"do":[["x","(() => { const A = singleton(class { constructor(x) { this.x = x; } }); const a = new A(1), b = new A(2); return [a === b, b.x]; })()"]]},["[true, 1]"]);' } },
  ],
};
