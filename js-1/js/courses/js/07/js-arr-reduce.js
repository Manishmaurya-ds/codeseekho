export default {
  id: 'js-arr-reduce',
  title: { en: 'reduce: many values become one', hi: 'reduce: kai values se ek' },
  blocks: [
    { en: `\`list.reduce(fn, start)\` goes through the list with a **result in the hand**. For each element your function gets the result so far and the element, and gives back the new result. At the end one value is left.

\`[5, 3, 2].reduce((sum, n) => sum + n, 0)\`: 0+5, 5+3, 8+2 → 10.

The "one value" can also be an object or a list: count, group, build a table. Always give a start value; without it an empty list is a TypeError.

If a \`reduce\` gets hard to read, write a loop. Nobody will laugh. For grouping there is \`Object.groupBy\` today.`, hi: `\`list.reduce(fn, start)\` **haath mein result** lekar list mein chalta hai. Har element par function ko ab tak ka result aur element milta hai, wo naya result deta hai. Ant mein ek value bachti hai.

\`[5, 3, 2].reduce((sum, n) => sum + n, 0)\`: 0+5, 5+3, 8+2 → 10.

"Ek value" object ya list bhi ho sakti hai: ginna, group karna, table banana. Start value hamesha do; bina uske khaali list TypeError.

\`reduce\` padhna mushkil ho jaaye toh loop likho. Koi nahi hansega. Grouping ke liye aaj \`Object.groupBy\` hai.` },
    { title: { en: 'Sum, biggest, count, group', hi: 'Jod, sabse bada, ginti, group' }, code: `const n = [5, 3, 8, 2];
console.log(n.reduce((sum, x) => sum + x, 0));
console.log(n.reduce((big, x) => (x > big ? x : big), -Infinity));

const votes = ['tea', 'coffee', 'tea', 'tea'];
console.log(votes.reduce((count, v) => {
  count[v] = (count[v] ?? 0) + 1;
  return count;
}, {}));

const people = [{ n: 'Asha', city: 'Pune' }, { n: 'Dev', city: 'Goa' }, { n: 'Mia', city: 'Pune' }];
const byCity = Object.groupBy(people, (p) => p.city);
console.log(Object.keys(byCity), byCity.Pune.length);

console.log(['a', 'b', 'c'].reduceRight((text, x) => text + x, ''));` },
    { exercise: { task: { en: `Write the function \`cartTotal\`. The sum of \`price * count\` of all items, with reduce.

- \`cartTotal([{ price: 10, count: 2 }, { price: 5, count: 1 }])\` → \`25\`
- \`cartTotal([])\` → \`0\``, hi: `Function \`cartTotal\` likho. Saare items ka \`price * count\` jod, reduce se.

- \`cartTotal([{ price: 10, count: 2 }, { price: 5, count: 1 }])\` → \`25\`
- \`cartTotal([])\` → \`0\`` }, starter: `function cartTotal(items) {
  
}`, solution: `function cartTotal(items) {
  return items.reduce((sum, x) => sum + x.price * x.count, 0);
}`, test: 'return jsx({"f":"cartTotal","args":["[{ price: 10, count: 2 }, { price: 5, count: 1 }]","[]"],"src":[["/\\\\.reduce\\\\(/","Use reduce","reduce use karo"]]},["25","0"]);' } },
    { exercise: { task: { en: `Write the function \`productOf\`. All numbers multiplied; an empty list gives 1.

- \`productOf([2, 3, 4])\` → \`24\`
- \`productOf([])\` → \`1\``, hi: `Function \`productOf\` likho. Saare numbers ka guna; khaali list 1.

- \`productOf([2, 3, 4])\` → \`24\`
- \`productOf([])\` → \`1\`` }, starter: `function productOf(list) {
  
}`, solution: `function productOf(list) {
  return list.reduce((p, n) => p * n, 1);
}`, test: 'return jsx({"f":"productOf","args":["[2, 3, 4]","[]","[5, 0]"]},["24","1","0"]);' } },
    { exercise: { task: { en: `Write the function \`countEach\`. How often does each value appear? An object.

- \`countEach(['a', 'b', 'a'])\` → \`{ a: 2, b: 1 }\`
- \`countEach([])\` → \`{}\``, hi: `Function \`countEach\` likho. Har value kitni baar? Object.

- \`countEach(['a', 'b', 'a'])\` → \`{ a: 2, b: 1 }\`
- \`countEach([])\` → \`{}\`` }, starter: `function countEach(list) {
  
}`, solution: `function countEach(list) {
  return list.reduce((c, x) => {
    c[x] = (c[x] ?? 0) + 1;
    return c;
  }, {});
}`, test: `return jsx({"f":"countEach","args":["['a', 'b', 'a']","[]","[1, 1]"]},["{ a: 2, b: 1 }","{}","{ 1: 2 }"]);` } },
    { exercise: { task: { en: `Write the function \`longestOf\`. The longest word with reduce (the first if equal); an empty list gives \`''\`.

- \`longestOf(['fig', 'mango', 'apple'])\` → \`"mango"\`
- \`longestOf([])\` → \`""\``, hi: `Function \`longestOf\` likho. reduce se sabse lamba word (barabar ho toh pehla); khaali list \`''\`.

- \`longestOf(['fig', 'mango', 'apple'])\` → \`"mango"\`
- \`longestOf([])\` → \`""\`` }, starter: `function longestOf(words) {
  
}`, solution: `function longestOf(words) {
  return words.reduce((best, w) => (w.length > best.length ? w : best), '');
}`, test: `return jsx({"f":"longestOf","args":["['fig', 'mango', 'apple']","[]"]},["\\"mango\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`flattenOnce\`. A list of lists becomes one list, with reduce or concat.

- \`flattenOnce([[1, 2], [3], []])\` → \`[1, 2, 3]\`
- \`flattenOnce([])\` → \`[]\``, hi: `Function \`flattenOnce\` likho. Lists ki list ek list bane, reduce ya concat se.

- \`flattenOnce([[1, 2], [3], []])\` → \`[1, 2, 3]\`
- \`flattenOnce([])\` → \`[]\`` }, starter: `function flattenOnce(lists) {
  
}`, solution: `function flattenOnce(lists) {
  return lists.reduce((all, l) => [...all, ...l], []);
}`, test: `return jsx({"f":"flattenOnce","args":["[[1, 2], [3], []]","[]","[['a']]"]},["[1, 2, 3]","[]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`indexById\`. A list of objects becomes an object with the id as key: \`{ 7: { id: 7, … } }\`.

- \`indexById([{ id: 7, n: 'Pen' }, { id: 9, n: 'Cup' }])\` → \`{ 7: { id: 7, n: "Pen" }, 9: { id: 9, n: "Cup" } }\`
- \`indexById([])\` → \`{}\``, hi: `Function \`indexById\` likho. Objects ki list id wali key ka object bane: \`{ 7: { id: 7, … } }\`.

- \`indexById([{ id: 7, n: 'Pen' }, { id: 9, n: 'Cup' }])\` → \`{ 7: { id: 7, n: "Pen" }, 9: { id: 9, n: "Cup" } }\`
- \`indexById([])\` → \`{}\`` }, starter: `function indexById(list) {
  
}`, solution: `function indexById(list) {
  return list.reduce((o, x) => {
    o[x.id] = x;
    return o;
  }, {});
}`, test: `return jsx({"f":"indexById","args":["[{ id: 7, n: 'Pen' }, { id: 9, n: 'Cup' }]","[]"]},["{ 7: { id: 7, n: \\"Pen\\" }, 9: { id: 9, n: \\"Cup\\" } }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`averageAge\`. The average age of the people, 0 for nobody.

- \`averageAge([{ age: 20 }, { age: 30 }])\` → \`25\`
- \`averageAge([])\` → \`0\``, hi: `Function \`averageAge\` likho. Logon ki average age, koi na ho toh 0.

- \`averageAge([{ age: 20 }, { age: 30 }])\` → \`25\`
- \`averageAge([])\` → \`0\`` }, starter: `function averageAge(people) {
  
}`, solution: `function averageAge(people) {
  return people.length
    ? people.reduce((s, p) => s + p.age, 0) / people.length
    : 0;
}`, test: 'return jsx({"f":"averageAge","args":["[{ age: 20 }, { age: 30 }]","[]"]},["25","0"]);' } },
    { exercise: { task: { en: `Write the function \`runningTotal\`. After each number the sum so far: \`[1, 2, 3]\` gives \`[1, 3, 6]\`.

- \`runningTotal([1, 2, 3])\` → \`[1, 3, 6]\`
- \`runningTotal([])\` → \`[]\``, hi: `Function \`runningTotal\` likho. Har number ke baad ab tak ka jod: \`[1, 2, 3]\` se \`[1, 3, 6]\`.

- \`runningTotal([1, 2, 3])\` → \`[1, 3, 6]\`
- \`runningTotal([])\` → \`[]\`` }, starter: `function runningTotal(list) {
  
}`, solution: `function runningTotal(list) {
  let sum = 0;
  return list.map((n) => (sum += n));
}`, test: 'return jsx({"f":"runningTotal","args":["[1, 2, 3]","[]","[5, -5, 1]"]},["[1, 3, 6]","[]","[5, 0, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`groupByLetter\`. Words grouped by their first letter: \`{ a: ['apple'], b: ['bat', 'ball'] }\`.

- \`groupByLetter(['apple', 'bat', 'ball'])\` → \`{ a: ["apple"], b: ["bat", "ball"] }\`
- \`groupByLetter([])\` → \`{}\``, hi: `Function \`groupByLetter\` likho. Words pehle akshar se group: \`{ a: ['apple'], b: ['bat', 'ball'] }\`.

- \`groupByLetter(['apple', 'bat', 'ball'])\` → \`{ a: ["apple"], b: ["bat", "ball"] }\`
- \`groupByLetter([])\` → \`{}\`` }, starter: `function groupByLetter(words) {
  
}`, solution: `function groupByLetter(words) {
  return words.reduce((g, w) => {
    (g[w[0]] ??= []).push(w);
    return g;
  }, {});
}`, test: `return jsx({"f":"groupByLetter","args":["['apple', 'bat', 'ball']","[]"]},["{ a: [\\"apple\\"], b: [\\"bat\\", \\"ball\\"] }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`minAndMax\`. One reduce that gives \`{ min, max }\`. The list is not empty.

- \`minAndMax([4, 9, 2])\` → \`{ min: 2, max: 9 }\`
- \`minAndMax([7])\` → \`{ min: 7, max: 7 }\``, hi: `Function \`minAndMax\` likho. Ek reduce jo \`{ min, max }\` de. List khaali nahi.

- \`minAndMax([4, 9, 2])\` → \`{ min: 2, max: 9 }\`
- \`minAndMax([7])\` → \`{ min: 7, max: 7 }\`` }, starter: `function minAndMax(list) {
  
}`, solution: `function minAndMax(list) {
  return list.reduce(
    (r, n) => ({ min: Math.min(r.min, n), max: Math.max(r.max, n) }),
    { min: Infinity, max: -Infinity },
  );
}`, test: 'return jsx({"f":"minAndMax","args":["[4, 9, 2]","[7]"]},[["{ min: 2, max: 9 }","{ max: 9, min: 2 }"],["{ min: 7, max: 7 }","{ max: 7, min: 7 }"]]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`sumOfList\`: adds the numbers.

