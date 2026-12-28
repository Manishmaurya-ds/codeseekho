export default {
  id: 'js-cr-patterns',
  title: { en: 'Design patterns: proven solutions', hi: 'Design patterns: aazmaye hue hal' },
  blocks: [
    { en: `Names for solutions that come again and again. If you say "observer", every developer knows what you mean.

| Pattern | Idea | You know it as |
|---|---|---|
| **Observer** | many listen to one | \`addEventListener\` |
| **Module / singleton** | one instance for all | an ES module |
| **Factory** | a function decides which object is made | \`createElement\` |
| **Strategy** | exchangeable behaviour | the function in \`sort\` |
| **Decorator** | put something around it | \`memoize\`, middleware |
| **Command** | an action as an object | undo and redo |
| **State machine** | allowed states and changes | orders, traffic lights |
| **Adapter** | make things fit | wrap an old API |
| **Builder** | step by step, with chaining | query builders |
| **Proxy** | stand in front of it | validation, reactivity (Vue) |
| **Dependency injection** | give the helpers in from outside | tests |

Don't use them because they have a name. Use them when they make the code simpler.`, hi: `Baar baar aane wale hal ke naam. "Observer" bolo toh har developer samajhta hai.

| Pattern | Idea | Kahan dekha |
|---|---|---|
| **Observer** | bahut log ek ko sunte hain | \`addEventListener\` |
| **Module / singleton** | sabke liye ek instance | ES module |
| **Factory** | function tay karta hai kaunsa object bane | \`createElement\` |
| **Strategy** | badla ja sakne wala behaviour | \`sort\` ka function |
| **Decorator** | uske gird kuch lagao | \`memoize\`, middleware |
| **Command** | action object mein | undo aur redo |
| **State machine** | allowed states aur badlaav | orders, traffic lights |
| **Adapter** | cheezein fit karo | purani API lapeto |
| **Builder** | step by step, chaining | query builders |
| **Proxy** | aage khada hona | validation, reactivity (Vue) |
| **Dependency injection** | helpers bahar se do | tests |

Naam hone ki wajah se mat use karo. Tab karo jab code simple ho.` },
    { title: { en: 'An order as a state machine', hi: 'Order state machine mein' }, code: `const RULES = {
  open: { pay: 'paid', cancel: 'cancelled' },
  paid: { send: 'sent', refund: 'cancelled' },
  sent: { arrive: 'done' },
};
function step(state, action) {
  const next = RULES[state]?.[action];
  if (!next) throw new Error(\`"\${action}" is not possible in state "\${state}"\`);
  return next;
}
let order = 'open';
for (const action of ['pay', 'send', 'cancel']) {
  try { order = step(order, action); console.log(action, '->', order); } catch (e) { console.log(e.message); }
}` },
    { exercise: { task: { en: '**Command**: a class `History` with `do(command)`, `undo()` and `redo()`. A command is `{ run(), back() }`. `undo` and `redo` without anything to do change nothing; a new command throws the redo list away.', hi: '**Command**: class `History`, `do(command)`, `undo()`, `redo()`. Command `{ run(), back() }`. Kuch na ho toh `undo`/`redo` kuch na karein; naya command redo list phenke.' }, starter: '', solution: `class History {
  #done = [];
  #undone = [];
  do(command) {
    command.run();
    this.#done.push(command);
    this.#undone = [];
  }
  undo() {
    const command = this.#done.pop();
    if (!command) return;
    command.back();
    this.#undone.push(command);
  }
  redo() {
    const command = this.#undone.pop();
    if (!command) return;
    command.run();
    this.#done.push(command);
  }
}`, test: 'return jsx({"do":[["x","(() => { let n = 0; const add = (x) => ({ run() { n += x; }, back() { n -= x; } }); const h = new History(); const out = []; h.do(add(5)); h.do(add(3)); out.push(n); h.undo(); out.push(n); h.redo(); out.push(n); h.undo(); h.undo(); h.undo(); out.push(n); h.do(add(1)); h.redo(); out.push(n); return out; })()"]]},["[8, 5, 8, 0, 1]"]);' } },
    { exercise: { task: { en: '**Observer**: `createSubject(start)` with `value` (getter), `set(x)` and `subscribe(fn)`: the function is called at once with the value and again after each **real** change; the result of `subscribe` unsubscribes.', hi: '**Observer**: `createSubject(start)`: `value` (getter), `set(x)`, `subscribe(fn)`: function turant value ke saath aur har **asli** badlaav par phir; `subscribe` ka result unsubscribe karta hai.' }, starter: '', solution: `function createSubject(start) {
  let value = start;
  const listeners = new Set();
  return {
    get value() {
      return value;
    },
    set(x) {
      if (Object.is(x, value)) return;
      value = x;
      for (const fn of listeners) fn(value);
    },
    subscribe(fn) {
      listeners.add(fn);
      fn(value);
      return () => listeners.delete(fn);
    },
  };
}`, test: 'return jsx({"do":[["x","(() => { const s = createSubject(1); const seen = []; const stop = s.subscribe((x) => seen.push(x)); s.set(2); s.set(2); s.set(3); stop(); s.set(4); return [seen, s.value]; })()"]]},["[[1, 2, 3], 4]"]);' } },
    { exercise: { task: { en: `**Builder**: \`query('users').where('age', '>', 18).where('city', '=', 'Goa').orderBy('name').limit(5).toString()\` gives \`SELECT * FROM users WHERE age > 18 AND city = 'Goa' ORDER BY name LIMIT 5\`; parts that were not called are missing. Texts in single quotes, \`'\` inside doubled.`, hi: `**Builder**: \`query('users').where('age', '>', 18).where('city', '=', 'Goa').orderBy('name').limit(5).toString()\` de \`SELECT * FROM users WHERE age > 18 AND city = 'Goa' ORDER BY name LIMIT 5\`; jo na bulaya wo nahi. Text single quotes mein, andar ka \`'\` double.` }, starter: '', solution: `function query(table) {
  const conditions = [];
  let order = '';
  let max = '';
  const show = (v) =>
    typeof v === 'string' ? \`'\${v.replaceAll("'", "''")}'\` : v;
  return {
    where(field, op, value) {
      conditions.push(\`\${field} \${op} \${show(value)}\`);
      return this;
    },
    orderBy(field) {
      order = \` ORDER BY \${field}\`;
      return this;
    },
    limit(n) {
      max = \` LIMIT \${n}\`;
      return this;
    },
    toString() {
      const where = conditions.length
        ? \` WHERE \${conditions.join(' AND ')}\`
        : '';
      return \`SELECT * FROM \${table}\${where}\${order}\${max}\`;
    },
  };
}`, test: `return jsx({"do":[["x","query('users').where('age', '>', 18).where('city', '=', 'Goa').orderBy('name').limit(5).toString()"],["x","query('a').toString()"],["x","String(query('a').where('n', '=', \\"O'Neil\\").limit(1))"]]},["\\"SELECT * FROM users WHERE age > 18 AND city = 'Goa' ORDER BY name LIMIT 5\\"","\\"SELECT * FROM a\\"","\\"SELECT * FROM a WHERE n = 'O''Neil' LIMIT 1\\""]);` } },
    { exercise: { task: { en: '**Proxy**: `validated(rules)` gives an object that refuses wrong values: `rules` such as `{ age: (v) => v >= 0 }`. A wrong value throws `TypeError` with the text `age is not valid`; fields without a rule are free.', hi: '**Proxy**: `validated(rules)` aisa object de jo galat values mana kare: `rules` jaise `{ age: (v) => v >= 0 }`. Galat value `TypeError` throw kare, text `age is not valid`; bina rule wale fields free.' }, starter: '', solution: `function validated(rules) {
  return new Proxy(
    {},
    {
      set(target, key, value) {
        if (rules[key] && !rules[key](value))
          throw new TypeError(\`\${key} is not valid\`);
        target[key] = value;
        return true;
      },
    },
  );
}`, test: `return jsx({"do":[["x","(() => { const p = validated({ age: (v) => v >= 0 }); p.age = 5; p.name = 'A'; let m = ''; try { p.age = -1; } catch (e) { m = \`\${e.name}: \${e.message}\`; } return [p.age, p.name, m]; })()"]]},["[5, \\"A\\", \\"TypeError: age is not valid\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`shippingCost\`. **Strategy** as a table: \`standard\` 50, \`express\` 100 plus 10 per kg, \`pickup\` 0; anything else throws \`Unknown method\`. Give the price.

- \`shippingCost('standard', 5)\` → \`50\`
- \`shippingCost('express', 3)\` → \`130\``, hi: `Function \`shippingCost\` likho. **Strategy** table mein: \`standard\` 50, \`express\` 100 plus 10 per kg, \`pickup\` 0; baaki \`Unknown method\` throw. Price do.

- \`shippingCost('standard', 5)\` → \`50\`
- \`shippingCost('express', 3)\` → \`130\`` }, starter: `function shippingCost(method, kg) {
  
}`, solution: `function shippingCost(method, kg) {
  const costs = {
    standard: () => 50,
    express: () => 100 + 10 * kg,
    pickup: () => 0,
  };
  if (!Object.hasOwn(costs, method)) throw new Error('Unknown method');
  return costs[method]();
}`, test: `return jsx({"f":"shippingCost","args":["'standard', 5","'express', 3","'pickup', 9","'drone', 1"]},["50","130","0","throws Error"]);` } },
    { exercise: { task: { en: `Write the function \`orderState\`. **State machine**: \`open\` –pay→ \`paid\` –send→ \`sent\` –arrive→ \`done\`; \`open\` –cancel→ \`cancelled\`. Follow a list of actions from \`open\`; an action that is not possible is ignored.

- \`orderState(['pay', 'send'])\` → \`"sent"\`
- \`orderState(['send', 'cancel', 'pay'])\` → \`"cancelled"\``, hi: `Function \`orderState\` likho. **State machine**: \`open\` –pay→ \`paid\` –send→ \`sent\` –arrive→ \`done\`; \`open\` –cancel→ \`cancelled\`. \`open\` se actions ki list chalo; na ho sakne wala action chhodo.

- \`orderState(['pay', 'send'])\` → \`"sent"\`
- \`orderState(['send', 'cancel', 'pay'])\` → \`"cancelled"\`` }, starter: `function orderState(actions) {
  
}`, solution: `function orderState(actions) {
  const rules = {
    open: { pay: 'paid', cancel: 'cancelled' },
    paid: { send: 'sent' },
    sent: { arrive: 'done' },
  };
  return actions.reduce((s, a) => rules[s]?.[a] ?? s, 'open');
}`, test: `return jsx({"f":"orderState","args":["['pay', 'send']","['send', 'cancel', 'pay']","['pay', 'cancel', 'send', 'arrive']","[]"]},["\\"sent\\"","\\"cancelled\\"","\\"done\\"","\\"open\\""]);` } },
    { quiz: [{ q: { en: 'A function needs the current time. How can it be tested?', hi: 'Function ko current time chahiye. Test kaise ho?' }, options: [{ en: 'Give the clock in as a parameter with `Date.now` as default', hi: 'Ghadi parameter mein do, default `Date.now`' }, { en: 'Wait for the right time', hi: 'Sahi time ka intezaar' }, { en: 'Not at all', hi: 'Bilkul nahi' }], answer: 0, why: { en: 'That is dependency injection: `(now = Date.now) => …`.', hi: 'Yahi dependency injection: `(now = Date.now) => …`.' } }] },
  ],
};
