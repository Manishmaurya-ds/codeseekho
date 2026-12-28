export default {
  id: 'js-errors-more',
  title: { en: 'Practice 2: programs that survive', hi: 'Practice 2: programs jo zinda rehte hain' },
  blocks: [
    { en: 'A good program does not avoid all errors, it decides at each one: repair, ask again, give a substitute, or stop loudly? The four answers below come up again and again.', hi: 'Achha program saare errors se nahi bachta, har ek par faisla karta hai: theek karo, phir poochho, substitute do, ya zor se ruko? Ye chaar jawab baar-baar aate hain.' },
    { exercise: { task: { en: `Write the function \`parseMany\`. Read a list of JSON texts: \`{ good: [values], bad: [places] }\`. One broken text must not stop the others.

- \`parseMany(['1', '{a}', '[2]'])\` → \`{ good: [1, [2]], bad: [1] }\`
- \`parseMany([])\` → \`{ good: [], bad: [] }\``, hi: `Function \`parseMany\` likho. JSON texts ki list padho: \`{ good: [values], bad: [places] }\`. Ek toota text baaki ko na roke.

- \`parseMany(['1', '{a}', '[2]'])\` → \`{ good: [1, [2]], bad: [1] }\`
- \`parseMany([])\` → \`{ good: [], bad: [] }\`` }, starter: `function parseMany(texts) {
  
}`, solution: `function parseMany(texts) {
  const good = [];
  const bad = [];
  texts.forEach((t, i) => {
    try {
      good.push(JSON.parse(t));
    } catch {
      bad.push(i);
    }
  });
  return { good, bad };
}`, test: `return jsx({"f":"parseMany","args":["['1', '{a}', '[2]']","[]"]},[["{ good: [1, [2]], bad: [1] }","{ bad: [1], good: [1, [2]] }"],["{ good: [], bad: [] }","{ bad: [], good: [] }"]]);` } },
    { exercise: { task: { en: `Write the function \`firstLineOf\`. Only the first line of an error message, at most 40 signs, without the word \`Error: \` in front. For things that are no error: their text.

- \`firstLineOf(new Error('bad\\nat line 2'))\` → \`"bad"\`
- \`firstLineOf('Error: nothing')\` → \`"nothing"\``, hi: `Function \`firstLineOf\` likho. Error message ki sirf pehli line, zyada se zyada 40 signs, aage ka \`Error: \` hatao. Jo error nahi: uska text.

- \`firstLineOf(new Error('bad\\nat line 2'))\` → \`"bad"\`
- \`firstLineOf('Error: nothing')\` → \`"nothing"\`` }, starter: `function firstLineOf(e) {
  
}`, solution: `function firstLineOf(e) {
  return (e instanceof Error ? e.message : String(e))
    .split('\\n')[0]
    .replace(/^Error: /, '')
    .slice(0, 40);
}`, test: `return jsx({"f":"firstLineOf","args":["new Error('bad\\\\nat line 2')","'Error: nothing'","42"]},["\\"bad\\"","\\"nothing\\"","\\"42\\""]);` } },
    { exercise: { task: { en: `Write the function \`withStep\`. Run the steps \`{ name, run }\` one after the other. If one fails, throw a new error \`'step 2 (pay): no money'\` whose \`cause\` is the original. Give message and the message of the cause.

- \`withStep([{ name: 'pack', run: () => 1 }, { name: 'pay', run: () => { throw Error('no money'); } }])\` → \`["step 2 (pay): no money", "no money"]\`
- \`withStep([{ name: 'a', run: () => 1 }])\` → \`["done"]\``, hi: `Function \`withStep\` likho. Steps \`{ name, run }\` ek ke baad ek. Koi fail ho toh naya error \`'step 2 (pay): no money'\`, \`cause\` original. Message aur cause ka message do.

- \`withStep([{ name: 'pack', run: () => 1 }, { name: 'pay', run: () => { throw Error('no money'); } }])\` → \`["step 2 (pay): no money", "no money"]\`
- \`withStep([{ name: 'a', run: () => 1 }])\` → \`["done"]\`` }, starter: `function withStep(steps) {
  
}`, solution: `function withStep(steps) {
  const all = () =>
    steps.forEach(({ name, run }, i) => {
      try {
        run();
      } catch (cause) {
        throw new Error(\`step \${i + 1} (\${name}): \${cause.message}\`, {
          cause,
        });
      }
    });
  try {
    all();
    return ['done'];
  } catch (e) {
    return [e.message, e.cause.message];
  }
}`, test: `return jsx({"f":"withStep","args":["[{ name: 'pack', run: () => 1 }, { name: 'pay', run: () => { throw Error('no money'); } }]","[{ name: 'a', run: () => 1 }]"]},["[\\"step 2 (pay): no money\\", \\"no money\\"]","[\\"done\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`rollBack\`. Steps \`{ run, undo }\` change a list \`log\`. If a step throws, call the \`undo\` of all finished ones in reverse order. Give the log.

- \`rollBack(['a', 'b', '!'])\` → \`["+a", "+b", "-b", "-a"]\`
- \`rollBack(['a'])\` → \`["+a"]\``, hi: `Function \`rollBack\` likho. Steps \`{ run, undo }\` list \`log\` badalte hain. Koi step throw kare toh poore hue sab ka \`undo\` ulte order mein. Log do.

- \`rollBack(['a', 'b', '!'])\` → \`["+a", "+b", "-b", "-a"]\`
- \`rollBack(['a'])\` → \`["+a"]\`` }, starter: `function rollBack(names) {
  
}`, solution: `function rollBack(names) {
  const log = [];
  const steps = names.map((n) => ({
    run() {
      if (n === '!') throw new Error('stop');
      log.push(\`+\${n}\`);
    },
    undo: () => log.push(\`-\${n}\`),
  }));
  const done = [];
  try {
    for (const s of steps) {
      s.run();
      done.push(s);
    }
  } catch {
    for (const s of done.reverse()) s.undo();
  }
  return log;
}`, test: `return jsx({"f":"rollBack","args":["['a', 'b', '!']","['a']"]},["[\\"+a\\", \\"+b\\", \\"-b\\", \\"-a\\"]","[\\"+a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`errorGroup\`. Many errors, few reasons: count messages, numbers inside replaced by \`#\` (\`'user 7 missing'\` and \`'user 9 missing'\` are one). Pairs, most frequent first.

- \`errorGroup(['user 7 missing', 'timeout', 'user 9 missing'])\` → \`[["user # missing", 2], ["timeout", 1]]\`
- \`errorGroup([])\` → \`[]\``, hi: `Function \`errorGroup\` likho. Bahut errors, kam wajah: messages gino, andar ke numbers \`#\` (\`'user 7 missing'\`, \`'user 9 missing'\` ek). Pairs, sabse zyada pehle.

- \`errorGroup(['user 7 missing', 'timeout', 'user 9 missing'])\` → \`[["user # missing", 2], ["timeout", 1]]\`
- \`errorGroup([])\` → \`[]\`` }, starter: `function errorGroup(messages) {
  
}`, solution: `function errorGroup(messages) {
  const n = new Map();
  for (const m of messages) {
    const k = m.replace(/\\d+/g, '#');
    n.set(k, (n.get(k) ?? 0) + 1);
  }
  return [...n].sort((a, b) => b[1] - a[1]);
}`, test: `return jsx({"f":"errorGroup","args":["['user 7 missing', 'timeout', 'user 9 missing']","[]"]},["[[\\"user # missing\\", 2], [\\"timeout\\", 1]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`whichLine\`. From a stack such as \`'at buy (shop.js:12:5)'\` the place \`{ fn, file, line }\`; nothing readable: null.

- \`whichLine('at buy (shop.js:12:5)')\` → \`{ fn: "buy", file: "shop.js", line: 12 }\`
- \`whichLine('hello')\` → \`null\``, hi: `Function \`whichLine\` likho. \`'at buy (shop.js:12:5)'\` jaise stack se jagah \`{ fn, file, line }\`; na padha jaaye: null.

- \`whichLine('at buy (shop.js:12:5)')\` → \`{ fn: "buy", file: "shop.js", line: 12 }\`
- \`whichLine('hello')\` → \`null\`` }, starter: `function whichLine(t) {
  
}`, solution: `function whichLine(t) {
  const m = t.match(/at (\\S+) \\((\\S+):(\\d+):\\d+\\)/);
  return m && { fn: m[1], file: m[2], line: Number(m[3]) };
}`, test: `return jsx({"f":"whichLine","args":["'at buy (shop.js:12:5)'","'hello'"]},[["{ fn: \\"buy\\", file: \\"shop.js\\", line: 12 }","{ file: \\"shop.js\\", fn: \\"buy\\", line: 12 }"],"null"]);` } },
    { exercise: { task: { en: `Write the function \`mustHave\`. A guard: throws \`Error('name is missing')\` for undefined, null and \`''\`; otherwise gives the value. Used for all keys: the first message, or \`'fine'\`.

- \`mustHave({ name: 'Mia', mail: '' }, ['name', 'mail'])\` → \`"mail is missing"\`
- \`mustHave({ a: 0 }, ['a'])\` → \`"fine"\``, hi: `Function \`mustHave\` likho. Guard: undefined, null, \`''\` par \`Error('name is missing')\`; warna value. Saari keys par: pehla message, ya \`'fine'\`.

- \`mustHave({ name: 'Mia', mail: '' }, ['name', 'mail'])\` → \`"mail is missing"\`
- \`mustHave({ a: 0 }, ['a'])\` → \`"fine"\`` }, starter: `function mustHave(object, keys) {
  
}`, solution: `function mustHave(object, keys) {
  const need = (value, name) => {
    if (value === undefined || value === null || value === '')
      throw new Error(\`\${name} is missing\`);
    return value;
  };
  try {
    for (const k of keys) need(object[k], k);
    return 'fine';
  } catch (e) {
    return e.message;
  }
}`, test: `return jsx({"f":"mustHave","args":["{ name: 'Mia', mail: '' }, ['name', 'mail']","{ a: 0 }, ['a']"]},["\\"mail is missing\\"","\\"fine\\""]);` } },
    { exercise: { task: { en: `Write the function \`friendly\`. Turn technical errors into sentences for people: \`TypeError: Failed to fetch\` → \`'No connection. Please try again.'\`, status 404 → \`'This page does not exist.'\`, 401 → \`'Please log in again.'\`, others \`'Something went wrong. We are looking into it.'\` Input \`{ name, message, status }\`.

- \`friendly({ name: 'TypeError', message: 'Failed to fetch' })\` → \`"No connection. Please try again."\`
- \`friendly({ status: 404 })\` → \`"This page does not exist."\``, hi: `Function \`friendly\` likho. Technical errors ko logon ki bhasha: \`TypeError: Failed to fetch\` → \`'No connection. Please try again.'\`, status 404 → \`'This page does not exist.'\`, 401 → \`'Please log in again.'\`, baaki \`'Something went wrong. We are looking into it.'\` Input \`{ name, message, status }\`.

- \`friendly({ name: 'TypeError', message: 'Failed to fetch' })\` → \`"No connection. Please try again."\`
- \`friendly({ status: 404 })\` → \`"This page does not exist."\`` }, starter: `function friendly({ message = '', status }) {
  
}`, solution: `function friendly({ message = '', status }) {
  return /fetch|network/i.test(message)
    ? 'No connection. Please try again.'
    : status === 404
      ? 'This page does not exist.'
      : status === 401
        ? 'Please log in again.'
        : 'Something went wrong. We are looking into it.';
}`, test: `return jsx({"f":"friendly","args":["{ name: 'TypeError', message: 'Failed to fetch' }","{ status: 404 }","{ status: 401 }","{ status: 500 }"]},["\\"No connection. Please try again.\\"","\\"This page does not exist.\\"","\\"Please log in again.\\"","\\"Something went wrong. We are looking into it.\\""]);` } },
    { exercise: { task: { en: `Write the function \`propertyTest\`. Do not think up examples, check a **rule** with many values: for each number of the list, is \`decode(encode(n))\` equal to \`n\`? The first value for which it is not, or null.

- \`propertyTest([1, 2, 300], (n) => n % 256, (n) => n)\` → \`300\`
- \`propertyTest([1, 2], (n) => n * 2, (n) => n / 2)\` → \`null\``, hi: `Function \`propertyTest\` likho. Examples mat socho, **rule** ko bahut values se check karo: list ke har number par kya \`decode(encode(n))\` = \`n\`? Pehli value jahan nahi, ya null.

- \`propertyTest([1, 2, 300], (n) => n % 256, (n) => n)\` → \`300\`
- \`propertyTest([1, 2], (n) => n * 2, (n) => n / 2)\` → \`null\`` }, starter: `function propertyTest(values, encode, decode) {
  
}`, solution: `function propertyTest(values, encode, decode) {
  return values.find((n) => decode(encode(n)) !== n) ?? null;
}`, test: 'return jsx({"f":"propertyTest","args":["[1, 2, 300], (n) => n % 256, (n) => n","[1, 2], (n) => n * 2, (n) => n / 2"]},["300","null"]);' } },
    { exercise: { task: { en: `Write the function \`coverage\`. Which lines of a program were never reached by the tests? \`lines\` = number of lines, \`runs\` = lists of reached lines. \`[percent reached, missing lines]\`

- \`coverage(5, [[1, 2], [2, 3]])\` → \`[60, [4, 5]]\`
- \`coverage(2, [[1, 2]])\` → \`[100, []]\``, hi: `Function \`coverage\` likho. Program ki kaunsi lines tests ne kabhi nahi chhui? \`lines\` = kitni lines, \`runs\` = pahunchi lines ki lists. \`[percent, missing lines]\`

- \`coverage(5, [[1, 2], [2, 3]])\` → \`[60, [4, 5]]\`
- \`coverage(2, [[1, 2]])\` → \`[100, []]\`` }, starter: `function coverage(lines, runs) {
  
}`, solution: `function coverage(lines, runs) {
  const seen = new Set(runs.flat());
  const missing = Array.from({ length: lines }, (_, i) => i + 1).filter(
    (l) => !seen.has(l),
  );
  return [Math.round(((lines - missing.length) / lines) * 100), missing];
}`, test: 'return jsx({"f":"coverage","args":["5, [[1, 2], [2, 3]]","2, [[1, 2]]"]},["[60, [4, 5]]","[100, []]"]);' } },
  ],
};
