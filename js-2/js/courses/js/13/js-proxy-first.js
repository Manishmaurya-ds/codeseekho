export default {
  id: 'js-proxy-first',
  title: { en: 'Proxy: an object with a doorman', hi: 'Proxy: darbaan wala object' },
  blocks: [
    { en: `A **Proxy** stands before an object and is asked at every access: reading, writing, deleting, calling. It may allow, refuse, change or note it. \`new Proxy(target, { get, set, has, deleteProperty, … })\`. The functions are called **traps**.

Frameworks like Vue are built on this: whoever writes \`state.count++\` triggers a \`set\`, and the page updates itself.

\`Reflect\` has a function for every trap that does the normal thing: \`Reflect.get(target, key, receiver)\`. Use it inside of the trap for "go on as usual".

A \`set\` trap has to give back \`true\`, otherwise strict mode throws a TypeError.`, hi: `**Proxy** object ke aage khada hai aur har access par poocha jaata hai: padhna, likhna, delete, call. Allow, mana, badal ya note kar sakta hai. \`new Proxy(target, { get, set, has, deleteProperty, … })\`. In functions ko **traps** kehte hain.

Vue jaise frameworks isi par bane hain: jo \`state.count++\` likhe wo \`set\` chalata hai, aur page khud update hota hai.

\`Reflect\` mein har trap ke liye function hai jo normal kaam kare: \`Reflect.get(target, key, receiver)\`. Trap ke andar "normal chalne do" ke liye.

\`set\` trap ko \`true\` wapas dena hota hai, warna strict mode TypeError deta hai.` },
    { title: { en: 'Defaults, checks and a page that follows', hi: 'Defaults, jaanch aur page jo saath chale' }, code: `const withDefault = (object, value) => new Proxy(object, {
  get: (target, key) => (key in target ? target[key] : value),
});
const stock = withDefault({ tea: 5 }, 0);
console.log(stock.tea, stock.coffee);

const person = new Proxy({}, {
  set(target, key, value) {
    if (key === 'age' && !(value >= 0)) throw new TypeError('Age must be a number from 0 on');
    return Reflect.set(target, key, value);
  },
});
person.age = 30;
try { person.age = 'old'; } catch (e) { console.log(e.message); }

const state = new Proxy({ count: 0 }, {
  set(target, key, value, receiver) {
    console.log(\`\${key}: \${target[key]} -> \${value}\`);
    return Reflect.set(target, key, value, receiver);
  },
});
state.count++;
state.count++;` },
    { exercise: { task: { en: 'Write `readOnly(object)`: a proxy that can be read, but every change throws a TypeError.', hi: '`readOnly(object)` likho: proxy jo padh sakte hain, par har badlaav TypeError de.' }, starter: '', solution: `function readOnly(object) {
  const no = () => {
    throw new TypeError('This object is read-only');
  };
  return new Proxy(object, {
    set: no,
    deleteProperty: no,
    defineProperty: no,
  });
}`, test: `return jsx({"do":[["x","readOnly({ a: 5 }).a"],["x","(() => { try { readOnly({}).x = 1; return 'no error'; } catch (e) { return e.name; } })()"],["x","(() => { try { delete readOnly({ a: 1 }).a; return 'no error'; } catch (e) { return e.name; } })()"]]},["5","\\"TypeError\\"","\\"TypeError\\""]);` } },
    { exercise: { task: { en: 'Write `ignoreCase(object)`: properties are found no matter how big or small they are written (`o.NAME`, `o.name`).', hi: '`ignoreCase(object)` likho: properties mil jaayein, bada-chhota kaise bhi likha ho (`o.NAME`, `o.name`).' }, starter: '', solution: `function ignoreCase(object) {
  return new Proxy(object, {
    get(target, key) {
      const real = Object.keys(target).find(
        (k) => k.toLowerCase() === String(key).toLowerCase(),
      );
      return target[real];
    },
  });
}`, test: `return jsx({"do":[["x","ignoreCase({ Name: 'Asha' }).NAME"],["x","ignoreCase({ Name: 'Asha' }).other === undefined"]]},["\\"Asha\\"","true"]);` } },
    { exercise: { task: { en: 'Write `observe(object, onChange)`: after each write `onChange(key, newValue, oldValue)` is called, but not when the value stays the same.', hi: '`observe(object, onChange)` likho: har likhne ke baad `onChange(key, newValue, oldValue)`, par value same rahe toh nahi.' }, starter: '', solution: `function observe(object, onChange) {
  return new Proxy(object, {
    set(target, key, value) {
      const old = target[key];
      target[key] = value;
      if (!Object.is(old, value)) onChange(key, value, old);
      return true;
    },
  });
}`, test: `return jsx({"do":[["x","(() => { const l = []; const o = observe({ a: 1 }, (...x) => l.push(x)); o.a = 2; o.a = 2; o.b = 'n'; return l.map(String); })()"],["x","(() => { const t = { a: 1 }; observe(t, () => {}).a = 9; return t.a; })()"]]},["[\\"a,2,1\\", \\"b,n,\\"]","9"]);` } },
    { exercise: { task: { en: 'Write `countReads(object)`: gives `{ proxy, reads }`, where `reads` is an object with the number of readings for each key.', hi: '`countReads(object)` likho: `{ proxy, reads }` de, `reads` mein har key kitni baar padhi gayi.' }, starter: '', solution: `function countReads(object) {
  const reads = {};
  const proxy = new Proxy(object, {
    get(target, key) {
      reads[key] = (reads[key] ?? 0) + 1;
      return target[key];
    },
  });
  return { proxy, reads };
}`, test: 'return jsx({"do":[["x","(() => { const { proxy, reads } = countReads({ a: 1, b: 2 }); proxy.a; proxy.a; proxy.b; return reads; })()"]]},["{ a: 2, b: 1 }"]);' } },
    { exercise: { task: { en: 'Write `negativeList(list)`: a proxy for a list in which `l[-1]` is the last element.', hi: '`negativeList(list)` likho: list ka proxy jisme `l[-1]` aakhri element ho.' }, starter: '', solution: `function negativeList(list) {
  return new Proxy(list, {
    get(target, key, receiver) {
      const n = typeof key === 'string' ? Number(key) : NaN;
      return n < 0
        ? target[target.length + n]
        : Reflect.get(target, key, receiver);
    },
  });
}`, test: 'return jsx({"do":[["x","negativeList([1, 2, 3])[-1]"],["x","(() => { const l = negativeList([1, 2, 3]); return [l[0], l[-3], l.length, l.map((x) => x * 2).join()]; })()"]]},["3","[1, 1, 3, \\"2,4,6\\"]"]);' } },
    { quiz: [{ q: { en: 'What must a `set` trap give back when writing is fine?', hi: 'Likhna theek ho toh `set` trap kya wapas de?' }, options: ['`true`', { en: 'The value', hi: 'Value' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 0, why: { en: 'Otherwise strict mode throws a TypeError.', hi: 'Warna strict mode TypeError deta hai.' } }] },
  ],
};
