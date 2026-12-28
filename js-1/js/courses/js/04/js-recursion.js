export default {
  id: 'js-recursion',
  title: { en: 'Recursion: a function that calls itself', hi: 'Recursion: khud ko bulane wala function' },
  blocks: [
    { en: `Some problems contain a smaller version of themselves. A folder contains folders. The factorial of 5 is 5 times the factorial of 4. For these a function may call **itself**.

Two parts are needed:

1. **The simplest case**, which is answered directly (the base case). Without it the function calls itself forever: \`RangeError: Maximum call stack size exceeded\`.
2. **The step**, that makes the problem smaller and calls the function again.

Trust the function: assume it already works for the smaller problem, and only think about one step.`, hi: `Kuch problems mein unka hi chhota roop hota hai. Folder mein folder. 5 ka factorial = 5 guna 4 ka factorial. Aise mein function **khud ko** bula sakta hai.

Do hisse chahiye:

1. **Sabse aasaan case**, jiska jawab seedha (base case). Iske bina function hamesha khud ko bulata rahega: \`RangeError: Maximum call stack size exceeded\`.
2. **Kadam**, jo problem chhoti kare aur function phir bulaye.

Function par bharosa karo: maan lo chhoti problem ke liye wo kaam karta hai, aur sirf ek kadam socho.` },
    { title: { en: 'Down to the simplest case and back', hi: 'Sabse aasaan case tak neeche aur wapas' }, code: `function factorial(n) {
  if (n <= 1) return 1;            // the simplest case
  return n * factorial(n - 1);     // the step
}
console.log(factorial(5));

function countDown(n) {
  if (n === 0) { console.log('Go!'); return; }
  console.log(n);
  countDown(n - 1);
}
countDown(3);` },
    { how: { en: '`factorial(5)` waits for `factorial(4)`, that waits for `factorial(3)` … until 1 comes back. Then the waiting multiplications are done: 1, 2, 6, 24, 120.', hi: '`factorial(5)` `factorial(4)` ka intezaar karta hai, wo `factorial(3)` ka … jab tak 1 na aaye. Phir ruke hue guna hote hain: 1, 2, 6, 24, 120.' } },
    { exercise: { task: { en: `Write the function \`sumDown\`. It adds n + (n-1) + … + 1 with recursion, without a loop.

- \`sumDown(5)\` → \`15\`
- \`sumDown(1)\` → \`1\``, hi: `Function \`sumDown\` likho. n + (n-1) + … + 1 recursion se, bina loop.

- \`sumDown(5)\` → \`15\`
- \`sumDown(1)\` → \`1\`` }, starter: `function sumDown(n) {
  
}`, solution: `function sumDown(n) {
  return n <= 0 ? 0 : n + sumDown(n - 1);
}`, test: 'return jsx({"f":"sumDown","args":["5","1","0","100"],"src":[["!/\\\\bfor\\\\b|\\\\bwhile\\\\b/","Without a loop","Bina loop"]]},["15","1","0","5050"]);' } },
    { exercise: { task: { en: `Write the function \`powerOf\`. \`base\` to the power of \`exp\` with recursion.

- \`powerOf(2, 10)\` → \`1024\`
- \`powerOf(7, 0)\` → \`1\``, hi: `Function \`powerOf\` likho. \`base\` ki power \`exp\`, recursion se.

- \`powerOf(2, 10)\` → \`1024\`
- \`powerOf(7, 0)\` → \`1\`` }, starter: `function powerOf(base, exp) {
  
}`, solution: `function powerOf(base, exp) {
  return exp === 0 ? 1 : base * powerOf(base, exp - 1);
}`, test: 'return jsx({"f":"powerOf","args":["2, 10","7, 0","3, 4"],"src":[["!/\\\\*\\\\*|Math\\\\.pow|\\\\bfor\\\\b/","Without **, Math.pow and loops","Bina **, Math.pow aur loop"]]},["1024","1","81"]);' } },
    { exercise: { task: { en: `Write the function \`reverseText\`. It turns a text round: the last letter, then the rest turned round. \`text.at(-1)\` and \`text.slice(0, -1)\` help.

- \`reverseText('abc')\` → \`"cba"\`
- \`reverseText('')\` → \`""\``, hi: `Function \`reverseText\` likho. Text ulta: aakhri akshar, phir baaki ulta. \`text.at(-1)\` aur \`text.slice(0, -1)\` madad karenge.

- \`reverseText('abc')\` → \`"cba"\`
- \`reverseText('')\` → \`""\`` }, starter: `function reverseText(text) {
  
}`, solution: `function reverseText(text) {
  return text === '' ? '' : text.at(-1) + reverseText(text.slice(0, -1));
}`, test: `return jsx({"f":"reverseText","args":["'abc'","''","'level!'"],"src":[["!/\\\\bfor\\\\b|reverse\\\\(\\\\)/","Without loops and reverse()","Bina loop aur reverse()"]]},["\\"cba\\"","\\"\\"","\\"!level\\""]);` } },
    { exercise: { task: { en: `Write the function \`digitSumDeep\`. It adds the digits again and again until one digit is left: 987 → 24 → 6.

- \`digitSumDeep(987)\` → \`6\`
- \`digitSumDeep(5)\` → \`5\``, hi: `Function \`digitSumDeep\` likho. Digits baar-baar jode jab tak ek digit na bache: 987 → 24 → 6.

- \`digitSumDeep(987)\` → \`6\`
- \`digitSumDeep(5)\` → \`5\`` }, starter: `function digitSumDeep(n) {
  
}`, solution: `function digitSumDeep(n) {
  if (n < 10) return n;
  let sum = 0;
  for (const d of String(n)) sum += Number(d);
  return digitSumDeep(sum);
}`, test: 'return jsx({"f":"digitSumDeep","args":["987","5","99999"]},["6","5","9"]);' } },
    { exercise: { task: { en: `Write the function \`nestedSum\`. The list contains numbers and further lists, as deep as you like. It adds everything.

- \`nestedSum([1, [2, 3], [[4]]])\` → \`10\`
- \`nestedSum([])\` → \`0\``, hi: `Function \`nestedSum\` likho. List mein numbers aur aur lists, kitni bhi gehri. Sab jode.

- \`nestedSum([1, [2, 3], [[4]]])\` → \`10\`
- \`nestedSum([])\` → \`0\`` }, starter: `function nestedSum(list) {
  
}`, solution: `function nestedSum(list) {
  let sum = 0;
  for (const x of list) {
    sum += Array.isArray(x) ? nestedSum(x) : x;
  }
  return sum;
}`, test: 'return jsx({"f":"nestedSum","args":["[1, [2, 3], [[4]]]","[]","[[[]], 5]"]},["10","0","5"]);' } },
    { exercise: { task: { en: `Write the function \`depthOf\`. How deep is a list nested? \`[1]\` is 1, \`[1, [2]]\` is 2.

- \`depthOf([1])\` → \`1\`
- \`depthOf([1, [2, [3]]])\` → \`3\``, hi: `Function \`depthOf\` likho. List kitni gehri nested hai? \`[1]\` 1, \`[1, [2]]\` 2.

- \`depthOf([1])\` → \`1\`
- \`depthOf([1, [2, [3]]])\` → \`3\`` }, starter: `function depthOf(list) {
  
}`, solution: `function depthOf(list) {
  let deepest = 0;
  for (const x of list) {
    if (Array.isArray(x)) deepest = Math.max(deepest, depthOf(x));
  }
  return deepest + 1;
}`, test: 'return jsx({"f":"depthOf","args":["[1]","[1, [2, [3]]]","[]"]},["1","3","1"]);' } },
    { exercise: { task: { en: `Write the function \`countFiles\`. A folder is \`{ files: 3, folders: [ … ] }\`. It counts all files, also in the folders inside.

- \`countFiles({ files: 2, folders: [{ files: 3, folders: [] }] })\` → \`5\`
- \`countFiles({ files: 0, folders: [] })\` → \`0\``, hi: `Function \`countFiles\` likho. Folder \`{ files: 3, folders: [ … ] }\` hai. Saari files gine, andar ke folders ki bhi.

- \`countFiles({ files: 2, folders: [{ files: 3, folders: [] }] })\` → \`5\`
- \`countFiles({ files: 0, folders: [] })\` → \`0\`` }, starter: `function countFiles(folder) {
  
}`, solution: `function countFiles(folder) {
  let count = folder.files;
  for (const f of folder.folders) {
    count += countFiles(f);
  }
  return count;
}`, test: 'return jsx({"f":"countFiles","args":["{ files: 2, folders: [{ files: 3, folders: [] }] }","{ files: 0, folders: [] }","{ files: 1, folders: [{ files: 1, folders: [{ files: 5, folders: [] }] }] }"]},["5","0","7"]);' } },
    { exercise: { task: { en: `Write the function \`waysUp\`. You climb stairs with 1 or 2 steps at a time. In how many ways can you climb \`n\` stairs?

- \`waysUp(1)\` → \`1\`
- \`waysUp(2)\` → \`2\``, hi: `Function \`waysUp\` likho. 1 ya 2 seedhi ek baar mein. \`n\` seedhiyan kitne tareekon se?

- \`waysUp(1)\` → \`1\`
- \`waysUp(2)\` → \`2\`` }, starter: `function waysUp(n) {
  
}`, solution: `function waysUp(n) {
  return n <= 2 ? n : waysUp(n - 1) + waysUp(n - 2);
}`, test: 'return jsx({"f":"waysUp","args":["1","2","5","10"]},["1","2","8","89"]);' } },
    { exercise: { task: { en: `Write the function \`towerMoves\`. The tower game: \`n\` discs on rod A must go to rod C, one at a time, never a big one on a small one. It gives the list of moves like \`'A→C'\`. First move \`n - 1\` to the helper rod, then the big one, then the \`n - 1\` onto it.

- \`towerMoves(1, 'A', 'C', 'B')\` → \`["A→C"]\`
- \`towerMoves(2, 'A', 'C', 'B')\` → \`["A→B", "A→C", "B→C"]\``, hi: `Function \`towerMoves\` likho. Tower game: rod A ke \`n\` discs rod C par, ek baar mein ek, bada chhote par kabhi nahi. Moves ki list de jaise \`'A→C'\`. Pehle \`n - 1\` helper rod par, phir bada, phir \`n - 1\` uske upar.

- \`towerMoves(1, 'A', 'C', 'B')\` → \`["A→C"]\`
- \`towerMoves(2, 'A', 'C', 'B')\` → \`["A→B", "A→C", "B→C"]\`` }, starter: `function towerMoves(n, from, to, helper) {
  
}`, solution: `function towerMoves(n, from, to, helper) {
  if (n === 0) return [];
  return [
    ...towerMoves(n - 1, from, helper, to),
    \`\${from}→\${to}\`,
    ...towerMoves(n - 1, helper, to, from),
  ];
}`, test: `return jsx({"f":"towerMoves","args":["1, 'A', 'C', 'B'","2, 'A', 'C', 'B'","3, 'A', 'C', 'B'"]},["[\\"A→C\\"]","[\\"A→B\\", \\"A→C\\", \\"B→C\\"]","[\\"A→C\\", \\"A→B\\", \\"C→B\\", \\"A→C\\", \\"B→A\\", \\"B→C\\", \\"A→C\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`allOrders\`. All orders of the letters as a list: \`'abc'\` has 6. Take each letter as the first one and put it before all orders of the rest.

- \`allOrders('abc')\` → \`["abc", "acb", "bac", "bca", "cab", "cba"]\`
- \`allOrders('a')\` → \`["a"]\``, hi: `Function \`allOrders\` likho. Letters ke saare order list mein: \`'abc'\` ke 6. Har letter ko pehla lo aur baaki ke saare orders ke aage lagao.

- \`allOrders('abc')\` → \`["abc", "acb", "bac", "bca", "cab", "cba"]\`
- \`allOrders('a')\` → \`["a"]\`` }, starter: `function allOrders(text) {
  
}`, solution: `function allOrders(text) {
  if (text.length <= 1) return [text];
  const result = [];
  for (let i = 0; i < text.length; i++) {
    const rest = text.slice(0, i) + text.slice(i + 1);
    for (const order of allOrders(rest)) result.push(text[i] + order);
  }
  return result;
}`, test: `return jsx({"f":"allOrders","args":["'abc'","'a'","'ab'"]},["[\\"abc\\", \\"acb\\", \\"bac\\", \\"bca\\", \\"cab\\", \\"cba\\"]","[\\"a\\"]","[\\"ab\\", \\"ba\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`allSubsets\`. All subsets of a list, beginning with the empty one: \`[1, 2]\` gives \`[[], [1], [2], [1, 2]]\`. (For the rest take the subsets without the last element, then the same ones with it.)

- \`allSubsets([1, 2])\` → \`[[], [1], [2], [1, 2]]\`
- \`allSubsets([])\` → \`[[]]\``, hi: `Function \`allSubsets\` likho. List ke saare subsets, khaali se shuru: \`[1, 2]\` se \`[[], [1], [2], [1, 2]]\`. (Aakhri element ke bina wale, phir wahi uske saath.)

- \`allSubsets([1, 2])\` → \`[[], [1], [2], [1, 2]]\`
- \`allSubsets([])\` → \`[[]]\`` }, starter: `function allSubsets(list) {
  
}`, solution: `function allSubsets(list) {
  if (list.length === 0) return [[]];
  const last = list.at(-1);
  const without = allSubsets(list.slice(0, -1));
  return [...without, ...without.map((s) => [...s, last])];
}`, test: `return jsx({"f":"allSubsets","args":["[1, 2]","[]","['a', 'b', 'c']"]},["[[], [1], [2], [1, 2]]","[[]]","[[], [\\"a\\"], [\\"b\\"], [\\"a\\", \\"b\\"], [\\"c\\"], [\\"a\\", \\"c\\"], [\\"b\\", \\"c\\"], [\\"a\\", \\"b\\", \\"c\\"]]"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`sumEven\`: adds the even numbers down to 0.

- \`sumEven(6)\` → \`12\`
- \`sumEven(7)\` → \`12\``, hi: `**Galti dhoondho.** \`sumEven\`: even numbers 0 tak jode.

- \`sumEven(6)\` → \`12\`
- \`sumEven(7)\` → \`12\`` }, starter: `function sumEven(n) {
  if (n === -1) return n;
  return (n % 2 === 0 ? n : 0) + sumEven(n - 1);
}`, solution: `function sumEven(n) {
  if (n <= 0) return 0;
  return (n % 2 === 0 ? n : 0) + sumEven(n - 1);
}`, test: 'return jsx({"f":"sumEven","args":["6","7","0"]},["12","12","0"]);' } },
    { quiz: [{ q: { en: 'What happens without the simplest case?', hi: 'Sabse aasaan case ke bina kya hoga?' }, options: [{ en: 'RangeError: the stack of waiting calls overflows', hi: 'RangeError: ruke hue calls ka stack bhar jaata hai' }, { en: 'The browser waits forever', hi: 'Browser hamesha rukta hai' }, { en: 'The function gives 0', hi: 'Function 0 deta hai' }], answer: 0, why: { en: 'Each waiting call needs memory. After some ten thousand it is over.', hi: 'Har ruke call ko memory chahiye. Kuch das hazaar ke baad bas.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let s = '';
function f(n) {
  if (n === 0) return;
  f(n - 1);
  s += n;
}
f(3);
console.log(s);`, out: true, answer: '123', why: { en: '3 + 2 + 1, but each printed on the way back.', hi: '3 se 1, par wapas aate waqt print.' } }] },
  ],
};