- \`sumOfList([1, 2, 3])\` → \`6\`
- \`sumOfList([5])\` → \`5\``, hi: `**Galti dhoondho.** \`sumOfList\`: numbers jode.

- \`sumOfList([1, 2, 3])\` → \`6\`
- \`sumOfList([5])\` → \`5\`` }, starter: `function sumOfList(list) {
  return list.reduce((sum, n) => {
    sum + n;
  }, 0);
}`, solution: `function sumOfList(list) {
  return list.reduce((sum, n) => {
    return sum + n;
  }, 0);
}`, test: 'return jsx({"f":"sumOfList","args":["[1, 2, 3]","[5]","[]"]},["6","5","0"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`wordCount\`: counts the words.

- \`wordCount(['a', 'a', 'b'])\` → \`{ a: 2, b: 1 }\`
- \`wordCount(['x'])\` → \`{ x: 1 }\``, hi: `**Galti dhoondho.** \`wordCount\`: words ginta hai.

- \`wordCount(['a', 'a', 'b'])\` → \`{ a: 2, b: 1 }\`
- \`wordCount(['x'])\` → \`{ x: 1 }\`` }, starter: `function wordCount(words) {
  return words.reduce((c, w) => {
    c[w] = c[w] + 1;
    return c;
  }, {});
}`, solution: `function wordCount(words) {
  return words.reduce((c, w) => {
    c[w] = (c[w] ?? 0) + 1;
    return c;
  }, {});
}`, test: `return jsx({"f":"wordCount","args":["['a', 'a', 'b']","['x']"]},["{ a: 2, b: 1 }","{ x: 1 }"]);` } },
    { quiz: [{ q: { en: '`[].reduce((a, b) => a + b)` gives …', hi: '`[].reduce((a, b) => a + b)` kya dega?' }, options: ['0', 'undefined', 'TypeError'], answer: 2, why: { en: 'Without a start value there is nothing to begin with.', hi: 'Bina start value ke shuru karne ko kuch nahi.' } }] },
  ],
};
