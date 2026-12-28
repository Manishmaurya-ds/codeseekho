export default {
  id: 'js-arr-map',
  title: { en: 'map: turn every element into something else', hi: 'map: har element ko kuch aur banao' },
  blocks: [
    { en: `\`list.map(fn)\` calls your function for each element and collects what it gives back in a **new list of the same length**. It is the most used method of all: prices with tax, names from objects, HTML rows from data.

Your function gets three values: the element, its position, and the whole list. Mostly you need only the first.

If you don't need the result, use \`forEach\` or \`for … of\` instead. \`map\` without using its result is a sign of a misunderstanding.`, hi: `\`list.map(fn)\` har element ke liye tumhara function bulata hai aur jo wapas aaye use **same length ki nayi list** mein rakhta hai. Sabse zyada use hone wala method: tax ke saath price, objects se naam, data se HTML rows.

Function ko teen values milti hain: element, position, poori list. Zyadatar sirf pehli chahiye.

Result nahi chahiye toh \`forEach\` ya \`for … of\` lo. Result use kiye bina \`map\` galat-fehmi ki nishani hai.` },
    { title: { en: 'From data to something new', hi: 'Data se kuch naya' }, code: `const prices = [100, 250, 40];
console.log(prices.map((p) => p * 1.18));
console.log(prices.map((p, i) => \`\${i + 1}. \${p} rupees\`));

const people = [{ name: 'Asha', age: 31 }, { name: 'Dev', age: 25 }];
console.log(people.map((p) => p.name));
console.log(people.map((p) => ({ ...p, adult: p.age >= 18 })));
console.log(['1', '2', '3'].map(Number));

prices.forEach((p) => console.log(p));` },
    { how: { en: 'In the fourth line the round brackets around `{ … }` are needed, so that the braces are taken for an object.', hi: 'Chauthi line mein `{ … }` ke aas-paas round brackets chahiye, taaki braces object samjhe jaayein.' } },
    { exercise: { task: { en: `Write the function \`squares\`. The square of each number.

- \`squares([1, 2, 3])\` → \`[1, 4, 9]\`
- \`squares([])\` → \`[]\``, hi: `Function \`squares\` likho. Har number ka square.

- \`squares([1, 2, 3])\` → \`[1, 4, 9]\`
- \`squares([])\` → \`[]\`` }, starter: `function squares(list) {
  
}`, solution: `function squares(list) {
  return list.map((n) => n * n);
}`, test: 'return jsx({"f":"squares","args":["[1, 2, 3]","[]","[-4]"],"src":[["/\\\\.map\\\\(/","Use map","map use karo"]]},["[1, 4, 9]","[]","[16]"]);' } },
    { exercise: { task: { en: `Write the function \`lengths\`. The length of each word.

- \`lengths(['tea', 'coffee'])\` → \`[3, 6]\`
- \`lengths([''])\` → \`[0]\``, hi: `Function \`lengths\` likho. Har word ki length.

- \`lengths(['tea', 'coffee'])\` → \`[3, 6]\`
- \`lengths([''])\` → \`[0]\`` }, starter: `function lengths(words) {
  
}`, solution: `function lengths(words) {
  return words.map((w) => w.length);
}`, test: `return jsx({"f":"lengths","args":["['tea', 'coffee']","['']","[]"]},["[3, 6]","[0]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`numbered\`. \`['a', 'b']\` becomes \`['1. a', '2. b']\`.

- \`numbered(['a', 'b'])\` → \`["1. a", "2. b"]\`
- \`numbered([])\` → \`[]\``, hi: `Function \`numbered\` likho. \`['a', 'b']\` se \`['1. a', '2. b']\`.

- \`numbered(['a', 'b'])\` → \`["1. a", "2. b"]\`
- \`numbered([])\` → \`[]\`` }, starter: `function numbered(list) {
  
}`, solution: `function numbered(list) {
  return list.map((x, i) => \`\${i + 1}. \${x}\`);
}`, test: `return jsx({"f":"numbered","args":["['a', 'b']","[]","['x']"]},["[\\"1. a\\", \\"2. b\\"]","[]","[\\"1. x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`namesOf\`. The names of a list of people.

- \`namesOf([{ name: 'Asha' }, { name: 'Dev' }])\` → \`["Asha", "Dev"]\`
- \`namesOf([])\` → \`[]\``, hi: `Function \`namesOf\` likho. Logon ki list ke naam.

- \`namesOf([{ name: 'Asha' }, { name: 'Dev' }])\` → \`["Asha", "Dev"]\`
- \`namesOf([])\` → \`[]\`` }, starter: `function namesOf(people) {
  
}`, solution: `function namesOf(people) {
  return people.map((p) => p.name);
}`, test: `return jsx({"f":"namesOf","args":["[{ name: 'Asha' }, { name: 'Dev' }]","[]"]},["[\\"Asha\\", \\"Dev\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`withTotal\`. Each order \`{ price, count }\` gets a property \`total\`; the old objects stay as they are.

- \`withTotal([{ price: 10, count: 3 }])\` → \`[{ price: 10, count: 3, total: 30 }]\`
- \`withTotal([{ price: 5, count: 0 }, { price: 1, count: 1 }])\` → \`[{ price: 5, count: 0, total: 0 }, { price: 1, count: 1, total: 1 }]\``, hi: `Function \`withTotal\` likho. Har order \`{ price, count }\` ko \`total\` property mile; purane objects waise.

- \`withTotal([{ price: 10, count: 3 }])\` → \`[{ price: 10, count: 3, total: 30 }]\`
- \`withTotal([{ price: 5, count: 0 }, { price: 1, count: 1 }])\` → \`[{ price: 5, count: 0, total: 0 }, { price: 1, count: 1, total: 1 }]\`` }, starter: `function withTotal(orders) {
  
}`, solution: `function withTotal(orders) {
  return orders.map((o) => ({ ...o, total: o.price * o.count }));
}`, test: 'return jsx({"f":"withTotal","args":["[{ price: 10, count: 3 }]","[{ price: 5, count: 0 }, { price: 1, count: 1 }]"]},[["[{ price: 10, count: 3, total: 30 }]","[{ count: 3, price: 10, total: 30 }]"],["[{ price: 5, count: 0, total: 0 }, { price: 1, count: 1, total: 1 }]","[{ count: 0, price: 5, total: 0 }, { count: 1, price: 1, total: 1 }]"]]);' } },
    { exercise: { task: { en: `Write the function \`htmlList\`. \`['Tea', 'Milk']\` becomes the text \`'<li>Tea</li><li>Milk</li>'\`.

- \`htmlList(['Tea', 'Milk'])\` → \`"<li>Tea</li><li>Milk</li>"\`
- \`htmlList([])\` → \`""\``, hi: `Function \`htmlList\` likho. \`['Tea', 'Milk']\` se text \`'<li>Tea</li><li>Milk</li>'\`.

- \`htmlList(['Tea', 'Milk'])\` → \`"<li>Tea</li><li>Milk</li>"\`
- \`htmlList([])\` → \`""\`` }, starter: `function htmlList(items) {
  
}`, solution: `function htmlList(items) {
  return items.map((x) => \`<li>\${x}</li>\`).join('');
}`, test: `return jsx({"f":"htmlList","args":["['Tea', 'Milk']","[]"]},["\\"<li>Tea</li><li>Milk</li>\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`differences\`. The difference of each element to the one before it; the first element has none, so the result is one shorter.

- \`differences([3, 5, 10])\` → \`[2, 5]\`
- \`differences([1])\` → \`[]\``, hi: `Function \`differences\` likho. Har element ka pichhle se antar; pehle ka nahi, isliye result ek chhota.

- \`differences([3, 5, 10])\` → \`[2, 5]\`
- \`differences([1])\` → \`[]\`` }, starter: `function differences(list) {
  
}`, solution: `function differences(list) {
  return list.slice(1).map((n, i) => n - list[i]);
}`, test: 'return jsx({"f":"differences","args":["[3, 5, 10]","[1]","[9, 4]"]},["[2, 5]","[]","[-5]"]);' } },
    { exercise: { task: { en: `Write the function \`column\`. From a table (list of rows) one column.

- \`column([[1, 2], [3, 4], [5, 6]], 1)\` → \`[2, 4, 6]\`
- \`column([['a']], 0)\` → \`["a"]\``, hi: `Function \`column\` likho. Table (rows ki list) se ek column.

- \`column([[1, 2], [3, 4], [5, 6]], 1)\` → \`[2, 4, 6]\`
- \`column([['a']], 0)\` → \`["a"]\`` }, starter: `function column(table, c) {
  
}`, solution: `function column(table, c) {
  return table.map((row) => row[c]);
}`, test: `return jsx({"f":"column","args":["[[1, 2], [3, 4], [5, 6]], 1","[['a']], 0"]},["[2, 4, 6]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`raisedPrices\`. Every price up by \`percent\`, rounded to whole rupees.

- \`raisedPrices([100, 55], 10)\` → \`[110, 61]\`
- \`raisedPrices([], 5)\` → \`[]\``, hi: `Function \`raisedPrices\` likho. Har price \`percent\` zyada, poore rupaye tak round.

- \`raisedPrices([100, 55], 10)\` → \`[110, 61]\`
- \`raisedPrices([], 5)\` → \`[]\`` }, starter: `function raisedPrices(prices, percent) {
  
}`, solution: `function raisedPrices(prices, percent) {
  return prices.map((p) => Math.round(p * (1 + percent / 100)));
}`, test: 'return jsx({"f":"raisedPrices","args":["[100, 55], 10","[], 5","[200], 0"]},["[110, 61]","[]","[200]"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`doubled\`: gives a list with doubled numbers.

- \`doubled([1, 2])\` → \`[2, 4]\`
- \`doubled([5])\` → \`[10]\``, hi: `**Galti dhoondho.** \`doubled\`: dugne numbers ki list.

- \`doubled([1, 2])\` → \`[2, 4]\`
- \`doubled([5])\` → \`[10]\`` }, starter: `function doubled(list) {
  return list.map((n) => {
    n * 2;
  });
}`, solution: `function doubled(list) {
  return list.map((n) => {
    return n * 2;
  });
}`, test: 'return jsx({"f":"doubled","args":["[1, 2]","[5]"]},["[2, 4]","[10]"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`toObjects\`: turns names into objects \`{ name }\`.

