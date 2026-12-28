export default {
  id: 'js-iv-own-functions',
  title: { en: 'Rebuild bind, call, new, instanceof …', hi: 'bind, call, new, instanceof … khud banao' },
  blocks: [
    { exercise: { task: { en: `Write the function \`ownCall\`. \`call\` from scratch: \`ownCall(f, thisValue, ...args)\` runs \`f\` with this \`this\`. The trick: put the function into the object under a new symbol for a moment.

- \`ownCall(function (x) { return this.n + x; }, { n: 5 }, 2)\` → \`7\`
- \`ownCall(function () { return Object.keys(this).length; }, { a: 1 })\` → \`1\``, hi: `Function \`ownCall\` likho. \`call\` zero se: \`ownCall(f, thisValue, ...args)\` \`f\` ko is \`this\` se chalaye. Trick: function ko thodi der object mein naye symbol se rakho.

- \`ownCall(function (x) { return this.n + x; }, { n: 5 }, 2)\` → \`7\`
- \`ownCall(function () { return Object.keys(this).length; }, { a: 1 })\` → \`1\`` }, starter: `function ownCall(f, thisValue, ...args) {
  
}`, solution: `function ownCall(f, thisValue, ...args) {
  const key = Symbol('f');
  const object = Object(thisValue ?? globalThis);
  Object.defineProperty(object, key, { value: f, configurable: true });
  try {
    return object[key](...args);
  } finally {
    delete object[key];
  }
}`, test: 'return jsx({"f":"ownCall","args":["function (x) { return this.n + x; }, { n: 5 }, 2","function () { return Object.keys(this).length; }, { a: 1 }"],"src":[["!/\\\\.call\\\\(|\\\\.apply\\\\(|\\\\.bind\\\\(/","Without `call`, `apply`, `bind`","Bina `call`, `apply`, `bind`"]]},["7","1"]);' } },
    { exercise: { task: { en: `Write the function \`ownBind\`. \`bind\` from scratch: fixed \`this\`, fixed first arguments, more arguments later. Test with the later arguments as a list.

- \`ownBind(function (a, b, c) { return [this.name, a, b, c]; }, { name: 'Mia' }, [1], [2, 3])\` → \`["Mia", 1, 2, 3]\`
- \`ownBind(function () { return this.x; }, { x: 9 }, [], [])\` → \`9\``, hi: `Function \`ownBind\` likho. \`bind\` zero se: fixed \`this\`, fixed pehle arguments, baaki baad mein. Baad ke arguments list mein test.

- \`ownBind(function (a, b, c) { return [this.name, a, b, c]; }, { name: 'Mia' }, [1], [2, 3])\` → \`["Mia", 1, 2, 3]\`
- \`ownBind(function () { return this.x; }, { x: 9 }, [], [])\` → \`9\`` }, starter: `function ownBind(f, thisValue, first, later) {
  
}`, solution: `function ownBind(f, thisValue, first, later) {
  const bind =
    (g, self, ...fixed) =>
    (...more) =>
      g.apply(self, [...fixed, ...more]);
  const bound = bind(f, thisValue, ...first);
  return bound(...later);
}`, test: `return jsx({"f":"ownBind","args":["function (a, b, c) { return [this.name, a, b, c]; }, { name: 'Mia' }, [1], [2, 3]","function () { return this.x; }, { x: 9 }, [], []"],"src":[["!/\\\\.bind\\\\(/","Without \`.bind(\`","Bina \`.bind(\`"]]},["[\\"Mia\\", 1, 2, 3]","9"]);` } },
    { exercise: { task: { en: `Write the function \`ownNew\`. What does \`new\` do? Make an object with the prototype of the function, run the function with it, and give it back (unless the function returns an object itself).

- \`ownNew(function (n) { this.n = n; }, 5)\` → \`{ n: 5 }\`
- \`ownNew(function () { return { own: true }; })\` → \`{ own: true }\``, hi: `Function \`ownNew\` likho. \`new\` kya karta hai? Function ke prototype wala object banao, function chalao, wapas do (jab tak function khud object return na kare).

- \`ownNew(function (n) { this.n = n; }, 5)\` → \`{ n: 5 }\`
- \`ownNew(function () { return { own: true }; })\` → \`{ own: true }\`` }, starter: `function ownNew(Maker, ...args) {
  
}`, solution: `function ownNew(Maker, ...args) {
  const object = Object.create(Maker.prototype);
  const result = Maker.apply(object, args);
  return result !== null &&
    (typeof result === 'object' || typeof result === 'function')
    ? result
    : object;
}`, test: 'return jsx({"f":"ownNew","args":["function (n) { this.n = n; }, 5","function () { return { own: true }; }","function () { return 7; }"],"src":[["!/new Maker|new f\\\\(|Reflect\\\\.construct/","Without `new`","Bina `new`"]]},["{ n: 5 }","{ own: true }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`ownInstanceof\`. \`instanceof\` from scratch: walk up the chain of prototypes. Primitive values: false.

- \`ownInstanceof([], Array)\` → \`true\`
- \`ownInstanceof([], Object)\` → \`true\``, hi: `Function \`ownInstanceof\` likho. \`instanceof\` zero se: prototypes ki chain par upar chalo. Primitive values: false.

- \`ownInstanceof([], Array)\` → \`true\`
- \`ownInstanceof([], Object)\` → \`true\`` }, starter: `function ownInstanceof(x, Class) {
  
}`, solution: `function ownInstanceof(x, Class) {
  if (x === null || (typeof x !== 'object' && typeof x !== 'function'))
    return false;
  for (let p = Object.getPrototypeOf(x); p; p = Object.getPrototypeOf(p))
    if (p === Class.prototype) return true;
  return false;
}`, test: `return jsx({"f":"ownInstanceof","args":["[], Array","[], Object","'text', String","new Date(), Map"],"src":[["!/x instanceof|isPrototypeOf/","Without \`instanceof\`","Bina \`instanceof\`"]]},["true","true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`ownAssign\`. \`Object.assign\` from scratch: own keys (symbols, too), later ones win, \`null\` is skipped, the target itself is changed and given back.

- \`ownAssign({ a: 1 }, { b: 2 }, null, { a: 3 })\` → \`{ a: 3, b: 2 }\`
- \`ownAssign({}, 'ab')\` → \`{ 0: "a", 1: "b" }\``, hi: `Function \`ownAssign\` likho. \`Object.assign\` zero se: apni keys (symbols bhi), baad wali jeete, \`null\` skip, target khud badle aur wapas.

- \`ownAssign({ a: 1 }, { b: 2 }, null, { a: 3 })\` → \`{ a: 3, b: 2 }\`
- \`ownAssign({}, 'ab')\` → \`{ 0: "a", 1: "b" }\`` }, starter: `function ownAssign(target, ...sources) {
  
}`, solution: `function ownAssign(target, ...sources) {
  for (const s of sources)
    if (s !== null && s !== undefined)
      for (const k of Reflect.ownKeys(Object(s)))
        if (Object.prototype.propertyIsEnumerable.call(s, k))
          target[k] = s[k];
  return target;
}`, test: `return jsx({"f":"ownAssign","args":["{ a: 1 }, { b: 2 }, null, { a: 3 }","{}, 'ab'"],"src":[["!/Object\\\\.assign/","Without \`Object.assign\`","Bina \`Object.assign\`"]]},["{ a: 3, b: 2 }","{ 0: \\"a\\", 1: \\"b\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`ownIs\`. \`Object.is\` from scratch: \`NaN\` equals \`NaN\`, but \`0\` is not \`-0\`.

- \`ownIs(NaN, NaN)\` → \`true\`
- \`ownIs(0, -0)\` → \`false\``, hi: `Function \`ownIs\` likho. \`Object.is\` zero se: \`NaN\` = \`NaN\`, par \`0\` ≠ \`-0\`.

- \`ownIs(NaN, NaN)\` → \`true\`
- \`ownIs(0, -0)\` → \`false\`` }, starter: `function ownIs(a, b) {
  
}`, solution: `function ownIs(a, b) {
  return a === b ? a !== 0 || 1 / a === 1 / b : a !== a && b !== b;
}`, test: `return jsx({"f":"ownIs","args":["NaN, NaN","0, -0","'a', 'a'","1, '1'"],"src":[["!/Object\\\\.is/","Without \`Object.is\`","Bina \`Object.is\`"]]},["true","false","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`ownTrim\`. \`trim\` from scratch, without a regular expression and without \`trimStart\`.

- \`ownTrim('  tea  ')\` → \`"tea"\`
- \`ownTrim('\\n a b\\t')\` → \`"a b"\``, hi: `Function \`ownTrim\` likho. \`trim\` zero se, regular expression aur \`trimStart\` ke bina.

- \`ownTrim('  tea  ')\` → \`"tea"\`
- \`ownTrim('\\n a b\\t')\` → \`"a b"\`` }, starter: `function ownTrim(text) {
  
}`, solution: `function ownTrim(text) {
  const blank = ' \\n\\t\\r';
  let a = 0;
  let b = text.length;
  while (a < b && blank.includes(text[a])) a++;
  while (b > a && blank.includes(text[b - 1])) b--;
  return text.slice(a, b);
}`, test: `return jsx({"f":"ownTrim","args":["'  tea  '","'\\\\n a b\\\\t'","'   '"],"src":[["!/\\\\.trim|\\\\//","Without \`trim\` and patterns","Bina \`trim\` aur patterns"]]},["\\"tea\\"","\\"a b\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`ownParseInt\`. \`parseInt(text, base)\` from scratch: spaces in front, a sign, digits up to the first wrong sign; nothing readable: \`NaN\`.

- \`ownParseInt(' -42px', 10)\` → \`-42\`
- \`ownParseInt('ff', 16)\` → \`255\``, hi: `Function \`ownParseInt\` likho. \`parseInt(text, base)\` zero se: aage spaces, sign, pehle galat sign tak digits; kuch na mile: \`NaN\`.

- \`ownParseInt(' -42px', 10)\` → \`-42\`
- \`ownParseInt('ff', 16)\` → \`255\`` }, starter: `function ownParseInt(text, base) {
  
}`, solution: `function ownParseInt(text, base) {
  const t = text.trimStart().toLowerCase();
  const minus = t[0] === '-';
  let result = NaN;
  for (const c of minus || t[0] === '+' ? t.slice(1) : t) {
    const digit = '0123456789abcdefghijklmnopqrstuvwxyz'.indexOf(c);
    if (digit < 0 || digit >= base) break;
    result = (result || 0) * base + digit;
  }
  return minus ? -result : result;
}`, test: `return jsx({"f":"ownParseInt","args":["' -42px', 10","'ff', 16","'tea', 10","'102', 2"],"src":[["!/parseInt\\\\(t|Number\\\\(/","Without \`parseInt\`","Bina \`parseInt\`"]]},["-42","255","NaN","2"]);` } },
    { exercise: { task: { en: `Write the function \`sumCurry\`. \`sum(1)(2)(3)()\` → 6: the call without an argument ends the chain. Build \`sum\` and call it with all numbers of the list.

- \`sumCurry([1, 2, 3])\` → \`6\`
- \`sumCurry([5])\` → \`5\``, hi: `Function \`sumCurry\` likho. \`sum(1)(2)(3)()\` → 6: bina argument ka call chain khatam kare. \`sum\` banao, list ke saare numbers se bulao.

- \`sumCurry([1, 2, 3])\` → \`6\`
- \`sumCurry([5])\` → \`5\`` }, starter: `function sumCurry(list) {
  
}`, solution: `function sumCurry(list) {
  const sum = (a) => (b) => (b === undefined ? a : sum(a + b));
  return list.slice(1).reduce((f, x) => f(x), sum(list[0]))();
}`, test: 'return jsx({"f":"sumCurry","args":["[1, 2, 3]","[5]"]},["6","5"]);' } },
    { exercise: { task: { en: `Write the function \`chainMath\`. \`calc(5).add(3).times(2).minus(1).value\` → 15: a chain of methods. Run steps such as \`[['add', 3], ['times', 2]]\` on it.

- \`chainMath(5, [['add', 3], ['times', 2], ['minus', 1]])\` → \`15\`
- \`chainMath(1, [])\` → \`1\``, hi: `Function \`chainMath\` likho. \`calc(5).add(3).times(2).minus(1).value\` → 15: methods ki chain. \`[['add', 3], ['times', 2]]\` jaise steps chalao.

- \`chainMath(5, [['add', 3], ['times', 2], ['minus', 1]])\` → \`15\`
- \`chainMath(1, [])\` → \`1\`` }, starter: `function chainMath(start, steps) {
  
}`, solution: `function chainMath(start, steps) {
  const calc = (value) => ({
    value,
    add: (x) => calc(value + x),
    minus: (x) => calc(value - x),
    times: (x) => calc(value * x),
  });
  return steps.reduce((c, [name, x]) => c[name](x), calc(start)).value;
}`, test: `return jsx({"f":"chainMath","args":["5, [['add', 3], ['times', 2], ['minus', 1]]","1, []"]},["15","1"]);` } },
    { exercise: { task: { en: `Write the function \`onceOnly\`. \`once(f)\`: only the first call runs \`f\`, all later ones give the same result. How often did \`f\` run and what did the calls give?

- \`onceOnly([3, 4, 5])\` → \`[[6, 6, 6], 1]\`
- \`onceOnly([1])\` → \`[[2], 1]\``, hi: `Function \`onceOnly\` likho. \`once(f)\`: sirf pehla call \`f\` chalaye, baaki wahi result dein. \`f\` kitni baar chala aur calls ne kya diya?

- \`onceOnly([3, 4, 5])\` → \`[[6, 6, 6], 1]\`
- \`onceOnly([1])\` → \`[[2], 1]\`` }, starter: `function onceOnly(inputs) {
  
}`, solution: `function onceOnly(inputs) {
  let runs = 0;
  const once = (f) => {
    let done = false;
    let result;
    return (...args) => {
      if (!done) {
        done = true;
        result = f(...args);
      }
      return result;
    };
  };
  const double = once((x) => {
    runs++;
    return x * 2;
  });
  return [inputs.map(double), runs];
}`, test: 'return jsx({"f":"onceOnly","args":["[3, 4, 5]","[1]"]},["[[6, 6, 6], 1]","[[2], 1]"]);' } },
    { exercise: { task: { en: `Write the function \`eventBus\`. The most asked class: \`on\`, \`once\`, \`off\`, \`emit\`. Run steps \`['on', type, id]\`, \`['once', …]\`, \`['off', type, id]\`, \`['emit', type]\`; the log contains the ids that were called.

- \`eventBus([['on', 'x', 1], ['once', 'x', 2], ['emit', 'x'], ['emit', 'x'], ['off', 'x', 1], ['emit', 'x']])\` → \`[1, 2, 1]\`
- \`eventBus([['emit', 'y']])\` → \`[]\``, hi: `Function \`eventBus\` likho. Sabse zyada poochhi jaane wali class: \`on\`, \`once\`, \`off\`, \`emit\`. Steps \`['on', type, id]\`, \`['once', …]\`, \`['off', type, id]\`, \`['emit', type]\`; log mein bulayi gayi ids.

- \`eventBus([['on', 'x', 1], ['once', 'x', 2], ['emit', 'x'], ['emit', 'x'], ['off', 'x', 1], ['emit', 'x']])\` → \`[1, 2, 1]\`
- \`eventBus([['emit', 'y']])\` → \`[]\`` }, starter: `function eventBus(steps) {
  
}`, solution: `function eventBus(steps) {
  const listeners = new Map();
  const log = [];
  const bus = {
    on(type, id, once = false) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push({ id, once });
    },
    once: (type, id) => bus.on(type, id, true),
    off: (type, id) =>
      listeners.set(
        type,
        (listeners.get(type) ?? []).filter((l) => l.id !== id),
      ),
    emit(type) {
      for (const l of [...(listeners.get(type) ?? [])]) {
        log.push(l.id);
        if (l.once) bus.off(type, l.id);
      }
    },
  };
  for (const [name, type, id] of steps) bus[name](type, id);
  return log;
}`, test: `return jsx({"f":"eventBus","args":["[['on', 'x', 1], ['once', 'x', 2], ['emit', 'x'], ['emit', 'x'], ['off', 'x', 1], ['emit', 'x']]","[['emit', 'y']]"]},["[1, 2, 1]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`throttleLog\`. \`throttle(f, ms)\`: at most one call per \`ms\`; the first runs at once, the others in the pause are dropped. Calls at the times \`times\` (no real waiting: the time is handed over): which get through?

- \`throttleLog([0, 50, 100, 120, 205], 100)\` → \`[0, 100, 205]\`
- \`throttleLog([5], 10)\` → \`[5]\``, hi: `Function \`throttleLog\` likho. \`throttle(f, ms)\`: har \`ms\` mein zyada se zyada ek call; pehla turant, pause wale girein. \`times\` par calls (asli waiting nahi): kaunse guzre?

- \`throttleLog([0, 50, 100, 120, 205], 100)\` → \`[0, 100, 205]\`
- \`throttleLog([5], 10)\` → \`[5]\`` }, starter: `function throttleLog(times, ms) {
  
}`, solution: `function throttleLog(times, ms) {
  let last = -Infinity;
  return times.filter((t) => {
    if (t - last < ms) return false;
    last = t;
    return true;
  });
}`, test: 'return jsx({"f":"throttleLog","args":["[0, 50, 100, 120, 205], 100","[5], 10"]},["[0, 100, 205]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`debounceLog\`. \`debounce(f, ms)\`: runs only when there was silence for \`ms\`. Calls at \`times\`: at which moments does \`f\` really run?

- \`debounceLog([0, 50, 100, 300, 320], 100)\` → \`[200, 420]\`
- \`debounceLog([5], 10)\` → \`[15]\``, hi: `Function \`debounceLog\` likho. \`debounce(f, ms)\`: tabhi chale jab \`ms\` tak shaanti ho. \`times\` par calls: \`f\` sach mein kab chalta hai?

- \`debounceLog([0, 50, 100, 300, 320], 100)\` → \`[200, 420]\`
- \`debounceLog([5], 10)\` → \`[15]\`` }, starter: `function debounceLog(times, ms) {
  
}`, solution: `function debounceLog(times, ms) {
  return times
    .filter((t, i) => i === times.length - 1 || times[i + 1] - t >= ms)
    .map((t) => t + ms);
}`, test: 'return jsx({"f":"debounceLog","args":["[0, 50, 100, 300, 320], 100","[5], 10","[], 10"]},["[200, 420]","[15]","[]"]);' } },
  ],
};
