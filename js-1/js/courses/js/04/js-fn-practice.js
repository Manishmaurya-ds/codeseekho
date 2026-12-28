export default {
  id: 'js-fn-practice',
  title: { en: 'Practice: functions', hi: 'Practice: functions' },
  blocks: [
    { en: 'From simple to tricky. Several of these are asked in job interviews.', hi: 'Simple se tricky. Inme se kai job interviews mein poochhe jaate hain.' },
    { exercise: { task: { en: `Write the function \`clampTo\`. It keeps \`n\` between \`min\` (default 0) and \`max\` (default 100).

- \`clampTo(150)\` → \`100\`
- \`clampTo(-5)\` → \`0\``, hi: `Function \`clampTo\` likho. \`n\` ko \`min\` (default 0) aur \`max\` (default 100) ke beech rakhe.

- \`clampTo(150)\` → \`100\`
- \`clampTo(-5)\` → \`0\`` }, starter: `function clampTo(n, min = 0, max = 100) {
  
}`, solution: `function clampTo(n, min = 0, max = 100) {
  return Math.min(max, Math.max(min, n));
}`, test: 'return jsx({"f":"clampTo","args":["150","-5","50","5, 10, 20"]},["100","0","50","10"]);' } },
    { exercise: { task: { en: `Write the function \`noop3\`. It calls \`fn\` three times with 1, 2, 3 and gives the sum of the results.

- \`noop3((x) => x)\` → \`6\`
- \`noop3((x) => x * x)\` → \`14\``, hi: `Function \`noop3\` likho. \`fn\` ko 1, 2, 3 se teen baar bulaye aur results ka jod de.

- \`noop3((x) => x)\` → \`6\`
- \`noop3((x) => x * x)\` → \`14\`` }, starter: `function noop3(fn) {
  
}`, solution: `function noop3(fn) {
  return fn(1) + fn(2) + fn(3);
}`, test: 'return jsx({"f":"noop3","args":["(x) => x","(x) => x * x"]},["6","14"]);' } },
    { exercise: { task: { en: `Write the function \`sortNumbers\`. It sorts numbers from small to big and leaves the original list alone.

- \`sortNumbers([10, 9, 1])\` → \`[1, 9, 10]\`
- \`sortNumbers([])\` → \`[]\``, hi: `Function \`sortNumbers\` likho. Numbers ko chhote se bada, original list na badle.

- \`sortNumbers([10, 9, 1])\` → \`[1, 9, 10]\`
- \`sortNumbers([])\` → \`[]\`` }, starter: `function sortNumbers(list) {
  
}`, solution: `function sortNumbers(list) {
  return [...list].sort((a, b) => a - b);
}`, test: 'return jsx({"f":"sortNumbers","args":["[10, 9, 1]","[]","[3, -3, 0]"]},["[1, 9, 10]","[]","[-3, 0, 3]"]);' } },
    { exercise: { task: { en: `Write the function \`averageOfAll\`. Any number of values, but values that are no numbers are ignored. Nothing usable: 0.

- \`averageOfAll(1, 'x', 3)\` → \`2\`
- \`averageOfAll()\` → \`0\``, hi: `Function \`averageOfAll\` likho. Kitni bhi values, par jo number nahi unhe chhodo. Kuch na ho: 0.

- \`averageOfAll(1, 'x', 3)\` → \`2\`
- \`averageOfAll()\` → \`0\`` }, starter: `function averageOfAll(...values) {
  
}`, solution: `function averageOfAll(...values) {
  const numbers = values.filter((v) => typeof v === 'number');
  if (numbers.length === 0) return 0;
  return numbers.reduce((a, b) => a + b) / numbers.length;
}`, test: `return jsx({"f":"averageOfAll","args":["1, 'x', 3","","'a'"]},["2","0","0"]);` } },
    { exercise: { task: { en: 'Write `zipWith(fn, a, b)`: it calls `fn` with the elements at the same position and collects the results. The shorter list decides the length.', hi: '`zipWith(fn, a, b)` likho: same position ke elements se `fn` bulaye, results ikattha kare. Chhoti list length tay kare.' }, starter: '', solution: `function zipWith(fn, a, b) {
  const result = [];
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    result.push(fn(a[i], b[i]));
  }
  return result;
}`, test: `return jsx({"do":[["x","zipWith((x, y) => x + y, [1, 2, 3], [10, 20, 30])"],["x","zipWith((x, y) => x + y, ['a', 'b'], ['c'])"]]},["[11, 22, 33]","[\\"ac\\"]"]);` } },
    { exercise: { task: { en: 'Write `limitCalls(fn, max)`: after `max` calls the new function gives null and does not call `fn` any more.', hi: '`limitCalls(fn, max)` likho: `max` calls ke baad naya function null de aur `fn` na bulaye.' }, starter: '', solution: `function limitCalls(fn, max) {
  let calls = 0;
  return (...args) => {
    if (calls >= max) return null;
    calls++;
    return fn(...args);
  };
}`, test: 'return jsx({"do":[["x","(() => { const f = limitCalls((x) => x * 2, 2); return [f(1), f(2), f(3), f(4)]; })()"]]},["[2, 4, null, null]"]);' } },
    { exercise: { task: { en: 'Write `makeStack()`: an object with `push(x)`, `pop()`, `peek()` and `size()`. The list inside must not be reachable from outside.', hi: '`makeStack()` likho: `push(x)`, `pop()`, `peek()`, `size()` wala object. Andar ki list bahar se na mile.' }, starter: '', solution: `function makeStack() {
  const items = [];
  return {
    push: (x) => {
      items.push(x);
    },
    pop: () => items.pop(),
    peek: () => items.at(-1),
    size: () => items.length,
  };
}`, test: 'return jsx({"do":[["x","(() => { const s = makeStack(); s.push(1); s.push(2); return [s.peek(), s.pop(), s.size()]; })()"],["x","Object.keys(makeStack()).sort()"]]},["[2, 2, 1]","[\\"peek\\", \\"pop\\", \\"push\\", \\"size\\"]"]);' } },
    { exercise: { task: { en: 'Write `after(n, fn)`: the new function calls `fn` only from the `n`-th call on; before that it gives undefined.', hi: '`after(n, fn)` likho: naya function `fn` ko `n`-th call se bulaye; usse pehle undefined.' }, starter: '', solution: `function after(n, fn) {
  let calls = 0;
  return (...args) => {
    calls++;
    if (calls >= n) return fn(...args);
  };
}`, test: `return jsx({"do":[["x","(() => { const f = after(3, () => 'now'); return [f() ?? '-', f() ?? '-', f(), f()]; })()"]]},["[\\"-\\", \\"-\\", \\"now\\", \\"now\\"]"]);` } },
    { exercise: { task: { en: 'Write `curry(fn)` for any number of parameters: `curry(add3)(1)(2)(3)`, `curry(add3)(1, 2)(3)` and `curry(add3)(1, 2, 3)` all work.', hi: 'Kitne bhi parameters ke liye `curry(fn)`: `curry(add3)(1)(2)(3)`, `curry(add3)(1, 2)(3)`, `curry(add3)(1, 2, 3)` sab chalein.' }, starter: '', solution: `function curry(fn) {
  return function next(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...more) => next(...args, ...more);
  };
}`, test: 'return jsx({"do":[["x","curry((a, b, c) => a + b + c)(1)(2)(3)"],["x","curry((a, b, c) => a + b + c)(1, 2)(3)"],["x","curry((a, b, c) => a + b + c)(1, 2, 3)"]]},["6","6","6"]);' } },
    { exercise: { task: { en: 'Write `trace(fn)`: the new function also remembers each call in its property `calls`, a list of the parameters.', hi: '`trace(fn)` likho: naya function har call apni property `calls` mein yaad rakhe, parameters ki list.' }, starter: '', solution: `function trace(fn) {
  const traced = (...args) => {
    traced.calls.push(args);
    return fn(...args);
  };
  traced.calls = [];
  return traced;
}`, test: 'return jsx({"do":[["x","(() => { const f = trace((a, b) => a + b); f(1, 2); f(5, 5); return f.calls; })()"],["x","trace((x) => x * 3)(4)"]]},["[[1, 2], [5, 5]]","12"]);' } },
    { exercise: { task: { en: `Write the function \`evaluateSteps\`. Steps come as a list of \`[name, number]\`: \`'add'\`, \`'times'\`, \`'minus'\`. Start with 0 and use an object of functions instead of \`if\`.

- \`evaluateSteps([['add', 5], ['times', 3], ['minus', 1]])\` → \`14\`
- \`evaluateSteps([])\` → \`0\``, hi: `Function \`evaluateSteps\` likho. Steps \`[name, number]\` ki list: \`'add'\`, \`'times'\`, \`'minus'\`. 0 se shuru, \`if\` ki jagah functions ka object.

- \`evaluateSteps([['add', 5], ['times', 3], ['minus', 1]])\` → \`14\`
- \`evaluateSteps([])\` → \`0\`` }, starter: `function evaluateSteps(steps) {
  
}`, solution: `const actions = {
  add: (a, b) => a + b,
  times: (a, b) => a * b,
  minus: (a, b) => a - b,
};
function evaluateSteps(steps) {
  let value = 0;
  for (const [name, n] of steps) value = actions[name](value, n);
  return value;
}`, test: `return jsx({"f":"evaluateSteps","args":["[['add', 5], ['times', 3], ['minus', 1]]","[]","[['minus', 4]]"],"src":[["!/\\\\bif\\\\b|switch/","Without if and switch","Bina if aur switch"]]},["14","0","-4"]);` } },
    { exercise: { task: { en: 'Write `makeCalculator()`: its methods can be chained: `makeCalculator().add(5).times(2).value` is 10.', hi: '`makeCalculator()` likho: methods chain ho sakein: `makeCalculator().add(5).times(2).value` 10 hai.' }, starter: '', solution: `function makeCalculator() {
  return {
    value: 0,
    add(n) {
      this.value += n;
      return this;
    },
    times(n) {
      this.value *= n;
      return this;
    },
  };
}`, test: 'return jsx({"do":[["x","makeCalculator().add(5).times(2).value"],["x","makeCalculator().add(1).add(1).times(10).add(3).value"]]},["10","23"]);' } },
  ],
};
