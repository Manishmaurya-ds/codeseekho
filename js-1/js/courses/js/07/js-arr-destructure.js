export default {
  id: 'js-arr-destructure',
  title: { en: 'Unpack: destructuring and rest', hi: 'Kholna: destructuring aur rest' },
  blocks: [
    { en: `\`const [a, b] = list\` takes a list apart: a gets the first, b the second element.

- jump over: \`const [, second] = list\`
- default: \`const [x = 0] = []\`
- the rest: \`const [first, ...others] = list\`
- swap: \`[a, b] = [b, a]\`
- in the parameters: \`([key, value]) => …\`, perfect with \`Object.entries\``, hi: `\`const [a, b] = list\` list ko kholta hai: a ko pehla, b ko doosra element.

- chhodo: \`const [, second] = list\`
- default: \`const [x = 0] = []\`
- baaki: \`const [first, ...others] = list\`
- badlo: \`[a, b] = [b, a]\`
- parameters mein: \`([key, value]) => …\`, \`Object.entries\` ke saath perfect` },
    { title: { en: 'Unpacking everywhere', hi: 'Har jagah kholna' }, code: `const [winner, second, ...others] = ['Asha', 'Dev', 'Mia', 'Ravi'];
console.log(winner, second, others);

let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b);

const [hour = 0, minute = 0] = '7'.split(':').map(Number);
console.log(hour, minute);

const [[x1, y1], [x2, y2]] = [[0, 0], [3, 4]];
console.log(Math.hypot(x2 - x1, y2 - y1));` },
    { exercise: { task: { en: `Write the function \`swapPair\`. \`[1, 2]\` becomes \`[2, 1]\`, with destructuring in the parameters.

- \`swapPair([1, 2])\` → \`[2, 1]\`
- \`swapPair(['a', 'b'])\` → \`["b", "a"]\``, hi: `Function \`swapPair\` likho. \`[1, 2]\` se \`[2, 1]\`, parameters mein destructuring.

- \`swapPair([1, 2])\` → \`[2, 1]\`
- \`swapPair(['a', 'b'])\` → \`["b", "a"]\`` }, starter: `function swapPair([a, b]) {
  
}`, solution: `function swapPair([a, b]) {
  return [b, a];
}`, test: `return jsx({"f":"swapPair","args":["[1, 2]","['a', 'b']"]},["[2, 1]","[\\"b\\", \\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`headTail\`. It gives \`{ head, tail }\`: the first element and the rest.

- \`headTail([1, 2, 3])\` → \`{ head: 1, tail: [2, 3] }\`
- \`headTail(['x'])\` → \`{ head: "x", tail: [] }\``, hi: `Function \`headTail\` likho. \`{ head, tail }\` de: pehla element aur baaki.

- \`headTail([1, 2, 3])\` → \`{ head: 1, tail: [2, 3] }\`
- \`headTail(['x'])\` → \`{ head: "x", tail: [] }\`` }, starter: `function headTail([head, ...tail]) {
  
}`, solution: `function headTail([head, ...tail]) {
  return { head, tail };
}`, test: `return jsx({"f":"headTail","args":["[1, 2, 3]","['x']"]},["{ head: 1, tail: [2, 3] }","{ head: \\"x\\", tail: [] }"]);` } },
    { exercise: { task: { en: `Write the function \`timeToMinutes\`. \`'2:30'\` gives 150; \`'2'\` without minutes gives 120.

- \`timeToMinutes('2:30')\` → \`150\`
- \`timeToMinutes('2')\` → \`120\``, hi: `Function \`timeToMinutes\` likho. \`'2:30'\` se 150; bina minutes \`'2'\` se 120.

- \`timeToMinutes('2:30')\` → \`150\`
- \`timeToMinutes('2')\` → \`120\`` }, starter: `function timeToMinutes(text) {
  
}`, solution: `function timeToMinutes(text) {
  const [h, m = 0] = text.split(':').map(Number);
  return h * 60 + m;
}`, test: `return jsx({"f":"timeToMinutes","args":["'2:30'","'2'","'0:05'"]},["150","120","5"]);` } },
    { exercise: { task: { en: `Write the function \`thirdOf\`. The third element with destructuring, or \`'none'\`.

- \`thirdOf([1, 2, 3, 4])\` → \`3\`
- \`thirdOf([1])\` → \`"none"\``, hi: `Function \`thirdOf\` likho. Destructuring se teesra element, ya \`'none'\`.

- \`thirdOf([1, 2, 3, 4])\` → \`3\`
- \`thirdOf([1])\` → \`"none"\`` }, starter: `function thirdOf(list) {
  
}`, solution: `function thirdOf(list) {
  const [, , third = 'none'] = list;
  return third;
}`, test: 'return jsx({"f":"thirdOf","args":["[1, 2, 3, 4]","[1]"]},["3","\\"none\\""]);' } },
    { exercise: { task: { en: `Write the function \`sumPairs\`. A list of pairs: the sum of each pair.

- \`sumPairs([[1, 2], [3, 4]])\` → \`[3, 7]\`
- \`sumPairs([])\` → \`[]\``, hi: `Function \`sumPairs\` likho. Pairs ki list: har pair ka jod.

- \`sumPairs([[1, 2], [3, 4]])\` → \`[3, 7]\`
- \`sumPairs([])\` → \`[]\`` }, starter: `function sumPairs(pairs) {
  
}`, solution: `function sumPairs(pairs) {
  return pairs.map(([a, b]) => a + b);
}`, test: 'return jsx({"f":"sumPairs","args":["[[1, 2], [3, 4]]","[]"]},["[3, 7]","[]"]);' } },
    { exercise: { task: { en: 'Rotate the three values with **one** line: `a` gets the value of `b`, `b` that of `c`, `c` that of `a`.', hi: '**Ek** line se teeno values ghumao: `a` ko `b` ki, `b` ko `c` ki, `c` ko `a` ki value.' }, starter: `let a = 1,
  b = 2,
  c = 3;`, solution: `let a = 1,
  b = 2,
  c = 3;
[a, b, c] = [b, c, a];`, test: 'return jsx({"do":[["x","[a, b, c]"]]},["[2, 3, 1]"]);' } },
    { quiz: [{ q: { en: '`const [a, ...b] = [1];` What is `b`?', hi: '`const [a, ...b] = [1];` `b` kya hai?' }, options: ['undefined', '`[]`', '`[1]`'], answer: 1, why: { en: 'The rest is always a list, if necessary an empty one.', hi: 'Rest hamesha list hoti hai, zaroorat ho toh khaali.' } }] },
  ],
};
