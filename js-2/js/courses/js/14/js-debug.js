export default {
  id: 'js-debug',
  title: { en: 'Debugging: find the mistake in minutes', hi: 'Debugging: minutes mein galti dhoondho' },
  blocks: [
    { en: `Guessing is slow. Do it like a detective:

1. **Make it happen again.** With which input exactly does it go wrong?
2. **Read the message** and the line number. In the "stack" the topmost line is the place, below it who called.
3. **Halve the program**: is the value still right in the middle? Then the mistake is behind it.
4. **Look inside**: \`console.log({ price, count })\` shows name and value together. In the DevTools (F12) → Sources you click on a line number: a **breakpoint**. The program stops there, you see all variables and go on step by step. The word \`debugger;\` in the code does the same.
5. **Explain the code aloud**, line by line, to a friend or a rubber duck. Really.

The usual suspects: \`=\` instead of \`===\`, a forgotten \`return\`, text instead of number, one step too many in a loop, a changed list, \`this\` lost, a missing \`await\`.`, hi: `Andaaza lagana slow hai. Detective ki tarah karo:

1. **Dobara karwao.** Theek kis input par galat hota hai?
2. **Message padho** aur line number. "Stack" mein sabse upar ki line jagah hai, neeche kisne bulaya.
3. **Program aadha karo**: beech mein value sahi hai? Toh galti uske baad.
4. **Andar dekho**: \`console.log({ price, count })\` naam aur value saath dikhata hai. DevTools (F12) → Sources mein line number par click: **breakpoint**. Program wahin rukta hai, saare variables dikhte hain, step by step chalo. Code mein \`debugger;\` yahi karta hai.
5. **Code zor se samjhao**, line by line, dost ya rubber duck ko. Sach mein.

Aam mujrim: \`===\` ki jagah \`=\`, bhoola \`return\`, number ki jagah text, loop mein ek kadam zyada, badli hui list, khoya \`this\`, missing \`await\`.` },
    { exercise: { task: { en: `**Find the mistake.** \`totalWithTax\`: gives the total of all prices plus 18 % tax.

- \`totalWithTax([100, 200])\` → \`354\`
- \`totalWithTax([50])\` → \`59\``, hi: `**Galti dhoondho.** \`totalWithTax\`: saari prices ka total plus 18 % tax.

- \`totalWithTax([100, 200])\` → \`354\`
- \`totalWithTax([50])\` → \`59\`` }, starter: `function totalWithTax(prices) {
  let sum = 0;
  for (const p of prices) sum += p;
  return sum + prices * 0.18;
}`, solution: `function totalWithTax(prices) {
  let sum = 0;
  for (const p of prices) sum += p;
  return sum + sum * 0.18;
}`, test: 'return jsx({"f":"totalWithTax","args":["[100, 200]","[50]"]},["354","59"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`oldestPerson\`: gives the name of the oldest one.

- \`oldestPerson([{ n: 'A', age: 5 }, { n: 'B', age: 9 }])\` → \`"B"\`
- \`oldestPerson([{ n: 'X', age: 1 }])\` → \`"X"\``, hi: `**Galti dhoondho.** \`oldestPerson\`: sabse bade ka naam.

- \`oldestPerson([{ n: 'A', age: 5 }, { n: 'B', age: 9 }])\` → \`"B"\`
- \`oldestPerson([{ n: 'X', age: 1 }])\` → \`"X"\`` }, starter: `function oldestPerson(people) {
  let best = people[0];
  for (const p of people) {
    if (p.age > best) best = p;
  }
  return best.n;
}`, solution: `function oldestPerson(people) {
  let best = people[0];
  for (const p of people) {
    if (p.age > best.age) best = p;
  }
  return best.n;
}`, test: `return jsx({"f":"oldestPerson","args":["[{ n: 'A', age: 5 }, { n: 'B', age: 9 }]","[{ n: 'X', age: 1 }]"]},["\\"B\\"","\\"X\\""]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`removeNegatives\`: gives the list without negative numbers.

- \`removeNegatives([1, -2, -3, 4])\` → \`[1, 4]\`
- \`removeNegatives([-1])\` → \`[]\``, hi: `**Galti dhoondho.** \`removeNegatives\`: bina negative numbers ki list.

- \`removeNegatives([1, -2, -3, 4])\` → \`[1, 4]\`
- \`removeNegatives([-1])\` → \`[]\`` }, starter: `function removeNegatives(list) {
  const result = [];
  for (const n of list) {
    if (n >= 0) return result.push(n);
  }
  return result;
}`, solution: `function removeNegatives(list) {
  const result = [];
  for (const n of list) {
    if (n >= 0) result.push(n);
  }
  return result;
}`, test: 'return jsx({"f":"removeNegatives","args":["[1, -2, -3, 4]","[-1]"]},["[1, 4]","[]"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`averageMarks\`: gives the average of the values in the object.

- \`averageMarks({ a: 10, b: 20 })\` → \`15\`
- \`averageMarks({ x: 5 })\` → \`5\``, hi: `**Galti dhoondho.** \`averageMarks\`: object ki values ka average.

- \`averageMarks({ a: 10, b: 20 })\` → \`15\`
- \`averageMarks({ x: 5 })\` → \`5\`` }, starter: `function averageMarks(marks) {
  const values = Object.keys(marks);
  return values.reduce((s, v) => s + v, 0) / values.length;
}`, solution: `function averageMarks(marks) {
  const values = Object.values(marks);
  return values.reduce((s, v) => s + v, 0) / values.length;
}`, test: 'return jsx({"f":"averageMarks","args":["{ a: 10, b: 20 }","{ x: 5 }"]},["15","5"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`lastNames\`: gives the last names in alphabetical order.

- \`lastNames(['Asha Rao', 'Om Das'])\` → \`["Das", "Rao"]\`
- \`lastNames(['X Y'])\` → \`["Y"]\``, hi: `**Galti dhoondho.** \`lastNames\`: last names alphabet order mein.

- \`lastNames(['Asha Rao', 'Om Das'])\` → \`["Das", "Rao"]\`
- \`lastNames(['X Y'])\` → \`["Y"]\`` }, starter: `function lastNames(names) {
  return names.map((n) => n.split(' ')[2]).sort();
}`, solution: `function lastNames(names) {
  return names.map((n) => n.split(' ')[1]).sort();
}`, test: `return jsx({"f":"lastNames","args":["['Asha Rao', 'Om Das']","['X Y']"]},["[\\"Das\\", \\"Rao\\"]","[\\"Y\\"]"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`wordsWith\`: counts words with at least \`n\` letters.

- \`wordsWith('a bb ccc', 2)\` → \`2\`
- \`wordsWith('', 1)\` → \`0\``, hi: `**Galti dhoondho.** \`wordsWith\`: kam se kam \`n\` letters wale words gine.

- \`wordsWith('a bb ccc', 2)\` → \`2\`
- \`wordsWith('', 1)\` → \`0\`` }, starter: `function wordsWith(text, n) {
  return text.split(' ').filter((w) => w.length > n).length;
}`, solution: `function wordsWith(text, n) {
  return text.split(' ').filter((w) => w.length >= n).length;
}`, test: `return jsx({"f":"wordsWith","args":["'a bb ccc', 2","'', 1"]},["2","0"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`nextId\`: gives the biggest id plus 1, for an empty list 1.

- \`nextId([{ id: 4 }, { id: 9 }, { id: 2 }])\` → \`10\`
- \`nextId([])\` → \`1\``, hi: `**Galti dhoondho.** \`nextId\`: sabse badi id plus 1, khaali list par 1.

- \`nextId([{ id: 4 }, { id: 9 }, { id: 2 }])\` → \`10\`
- \`nextId([])\` → \`1\`` }, starter: `function nextId(list) {
  return Math.max(list.map((x) => x.id)) + 1;
}`, solution: `function nextId(list) {
  return Math.max(0, ...list.map((x) => x.id)) + 1;
}`, test: 'return jsx({"f":"nextId","args":["[{ id: 4 }, { id: 9 }, { id: 2 }]","[]"]},["10","1"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`copyAndAdd\`: gives a new list with x at the end, the old one must stay.

