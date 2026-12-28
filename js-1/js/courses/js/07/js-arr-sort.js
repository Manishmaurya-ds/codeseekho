export default {
  id: 'js-arr-sort',
  title: { en: 'sort: numbers, texts, objects', hi: 'sort: numbers, texts, objects' },
  blocks: [
    { en: `\`sort()\` without a function compares everything as **text**: \`[10, 9, 1].sort()\` gives \`[1, 10, 9]\`. For numbers you need a **comparison function**: \`(a, b) => a - b\`.

It gets two elements and answers with a number:

- negative: a comes first
- positive: b comes first
- 0: both are equal, their order stays

Biggest first: \`b - a\`. Texts: \`a.localeCompare(b)\`. Two rules: \`a.age - b.age || a.name.localeCompare(b.name)\`, because 0 counts as no, and then the second rule decides.

\`sort\` and \`reverse\` **change the list**. Take \`toSorted\` or \`[...list].sort(…)\` if you still need the old order.`, hi: `Bina function \`sort()\` sab ko **text** ki tarah compare karta hai: \`[10, 9, 1].sort()\` \`[1, 10, 9]\` deta hai. Numbers ke liye **compare function** chahiye: \`(a, b) => a - b\`.

Use do elements milte hain, jawab number:

- negative: a pehle
- positive: b pehle
- 0: dono barabar, order wahi

Sabse bada pehle: \`b - a\`. Texts: \`a.localeCompare(b)\`. Do rules: \`a.age - b.age || a.name.localeCompare(b.name)\`, kyunki 0 "na" ginta hai, tab doosra rule decide karta hai.

\`sort\` aur \`reverse\` **list badalte hain**. Purana order chahiye toh \`toSorted\` ya \`[...list].sort(…)\`.` },
    { title: { en: 'Four orders', hi: 'Chaar order' }, code: `console.log([10, 9, 1].sort());
console.log([10, 9, 1].sort((a, b) => a - b));

const team = [{ n: 'Dev', p: 7 }, { n: 'Asha', p: 9 }, { n: 'Bela', p: 7 }];
console.log(team.toSorted((a, b) => b.p - a.p || a.n.localeCompare(b.n)).map((x) => x.n));

const order = ['low', 'mid', 'high'];
console.log(['high', 'low', 'mid'].sort((a, b) => order.indexOf(a) - order.indexOf(b)));` },
    { exercise: { task: { en: `Write the function \`sortUp\`. Numbers from small to big; the old list stays.

- \`sortUp([10, 9, 1, 100])\` → \`[1, 9, 10, 100]\`
- \`sortUp([])\` → \`[]\``, hi: `Function \`sortUp\` likho. Numbers chhote se bade; purani list waisi.

- \`sortUp([10, 9, 1, 100])\` → \`[1, 9, 10, 100]\`
- \`sortUp([])\` → \`[]\`` }, starter: `function sortUp(list) {
  
}`, solution: `function sortUp(list) {
  return list.toSorted((a, b) => a - b);
}`, test: 'return jsx({"f":"sortUp","args":["[10, 9, 1, 100]","[]","[-1, -5]"]},["[1, 9, 10, 100]","[]","[-5, -1]"]);' } },
    { exercise: { task: { en: `Write the function \`sortDown\`. Numbers from big to small.

- \`sortDown([1, 10, 9])\` → \`[10, 9, 1]\`
- \`sortDown([2, 2, 1])\` → \`[2, 2, 1]\``, hi: `Function \`sortDown\` likho. Numbers bade se chhote.

- \`sortDown([1, 10, 9])\` → \`[10, 9, 1]\`
- \`sortDown([2, 2, 1])\` → \`[2, 2, 1]\`` }, starter: `function sortDown(list) {
  
}`, solution: `function sortDown(list) {
  return list.toSorted((a, b) => b - a);
}`, test: 'return jsx({"f":"sortDown","args":["[1, 10, 9]","[2, 2, 1]"]},["[10, 9, 1]","[2, 2, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`topThree\`. The three biggest numbers, biggest first.

- \`topThree([4, 8, 1, 9, 5])\` → \`[9, 8, 5]\`
- \`topThree([1, 2])\` → \`[2, 1]\``, hi: `Function \`topThree\` likho. Teen sabse bade numbers, bada pehle.

- \`topThree([4, 8, 1, 9, 5])\` → \`[9, 8, 5]\`
- \`topThree([1, 2])\` → \`[2, 1]\`` }, starter: `function topThree(list) {
  
}`, solution: `function topThree(list) {
  return list.toSorted((a, b) => b - a).slice(0, 3);
}`, test: 'return jsx({"f":"topThree","args":["[4, 8, 1, 9, 5]","[1, 2]"]},["[9, 8, 5]","[2, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`sortByPrice\`. Products \`{ name, price }\`, cheapest first; equal price: by name.

- \`sortByPrice([{ name: 'Cup', price: 90 }, { name: 'Bag', price: 90 }, { name: 'Pen', price: 10 }])\` → \`[{ name: "Pen", price: 10 }, { name: "Bag", price: 90 }, { name: "Cup", price: 90 }]\`
- \`sortByPrice([])\` → \`[]\``, hi: `Function \`sortByPrice\` likho. Products \`{ name, price }\`, sasta pehle; price barabar: naam se.

- \`sortByPrice([{ name: 'Cup', price: 90 }, { name: 'Bag', price: 90 }, { name: 'Pen', price: 10 }])\` → \`[{ name: "Pen", price: 10 }, { name: "Bag", price: 90 }, { name: "Cup", price: 90 }]\`
- \`sortByPrice([])\` → \`[]\`` }, starter: `function sortByPrice(list) {
  
}`, solution: `function sortByPrice(list) {
  return list.toSorted(
    (a, b) => a.price - b.price || a.name.localeCompare(b.name),
  );
}`, test: `return jsx({"f":"sortByPrice","args":["[{ name: 'Cup', price: 90 }, { name: 'Bag', price: 90 }, { name: 'Pen', price: 10 }]","[]"]},["[{ name: \\"Pen\\", price: 10 }, { name: \\"Bag\\", price: 90 }, { name: \\"Cup\\", price: 90 }]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sortByDate\`. Appointments \`{ title, date }\` with dates like \`'2026-01-15'\`, the earliest first. (These texts can simply be compared.)

- \`sortByDate([{ title: 'B', date: '2026-03-01' }, { title: 'A', date: '2026-01-15' }])\` → \`[{ title: "A", date: "2026-01-15" }, { title: "B", date: "2026-03-01" }]\`
- \`sortByDate([])\` → \`[]\``, hi: `Function \`sortByDate\` likho. Appointments \`{ title, date }\`, date \`'2026-01-15'\` jaisi, sabse pehli pehle. (Ye texts seedhe compare ho sakte hain.)

- \`sortByDate([{ title: 'B', date: '2026-03-01' }, { title: 'A', date: '2026-01-15' }])\` → \`[{ title: "A", date: "2026-01-15" }, { title: "B", date: "2026-03-01" }]\`
- \`sortByDate([])\` → \`[]\`` }, starter: `function sortByDate(list) {
  
}`, solution: `function sortByDate(list) {
  return list.toSorted((a, b) =>
    a.date < b.date ? -1 : a.date > b.date ? 1 : 0,
  );
}`, test: `return jsx({"f":"sortByDate","args":["[{ title: 'B', date: '2026-03-01' }, { title: 'A', date: '2026-01-15' }]","[]"]},[["[{ title: \\"A\\", date: \\"2026-01-15\\" }, { title: \\"B\\", date: \\"2026-03-01\\" }]","[{ date: \\"2026-01-15\\", title: \\"A\\" }, { date: \\"2026-03-01\\", title: \\"B\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`evenFirst\`. Even numbers first, then odd ones, both groups from small to big.

- \`evenFirst([5, 2, 9, 4, 1])\` → \`[2, 4, 1, 5, 9]\`
- \`evenFirst([1, 3])\` → \`[1, 3]\``, hi: `Function \`evenFirst\` likho. Pehle even, phir odd, dono group chhote se bade.

- \`evenFirst([5, 2, 9, 4, 1])\` → \`[2, 4, 1, 5, 9]\`
- \`evenFirst([1, 3])\` → \`[1, 3]\`` }, starter: `function evenFirst(list) {
  
}`, solution: `function evenFirst(list) {
  return list.toSorted((a, b) => (a % 2) - (b % 2) || a - b);
}`, test: 'return jsx({"f":"evenFirst","args":["[5, 2, 9, 4, 1]","[1, 3]"]},["[2, 4, 1, 5, 9]","[1, 3]"]);' } },
    { exercise: { task: { en: `Write the function \`ranking\`. Points come as an object \`{ Asha: 9, Dev: 7 }\`. The names, best first.

- \`ranking({ Dev: 7, Asha: 9, Mia: 8 })\` → \`["Asha", "Mia", "Dev"]\`
- \`ranking({})\` → \`[]\``, hi: `Function \`ranking\` likho. Points object \`{ Asha: 9, Dev: 7 }\`. Naam, best pehle.

- \`ranking({ Dev: 7, Asha: 9, Mia: 8 })\` → \`["Asha", "Mia", "Dev"]\`
- \`ranking({})\` → \`[]\`` }, starter: `function ranking(points) {
  
}`, solution: `function ranking(points) {
  return Object.entries(points)
    .sort((a, b) => b[1] - a[1])
    .map(([name]) => name);
}`, test: 'return jsx({"f":"ranking","args":["{ Dev: 7, Asha: 9, Mia: 8 }","{}"]},["[\\"Asha\\", \\"Mia\\", \\"Dev\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`sortBySize\`. Clothing sizes in the right order: S, M, L, XL.

- \`sortBySize(['L', 'S', 'XL', 'M', 'S'])\` → \`["S", "S", "M", "L", "XL"]\`
- \`sortBySize(['M'])\` → \`["M"]\``, hi: `Function \`sortBySize\` likho. Kapdon ke size sahi order mein: S, M, L, XL.

- \`sortBySize(['L', 'S', 'XL', 'M', 'S'])\` → \`["S", "S", "M", "L", "XL"]\`
- \`sortBySize(['M'])\` → \`["M"]\`` }, starter: `function sortBySize(sizes) {
  
}`, solution: `function sortBySize(sizes) {
  const order = ['S', 'M', 'L', 'XL'];
  return sizes.toSorted((a, b) => order.indexOf(a) - order.indexOf(b));
}`, test: `return jsx({"f":"sortBySize","args":["['L', 'S', 'XL', 'M', 'S']","['M']"]},["[\\"S\\", \\"S\\", \\"M\\", \\"L\\", \\"XL\\"]","[\\"M\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`reversedList\`. The list in the opposite order, without changing it.

- \`reversedList([1, 2, 3])\` → \`[3, 2, 1]\`
- \`reversedList([])\` → \`[]\``, hi: `Function \`reversedList\` likho. Ulte order mein list, bina use badle.

- \`reversedList([1, 2, 3])\` → \`[3, 2, 1]\`
- \`reversedList([])\` → \`[]\`` }, starter: `function reversedList(list) {
  
}`, solution: `function reversedList(list) {
  return list.toReversed();
}`, test: 'return jsx({"f":"reversedList","args":["[1, 2, 3]","[]"]},["[3, 2, 1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`isSorted\`. Is the list sorted from small to big? Without sorting.

