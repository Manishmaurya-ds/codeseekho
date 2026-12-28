export default {
  id: 'js-try-catch',
  title: { en: 'try, catch, finally and throw', hi: 'try, catch, finally aur throw' },
  blocks: [
    { en: `An error stops the program. With \`try { … } catch (error) { … }\` you catch it and go on.

- \`catch\` runs only when something went wrong. \`error.name\` and \`error.message\` tell what.
- \`finally\` runs **always**, whether it went well or not, even after \`return\`. For tidying up: hide the loading sign, close things.
- \`throw new Error('…')\` makes an error yourself. Do it when a function cannot do its job: better a loud error at the right place than a silent wrong result.

Catch only what you can really handle. An empty \`catch {}\` hides problems and is the reason for sleepless nights.`, hi: `Error program ko rok deta hai. \`try { … } catch (error) { … }\` se pakdo aur aage badho.

- \`catch\` sirf gadbad hone par chalta hai. \`error.name\` aur \`error.message\` batate hain kya hua.
- \`finally\` **hamesha** chalta hai, theek ho ya na ho, \`return\` ke baad bhi. Saaf-safai ke liye: loading sign chhupao, cheezein band karo.
- \`throw new Error('…')\` khud error banata hai. Jab function apna kaam na kar sake: chup galat result se sahi jagah zor ka error behtar.

Sirf wahi pakdo jo sach mein sambhaal sako. Khaali \`catch {}\` problems chhupata hai aur raaton ki neend udaata hai.` },
    { title: { en: 'Caught and tidied up', hi: 'Pakda aur saaf kiya' }, code: `function divide(a, b) {
  if (b === 0) throw new RangeError('Cannot divide by 0');
  return a / b;
}
for (const b of [2, 0]) {
  try {
    console.log(divide(10, b));
  } catch (error) {
    console.log(\`\${error.name}: \${error.message}\`);
  } finally {
    console.log('done with', b);
  }
}
try { JSON.parse('{oops'); } catch (e) { console.log(e instanceof SyntaxError); }` },
    { exercise: { task: { en: `Write the function \`squareRoot\`. The square root; negative numbers throw a \`RangeError\`.

- \`squareRoot(9)\` → \`3\`
- \`squareRoot(-1)\` → \`throws RangeError\``, hi: `Function \`squareRoot\` likho. Square root; negative number par \`RangeError\`.

- \`squareRoot(9)\` → \`3\`
- \`squareRoot(-1)\` → \`throws RangeError\`` }, starter: `function squareRoot(n) {
  
}`, solution: `function squareRoot(n) {
  if (n < 0) throw new RangeError('No negative numbers');
  return Math.sqrt(n);
}`, test: 'return jsx({"f":"squareRoot","args":["9","-1","0"]},["3","throws RangeError","0"]);' } },
    { exercise: { task: { en: `Write the function \`mustBeText\`. Gives the text in capitals; anything that is no text throws a \`TypeError\`.

- \`mustBeText('hi')\` → \`"HI"\`
- \`mustBeText(5)\` → \`throws TypeError\``, hi: `Function \`mustBeText\` likho. Text bade aksharon mein; text na ho toh \`TypeError\`.

- \`mustBeText('hi')\` → \`"HI"\`
- \`mustBeText(5)\` → \`throws TypeError\`` }, starter: `function mustBeText(x) {
  
}`, solution: `function mustBeText(x) {
  if (typeof x !== 'string') throw new TypeError('A text is needed');
  return x.toUpperCase();
}`, test: `return jsx({"f":"mustBeText","args":["'hi'","5","''"]},["\\"HI\\"","throws TypeError","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`attempt\`. Calls \`fn\`; if it throws, \`fallback\` is given.

- \`attempt(() => 5, 0)\` → \`5\`
- \`attempt(() => { throw new Error('x'); }, 'safe')\` → \`"safe"\``, hi: `Function \`attempt\` likho. \`fn\` bulaye; throw kare toh \`fallback\`.

- \`attempt(() => 5, 0)\` → \`5\`
- \`attempt(() => { throw new Error('x'); }, 'safe')\` → \`"safe"\`` }, starter: `function attempt(fn, fallback) {
  
}`, solution: `function attempt(fn, fallback) {
  try {
    return fn();
  } catch {
    return fallback;
  }
}`, test: `return jsx({"f":"attempt","args":["() => 5, 0","() => { throw new Error('x'); }, 'safe'","() => undefined.x, null"]},["5","\\"safe\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`errorName\`. Calls \`fn\` and gives the name of the error, or \`'ok'\`.

- \`errorName(() => null.x)\` → \`"TypeError"\`
- \`errorName(() => 1)\` → \`"ok"\``, hi: `Function \`errorName\` likho. \`fn\` bulaye aur error ka naam de, ya \`'ok'\`.

- \`errorName(() => null.x)\` → \`"TypeError"\`
- \`errorName(() => 1)\` → \`"ok"\`` }, starter: `function errorName(fn) {
  
}`, solution: `function errorName(fn) {
  try {
    fn();
    return 'ok';
  } catch (e) {
    return e.name;
  }
}`, test: `return jsx({"f":"errorName","args":["() => null.x","() => 1","() => { throw new RangeError('r'); }","() => JSON.parse('?')"]},["\\"TypeError\\"","\\"ok\\"","\\"RangeError\\"","\\"SyntaxError\\""]);` } },
    { exercise: { task: { en: `Write the function \`withdraw\`. \`balance - amount\`. Not enough: \`Error\` with the message \`'Not enough money'\`; amount ≤ 0: \`RangeError\`.

- \`withdraw(100, 30)\` → \`70\`
- \`withdraw(100, 500)\` → \`throws Error\``, hi: `Function \`withdraw\` likho. \`balance - amount\`. Kam ho: message \`'Not enough money'\` wala \`Error\`; amount ≤ 0: \`RangeError\`.

- \`withdraw(100, 30)\` → \`70\`
- \`withdraw(100, 500)\` → \`throws Error\`` }, starter: `function withdraw(balance, amount) {
  
}`, solution: `function withdraw(balance, amount) {
  if (amount <= 0) throw new RangeError('Amount must be above 0');
  if (amount > balance) throw new Error('Not enough money');
  return balance - amount;
}`, test: 'return jsx({"f":"withdraw","args":["100, 30","100, 500","100, 0"],"do":[["x","(() => { try { withdraw(1, 2); } catch (e) { return e.message; } })()"]]},["70","throws Error","throws RangeError","\\"Not enough money\\""]);' } },
    { exercise: { task: { en: `Write the function \`withCleanup\`. Calls \`work()\`, and always afterwards \`clean()\`, also after an error (which then goes on to the caller).

- \`withCleanup(() => 'fine', () => {})\` → \`"fine"\`
- \`withCleanup(() => { throw new TypeError('t'); }, () => {})\` → \`throws TypeError\``, hi: `Function \`withCleanup\` likho. \`work()\` bulaye, aur baad mein hamesha \`clean()\`, error ke baad bhi (error aage jaaye).

- \`withCleanup(() => 'fine', () => {})\` → \`"fine"\`
- \`withCleanup(() => { throw new TypeError('t'); }, () => {})\` → \`throws TypeError\`` }, starter: `function withCleanup(work, clean) {
  
}`, solution: `function withCleanup(work, clean) {
  try {
    return work();
  } finally {
    clean();
  }
}`, test: `return jsx({"f":"withCleanup","args":["() => 'fine', () => {}","() => { throw new TypeError('t'); }, () => {}"],"do":[["x","(() => { let n = 0; try { withCleanup(() => { throw 1; }, () => n++); } catch { /* expected */ } withCleanup(() => 1, () => n++); return n; })()"]]},["\\"fine\\"","throws TypeError","2"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`readAge\`: turns a text into an age and throws a RangeError when it is not from 0 to 130.

- \`readAge('30')\` → \`30\`
- \`readAge('200')\` → \`throws RangeError\``, hi: `**Galti dhoondho.** \`readAge\`: text se age banaye, 0 se 130 na ho toh RangeError.

- \`readAge('30')\` → \`30\`
- \`readAge('200')\` → \`throws RangeError\`` }, starter: `function readAge(text) {
  const n = Number(text);
  if (n < 0 || n > 130) throw new RangeError('Age is not possible');
  return n;
}`, solution: `function readAge(text) {
  const n = Number(text);
  if (!(n >= 0 && n <= 130)) throw new RangeError('Age is not possible');
  return n;
}`, hint: { en: 'What does NaN say to `<` and `>`?', hi: 'NaN `<` aur `>` par kya kehta hai?' }, test: `return jsx({"f":"readAge","args":["'30'","'200'","'abc'"]},["30","throws RangeError","throws RangeError"]);` } },
    { quiz: [{ q: { en: 'When does `finally` run?', hi: '`finally` kab chalta hai?' }, options: [{ en: 'Only after an error', hi: 'Sirf error ke baad' }, { en: 'Only without an error', hi: 'Sirf bina error' }, { en: 'Always', hi: 'Hamesha' }], answer: 2, why: { en: 'Even when there is a `return` in `try`.', hi: '`try` mein `return` ho tab bhi.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `function f() {
  try {
    return 'try';
  } finally {
    console.log('finally');
  }
}
console.log(f());`, out: true, answer: `finally
try`, why: { en: 'finally comes before the value is really handed over.', hi: 'finally value sach mein dene se pehle aata hai.' } }] },
  ],
};
