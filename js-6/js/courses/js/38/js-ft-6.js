export default {
  id: 'js-ft-6',
  title: { en: 'Test 6: patterns, classes, errors', hi: 'Test 6: patterns, classes, errors' },
  blocks: [
    { exercise: { task: { en: `Write the function \`datesIn\`. All dates \`12.05.2026\` of a text as \`2026-05-12\`.

- \`datesIn('From 12.05.2026 to 01.06.2026')\` → \`["2026-05-12", "2026-06-01"]\`
- \`datesIn('x')\` → \`[]\``, hi: `Function \`datesIn\` likho. Text ki saari dates \`12.05.2026\`, \`2026-05-12\` mein.

- \`datesIn('From 12.05.2026 to 01.06.2026')\` → \`["2026-05-12", "2026-06-01"]\`
- \`datesIn('x')\` → \`[]\`` }, starter: `function datesIn(t) {
  
}`, solution: `function datesIn(t) {
  return [...t.matchAll(/(\\d\\d)\\.(\\d\\d)\\.(\\d{4})/g)].map(
    ([, d, m, y]) => \`\${y}-\${m}-\${d}\`,
  );
}`, test: `return jsx({"f":"datesIn","args":["'From 12.05.2026 to 01.06.2026'","'x'"]},["[\\"2026-05-12\\", \\"2026-06-01\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`linkify\`. \`https://…\` in a text becomes a link: \`<a href="…">…</a>\`.

- \`linkify('See https://a.in/x now')\` → \`"See <a href=\\"https://a.in/x\\">https://a.in/x</a> now"\`
- \`linkify('tea')\` → \`"tea"\``, hi: `Function \`linkify\` likho. Text ka \`https://…\` link bane: \`<a href="…">…</a>\`.

- \`linkify('See https://a.in/x now')\` → \`"See <a href=\\"https://a.in/x\\">https://a.in/x</a> now"\`
- \`linkify('tea')\` → \`"tea"\`` }, starter: `function linkify(t) {
  
}`, solution: `function linkify(t) {
  return t.replace(/https?:\\/\\/\\S+/g, '<a href="$&">$&</a>');
}`, test: `return jsx({"f":"linkify","args":["'See https://a.in/x now'","'tea'"]},["\\"See <a href=\\\\\\"https://a.in/x\\\\\\">https://a.in/x</a> now\\"","\\"tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`plateNumber\`. Vehicle number \`MH 12 AB 1234\` (spaces or dashes optional, small letters allowed) → \`'MH12AB1234'\`; wrong: null.

- \`plateNumber('mh-12 ab 1234')\` → \`"MH12AB1234"\`
- \`plateNumber('MH 1234')\` → \`null\``, hi: `Function \`plateNumber\` likho. Gaadi number \`MH 12 AB 1234\` (spaces/dashes optional, chhote letters chalein) → \`'MH12AB1234'\`; galat: null.

- \`plateNumber('mh-12 ab 1234')\` → \`"MH12AB1234"\`
- \`plateNumber('MH 1234')\` → \`null\`` }, starter: `function plateNumber(t) {
  
}`, solution: `function plateNumber(t) {
  const s = t.toUpperCase().replace(/[\\s-]/g, '');
  return /^[A-Z]{2}\\d{2}[A-Z]{1,2}\\d{4}$/.test(s) ? s : null;
}`, test: `return jsx({"f":"plateNumber","args":["'mh-12 ab 1234'","'MH 1234'"]},["\\"MH12AB1234\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`wordsLong\`. The words with at least \`n\` letters, without punctuation.

- \`wordsLong('Tea, milk; and coffee!', 4)\` → \`["milk", "coffee"]\`
- \`wordsLong('', 1)\` → \`[]\``, hi: `Function \`wordsLong\` likho. Kam se kam \`n\` letters wale words, bina punctuation.

- \`wordsLong('Tea, milk; and coffee!', 4)\` → \`["milk", "coffee"]\`
- \`wordsLong('', 1)\` → \`[]\`` }, starter: `function wordsLong(t, n) {
  
}`, solution: `function wordsLong(t, n) {
  return (t.match(/\\p{L}+/gu) ?? []).filter((w) => w.length >= n);
}`, test: `return jsx({"f":"wordsLong","args":["'Tea, milk; and coffee!', 4","'', 1"]},["[\\"milk\\", \\"coffee\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`accountEnd\`. A class \`Account\` with a private balance: \`put(x)\`, \`take(x)\` (throws \`Error('not enough')\`), getter \`balance\`. Run steps such as \`['take', 5]\`; give balance or message.

- \`accountEnd([['put', 10], ['take', 4]])\` → \`6\`
- \`accountEnd([['take', 1]])\` → \`"not enough"\``, hi: `Function \`accountEnd\` likho. Class \`Account\`, private balance: \`put(x)\`, \`take(x)\` (\`Error('not enough')\`), getter \`balance\`. Steps \`['take', 5]\` chalao; balance ya message do.

- \`accountEnd([['put', 10], ['take', 4]])\` → \`6\`
- \`accountEnd([['take', 1]])\` → \`"not enough"\`` }, starter: `function accountEnd(steps) {
  
}`, solution: `function accountEnd(steps) {
  class Account {
    #balance = 0;
    get balance() {
      return this.#balance;
    }
    put(x) {
      this.#balance += x;
    }
    take(x) {
      if (x > this.#balance) throw new Error('not enough');
      this.#balance -= x;
    }
  }
  const a = new Account();
  try {
    for (const [name, x] of steps) a[name](x);
    return a.balance;
  } catch (error) {
    return error.message;
  }
}`, test: `return jsx({"f":"accountEnd","args":["[['put', 10], ['take', 4]]","[['take', 1]]"]},["6","\\"not enough\\""]);` } },
    { exercise: { task: { en: `Write the function \`shapeTexts\`. \`Circle(r)\` and \`Square(a)\` both extend \`Shape\`, which has \`describe()\` = \`'Square: 9'\` with \`area()\` rounded to whole numbers. Give the descriptions for \`['square', 3]\` …

- \`shapeTexts([['square', 3], ['circle', 1]])\` → \`["Square: 9", "Circle: 3"]\`
- \`shapeTexts([])\` → \`[]\``, hi: `Function \`shapeTexts\` likho. \`Circle(r)\`, \`Square(a)\` dono \`Shape\` se, jiska \`describe()\` = \`'Square: 9'\`, \`area()\` poore number mein. \`['square', 3]\` … ke descriptions do.

- \`shapeTexts([['square', 3], ['circle', 1]])\` → \`["Square: 9", "Circle: 3"]\`
- \`shapeTexts([])\` → \`[]\`` }, starter: `function shapeTexts(list) {
  
}`, solution: `function shapeTexts(list) {
  class Shape {
    constructor(size) {
      this.size = size;
    }
    describe() {
      return \`\${this.constructor.name}: \${Math.round(this.area())}\`;
    }
  }
  class Circle extends Shape {
    area() {
      return Math.PI * this.size ** 2;
    }
  }
  class Square extends Shape {
    area() {
      return this.size ** 2;
    }
  }
  const kinds = { circle: Circle, square: Square };
  return list.map(([kind, size]) => new kinds[kind](size).describe());
}`, test: `return jsx({"f":"shapeTexts","args":["[['square', 3], ['circle', 1]]","[]"]},["[\\"Square: 9\\", \\"Circle: 3\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`safeJson\`. Read JSON; if it is broken: \`{ error: 'SyntaxError' }\` (the name of the error).

- \`safeJson('{"a":1}')\` → \`{ a: 1 }\`
- \`safeJson('{a')\` → \`{ error: "SyntaxError" }\``, hi: `Function \`safeJson\` likho. JSON padho; toota ho: \`{ error: 'SyntaxError' }\` (error ka naam).

- \`safeJson('{"a":1}')\` → \`{ a: 1 }\`
- \`safeJson('{a')\` → \`{ error: "SyntaxError" }\`` }, starter: `function safeJson(t) {
  
}`, solution: `function safeJson(t) {
  try {
    return JSON.parse(t);
  } catch (e) {
    return { error: e.name };
  }
}`, test: `return jsx({"f":"safeJson","args":["'{\\"a\\":1}'","'{a'"]},["{ a: 1 }","{ error: \\"SyntaxError\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`ageProblem\`. Throw a \`RangeError('too young')\` under 18, a \`TypeError('no number')\` if it is no number; otherwise true. Give \`'name: message'\` of the error.

- \`ageProblem(5)\` → \`"RangeError: too young"\`
- \`ageProblem('20')\` → \`"TypeError: no number"\``, hi: `Function \`ageProblem\` likho. 18 se kam \`RangeError('too young')\`, number nahi toh \`TypeError('no number')\`; warna true. Error ka \`'name: message'\` do.

- \`ageProblem(5)\` → \`"RangeError: too young"\`
- \`ageProblem('20')\` → \`"TypeError: no number"\`` }, starter: `function ageProblem(age) {
  
}`, solution: `function ageProblem(age) {
  try {
    if (typeof age !== 'number' || Number.isNaN(age))
      throw new TypeError('no number');
    if (age < 18) throw new RangeError('too young');
    return true;
  } catch (e) {
    return \`\${e.name}: \${e.message}\`;
  }
}`, test: `return jsx({"f":"ageProblem","args":["5","'20'","30"]},["\\"RangeError: too young\\"","\\"TypeError: no number\\"","true"]);` } },
    { exercise: { task: { en: `Write the function \`iterRange\`. An object that can be used in \`for … of\`: numbers from \`a\` to \`b\`. Give the sum using the loop.

- \`iterRange(1, 4)\` → \`10\`
- \`iterRange(3, 2)\` → \`0\``, hi: `Function \`iterRange\` likho. Object jo \`for … of\` mein chale: \`a\` se \`b\`. Loop se jod do.

- \`iterRange(1, 4)\` → \`10\`
- \`iterRange(3, 2)\` → \`0\`` }, starter: `function iterRange(a, b) {
  
}`, solution: `function iterRange(a, b) {
  const range = {
    *[Symbol.iterator]() {
      for (let i = a; i <= b; i++) yield i;
    },
  };
  let sum = 0;
  for (const x of range) sum += x;
  return sum;
}`, test: 'return jsx({"f":"iterRange","args":["1, 4","3, 2"]},["10","0"]);' } },
    { exercise: { task: { en: `Write the function \`fibGen\`. An endless generator of Fibonacci numbers; the first \`n\`.

- \`fibGen(8)\` → \`[0, 1, 1, 2, 3, 5, 8, 13]\`
- \`fibGen(0)\` → \`[]\``, hi: `Function \`fibGen\` likho. Fibonacci numbers ka endless generator; pehle \`n\`.

- \`fibGen(8)\` → \`[0, 1, 1, 2, 3, 5, 8, 13]\`
- \`fibGen(0)\` → \`[]\`` }, starter: `function fibGen(n) {
  
}`, solution: `function fibGen(n) {
  function* fib() {
    let [a, b] = [0, 1];
    for (;;) {
      yield a;
      [a, b] = [b, a + b];
    }
  }
  return fib().take(n).toArray();
}`, test: 'return jsx({"f":"fibGen","args":["8","0"]},["[0, 1, 1, 2, 3, 5, 8, 13]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`readLog\`. A \`Proxy\` that notes every read key. Give the log after reading \`keys\`.

- \`readLog({ a: 1, b: 2 }, ['b', 'a', 'b'])\` → \`["b", "a", "b"]\`
- \`readLog({}, [])\` → \`[]\``, hi: `Function \`readLog\` likho. \`Proxy\` jo har padhi key note kare. \`keys\` padhne ke baad log do.

- \`readLog({ a: 1, b: 2 }, ['b', 'a', 'b'])\` → \`["b", "a", "b"]\`
- \`readLog({}, [])\` → \`[]\`` }, starter: `function readLog(object, keys) {
  
}`, solution: `function readLog(object, keys) {
  const log = [];
  const spy = new Proxy(object, {
    get(target, key) {
      log.push(key);
      return target[key];
    },
  });
  for (const k of keys) spy[k];
  return log;
}`, test: `return jsx({"f":"readLog","args":["{ a: 1, b: 2 }, ['b', 'a', 'b']","{}, []"]},["[\\"b\\", \\"a\\", \\"b\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`cutTokens\`. Cut \`'x1 = 3.5*(y+2)'\` into tokens (names, numbers, single signs).

- \`cutTokens('x1 = 3.5*(y+2)')\` → \`["x1", "=", "3.5", "*", "(", "y", "+", "2", ")"]\`
- \`cutTokens('')\` → \`[]\``, hi: `Function \`cutTokens\` likho. \`'x1 = 3.5*(y+2)'\` ko tokens mein (naam, numbers, akele signs).

- \`cutTokens('x1 = 3.5*(y+2)')\` → \`["x1", "=", "3.5", "*", "(", "y", "+", "2", ")"]\`
- \`cutTokens('')\` → \`[]\`` }, starter: `function cutTokens(t) {
  
}`, solution: `function cutTokens(t) {
  return t.match(/[a-z_]\\w*|\\d+(?:\\.\\d+)?|[^\\s\\w]/gi) ?? [];
}`, test: `return jsx({"f":"cutTokens","args":["'x1 = 3.5*(y+2)'","''"]},["[\\"x1\\", \\"=\\", \\"3.5\\", \\"*\\", \\"(\\", \\"y\\", \\"+\\", \\"2\\", \\")\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`passwordGaps\`. Password: at least 8 signs, a small and a big letter, a digit. Give the list of what is missing: \`'length'\`, \`'small'\`, \`'big'\`, \`'digit'\`.

- \`passwordGaps('abc')\` → \`["length", "big", "digit"]\`
- \`passwordGaps('Abcdefg1')\` → \`[]\``, hi: `Function \`passwordGaps\` likho. Password: kam se kam 8 signs, chhota, bada letter, digit. Jo kami hai uski list: \`'length'\`, \`'small'\`, \`'big'\`, \`'digit'\`.

- \`passwordGaps('abc')\` → \`["length", "big", "digit"]\`
- \`passwordGaps('Abcdefg1')\` → \`[]\`` }, starter: `function passwordGaps(p) {
  
}`, solution: `function passwordGaps(p) {
  return [
    ['length', p.length >= 8],
    ['small', /[a-z]/.test(p)],
    ['big', /[A-Z]/.test(p)],
    ['digit', /\\d/.test(p)],
  ]
    .filter((x) => !x[1])
    .map((x) => x[0]);
}`, test: `return jsx({"f":"passwordGaps","args":["'abc'","'Abcdefg1'"]},["[\\"length\\", \\"big\\", \\"digit\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`queueClass\`. A class with a static counter: every new \`Ticket\` gets the next number. Numbers of \`n\` tickets as \`'T-001'\`.

- \`queueClass(3)\` → \`["T-001", "T-002", "T-003"]\`
- \`queueClass(0)\` → \`[]\``, hi: `Function \`queueClass\` likho. Static counter wali class: har naye \`Ticket\` ko agla number. \`n\` tickets ke numbers \`'T-001'\`.

- \`queueClass(3)\` → \`["T-001", "T-002", "T-003"]\`
- \`queueClass(0)\` → \`[]\`` }, starter: `function queueClass(n) {
  
}`, solution: `function queueClass(n) {
  class Ticket {
    static #last = 0;
    number = \`T-\${String(++Ticket.#last).padStart(3, '0')}\`;
  }
  return Array.from({ length: n }, () => new Ticket().number);
}`, test: 'return jsx({"f":"queueClass","args":["3","0"]},["[\\"T-001\\", \\"T-002\\", \\"T-003\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`readSize\`. \`'1.5 MB'\`, \`'20kb'\`, \`'7 B'\` in bytes (1 KB = 1024). Not readable: \`NaN\`.

- \`readSize('1.5 MB')\` → \`1572864\`
- \`readSize('20kb')\` → \`20480\``, hi: `Function \`readSize\` likho. \`'1.5 MB'\`, \`'20kb'\`, \`'7 B'\` bytes mein (1 KB = 1024). Na padha jaaye: \`NaN\`.

- \`readSize('1.5 MB')\` → \`1572864\`
- \`readSize('20kb')\` → \`20480\`` }, starter: `function readSize(t) {
  
}`, solution: `function readSize(t) {
  const m = t.match(/^([\\d.]+)\\s*(B|KB|MB|GB)$/i);
  return m
    ? Number(m[1]) *
        1024 ** ['B', 'KB', 'MB', 'GB'].indexOf(m[2].toUpperCase())
    : NaN;
}`, test: `return jsx({"f":"readSize","args":["'1.5 MB'","'20kb'","'7 B'","'big'"]},["1572864","20480","7","NaN"]);` } },
  ],
};
