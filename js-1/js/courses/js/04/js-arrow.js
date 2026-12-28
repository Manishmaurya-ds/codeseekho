export default {
  id: 'js-arrow',
  title: { en: 'Arrow functions: =>', hi: 'Arrow functions: =>' },
  blocks: [
    { en: `There are three ways to write a function:

\`\`\`
function add(a, b) { return a + b; }        // declaration
const add = function (a, b) { return a + b; };  // expression
const add = (a, b) => a + b;                // arrow function
\`\`\`

Arrow functions are the short form you see everywhere in modern code:

- With one expression after \`=>\` there are no braces and no \`return\`: the value is given back by itself.
- With several lines you need \`{ }\` **and** \`return\`.
- To give back an object, put round brackets around it: \`() => ({ a: 1 })\`. Otherwise the braces are taken for a block.
- With exactly one parameter the round brackets may be left out: \`n => n * 2\`.

Differences that matter later: arrow functions have no \`this\` of their own, no \`arguments\`, and cannot be used with \`new\`.`, hi: `Function likhne ke teen tareeke:

\`\`\`
function add(a, b) { return a + b; }        // declaration
const add = function (a, b) { return a + b; };  // expression
const add = (a, b) => a + b;                // arrow function
\`\`\`

Arrow functions chhota roop hai jo naye code mein har jagah dikhta hai:

- \`=>\` ke baad ek expression ho toh braces aur \`return\` nahi: value apne aap wapas.
- Kai lines ho toh \`{ }\` **aur** \`return\` chahiye.
- Object dena ho toh round bracket: \`() => ({ a: 1 })\`. Warna braces block samjhe jaate hain.
- Theek ek parameter ho toh round bracket chhod sakte ho: \`n => n * 2\`.

Baad mein zaroori fark: arrow function ka apna \`this\` nahi, \`arguments\` nahi, aur \`new\` ke saath nahi chalta.` },
    { title: { en: 'Short and long', hi: 'Chhota aur lamba' }, code: `const double = (n) => n * 2;
const now = () => 'now';
const point = (x, y) => ({ x, y });
const grade = (marks) => {
  if (marks >= 50) return 'pass';
  return 'fail';
};
console.log(double(21), now(), point(3, 4), grade(70));
console.log([1, 2, 3].map((n) => n * n));` },
    { exercise: { task: { en: `Write the function \`cube\`. Write it as an arrow function in one line: n × n × n.

- \`cube(3)\` → \`27\`
- \`cube(-2)\` → \`-8\``, hi: `Function \`cube\` likho. Arrow function, ek line: n × n × n.

- \`cube(3)\` → \`27\`
- \`cube(-2)\` → \`-8\`` }, starter: `const cube = (n) => {
  
};`, solution: 'const cube = (n) => n * n * n;', test: 'return jsx({"f":"cube","args":["3","-2","0"],"src":[["/=>/","Write an arrow function","Arrow function likho"],["!/return/","No return is needed in the short form","Chhote roop mein return nahi chahiye"]]},["27","-8","0"]);' } },
    { exercise: { task: { en: `Write the function \`initials\`. Arrow function: \`'Asha'\`, \`'Verma'\` gives \`'A.V.'\`. The first letter is \`text[0]\`.

- \`initials('Asha', 'Verma')\` → \`"A.V."\`
- \`initials('Om', 'Rao')\` → \`"O.R."\``, hi: `Function \`initials\` likho. Arrow function: \`'Asha'\`, \`'Verma'\` se \`'A.V.'\`. Pehla akshar \`text[0]\`.

- \`initials('Asha', 'Verma')\` → \`"A.V."\`
- \`initials('Om', 'Rao')\` → \`"O.R."\`` }, starter: `const initials = (first, last) => {
  
};`, solution: 'const initials = (first, last) => `${first[0]}.${last[0]}.`;', test: `return jsx({"f":"initials","args":["'Asha', 'Verma'","'Om', 'Rao'"],"src":[["/=>/","Write an arrow function","Arrow function likho"]]},["\\"A.V.\\"","\\"O.R.\\""]);` } },
    { exercise: { task: { en: `Write the function \`makePoint\`. Arrow function that gives the object \`{ x, y }\`. Mind the round brackets.

- \`makePoint(1, 2)\` → \`{ x: 1, y: 2 }\`
- \`makePoint(0, -5)\` → \`{ x: 0, y: -5 }\``, hi: `Function \`makePoint\` likho. Object \`{ x, y }\` dene wala arrow function. Round brackets ka dhyaan.

- \`makePoint(1, 2)\` → \`{ x: 1, y: 2 }\`
- \`makePoint(0, -5)\` → \`{ x: 0, y: -5 }\`` }, starter: `const makePoint = (x, y) => {
  
};`, solution: 'const makePoint = (x, y) => ({ x, y });', test: 'return jsx({"f":"makePoint","args":["1, 2","0, -5"],"src":[["/=>\\\\s*\\\\(\\\\s*\\\\{/","Short form: => ({ … })","Chhota roop: => ({ … })"]]},["{ x: 1, y: 2 }","{ x: 0, y: -5 }"]);' } },
    { exercise: { task: { en: `Write the function \`longerText\`. Arrow function with \`? :\` that gives the longer one of two texts (the first if equal).

- \`longerText('abc', 'ab')\` → \`"abc"\`
- \`longerText('a', 'bcd')\` → \`"bcd"\``, hi: `Function \`longerText\` likho. \`? :\` wala arrow function, do texts mein lamba (barabar ho toh pehla).

- \`longerText('abc', 'ab')\` → \`"abc"\`
- \`longerText('a', 'bcd')\` → \`"bcd"\`` }, starter: `const longerText = (a, b) => {
  
};`, solution: 'const longerText = (a, b) => (a.length >= b.length ? a : b);', test: `return jsx({"f":"longerText","args":["'abc', 'ab'","'a', 'bcd'","'xy', 'zz'"]},["\\"abc\\"","\\"bcd\\"","\\"xy\\""]);` } },
    { exercise: { task: { en: `Write the function \`shortForm\`. Turn this into a one-line arrow function \`const shortForm = …\`.

- \`shortForm(10)\` → \`0.1\`
- \`shortForm(0)\` → \`0\``, hi: `Function \`shortForm\` likho. Ise ek line ka arrow function \`const shortForm = …\` banao.

- \`shortForm(10)\` → \`0.1\`
- \`shortForm(0)\` → \`0\`` }, starter: `function shortForm(percent) {
  return percent / 100;
}`, solution: 'const shortForm = (percent) => percent / 100;', test: 'return jsx({"f":"shortForm","args":["10","0","99"],"src":[["/shortForm\\\\s*=\\\\s*\\\\(?\\\\s*\\\\w+\\\\s*\\\\)?\\\\s*=>/","const shortForm = (percent) => …","const shortForm = (percent) => …"]]},["0.1","0","0.99"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`fullPrice\`: gives the price as an object.

- \`fullPrice(100)\` → \`{ price: 100 }\`
- \`fullPrice(5)\` → \`{ price: 5 }\``, hi: `**Galti dhoondho.** \`fullPrice\`: price ko object mein de.

- \`fullPrice(100)\` → \`{ price: 100 }\`
- \`fullPrice(5)\` → \`{ price: 5 }\`` }, starter: `const fullPrice = (n) => {
  price: n;
};`, solution: 'const fullPrice = (n) => ({ price: n });', test: 'return jsx({"f":"fullPrice","args":["100","5"]},["{ price: 100 }","{ price: 5 }"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`addAll\`: adds three numbers.

- \`addAll(1, 2, 3)\` → \`6\`
- \`addAll(0, 0, 5)\` → \`5\``, hi: `**Galti dhoondho.** \`addAll\`: teen numbers jode.

- \`addAll(1, 2, 3)\` → \`6\`
- \`addAll(0, 0, 5)\` → \`5\`` }, starter: `const addAll = (a, b, c) => {
  a + b + c;
};`, solution: `const addAll = (a, b, c) => {
  return a + b + c;
};`, test: 'return jsx({"f":"addAll","args":["1, 2, 3","0, 0, 5"]},["6","5"]);' } },
    { quiz: [{ q: { en: 'Why does `const f = () => { a: 1 };` give undefined?', hi: '`const f = () => { a: 1 };` undefined kyun deta hai?' }, options: [{ en: 'The braces are taken for a block, not for an object', hi: 'Braces block samjhe jaate hain, object nahi' }, { en: '`a` is not defined', hi: '`a` defined nahi' }, { en: 'Arrow functions cannot give objects', hi: 'Arrow function object nahi de sakta' }], answer: 0, why: { en: 'Write `() => ({ a: 1 })`.', hi: '`() => ({ a: 1 })` likho.' } }] },
  ],
};
