export default {
  id: 'js-arr-filter',
  title: { en: 'filter, find, some, every', hi: 'filter, find, some, every' },
  blocks: [
    { en: 'Five methods that ask each element a question. Your function gives back true or false.', hi: 'Paanch methods jo har element se sawaal poochte hain. Tumhara function true ya false deta hai.' },
    { en: `| You write | What it does |
|---|---|
| \`a.filter(test)\` | a new list of all elements that pass |
| \`a.find(test)\` | the first element that passes, or undefined |
| \`a.findIndex(test)\` | the position of the first one, or -1 |
| \`a.findLast(test)\` | the last element that passes |
| \`a.findLastIndex(test)\` | the position of the last one, or -1 |
| \`a.some(test)\` | does at least one pass? |
| \`a.every(test)\` | do all pass? (an empty list: true) |
| \`a.includes(x)\` | is the value in the list? (finds NaN too) |
| \`a.indexOf(x)\` | first position of a value, or -1 |
| \`a.lastIndexOf(x)\` | its last position, or -1 |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`a.filter(test)\` | jo pass karein unki nayi list |
| \`a.find(test)\` | pehla pass element, ya undefined |
| \`a.findIndex(test)\` | pehle ki position, ya -1 |
| \`a.findLast(test)\` | aakhri pass element |
| \`a.findLastIndex(test)\` | aakhri ki position, ya -1 |
| \`a.some(test)\` | kam se kam ek pass? |
| \`a.every(test)\` | sab pass? (khaali list: true) |
| \`a.includes(x)\` | value list mein hai? (NaN bhi milta hai) |
| \`a.indexOf(x)\` | value ki pehli position, ya -1 |
| \`a.lastIndexOf(x)\` | aakhri position, ya -1 |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const n = [4, 11, 8, 15];

console.log(n.filter((x) => x > 7));
console.log(n.filter((x) => x > 99));
console.log(n.find((x) => x > 7));
console.log(n.find((x) => x > 99));
console.log(n.findIndex((x) => x > 7));
console.log(n.findLast((x) => x < 10));
console.log(n.findLastIndex((x) => x < 10));
console.log(n.some((x) => x === 8));
console.log([].some((x) => true));
console.log(n.every((x) => x > 3));
console.log([].every((x) => false));
console.log(n.includes(8));
console.log([NaN].includes(NaN));
console.log(n.indexOf(8));
console.log(n.indexOf(5));
console.log([1, 2, 1].lastIndexOf(1));` },
    { quiz: [{ q: { en: 'Which one do you need? The last element that passes.', hi: 'Kaunsa chahiye? Aakhri pass element.' }, options: ['`a.findLastIndex(test)`', '`a.some(test)`', '`a.every(test)`', '`a.findLast(test)`'], answer: 3, why: { en: '`a.findLast(test)`: the last element that passes.', hi: '`a.findLast(test)`: aakhri pass element.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const n = [4, 11, 8, 15];
console.log(n.find((x) => x > 7));`, out: true, answer: '11', why: { en: '`a.find(test)`: the first element that passes, or undefined.', hi: '`a.find(test)`: pehla pass element, ya undefined.' } }] },
    { exercise: { task: { en: `Write the function \`adults\`. All people \`{ name, age }\` who are at least 18.

- \`adults([{ name: 'A', age: 17 }, { name: 'B', age: 18 }])\` → \`[{ name: "B", age: 18 }]\`
- \`adults([])\` → \`[]\``, hi: `Function \`adults\` likho. Jitne \`{ name, age }\` log kam se kam 18 ke hain.

- \`adults([{ name: 'A', age: 17 }, { name: 'B', age: 18 }])\` → \`[{ name: "B", age: 18 }]\`
- \`adults([])\` → \`[]\`` }, starter: `function adults(people) {
  
}`, solution: `function adults(people) {
  return people.filter((p) => p.age >= 18);
}`, test: `return jsx({"f":"adults","args":["[{ name: 'A', age: 17 }, { name: 'B', age: 18 }]","[]"]},[["[{ name: \\"B\\", age: 18 }]","[{ age: 18, name: \\"B\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`withoutEmpty\`. Removes empty texts, null and undefined from the list.

- \`withoutEmpty(['a', '', null, 'b', undefined])\` → \`["a", "b"]\`
- \`withoutEmpty([''])\` → \`[]\``, hi: `Function \`withoutEmpty\` likho. List se khaali text, null aur undefined hataye.

- \`withoutEmpty(['a', '', null, 'b', undefined])\` → \`["a", "b"]\`
- \`withoutEmpty([''])\` → \`[]\`` }, starter: `function withoutEmpty(list) {
  
}`, solution: `function withoutEmpty(list) {
  return list.filter((x) => x !== '' && x !== null && x !== undefined);
}`, test: `return jsx({"f":"withoutEmpty","args":["['a', '', null, 'b', undefined]","['']","['x']"]},["[\\"a\\", \\"b\\"]","[]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`byId\`. The product with this \`id\`, or null.

- \`byId([{ id: 1, n: 'Pen' }, { id: 2, n: 'Cup' }], 2)\` → \`{ id: 2, n: "Cup" }\`
- \`byId([], 5)\` → \`null\``, hi: `Function \`byId\` likho. Is \`id\` ka product, ya null.

- \`byId([{ id: 1, n: 'Pen' }, { id: 2, n: 'Cup' }], 2)\` → \`{ id: 2, n: "Cup" }\`
- \`byId([], 5)\` → \`null\`` }, starter: `function byId(products, id) {
  
}`, solution: `function byId(products, id) {
  return products.find((p) => p.id === id) ?? null;
}`, test: `return jsx({"f":"byId","args":["[{ id: 1, n: 'Pen' }, { id: 2, n: 'Cup' }], 2","[], 5"]},["{ id: 2, n: \\"Cup\\" }","null"]);` } },
    { exercise: { task: { en: `Write the function \`searchNames\`. All names that contain the search text, ignoring big and small letters.

- \`searchNames(['Asha', 'Dev', 'Natasha'], 'ASH')\` → \`["Asha", "Natasha"]\`
- \`searchNames(['x'], 'y')\` → \`[]\``, hi: `Function \`searchNames\` likho. Search text wale saare naam, bada-chhota chhodkar.

- \`searchNames(['Asha', 'Dev', 'Natasha'], 'ASH')\` → \`["Asha", "Natasha"]\`
- \`searchNames(['x'], 'y')\` → \`[]\`` }, starter: `function searchNames(names, text) {
  
}`, solution: `function searchNames(names, text) {
  return names.filter((n) => n.toLowerCase().includes(text.toLowerCase()));
}`, test: `return jsx({"f":"searchNames","args":["['Asha', 'Dev', 'Natasha'], 'ASH'","['x'], 'y'","['a', 'b'], ''"]},["[\\"Asha\\", \\"Natasha\\"]","[]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`allPaid\`. Are all bills paid? (\`{ paid: true }\`)

- \`allPaid([{ paid: true }, { paid: false }])\` → \`false\`
- \`allPaid([{ paid: true }])\` → \`true\``, hi: `Function \`allPaid\` likho. Kya saare bills paid hain? (\`{ paid: true }\`)

- \`allPaid([{ paid: true }, { paid: false }])\` → \`false\`
- \`allPaid([{ paid: true }])\` → \`true\`` }, starter: `function allPaid(bills) {
  
}`, solution: `function allPaid(bills) {
  return bills.every((b) => b.paid);
}`, test: 'return jsx({"f":"allPaid","args":["[{ paid: true }, { paid: false }]","[{ paid: true }]","[]"]},["false","true","true"]);' } },
    { exercise: { task: { en: `Write the function \`anyLate\`. Is at least one task late: \`due\` before \`today\` and not done?

- \`anyLate([{ due: '2026-01-01', done: false }], '2026-01-05')\` → \`true\`
- \`anyLate([{ due: '2026-01-01', done: true }], '2026-01-05')\` → \`false\``, hi: `Function \`anyLate\` likho. Kya koi task late hai: \`due\` \`today\` se pehle aur done nahi?

- \`anyLate([{ due: '2026-01-01', done: false }], '2026-01-05')\` → \`true\`
- \`anyLate([{ due: '2026-01-01', done: true }], '2026-01-05')\` → \`false\`` }, starter: `function anyLate(tasks, today) {
  
}`, solution: `function anyLate(tasks, today) {
  return tasks.some((t) => t.due < today && !t.done);
}`, test: `return jsx({"f":"anyLate","args":["[{ due: '2026-01-01', done: false }], '2026-01-05'","[{ due: '2026-01-01', done: true }], '2026-01-05'","[], '2026-01-05'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`withoutDoubles\`. Each value only once. (Keep an element only if \`indexOf\` gives its own position, or use a Set.)

- \`withoutDoubles([1, 2, 1, 3, 2])\` → \`[1, 2, 3]\`
- \`withoutDoubles([])\` → \`[]\``, hi: `Function \`withoutDoubles\` likho. Har value ek baar. (Element tabhi rakho jab \`indexOf\` uski apni position de, ya Set.)

- \`withoutDoubles([1, 2, 1, 3, 2])\` → \`[1, 2, 3]\`
- \`withoutDoubles([])\` → \`[]\`` }, starter: `function withoutDoubles(list) {
  
}`, solution: `function withoutDoubles(list) {
  return list.filter((x, i) => list.indexOf(x) === i);
}`, test: `return jsx({"f":"withoutDoubles","args":["[1, 2, 1, 3, 2]","[]","['a', 'a']"]},["[1, 2, 3]","[]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`inBoth\`. The values that are in both lists, in the order of the first.

- \`inBoth([1, 2, 3], [3, 1, 9])\` → \`[1, 3]\`
- \`inBoth([1], [2])\` → \`[]\``, hi: `Function \`inBoth\` likho. Jo values dono lists mein hain, pehli ke order mein.

- \`inBoth([1, 2, 3], [3, 1, 9])\` → \`[1, 3]\`
- \`inBoth([1], [2])\` → \`[]\`` }, starter: `function inBoth(a, b) {
  
}`, solution: `function inBoth(a, b) {
  return a.filter((x) => b.includes(x));
}`, test: 'return jsx({"f":"inBoth","args":["[1, 2, 3], [3, 1, 9]","[1], [2]"]},["[1, 3]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`onlyInFirst\`. The values of the first list that are not in the second.

