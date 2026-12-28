export default {
  id: 'js-arr-chain',
  title: { en: 'Chains: small steps one after the other', hi: 'Chains: chhote kadam ek ke baad ek' },
  blocks: [
    { en: `Since \`filter\`, \`map\` and \`toSorted\` give new lists, you can hang them one behind the other. Read it like a sentence: "take the paid orders, of these the amounts, and add them".

- one step per line, the dot at the beginning
- filter **before** map, so that less has to be done
- For a million elements a single loop is faster. For normal lists the readable way is the best.`, hi: `\`filter\`, \`map\`, \`toSorted\` nayi lists dete hain, isliye ek ke peeche ek laga sakte ho. Vaakya ki tarah padho: "paid orders lo, unke amounts, aur jodo".

- har line ek kadam, dot shuru mein
- \`map\` se **pehle** filter, taaki kaam kam ho
- Das lakh elements par ek loop tez hai. Normal lists ke liye padhne layak tareeka sabse achha.` },
    { title: { en: 'A report in one sentence', hi: 'Ek vaakya mein report' }, code: `const orders = [
  { id: 1, city: 'Pune', amount: 500, paid: true },
  { id: 2, city: 'Goa', amount: 900, paid: false },
  { id: 3, city: 'Pune', amount: 200, paid: true },
  { id: 4, city: 'Agra', amount: 700, paid: true },
];

const income = orders
  .filter((o) => o.paid)
  .map((o) => o.amount)
  .reduce((sum, n) => sum + n, 0);
console.log(income);

const cities = [...new Set(orders.filter((o) => o.amount >= 500).map((o) => o.city))].toSorted();
console.log(cities.join(', '));` },
    { exercise: { task: { en: `Write the function \`paidNames\`. The names of all who have paid, in alphabetical order. (\`{ name, paid }\`)

- \`paidNames([{ name: 'Tara', paid: true }, { name: 'Dev', paid: false }, { name: 'Asha', paid: true }])\` → \`["Asha", "Tara"]\`
- \`paidNames([])\` → \`[]\``, hi: `Function \`paidNames\` likho. Jinhone pay kiya unke naam, alphabet order. (\`{ name, paid }\`)

- \`paidNames([{ name: 'Tara', paid: true }, { name: 'Dev', paid: false }, { name: 'Asha', paid: true }])\` → \`["Asha", "Tara"]\`
- \`paidNames([])\` → \`[]\`` }, starter: `function paidNames(list) {
  
}`, solution: `function paidNames(list) {
  return list
    .filter((p) => p.paid)
    .map((p) => p.name)
    .sort();
}`, test: `return jsx({"f":"paidNames","args":["[{ name: 'Tara', paid: true }, { name: 'Dev', paid: false }, { name: 'Asha', paid: true }]","[]"]},["[\\"Asha\\", \\"Tara\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`topCustomers\`. Orders \`{ name, amount }\`: the names of the three with the highest amounts, joined with \`', '\`.

- \`topCustomers([{ name: 'A', amount: 5 }, { name: 'B', amount: 9 }, { name: 'C', amount: 7 }, { name: 'D', amount: 8 }])\` → \`"B, D, C"\`
- \`topCustomers([{ name: 'X', amount: 1 }])\` → \`"X"\``, hi: `Function \`topCustomers\` likho. Orders \`{ name, amount }\`: sabse zyada amount wale teen naam, \`', '\` se jude.

- \`topCustomers([{ name: 'A', amount: 5 }, { name: 'B', amount: 9 }, { name: 'C', amount: 7 }, { name: 'D', amount: 8 }])\` → \`"B, D, C"\`
- \`topCustomers([{ name: 'X', amount: 1 }])\` → \`"X"\`` }, starter: `function topCustomers(orders) {
  
}`, solution: `function topCustomers(orders) {
  return orders
    .toSorted((a, b) => b.amount - a.amount)
    .slice(0, 3)
    .map((o) => o.name)
    .join(', ');
}`, test: `return jsx({"f":"topCustomers","args":["[{ name: 'A', amount: 5 }, { name: 'B', amount: 9 }, { name: 'C', amount: 7 }, { name: 'D', amount: 8 }]","[{ name: 'X', amount: 1 }]"]},["\\"B, D, C\\"","\\"X\\""]);` } },
    { exercise: { task: { en: `Write the function \`averageOfPassed\`. The average of all marks from 33 on, rounded; 0 when nobody passed.

- \`averageOfPassed([20, 40, 80])\` → \`60\`
- \`averageOfPassed([10])\` → \`0\``, hi: `Function \`averageOfPassed\` likho. 33 se upar ke saare marks ka average, round; koi pass nahi toh 0.

- \`averageOfPassed([20, 40, 80])\` → \`60\`
- \`averageOfPassed([10])\` → \`0\`` }, starter: `function averageOfPassed(marks) {
  
}`, solution: `function averageOfPassed(marks) {
  const ok = marks.filter((m) => m >= 33);
  return ok.length ? Math.round(ok.reduce((a, b) => a + b) / ok.length) : 0;
}`, test: 'return jsx({"f":"averageOfPassed","args":["[20, 40, 80]","[10]","[33]"]},["60","0","33"]);' } },
    { exercise: { task: { en: `Write the function \`lengthOfWords\`. From a sentence an object with the length of each word longer than 3 letters.

- \`lengthOfWords('the quick brown fox jumps')\` → \`{ quick: 5, brown: 5, jumps: 5 }\`
- \`lengthOfWords('a b')\` → \`{}\``, hi: `Function \`lengthOfWords\` likho. Vaakya se 3 se zyada letters wale har word ki length ka object.

- \`lengthOfWords('the quick brown fox jumps')\` → \`{ quick: 5, brown: 5, jumps: 5 }\`
- \`lengthOfWords('a b')\` → \`{}\`` }, starter: `function lengthOfWords(text) {
  
}`, solution: `function lengthOfWords(text) {
  return Object.fromEntries(
    text
      .split(' ')
      .filter((w) => w.length > 3)
      .map((w) => [w, w.length]),
  );
}`, test: `return jsx({"f":"lengthOfWords","args":["'the quick brown fox jumps'","'a b'"]},[["{ quick: 5, brown: 5, jumps: 5 }","{ brown: 5, jumps: 5, quick: 5 }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`inviteText\`. Names become \`'Asha, Dev and Mia'\`; two \`'Asha and Dev'\`; one \`'Asha'\`; nobody \`''\`.

- \`inviteText(['Asha', 'Dev', 'Mia'])\` → \`"Asha, Dev and Mia"\`
- \`inviteText(['Asha', 'Dev'])\` → \`"Asha and Dev"\``, hi: `Function \`inviteText\` likho. Naam \`'Asha, Dev and Mia'\`; do \`'Asha and Dev'\`; ek \`'Asha'\`; koi nahi \`''\`.

- \`inviteText(['Asha', 'Dev', 'Mia'])\` → \`"Asha, Dev and Mia"\`
- \`inviteText(['Asha', 'Dev'])\` → \`"Asha and Dev"\`` }, starter: `function inviteText(names) {
  
}`, solution: `function inviteText(names) {
  return names.length < 2
    ? names.join('')
    : \`\${names.slice(0, -1).join(', ')} and \${names.at(-1)}\`;
}`, test: `return jsx({"f":"inviteText","args":["['Asha', 'Dev', 'Mia']","['Asha', 'Dev']","['Asha']","[]"]},["\\"Asha, Dev and Mia\\"","\\"Asha and Dev\\"","\\"Asha\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`cheapestPerShop\`. Offers \`{ shop, price }\`: for each shop the lowest price, as an object.

- \`cheapestPerShop([{ shop: 'A', price: 50 }, { shop: 'B', price: 20 }, { shop: 'A', price: 30 }])\` → \`{ A: 30, B: 20 }\`
- \`cheapestPerShop([])\` → \`{}\``, hi: `Function \`cheapestPerShop\` likho. Offers \`{ shop, price }\`: har shop ka sabse kam price, object mein.

- \`cheapestPerShop([{ shop: 'A', price: 50 }, { shop: 'B', price: 20 }, { shop: 'A', price: 30 }])\` → \`{ A: 30, B: 20 }\`
- \`cheapestPerShop([])\` → \`{}\`` }, starter: `function cheapestPerShop(offers) {
  
}`, solution: `function cheapestPerShop(offers) {
  return offers.reduce(
    (o, { shop, price }) => ({
      ...o,
      [shop]: Math.min(o[shop] ?? Infinity, price),
    }),
    {},
  );
}`, test: `return jsx({"f":"cheapestPerShop","args":["[{ shop: 'A', price: 50 }, { shop: 'B', price: 20 }, { shop: 'A', price: 30 }]","[]"]},["{ A: 30, B: 20 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`leaderboard\`. \`{ name, points }\` become lines \`'1. Mia (30)'\`, best first.

- \`leaderboard([{ name: 'Dev', points: 10 }, { name: 'Mia', points: 30 }])\` → \`["1. Mia (30)", "2. Dev (10)"]\`
- \`leaderboard([])\` → \`[]\``, hi: `Function \`leaderboard\` likho. \`{ name, points }\` se lines \`'1. Mia (30)'\`, best pehle.

- \`leaderboard([{ name: 'Dev', points: 10 }, { name: 'Mia', points: 30 }])\` → \`["1. Mia (30)", "2. Dev (10)"]\`
- \`leaderboard([])\` → \`[]\`` }, starter: `function leaderboard(players) {
  
}`, solution: `function leaderboard(players) {
  return players
    .toSorted((a, b) => b.points - a.points)
    .map((p, i) => \`\${i + 1}. \${p.name} (\${p.points})\`);
}`, test: `return jsx({"f":"leaderboard","args":["[{ name: 'Dev', points: 10 }, { name: 'Mia', points: 30 }]","[]"]},["[\\"1. Mia (30)\\", \\"2. Dev (10)\\"]","[]"]);` } },
  ],
};
