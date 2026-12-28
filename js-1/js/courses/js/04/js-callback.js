export default {
  id: 'js-callback',
  title: { en: 'Functions as values: callbacks', hi: 'Functions values ki tarah: callbacks' },
  blocks: [
    { en: `In JavaScript a function is a value like a number or a text. You can put it into a variable, into a list, and **give it to another function**. A function that you hand over so that it is called later is a **callback**.

This is the heart of JavaScript. "When somebody clicks, call this." "For each element do that." "Sort by this rule."

Important: hand over the function **without** round brackets. \`list.forEach(show)\` gives the machine; \`list.forEach(show())\` would start it at once and hand over its result.`, hi: `JavaScript mein function bhi number ya text jaisi value hai. Variable mein, list mein rakh sakte ho, aur **doosre function ko de** sakte ho. Jo function tum isliye dete ho ki baad mein bulaya jaaye, wo **callback** hai.

Ye JavaScript ka dil hai. "Click ho toh ise bulao." "Har element ke liye ye karo." "Is niyam se sort karo."

Zaroori: function **bina** round brackets ke do. \`list.forEach(show)\` machine deta hai; \`list.forEach(show())\` use turant chala dega aur result dega.` },
    { title: { en: 'A function that uses a function', hi: 'Function jo function use kare' }, code: `function twice(action) {
  action();
  action();
}
twice(() => console.log('Clap!'));

function calculate(a, b, how) {
  return how(a, b);
}
console.log(calculate(6, 3, (x, y) => x + y));
console.log(calculate(6, 3, (x, y) => x * y));
console.log(calculate(6, 3, Math.max));` },
    { exercise: { task: { en: `Write the function \`applyTo\`. It calls the function \`fn\` with the value and gives the result.

- \`applyTo(5, (n) => n + 1)\` → \`6\`
- \`applyTo('a', (t) => t + t)\` → \`"aa"\``, hi: `Function \`applyTo\` likho. Function \`fn\` ko value se bulaye aur result de.

- \`applyTo(5, (n) => n + 1)\` → \`6\`
- \`applyTo('a', (t) => t + t)\` → \`"aa"\`` }, starter: `function applyTo(value, fn) {
  
}`, solution: `function applyTo(value, fn) {
  return fn(value);
}`, test: `return jsx({"f":"applyTo","args":["5, (n) => n + 1","'a', (t) => t + t"]},["6","\\"aa\\""]);` } },
    { exercise: { task: { en: `Write the function \`applyTwice\`. It calls \`fn\` on the value, and once more on the result.

- \`applyTwice(3, (n) => n * 2)\` → \`12\`
- \`applyTwice(10, (n) => n - 1)\` → \`8\``, hi: `Function \`applyTwice\` likho. \`fn\` ko value par, phir result par bulaye.

- \`applyTwice(3, (n) => n * 2)\` → \`12\`
- \`applyTwice(10, (n) => n - 1)\` → \`8\`` }, starter: `function applyTwice(value, fn) {
  
}`, solution: `function applyTwice(value, fn) {
  return fn(fn(value));
}`, test: 'return jsx({"f":"applyTwice","args":["3, (n) => n * 2","10, (n) => n - 1"]},["12","8"]);' } },
    { exercise: { task: { en: `Write the function \`mapList\`. Your own \`map\`: it gives a new list with \`fn(element)\` for each element. Without \`map\`.

- \`mapList([1, 2, 3], (n) => n * 10)\` → \`[10, 20, 30]\`
- \`mapList([], (n) => n)\` → \`[]\``, hi: `Function \`mapList\` likho. Apna \`map\`: har element ke liye \`fn(element)\` ki nayi list. Bina \`map\`.

- \`mapList([1, 2, 3], (n) => n * 10)\` → \`[10, 20, 30]\`
- \`mapList([], (n) => n)\` → \`[]\`` }, starter: `function mapList(list, fn) {
  
}`, solution: `function mapList(list, fn) {
  const result = [];
  for (const x of list) {
    result.push(fn(x));
  }
  return result;
}`, test: `return jsx({"f":"mapList","args":["[1, 2, 3], (n) => n * 10","[], (n) => n","['a'], (t) => t.toUpperCase()"],"src":[["!/\\\\.map\\\\(/","Without .map","Bina .map"]]},["[10, 20, 30]","[]","[\\"A\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`filterList\`. Your own \`filter\`: only the elements for which \`test(element)\` is true.

- \`filterList([1, 2, 3, 4], (n) => n > 2)\` → \`[3, 4]\`
- \`filterList(['a', 'bb'], (t) => t.length === 1)\` → \`["a"]\``, hi: `Function \`filterList\` likho. Apna \`filter\`: sirf wo elements jinke liye \`test(element)\` true.

- \`filterList([1, 2, 3, 4], (n) => n > 2)\` → \`[3, 4]\`
- \`filterList(['a', 'bb'], (t) => t.length === 1)\` → \`["a"]\`` }, starter: `function filterList(list, test) {
  
}`, solution: `function filterList(list, test) {
  const result = [];
  for (const x of list) {
    if (test(x)) result.push(x);
  }
  return result;
}`, test: `return jsx({"f":"filterList","args":["[1, 2, 3, 4], (n) => n > 2","['a', 'bb'], (t) => t.length === 1"],"src":[["!/\\\\.filter\\\\(/","Without .filter","Bina .filter"]]},["[3, 4]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`countWhere\`. How many elements pass the test?

- \`countWhere([5, 10, 15], (n) => n >= 10)\` → \`2\`
- \`countWhere([], (n) => true)\` → \`0\``, hi: `Function \`countWhere\` likho. Kitne elements test pass karte hain?

- \`countWhere([5, 10, 15], (n) => n >= 10)\` → \`2\`
- \`countWhere([], (n) => true)\` → \`0\`` }, starter: `function countWhere(list, test) {
  
}`, solution: `function countWhere(list, test) {
  let count = 0;
  for (const x of list) {
    if (test(x)) count++;
  }
  return count;
}`, test: `return jsx({"f":"countWhere","args":["[5, 10, 15], (n) => n >= 10","[], (n) => true","['x', 'yy'], (t) => t.length > 5"]},["2","0","0"]);` } },
    { exercise: { task: { en: `Write the function \`repeatAction\`. It calls \`make(i)\` for i = 0 … n-1 and collects the results in a list.

- \`repeatAction(3, (i) => i * i)\` → \`[0, 1, 4]\`
- \`repeatAction(2, (i) => \`row \${i + 1}\`)\` → \`["row 1", "row 2"]\``, hi: `Function \`repeatAction\` likho. i = 0 … n-1 ke liye \`make(i)\` bulaye aur results list mein rakhe.

- \`repeatAction(3, (i) => i * i)\` → \`[0, 1, 4]\`
- \`repeatAction(2, (i) => \`row \${i + 1}\`)\` → \`["row 1", "row 2"]\`` }, starter: `function repeatAction(n, make) {
  
}`, solution: `function repeatAction(n, make) {
  const list = [];
  for (let i = 0; i < n; i++) {
    list.push(make(i));
  }
  return list;
}`, test: 'return jsx({"f":"repeatAction","args":["3, (i) => i * i","2, (i) => `row ${i + 1}`","0, (i) => i"]},["[0, 1, 4]","[\\"row 1\\", \\"row 2\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`firstMatch\`. It gives the first element that passes the test, or undefined becomes null.

- \`firstMatch([3, 8, 9], (n) => n % 2 === 0)\` → \`8\`
- \`firstMatch([1], (n) => n > 5)\` → \`null\``, hi: `Function \`firstMatch\` likho. Pehla element jo test pass kare, warna null.

- \`firstMatch([3, 8, 9], (n) => n % 2 === 0)\` → \`8\`
- \`firstMatch([1], (n) => n > 5)\` → \`null\`` }, starter: `function firstMatch(list, test) {
  
}`, solution: `function firstMatch(list, test) {
  for (const x of list) {
    if (test(x)) return x;
  }
  return null;
}`, test: 'return jsx({"f":"firstMatch","args":["[3, 8, 9], (n) => n % 2 === 0","[1], (n) => n > 5"]},["8","null"]);' } },
    { exercise: { task: { en: `Write the function \`bestBy\`. It gives the element with the biggest \`score(element)\`.

- \`bestBy(['a', 'ccc', 'bb'], (t) => t.length)\` → \`"ccc"\`
- \`bestBy([3, -9, 5], (n) => n * n)\` → \`-9\``, hi: `Function \`bestBy\` likho. Sabse bade \`score(element)\` wala element.

- \`bestBy(['a', 'ccc', 'bb'], (t) => t.length)\` → \`"ccc"\`
- \`bestBy([3, -9, 5], (n) => n * n)\` → \`-9\`` }, starter: `function bestBy(list, score) {
  
}`, solution: `function bestBy(list, score) {
  let best = list[0];
  for (const x of list) {
    if (score(x) > score(best)) best = x;
  }
  return best;
}`, test: `return jsx({"f":"bestBy","args":["['a', 'ccc', 'bb'], (t) => t.length","[3, -9, 5], (n) => n * n"]},["\\"ccc\\"","-9"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`runAll\`: calls all functions of a list and gives their results.

- \`runAll([() => 1, () => 'b'])\` → \`[1, "b"]\`
- \`runAll([() => 2 + 2])\` → \`[4]\``, hi: `**Galti dhoondho.** \`runAll\`: list ke saare functions bulaye aur results de.

- \`runAll([() => 1, () => 'b'])\` → \`[1, "b"]\`
- \`runAll([() => 2 + 2])\` → \`[4]\`` }, starter: `function runAll(functions) {
  const results = [];
  for (const fn of functions) {
    results.push(fn);
  }
  return results;
}`, solution: `function runAll(functions) {
  const results = [];
  for (const fn of functions) {
    results.push(fn());
  }
  return results;
}`, test: `return jsx({"f":"runAll","args":["[() => 1, () => 'b']","[() => 2 + 2]"]},["[1, \\"b\\"]","[4]"]);` } },
    { quiz: [{ q: { en: `What is wrong with \`button.addEventListener('click', save());\`?`, hi: `\`button.addEventListener('click', save());\` mein kya galat?` }, options: [{ en: '`save()` runs at once, not at the click', hi: '`save()` turant chalta hai, click par nahi' }, { en: '`save` needs quotes', hi: '`save` ko quotes chahiye' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 0, why: { en: 'Give the function itself: `save`, or `() => save(5)` when it needs values.', hi: 'Function khud do: `save`, ya values chahiye toh `() => save(5)`.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const say = () => 'hello';
const other = say;
console.log(typeof other, other());`, out: true, answer: 'function hello', why: { en: 'The function is a value; only `()` calls it.', hi: 'Function value hai; sirf `()` bulata hai.' } }] },
  ],
};