- \`toObjects(['Asha', 'Dev'])\` → \`[{ name: "Asha" }, { name: "Dev" }]\`
- \`toObjects([])\` → \`[]\``, hi: `**Galti dhoondho.** \`toObjects\`: naamon ko \`{ name }\` objects banaye.

- \`toObjects(['Asha', 'Dev'])\` → \`[{ name: "Asha" }, { name: "Dev" }]\`
- \`toObjects([])\` → \`[]\`` }, starter: `function toObjects(names) {
  return names.map((name) => {
    name;
  });
}`, solution: `function toObjects(names) {
  return names.map((name) => ({ name }));
}`, test: `return jsx({"f":"toObjects","args":["['Asha', 'Dev']","[]"]},["[{ name: \\"Asha\\" }, { name: \\"Dev\\" }]","[]"]);` } },
    { quiz: [{ q: { en: 'How long is the result of `[5, 6, 7].map(x => undefined)`?', hi: '`[5, 6, 7].map(x => undefined)` ka result kitna lamba?' }, options: ['0', '3', '1'], answer: 1, why: { en: 'map always gives a list of the same length. To leave something out you need filter.', hi: 'map hamesha same length ki list. Kuch chhodna ho toh filter.' } }] },
    { en: `A trap from many interviews: \`['1', '2', '3'].map(parseInt)\` gives \`[1, NaN, NaN]\`. \`map\` hands over the element **and the position**, and parseInt takes the position for the number system. Write \`map((t) => parseInt(t, 10))\` or \`map(Number)\`.`, hi: `Kai interviews ka jaal: \`['1', '2', '3'].map(parseInt)\` \`[1, NaN, NaN]\` deta hai. \`map\` element **aur position** deta hai, parseInt position ko number system samajhta hai. \`map((t) => parseInt(t, 10))\` ya \`map(Number)\` likho.` },
  ],
};
