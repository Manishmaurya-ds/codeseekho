export default {
  id: 'js-point-numbers',
  title: { en: 'Numbers with a point: why 0.1 + 0.2 is not 0.3', hi: 'Point wale numbers: 0.1 + 0.2 0.3 kyun nahi' },
  blocks: [
    { en: `Run \`0.1 + 0.2\` and you get \`0.30000000000000004\`. This is no bug of JavaScript. Computers store numbers in the binary system, and there 0.1 has endlessly many digits, just like 1/3 in ours. Somewhere it is cut off, and a tiny error remains.

What professionals do:

1. **Money**: calculate in the smallest unit, as whole numbers. 19.99 rupees are 1999 paise. Whole numbers are exact (up to about 9 quadrillion).
2. **Showing**: round for people: \`price.toFixed(2)\` gives a text with two digits.
3. **Comparing**: never ask \`a === b\` with numbers after a point. Ask whether the difference is tiny: \`Math.abs(a - b) < 0.000001\`.`, hi: `\`0.1 + 0.2\` chalao, \`0.30000000000000004\` aata hai. Ye JavaScript ka bug nahi. Computer numbers binary mein rakhta hai, aur wahan 0.1 ke anant digits hain, jaise hamare yahan 1/3. Kahin kaat diya jaata hai, chhoti si galti reh jaati hai.

Professionals kya karte hain:

1. **Paisa**: sabse chhoti unit mein, poore numbers. 19.99 rupaye 1999 paise hain. Poore numbers bilkul sahi hote hain (lagbhag 9 quadrillion tak).
2. **Dikhana**: logon ke liye round karo: \`price.toFixed(2)\` do digit ka text deta hai.
3. **Compare**: point wale numbers mein kabhi \`a === b\` mat poocho. Poocho ki antar bahut chhota hai: \`Math.abs(a - b) < 0.000001\`.` },
    { title: { en: 'The famous sum', hi: 'Mashhoor jod' }, code: `console.log(0.1 + 0.2);
console.log((0.1 + 0.2).toFixed(2));
console.log(0.1 + 0.2 === 0.3);
console.log(Math.abs(0.1 + 0.2 - 0.3) < 0.000001);

const paise = 1999 + 501;
console.log(\`\${paise / 100} rupees\`);` },
    { how: { en: `\`toFixed(2)\` gives the **text** \`'0.30'\`. The comparison with \`===\` says \`false\`, the one with a small tolerance says \`true\`.`, hi: `\`toFixed(2)\` **text** \`'0.30'\` deta hai. \`===\` wala compare \`false\`, thodi tolerance wala \`true\`.` } },
    { exercise: { task: { en: `Write the function \`moneyText\`. It gives an amount as text with two digits after the point.

- \`moneyText(5)\` → \`"5.00"\`
- \`moneyText(19.999)\` → \`"20.00"\``, hi: `Function \`moneyText\` likho. Amount ko point ke baad do digit wala text banao.

- \`moneyText(5)\` → \`"5.00"\`
- \`moneyText(19.999)\` → \`"20.00"\`` }, starter: `function moneyText(amount) {
  
}`, solution: `function moneyText(amount) {
  return amount.toFixed(2);
}`, test: 'return jsx({"f":"moneyText","args":["5","19.999","0.5"]},["\\"5.00\\"","\\"20.00\\"","\\"0.50\\""]);' } },
    { exercise: { task: { en: `Write the function \`toPaise\`. It gives rupees as whole paise. Round, because \`19.99 * 100\` is not exact: \`Math.round( … )\`.

- \`toPaise(19.99)\` → \`1999\`
- \`toPaise(0.1)\` → \`10\``, hi: `Function \`toPaise\` likho. Rupaye ko poore paise mein do. Round karo, kyunki \`19.99 * 100\` exact nahi: \`Math.round( … )\`.

- \`toPaise(19.99)\` → \`1999\`
- \`toPaise(0.1)\` → \`10\`` }, starter: `function toPaise(rupees) {
  
}`, solution: `function toPaise(rupees) {
  return Math.round(rupees * 100);
}`, test: 'return jsx({"f":"toPaise","args":["19.99","0.1","250"]},["1999","10","25000"]);' } },
    { exercise: { task: { en: `Write the function \`nearlyEqual\`. It says whether two numbers differ by less than 0.000001.

- \`nearlyEqual(0.1 + 0.2, 0.3)\` → \`true\`
- \`nearlyEqual(1, 1.1)\` → \`false\``, hi: `Function \`nearlyEqual\` likho. Kya do numbers mein 0.000001 se kam antar hai?

- \`nearlyEqual(0.1 + 0.2, 0.3)\` → \`true\`
- \`nearlyEqual(1, 1.1)\` → \`false\`` }, starter: `function nearlyEqual(a, b) {
  
}`, solution: `function nearlyEqual(a, b) {
  return Math.abs(a - b) < 0.000001;
}`, test: 'return jsx({"f":"nearlyEqual","args":["0.1 + 0.2, 0.3","1, 1.1","5, 5"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`billInPaise\`. It adds two prices in rupees exactly: turn both into paise, add, and give rupees again.

- \`billInPaise(0.1, 0.2)\` → \`0.3\`
- \`billInPaise(19.99, 5.01)\` → \`25\``, hi: `Function \`billInPaise\` likho. Do prices (rupaye) ko exact jodo: dono paise banao, jodo, phir rupaye do.

- \`billInPaise(0.1, 0.2)\` → \`0.3\`
- \`billInPaise(19.99, 5.01)\` → \`25\`` }, starter: `function billInPaise(a, b) {
  
}`, solution: `function billInPaise(a, b) {
  return (Math.round(a * 100) + Math.round(b * 100)) / 100;
}`, test: 'return jsx({"f":"billInPaise","args":["0.1, 0.2","19.99, 5.01","1.1, 2.2"]},["0.3","25","3.3"]);' } },
    { quiz: [{ q: { en: 'How do shops store the price 49.95 safely?', hi: 'Shops 49.95 ko safe kaise rakhte hain?' }, options: [{ en: 'As `49.95`', hi: '`49.95` ki tarah' }, { en: 'As the whole number `4995` (paise)', hi: 'Poora number `4995` (paise)' }, { en: 'As a text', hi: 'Text ki tarah' }], answer: 1, why: { en: 'Whole numbers are exact. The point is only added for showing.', hi: 'Poore numbers exact hote hain. Point sirf dikhane ke liye.' } }, { q: { en: 'What does `(2.5).toFixed(2)` give?', hi: '`(2.5).toFixed(2)` kya deta hai?' }, options: [{ en: 'the number 2.5', hi: 'number 2.5' }, { en: `the text \`'2.50'\``, hi: `text \`'2.50'\`` }, { en: 'the number 2.50', hi: 'number 2.50' }], answer: 1, why: { en: '`toFixed` is for showing and always gives text.', hi: '`toFixed` dikhane ke liye hai aur hamesha text deta hai.' } }] },
  ],
};