- \`copyAndAdd([1], 2)\` → \`[1, 2]\`
- \`copyAndAdd([], 'a')\` → \`["a"]\``, hi: `**Galti dhoondho.** \`copyAndAdd\`: ant mein x wali nayi list, purani waisi rahe.

- \`copyAndAdd([1], 2)\` → \`[1, 2]\`
- \`copyAndAdd([], 'a')\` → \`["a"]\`` }, starter: `function copyAndAdd(list, x) {
  const copy = list;
  copy.push(x);
  return copy;
}`, solution: `function copyAndAdd(list, x) {
  const copy = [...list];
  copy.push(x);
  return copy;
}`, test: `return jsx({"f":"copyAndAdd","args":["[1], 2","[], 'a'"],"do":[["x","(() => { const a = [1]; copyAndAdd(a, 2); return a; })()","The old list was changed","Purani list badal gayi"]]},["[1, 2]","[\\"a\\"]","[1]"]);` } },
    { quiz: [{ q: { en: 'What does `console.log({ total })` print better than `console.log(total)`?', hi: '`console.log({ total })` `console.log(total)` se behtar kyun?' }, options: [{ en: 'The name together with the value', hi: 'Value ke saath naam' }, { en: 'It is faster', hi: 'Tez hai' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 0, why: { en: 'With ten outputs you still know what is what.', hi: 'Das outputs mein bhi pata rehta hai kya kya hai.' } }] },
  ],
};