- \`onlyInFirst([1, 2, 3], [2])\` → \`[1, 3]\`
- \`onlyInFirst(['a'], ['a'])\` → \`[]\``, hi: `Function \`onlyInFirst\` likho. Pehli list ki values jo doosri mein nahi.

- \`onlyInFirst([1, 2, 3], [2])\` → \`[1, 3]\`
- \`onlyInFirst(['a'], ['a'])\` → \`[]\`` }, starter: `function onlyInFirst(a, b) {
  
}`, solution: `function onlyInFirst(a, b) {
  return a.filter((x) => !b.includes(x));
}`, test: `return jsx({"f":"onlyInFirst","args":["[1, 2, 3], [2]","['a'], ['a']"]},["[1, 3]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`splitBy\`. Two lists in one: \`[passed, failed]\` for a test function.

- \`splitBy([1, 5, 9], (n) => n > 4)\` → \`[[5, 9], [1]]\`
- \`splitBy([], (n) => true)\` → \`[[], []]\``, hi: `Function \`splitBy\` likho. Ek mein do lists: test function ke liye \`[pass, fail]\`.

- \`splitBy([1, 5, 9], (n) => n > 4)\` → \`[[5, 9], [1]]\`
- \`splitBy([], (n) => true)\` → \`[[], []]\`` }, starter: `function splitBy(list, test) {
  
}`, solution: `function splitBy(list, test) {
  return [list.filter((x) => test(x)), list.filter((x) => !test(x))];
}`, test: 'return jsx({"f":"splitBy","args":["[1, 5, 9], (n) => n > 4","[], (n) => true"]},["[[5, 9], [1]]","[[], []]"]);' } },
    { exercise: { task: { en: `Write the function \`hasDoubles\`. Is any value in the list more than once?

- \`hasDoubles([1, 2, 3])\` → \`false\`
- \`hasDoubles([1, 2, 1])\` → \`true\``, hi: `Function \`hasDoubles\` likho. Kya koi value list mein ek se zyada baar hai?

- \`hasDoubles([1, 2, 3])\` → \`false\`
- \`hasDoubles([1, 2, 1])\` → \`true\`` }, starter: `function hasDoubles(list) {
  
}`, solution: `function hasDoubles(list) {
  return list.some((x, i) => list.indexOf(x) !== i);
}`, test: 'return jsx({"f":"hasDoubles","args":["[1, 2, 3]","[1, 2, 1]","[]"]},["false","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`nextFree\`. Seats are true (taken) or false. The number of the first free seat, counted from 1, or 0 when all are taken.

- \`nextFree([true, false, true])\` → \`2\`
- \`nextFree([true])\` → \`0\``, hi: `Function \`nextFree\` likho. Seats true (bhari) ya false. Pehli khaali seat ka number, 1 se, sab bhari ho toh 0.

- \`nextFree([true, false, true])\` → \`2\`
- \`nextFree([true])\` → \`0\`` }, starter: `function nextFree(seats) {
  
}`, solution: `function nextFree(seats) {
  return seats.findIndex((s) => !s) + 1;
}`, test: 'return jsx({"f":"nextFree","args":["[true, false, true]","[true]","[false]"]},["2","0","1"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`cheapOnes\`: gives products up to \`max\` rupees.

- \`cheapOnes([{ p: 50 }, { p: 100 }, { p: 150 }], 100)\` → \`[{ p: 50 }, { p: 100 }]\`
- \`cheapOnes([], 5)\` → \`[]\``, hi: `**Galti dhoondho.** \`cheapOnes\`: \`max\` rupaye tak ke products.

- \`cheapOnes([{ p: 50 }, { p: 100 }, { p: 150 }], 100)\` → \`[{ p: 50 }, { p: 100 }]\`
- \`cheapOnes([], 5)\` → \`[]\`` }, starter: `function cheapOnes(products, max) {
  return products.filter((x) => {
    x.p <= max;
  });
}`, solution: `function cheapOnes(products, max) {
  return products.filter((x) => {
    return x.p <= max;
  });
}`, test: 'return jsx({"f":"cheapOnes","args":["[{ p: 50 }, { p: 100 }, { p: 150 }], 100","[], 5"]},["[{ p: 50 }, { p: 100 }]","[]"]);' } },
    { quiz: [{ q: { en: 'You need exactly one element. Which method is right?', hi: 'Theek ek element chahiye. Sahi method?' }, options: ['`filter`', '`find`', '`some`'], answer: 1, why: { en: 'filter always gives a list (and goes through everything), find gives the element and stops.', hi: 'filter hamesha list deta hai (aur sab dekhta hai), find element deta hai aur ruk jaata hai.' } }] },
  ],
};
