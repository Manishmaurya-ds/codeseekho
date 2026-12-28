export default {
  id: 'js-early',
  title: { en: 'Early return: get the special cases out of the way', hi: 'Early return: special cases pehle nikalo' },
  blocks: [
    { en: `Many \`if\` inside of \`if\` are called the "pyramid of doom". The better way: deal with the special cases first and **leave** the function with \`return\`. What remains is the normal case, without any nesting.

Such a check at the beginning is called a **guard**, like a guard at a door.`, hi: `\`if\` ke andar bahut saare \`if\` ko "pyramid of doom" kehte hain. Behtar tareeka: special cases pehle niptao aur \`return\` se function se **nikal jao**. Jo bachta hai wo normal case hai, bina nesting.

Shuru ki aisi jaanch ko **guard** kehte hain, jaise darwaze par guard.` },
    { title: { en: 'The same function, flat', hi: 'Wahi function, seedha' }, code: `function price(user, amount) {
  if (!user) return 'Please log in';
  if (amount <= 0) return 'Nothing to pay';
  if (user.member) return amount * 0.9;
  return amount;
}

console.log(price(null, 100));
console.log(price({ member: true }, 100));
console.log(price({ member: false }, 100));` },
    { exercise: { task: { en: `Write the function \`canRent\`. Under 18 \`'too young'\`; without licence \`'no licence'\`; with more than 3 accidents \`'too risky'\`; otherwise \`'ok'\`.

- \`canRent(17, true, 0)\` → \`"too young"\`
- \`canRent(30, false, 0)\` → \`"no licence"\``, hi: `Function \`canRent\` likho. 18 se kam \`'too young'\`; licence nahi \`'no licence'\`; 3 se zyada accidents \`'too risky'\`; warna \`'ok'\`.

- \`canRent(17, true, 0)\` → \`"too young"\`
- \`canRent(30, false, 0)\` → \`"no licence"\`` }, starter: `function canRent(age, licence, accidents) {
  
}`, solution: `function canRent(age, licence, accidents) {
  if (age < 18) return 'too young';
  if (!licence) return 'no licence';
  if (accidents > 3) return 'too risky';
  return 'ok';
}`, test: 'return jsx({"f":"canRent","args":["17, true, 0","30, false, 0","30, true, 5","30, true, 1"]},["\\"too young\\"","\\"no licence\\"","\\"too risky\\"","\\"ok\\""]);' } },
    { exercise: { task: { en: `Write the function \`flatten3\`. This pyramid is hard to read. Write it flat with early returns; the results stay the same.

- \`flatten3(5, 5)\` → \`10\`
- \`flatten3(-1, 5)\` → \`"a wrong"\``, hi: `Function \`flatten3\` likho. Ye pyramid padhna mushkil hai. Early return se seedha likho; results same rahen.

- \`flatten3(5, 5)\` → \`10\`
- \`flatten3(-1, 5)\` → \`"a wrong"\`` }, starter: `function flatten3(a, b) {
  if (a > 0) {
    if (b > 0) {
      if (a < 100) {
        return a + b;
      } else {
        return 'a too big';
      }
    } else {
      return 'b wrong ';
    }
  } else {
    return 'a wrong';
  }
}`, solution: `function flatten3(a, b) {
  if (a <= 0) return 'a wrong';
  if (b <= 0) return 'b wrong';
  if (a >= 100) return 'a too big';
  return a + b;
}`, test: 'return jsx({"f":"flatten3","args":["5, 5","-1, 5","5, -1","200, 5"],"src":[["!/else/","No else is needed: leave with return","else ki zaroorat nahi: return se niklo"]]},["10","\\"a wrong\\"","\\"b wrong\\"","\\"a too big\\""]);' } },
    { exercise: { task: { en: `Write the function \`shippingDays\`. Unknown country (empty text): null. India: 3 days, 1 with express. Others: 10 days, 4 with express.

- \`shippingDays('', false)\` → \`null\`
- \`shippingDays('India', false)\` → \`3\``, hi: `Function \`shippingDays\` likho. Country khaali text: null. India: 3 din, express 1. Baaki: 10 din, express 4.

- \`shippingDays('', false)\` → \`null\`
- \`shippingDays('India', false)\` → \`3\`` }, starter: `function shippingDays(country, express) {
  
}`, solution: `function shippingDays(country, express) {
  if (!country) return null;
  if (country === 'India') return express ? 1 : 3;
  return express ? 4 : 10;
}`, test: `return jsx({"f":"shippingDays","args":["'', false","'India', false","'India', true","'Nepal', true"]},["null","3","1","4"]);` } },
    { exercise: { task: { en: `Write the function \`describe\`. A number is \`'zero'\`, or \`'small'\` (up to 9), \`'medium'\` (up to 99) or \`'big'\`, and gets \`'minus '\` in front when it is negative.

- \`describe(0)\` → \`"zero"\`
- \`describe(7)\` → \`"small"\``, hi: `Function \`describe\` likho. Number \`'zero'\`, \`'small'\` (9 tak), \`'medium'\` (99 tak) ya \`'big'\`; negative ho toh aage \`'minus '\`.

- \`describe(0)\` → \`"zero"\`
- \`describe(7)\` → \`"small"\`` }, starter: `function describe(n) {
  
}`, solution: `function describe(n) {
  if (n === 0) return 'zero';
  const sign = n < 0 ? 'minus ' : '';
  const size = Math.abs(n);
  if (size <= 9) return sign + 'small';
  if (size <= 99) return sign + 'medium';
  return sign + 'big';
}`, test: 'return jsx({"f":"describe","args":["0","7","-50","1000"]},["\\"zero\\"","\\"small\\"","\\"minus medium\\"","\\"big\\""]);' } },
    { quiz: [{ q: { en: 'What happens with the lines after a `return` that was reached?', hi: 'Pahunche hue `return` ke baad ki lines ka kya hota hai?' }, options: [{ en: 'They do not run any more', hi: 'Wo ab nahi chalti' }, { en: 'They run later', hi: 'Baad mein chalti hain' }, { en: 'They run twice', hi: 'Do baar chalti hain' }], answer: 0, why: { en: '`return` ends the function at once.', hi: '`return` function ko turant khatam karta hai.' } }] },
  ],
};
