export default {
  id: 'js-num-bigint',
  title: { en: 'BigInt: whole numbers without limit', hi: 'BigInt: bina limit ke poore numbers' },
  blocks: [
    { en: `For numbers bigger than nine quadrillion there is **BigInt**: write an \`n\` behind the number, or \`BigInt('…')\`. It calculates exactly, however long the number is.

Rules: BigInt and normal numbers do not mix in calculations (\`5n + 1\` is a TypeError), convert one of them. Division drops the rest: \`7n / 2n\` is \`3n\`. \`Math\` does not know BigInt, and \`JSON.stringify\` refuses it (make text of it).`, hi: `Nau quadrillion se bade numbers ke liye **BigInt**: number ke peeche \`n\`, ya \`BigInt('…')\`. Exact hisaab, number kitna bhi lamba ho.

Niyam: hisaab mein BigInt aur normal number nahi milte (\`5n + 1\` TypeError), ek ko badlo. Bhaag remainder chhod deta hai: \`7n / 2n\` \`3n\`. \`Math\` BigInt nahi jaanta, \`JSON.stringify\` mana karta hai (text banao).` },
    { en: `| You write | What it does |
|---|---|
| \`123n\` | a BigInt, written directly |
| \`BigInt(x)\` | makes a BigInt from a number or text |
| \`typeof 5n\` | its type |
| \`a / b\` | division without rest |
| \`5n == 5\` | equal in value, but not in type |
| \`BigInt.asUintN(bits, n)\` | cuts the number to so many bits |
| \`BigInt.asIntN(bits, n)\` | the same with a sign |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`123n\` | BigInt, seedha likha |
| \`BigInt(x)\` | number ya text se BigInt |
| \`typeof 5n\` | uska type |
| \`a / b\` | bina remainder ka bhaag |
| \`5n == 5\` | value barabar, type nahi |
| \`BigInt.asUintN(bits, n)\` | number ko itne bits tak kaate |
| \`BigInt.asIntN(bits, n)\` | same, sign ke saath |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `console.log(2n ** 100n);
console.log(BigInt('9007199254740993') + 1n);
console.log(typeof 5n);
console.log(7n / 2n);
console.log(7n % 2n);
console.log(5n == 5);
console.log(5n === 5);
console.log(5n > 4);
console.log(BigInt.asUintN(8, 257n));
console.log(BigInt.asIntN(8, 255n));` },
    { quiz: [{ q: { en: 'Which one do you need? A BigInt, written directly.', hi: 'Kaunsa chahiye? BigInt, seedha likha.' }, options: ['`123n`', '`BigInt(x)`', '`typeof 5n`', '`a / b`'], answer: 0, why: { en: '`123n`: a BigInt, written directly.', hi: '`123n`: BigInt, seedha likha.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(5n == 5);', out: true, answer: 'true', why: { en: '`5n == 5`: equal in value, but not in type.', hi: '`5n == 5`: value barabar, type nahi.' } }] },
    { exercise: { task: { en: `Write the function \`bigFactorial\`. The exact factorial of \`n\` as BigInt.

- \`bigFactorial(5)\` → \`120n\`
- \`bigFactorial(25)\` → \`15511210043330985984000000n\``, hi: `Function \`bigFactorial\` likho. \`n\` ka exact factorial BigInt mein.

- \`bigFactorial(5)\` → \`120n\`
- \`bigFactorial(25)\` → \`15511210043330985984000000n\`` }, starter: `function bigFactorial(n) {
  
}`, solution: `function bigFactorial(n) {
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result;
}`, test: 'return jsx({"f":"bigFactorial","args":["5","25","0"]},["120n","15511210043330985984000000n","1n"]);' } },
    { exercise: { task: { en: `Write the function \`addLong\`. Two very long numbers come as text. It gives their exact sum as text.

- \`addLong('99999999999999999999', '1')\` → \`"100000000000000000000"\`
- \`addLong('5', '6')\` → \`"11"\``, hi: `Function \`addLong\` likho. Do bahut lambe numbers text mein. Exact jod text mein de.

- \`addLong('99999999999999999999', '1')\` → \`"100000000000000000000"\`
- \`addLong('5', '6')\` → \`"11"\`` }, starter: `function addLong(a, b) {
  
}`, solution: `function addLong(a, b) {
  return String(BigInt(a) + BigInt(b));
}`, test: `return jsx({"f":"addLong","args":["'99999999999999999999', '1'","'5', '6'"]},["\\"100000000000000000000\\"","\\"11\\""]);` } },
    { exercise: { task: { en: `Write the function \`digitsOfPower\`. How many digits has 2 to the power of \`n\`, exactly?

- \`digitsOfPower(10)\` → \`4\`
- \`digitsOfPower(100)\` → \`31\``, hi: `Function \`digitsOfPower\` likho. 2 ki power \`n\` mein theek kitne digits?

- \`digitsOfPower(10)\` → \`4\`
- \`digitsOfPower(100)\` → \`31\`` }, starter: `function digitsOfPower(n) {
  
}`, solution: `function digitsOfPower(n) {
  return String(2n ** BigInt(n)).length;
}`, test: 'return jsx({"f":"digitsOfPower","args":["10","100","1000"]},["4","31","302"]);' } },
    { exercise: { task: { en: `Write the function \`lastDigitsOfPower\`. The last three digits of 7 to the power of \`n\` as a number.

- \`lastDigitsOfPower(3)\` → \`343\`
- \`lastDigitsOfPower(4)\` → \`401\``, hi: `Function \`lastDigitsOfPower\` likho. 7 ki power \`n\` ke aakhri teen digits number mein.

- \`lastDigitsOfPower(3)\` → \`343\`
- \`lastDigitsOfPower(4)\` → \`401\`` }, starter: `function lastDigitsOfPower(n) {
  
}`, solution: `function lastDigitsOfPower(n) {
  return Number(7n ** BigInt(n) % 1000n);
}`, test: 'return jsx({"f":"lastDigitsOfPower","args":["3","4","100"]},["343","401","1"]);' } },
    { quiz: [{ q: { en: 'What does `5n + 5` do?', hi: '`5n + 5` kya karta hai?' }, options: ['`10n`', '`10`', 'TypeError'], answer: 2, why: { en: 'Convert first: `5n + BigInt(5)` or `Number(5n) + 5`.', hi: 'Pehle badlo: `5n + BigInt(5)` ya `Number(5n) + 5`.' } }] },
  ],
};
