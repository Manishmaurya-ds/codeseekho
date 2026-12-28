export default {
  id: 'js-ps-map',
  title: { en: 'You know Python? Then you know half of JavaScript', hi: 'Python aati hai? Toh aadha JavaScript aata hai' },
  blocks: [
    { en: `| Python | JavaScript |
|---|---|
| \`x = 5\` | \`let x = 5;\` / \`const x = 5;\` |
| \`print(x)\` | \`console.log(x)\` |
| \`if x > 3:\` … \`elif\` … \`else\` | \`if (x > 3) { } else if () { } else { }\` |
| \`for x in items:\` | \`for (const x of items) { }\` |
| \`for i, x in enumerate(items)\` | \`items.forEach((x, i) => …)\` / \`for (const [i, x] of items.entries())\` |
| \`range(5)\` | \`for (let i = 0; i < 5; i++)\` |
| \`len(x)\` | \`x.length\` (Map, Set: \`.size\`) |
| \`[f(x) for x in xs if x]\` | \`xs.filter((x) => x).map(f)\` |
| \`def f(a, b=2):\` | \`function f(a, b = 2) { }\` |
| \`lambda x: x + 1\` | \`(x) => x + 1\` |
| \`d = {'a': 1}\`, \`d['a']\`, \`d.get('b', 0)\` | \`d = { a: 1 }\`, \`d.a\`, \`d.b ?? 0\` |
| \`None\`, \`True\`, \`and\`, \`or\`, \`not\` | \`null\`/\`undefined\`, \`true\`, \`&&\`, \`||\`, \`!\` |
| \`==\` | \`===\` |
| \`f'{name}!'\` | \`\` \`\${name}!\` \`\` |
| \`a, b = b, a\` | \`[a, b] = [b, a]\` |
| \`x // 2\`, \`x ** 2\` | \`Math.floor(x / 2)\`, \`x ** 2\` |
| \`sorted(xs, key=len)\` | \`xs.toSorted((a, b) => a.length - b.length)\` |
| \`try: … except E as e:\` | \`try { } catch (e) { }\` |
| \`import json; json.dumps(x)\` | \`JSON.stringify(x)\` |
| \`xs[-1]\`, \`xs[1:3]\` | \`xs.at(-1)\`, \`xs.slice(1, 3)\` |

**Traps:** empty lists and objects are *true* in JavaScript (in Python false). \`-7 % 3\` is \`-1\` (Python: 2). \`[1, 2] === [1, 2]\` is false. \`sort()\` without a function sorts numbers like texts.`, hi: `| Python | JavaScript |
|---|---|
| \`x = 5\` | \`let x = 5;\` / \`const x = 5;\` |
| \`print(x)\` | \`console.log(x)\` |
| \`if x > 3:\` … \`elif\` … \`else\` | \`if (x > 3) { } else if () { } else { }\` |
| \`for x in items:\` | \`for (const x of items) { }\` |
| \`for i, x in enumerate(items)\` | \`items.forEach((x, i) => …)\` / \`for (const [i, x] of items.entries())\` |
| \`range(5)\` | \`for (let i = 0; i < 5; i++)\` |
| \`len(x)\` | \`x.length\` (Map, Set: \`.size\`) |
| \`[f(x) for x in xs if x]\` | \`xs.filter((x) => x).map(f)\` |
| \`def f(a, b=2):\` | \`function f(a, b = 2) { }\` |
| \`lambda x: x + 1\` | \`(x) => x + 1\` |
| \`d = {'a': 1}\`, \`d['a']\`, \`d.get('b', 0)\` | \`d = { a: 1 }\`, \`d.a\`, \`d.b ?? 0\` |
| \`None\`, \`True\`, \`and\`, \`or\`, \`not\` | \`null\`/\`undefined\`, \`true\`, \`&&\`, \`||\`, \`!\` |
| \`==\` | \`===\` |
| \`f'{name}!'\` | \`\` \`\${name}!\` \`\` |
| \`a, b = b, a\` | \`[a, b] = [b, a]\` |
| \`x // 2\`, \`x ** 2\` | \`Math.floor(x / 2)\`, \`x ** 2\` |
| \`sorted(xs, key=len)\` | \`xs.toSorted((a, b) => a.length - b.length)\` |
| \`try: … except E as e:\` | \`try { } catch (e) { }\` |
| \`import json; json.dumps(x)\` | \`JSON.stringify(x)\` |
| \`xs[-1]\`, \`xs[1:3]\` | \`xs.at(-1)\`, \`xs.slice(1, 3)\` |

**Traps:** khaali lists aur objects JavaScript mein *true* (Python mein false). \`-7 % 3\` \`-1\` hai (Python: 2). \`[1, 2] === [1, 2]\` false. \`sort()\` bina function numbers ko text jaisa sort karta hai.` },
    { quiz: [{ q: { en: 'In Python `if []:` does not run. And `if ([])` in JavaScript?', hi: 'Python mein `if []:` nahi chalta. JavaScript mein `if ([])`?' }, options: [{ en: 'It runs: an empty list is true', hi: 'Chalta hai: khaali list true' }, { en: 'It does not run', hi: 'Nahi chalta' }, { en: 'An error', hi: 'Error' }], answer: 0, why: { en: 'Ask for the length: `if (list.length)`.', hi: 'Length poocho: `if (list.length)`.' } }] },
    { exercise: { task: { en: `Write the function \`pyMod\`. Python's \`a % b\`, also for negative numbers (\`-7 % 3\` is 2).

- \`pyMod(-7, 3)\` → \`2\`
- \`pyMod(7, 3)\` → \`1\``, hi: `Function \`pyMod\` likho. Python ka \`a % b\`, negative ke liye bhi (\`-7 % 3\` = 2).

- \`pyMod(-7, 3)\` → \`2\`
- \`pyMod(7, 3)\` → \`1\`` }, starter: `function pyMod(a, b) {
  
}`, solution: `function pyMod(a, b) {
  return ((a % b) + b) % b;
}`, test: 'return jsx({"f":"pyMod","args":["-7, 3","7, 3","7, -3","-1, 5"]},["2","1","-2","4"]);' } },
    { exercise: { task: { en: `Write the function \`pyRange\`. Python's \`list(range(a, b, step))\`, also with a negative step.

- \`pyRange(0, 5, 2)\` → \`[0, 2, 4]\`
- \`pyRange(5, 0, -2)\` → \`[5, 3, 1]\``, hi: `Function \`pyRange\` likho. Python ka \`list(range(a, b, step))\`, negative step bhi.

- \`pyRange(0, 5, 2)\` → \`[0, 2, 4]\`
- \`pyRange(5, 0, -2)\` → \`[5, 3, 1]\`` }, starter: `function pyRange(a, b, step) {
  
}`, solution: `function pyRange(a, b, step) {
  const out = [];
  for (let i = a; step > 0 ? i < b : i > b; i += step) out.push(i);
  return out;
}`, test: 'return jsx({"f":"pyRange","args":["0, 5, 2","5, 0, -2","3, 3, 1"]},["[0, 2, 4]","[5, 3, 1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`pyBool\`. Is the value true in Python? False there: \`null\`, \`false\`, \`0\`, \`''\`, empty lists and empty objects.

- \`pyBool([])\` → \`false\`
- \`pyBool({})\` → \`false\``, hi: `Function \`pyBool\` likho. Kya value Python mein true hai? Wahan false: \`null\`, \`false\`, \`0\`, \`''\`, khaali lists aur objects.

- \`pyBool([])\` → \`false\`
- \`pyBool({})\` → \`false\`` }, starter: `function pyBool(x) {
  
}`, solution: `function pyBool(x) {
  return x !== null && typeof x === 'object'
    ? Object.keys(x).length > 0
    : Boolean(x);
}`, test: `return jsx({"f":"pyBool","args":["[]","{}","[0]","''","'a'","{ a: 1 }"]},["false","false","true","false","true","true"]);` } },
  ],
};