- \`isSorted([1, 2, 2, 9])\` → \`true\`
- \`isSorted([2, 1])\` → \`false\``, hi: `Function \`isSorted\` likho. Kya list chhote se bade sorted hai? Bina sort kiye.

- \`isSorted([1, 2, 2, 9])\` → \`true\`
- \`isSorted([2, 1])\` → \`false\`` }, starter: `function isSorted(list) {
  
}`, solution: `function isSorted(list) {
  return list.every((n, i) => i === 0 || list[i - 1] <= n);
}`, test: 'return jsx({"f":"isSorted","args":["[1, 2, 2, 9]","[2, 1]","[]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`sortNumbersFix\`: sorts numbers.

- \`sortNumbersFix([100, 20, 3])\` → \`[3, 20, 100]\`
- \`sortNumbersFix([1, 2])\` → \`[1, 2]\``, hi: `**Galti dhoondho.** \`sortNumbersFix\`: numbers sort kare.

- \`sortNumbersFix([100, 20, 3])\` → \`[3, 20, 100]\`
- \`sortNumbersFix([1, 2])\` → \`[1, 2]\`` }, starter: `function sortNumbersFix(list) {
  return [...list].sort();
}`, solution: `function sortNumbersFix(list) {
  return [...list].sort((a, b) => a - b);
}`, test: 'return jsx({"f":"sortNumbersFix","args":["[100, 20, 3]","[1, 2]"]},["[3, 20, 100]","[1, 2]"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`sortNamesFix\`: sorts names by the alphabet.

