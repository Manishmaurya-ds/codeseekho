export default {
  id: 'js-errors-practice',
  title: { en: 'Practice: robust code', hi: 'Practice: mazboot code' },
  blocks: [
    { en: 'Programs in the real world get broken data, empty answers and strange users. These tasks train the careful way.', hi: 'Asli duniya mein programs ko toota data, khaali jawab aur ajeeb users milte hain. Ye tasks saavdhaan tareeka sikhaate hain.' },
    { exercise: { task: { en: `Write the function \`parseAmount\`. \`'1,250.50'\` or \`' 99 '\` becomes a number. Anything that is no amount above 0 throws a \`RangeError\`.

- \`parseAmount('1,250.50')\` → \`1250.5\`
- \`parseAmount(' 99 ')\` → \`99\``, hi: `Function \`parseAmount\` likho. \`'1,250.50'\` ya \`' 99 '\` number bane. 0 se upar amount na ho toh \`RangeError\`.

- \`parseAmount('1,250.50')\` → \`1250.5\`
- \`parseAmount(' 99 ')\` → \`99\`` }, starter: `function parseAmount(text) {
  
}`, solution: `function parseAmount(text) {
  const n = Number(text.trim().replaceAll(',', '') || NaN);
  if (!(n > 0)) throw new RangeError(\`"\${text}" is no amount\`);
  return n;
}`, test: `return jsx({"f":"parseAmount","args":["'1,250.50'","' 99 '","'abc'","'-5'","''"]},["1250.5","99","throws RangeError","throws RangeError","throws RangeError"]);` } },
    { exercise: { task: { en: `Write the function \`firstWorking\`. Calls the functions one after the other and gives the first result without an error. All fail: throws an \`Error\`.

- \`firstWorking([() => { throw 1; }, () => 'b'])\` → \`"b"\`
- \`firstWorking([() => { throw 1; }])\` → \`throws Error\``, hi: `Function \`firstWorking\` likho. Functions ek ke baad ek bulaye, pehla bina error ka result de. Sab fail: \`Error\`.

- \`firstWorking([() => { throw 1; }, () => 'b'])\` → \`"b"\`
- \`firstWorking([() => { throw 1; }])\` → \`throws Error\`` }, starter: `function firstWorking(list) {
  
}`, solution: `function firstWorking(list) {
  for (const fn of list) {
    try {
      return fn();
    } catch {
      /* try the next one */
    }
  }
  throw new Error('Nothing worked');
}`, test: `return jsx({"f":"firstWorking","args":["[() => { throw 1; }, () => 'b']","[() => { throw 1; }]","[() => 0]"]},["\\"b\\"","throws Error","0"]);` } },
    { exercise: { task: { en: `Write the function \`retrySync\`. Calls \`fn(attempt)\` up to \`times\` times until it does not throw. If the last one fails too, its error goes out.

- \`retrySync((n) => { if (n < 3) throw new Error('no'); return n; }, 5)\` → \`3\`
- \`retrySync(() => { throw new TypeError('t'); }, 2)\` → \`throws TypeError\``, hi: `Function \`retrySync\` likho. \`fn(attempt)\` ko \`times\` baar tak bulaye jab tak throw na kare. Aakhri bhi fail ho toh uska error bahar.

- \`retrySync((n) => { if (n < 3) throw new Error('no'); return n; }, 5)\` → \`3\`
- \`retrySync(() => { throw new TypeError('t'); }, 2)\` → \`throws TypeError\`` }, starter: `function retrySync(fn, times) {
  
}`, solution: `function retrySync(fn, times) {
  for (let i = 1; ; i++) {
    try {
      return fn(i);
    } catch (e) {
      if (i >= times) throw e;
    }
  }
}`, test: `return jsx({"f":"retrySync","args":["(n) => { if (n < 3) throw new Error('no'); return n; }, 5","() => { throw new TypeError('t'); }, 2"]},["3","throws TypeError"]);` } },
    { exercise: { task: { en: `Write the function \`collectErrors\`. Checks each value with \`check(value)\` (which may throw) and gives a list of \`'index: message'\`.

- \`collectErrors([1, 'x', 2, null], (v) => { if (typeof v !== 'number') throw new Error('no number'); })\` → \`["1: no number", "3: no number"]\`
- \`collectErrors([], () => {})\` → \`[]\``, hi: `Function \`collectErrors\` likho. Har value \`check(value)\` se jaanche (jo throw kar sakta hai), \`'index: message'\` ki list de.

- \`collectErrors([1, 'x', 2, null], (v) => { if (typeof v !== 'number') throw new Error('no number'); })\` → \`["1: no number", "3: no number"]\`
- \`collectErrors([], () => {})\` → \`[]\`` }, starter: `function collectErrors(values, check) {
  
}`, solution: `function collectErrors(values, check) {
  const list = [];
  values.forEach((v, i) => {
    try {
      check(v);
    } catch (e) {
      list.push(\`\${i}: \${e.message}\`);
    }
  });
  return list;
}`, test: `return jsx({"f":"collectErrors","args":["[1, 'x', 2, null], (v) => { if (typeof v !== 'number') throw new Error('no number'); }","[], () => {}"]},["[\\"1: no number\\", \\"3: no number\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`resultOf\`. No exceptions: gives \`{ ok: true, value }\` or \`{ ok: false, error: message }\`.

- \`resultOf(() => 5)\` → \`{ ok: true, value: 5 }\`
- \`resultOf(() => { throw new Error('broken'); })\` → \`{ ok: false, error: "broken" }\``, hi: `Function \`resultOf\` likho. Bina exceptions: \`{ ok: true, value }\` ya \`{ ok: false, error: message }\`.

- \`resultOf(() => 5)\` → \`{ ok: true, value: 5 }\`
- \`resultOf(() => { throw new Error('broken'); })\` → \`{ ok: false, error: "broken" }\`` }, starter: `function resultOf(fn) {
  
}`, solution: `function resultOf(fn) {
  try {
    return { ok: true, value: fn() };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}`, test: `return jsx({"f":"resultOf","args":["() => 5","() => { throw new Error('broken'); }"]},["{ ok: true, value: 5 }",["{ ok: false, error: \\"broken\\" }","{ error: \\"broken\\", ok: false }"]]);` } },
    { exercise: { task: { en: `Write the function \`assertShape\`. The object needs all keys of \`shape\` with the right \`typeof\`. Otherwise a \`TypeError\`; if fine, the object comes back.

- \`assertShape({ a: 1, b: 'x' }, { a: 'number', b: 'string' })\` → \`{ a: 1, b: "x" }\`
- \`assertShape({ a: '1' }, { a: 'number' })\` → \`throws TypeError\``, hi: `Function \`assertShape\` likho. Object mein \`shape\` ki saari keys sahi \`typeof\` ke saath. Warna \`TypeError\`; theek ho toh object wapas.

- \`assertShape({ a: 1, b: 'x' }, { a: 'number', b: 'string' })\` → \`{ a: 1, b: "x" }\`
- \`assertShape({ a: '1' }, { a: 'number' })\` → \`throws TypeError\`` }, starter: `function assertShape(object, shape) {
  
}`, solution: `function assertShape(object, shape) {
  for (const [k, type] of Object.entries(shape)) {
    if (typeof object[k] !== type)
      throw new TypeError(\`\${k} must be a \${type}\`);
  }
  return object;
}`, test: `return jsx({"f":"assertShape","args":["{ a: 1, b: 'x' }, { a: 'number', b: 'string' }","{ a: '1' }, { a: 'number' }","{}, { z: 'string' }"]},["{ a: 1, b: \\"x\\" }","throws TypeError","throws TypeError"]);` } },
    { exercise: { task: { en: `Write the function \`safeGetter\`. A function that runs \`path(object)\` and gives undefined-safe results: errors become \`fallback\`, but \`0\` and \`''\` stay.

- \`safeGetter({ a: { b: 0 } }, (o) => o.a.b, 9)\` → \`0\`
- \`safeGetter({}, (o) => o.a.b, 9)\` → \`9\``, hi: `Function \`safeGetter\` likho. \`path(object)\` chalaye: errors \`fallback\` banein, par \`0\` aur \`''\` waise.

- \`safeGetter({ a: { b: 0 } }, (o) => o.a.b, 9)\` → \`0\`
- \`safeGetter({}, (o) => o.a.b, 9)\` → \`9\`` }, starter: `function safeGetter(object, path, fallback) {
  
}`, solution: `function safeGetter(object, path, fallback) {
  try {
    return path(object) ?? fallback;
  } catch {
    return fallback;
  }
}`, test: `return jsx({"f":"safeGetter","args":["{ a: { b: 0 } }, (o) => o.a.b, 9","{}, (o) => o.a.b, 9","{ t: '' }, (o) => o.t, 'x'"]},["0","9","\\"\\""]);` } },
  ],
};