- \`sortNamesFix(['Tara', 'Asha'])\` → \`["Asha", "Tara"]\`
- \`sortNamesFix(['b', 'c', 'a'])\` → \`["a", "b", "c"]\``, hi: `**Galti dhoondho.** \`sortNamesFix\`: naam alphabet se sort kare.

- \`sortNamesFix(['Tara', 'Asha'])\` → \`["Asha", "Tara"]\`
- \`sortNamesFix(['b', 'c', 'a'])\` → \`["a", "b", "c"]\`` }, starter: `function sortNamesFix(list) {
  return [...list].sort((a, b) => a - b);
}`, solution: `function sortNamesFix(list) {
  return [...list].sort((a, b) => a.localeCompare(b));
}`, test: `return jsx({"f":"sortNamesFix","args":["['Tara', 'Asha']","['b', 'c', 'a']"]},["[\\"Asha\\", \\"Tara\\"]","[\\"a\\", \\"b\\", \\"c\\"]"]);` } },
    { quiz: [{ q: { en: 'What does `[3, 20, 100].sort()` give?', hi: '`[3, 20, 100].sort()` kya deta hai?' }, options: ['`[3, 20, 100]`', '`[100, 20, 3]`', '`[20, 100, 3]`'], answer: 1, why: { en: `As text: '100' < '20' < '3'.`, hi: `Text ki tarah: '100' < '20' < '3'.` } }] },
  ],
};
