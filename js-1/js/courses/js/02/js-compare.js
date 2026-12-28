export default {
  id: 'js-compare',
  title: { en: 'Comparing: === !== < > <= >=', hi: 'Compare: === !== < > <= >=' },
  blocks: [
    { en: `A comparison is a question. The answer is always \`true\` or \`false\`.

| Sign | Question |
|---|---|
| \`===\` | the same value and the same type? |
| \`!==\` | not the same? |
| \`<\` \`>\` | smaller? bigger? |
| \`<=\` \`>=\` | at most? at least? |

There is also \`==\` with only two signs. It converts the values before it compares, with rules nobody can remember: \`'5' == 5\` is true, \`0 == ''\` is true, \`null == 0\` is false. So **always write \`===\` and \`!==\`**. (One exception: \`x == null\` is a short way to ask "is it null or undefined?".)

Texts are compared letter by letter, like in a dictionary. But capital letters come before small ones, and \`'10' < '9'\` is true, because the sign \`1\` comes before \`9\`.`, hi: `Compare ek sawaal hai. Jawab hamesha \`true\` ya \`false\`.

| Sign | Sawaal |
|---|---|
| \`===\` | value aur type dono same? |
| \`!==\` | same nahi? |
| \`<\` \`>\` | chhota? bada? |
| \`<=\` \`>=\` | zyada se zyada? kam se kam? |

Do sign wala \`==\` bhi hai. Wo compare se pehle values badal deta hai, aise niyamon se jo kisi ko yaad nahi rehte: \`'5' == 5\` true, \`0 == ''\` true, \`null == 0\` false. Isliye **hamesha \`===\` aur \`!==\` likho**. (Ek chhoot: \`x == null\` "null ya undefined hai kya?" poochhne ka chhota tareeka hai.)

Texts akshar-dar-akshar compare hote hain, dictionary ki tarah. Par bade akshar chhote se pehle aate hain, aur \`'10' < '9'\` true hai, kyunki sign \`1\` \`9\` se pehle hai.` },
    { title: { en: 'Questions and answers', hi: 'Sawaal aur jawab' }, code: `console.log(5 === 5, 5 === '5', 5 == '5');
console.log(7 !== 8);
console.log(18 >= 18, 17 >= 18);
console.log('apple' < 'banana', 'Zebra' < 'apple');
console.log(10 < 9, '10' < '9');` },
    { exercise: { task: { en: `Write the function \`isAdult\`. It says whether somebody is at least 18.

- \`isAdult(18)\` → \`true\`
- \`isAdult(17)\` → \`false\``, hi: `Function \`isAdult\` likho. Kya koi kam se kam 18 ka hai?

- \`isAdult(18)\` → \`true\`
- \`isAdult(17)\` → \`false\`` }, starter: `function isAdult(age) {
  
}`, solution: `function isAdult(age) {
  return age >= 18;
}`, test: 'return jsx({"f":"isAdult","args":["18","17","40"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`isEven\`. It says whether the number is even.

- \`isEven(4)\` → \`true\`
- \`isEven(7)\` → \`false\``, hi: `Function \`isEven\` likho. Kya number even hai?

- \`isEven(4)\` → \`true\`
- \`isEven(7)\` → \`false\`` }, starter: `function isEven(n) {
  
}`, solution: `function isEven(n) {
  return n % 2 === 0;
}`, test: 'return jsx({"f":"isEven","args":["4","7","0","-2"]},["true","false","true","true"]);' } },
    { exercise: { task: { en: `Write the function \`isSamePassword\`. It says whether both texts are exactly the same.

- \`isSamePassword('abc', 'abc')\` → \`true\`
- \`isSamePassword('abc', 'Abc')\` → \`false\``, hi: `Function \`isSamePassword\` likho. Kya dono texts bilkul same hain?

- \`isSamePassword('abc', 'abc')\` → \`true\`
- \`isSamePassword('abc', 'Abc')\` → \`false\`` }, starter: `function isSamePassword(a, b) {
  
}`, solution: `function isSamePassword(a, b) {
  return a === b;
}`, test: `return jsx({"f":"isSamePassword","args":["'abc', 'abc'","'abc', 'Abc'","'5', 5"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isPassed\`. From 33 marks on the exam is passed.

- \`isPassed(33)\` → \`true\`
- \`isPassed(32.5)\` → \`false\``, hi: `Function \`isPassed\` likho. 33 marks se exam pass hai.

- \`isPassed(33)\` → \`true\`
- \`isPassed(32.5)\` → \`false\`` }, starter: `function isPassed(marks) {
  
}`, solution: `function isPassed(marks) {
  return marks >= 33;
}`, test: 'return jsx({"f":"isPassed","args":["33","32.5","90"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`isDifferent\`. It says whether the two values are **not** the same.

- \`isDifferent(1, 2)\` → \`true\`
- \`isDifferent(1, 1)\` → \`false\``, hi: `Function \`isDifferent\` likho. Kya dono values same **nahi** hain?

- \`isDifferent(1, 2)\` → \`true\`
- \`isDifferent(1, 1)\` → \`false\`` }, starter: `function isDifferent(a, b) {
  
}`, solution: `function isDifferent(a, b) {
  return a !== b;
}`, test: `return jsx({"f":"isDifferent","args":["1, 2","1, 1","1, '1'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`isFull\`. It says whether the bus is full: at least as many passengers as seats.

- \`isFull(40, 40)\` → \`true\`
- \`isFull(39, 40)\` → \`false\``, hi: `Function \`isFull\` likho. Kya bus full hai: seats jitne ya zyada passengers?

- \`isFull(40, 40)\` → \`true\`
- \`isFull(39, 40)\` → \`false\`` }, starter: `function isFull(passengers, seats) {
  
}`, solution: `function isFull(passengers, seats) {
  return passengers >= seats;
}`, test: 'return jsx({"f":"isFull","args":["40, 40","39, 40","45, 40"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`divisible\`. It says whether \`a\` can be divided by \`b\` without a rest.

- \`divisible(12, 4)\` → \`true\`
- \`divisible(13, 4)\` → \`false\``, hi: `Function \`divisible\` likho. Kya \`a\` \`b\` se poora bhaag hota hai?

- \`divisible(12, 4)\` → \`true\`
- \`divisible(13, 4)\` → \`false\`` }, starter: `function divisible(a, b) {
  
}`, solution: `function divisible(a, b) {
  return a % b === 0;
}`, test: 'return jsx({"f":"divisible","args":["12, 4","13, 4","100, 10"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`comesFirst\`. It says whether word \`a\` stands before word \`b\` in a dictionary. Big and small letters should not count: compare \`a.toLowerCase()\`.

- \`comesFirst('Zebra', 'apple')\` → \`false\`
- \`comesFirst('cat', 'Dog')\` → \`true\``, hi: `Function \`comesFirst\` likho. Kya dictionary mein \`a\` \`b\` se pehle hai? Bade-chhote akshar na ginen: \`a.toLowerCase()\` compare karo.

- \`comesFirst('Zebra', 'apple')\` → \`false\`
- \`comesFirst('cat', 'Dog')\` → \`true\`` }, starter: `function comesFirst(a, b) {
  
}`, solution: `function comesFirst(a, b) {
  return a.toLowerCase() < b.toLowerCase();
}`, test: `return jsx({"f":"comesFirst","args":["'Zebra', 'apple'","'cat', 'Dog'","'Sun', 'moon'"]},["false","true","false"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`isFreezing\`: says whether water freezes: 0 degrees or colder.

- \`isFreezing(0)\` → \`true\`
- \`isFreezing(-5)\` → \`true\``, hi: `**Galti dhoondho.** \`isFreezing\`: kya paani jamta hai: 0 degree ya thanda.

- \`isFreezing(0)\` → \`true\`
- \`isFreezing(-5)\` → \`true\`` }, starter: `function isFreezing(degrees) {
  return degrees < 0;
}`, solution: `function isFreezing(degrees) {
  return degrees <= 0;
}`, test: 'return jsx({"f":"isFreezing","args":["0","-5","3"]},["true","true","false"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`isZero\`: says whether the value is the number 0. An empty text is not 0.

- \`isZero(0)\` → \`true\`
- \`isZero('')\` → \`false\``, hi: `**Galti dhoondho.** \`isZero\`: kya value number 0 hai. Khaali text 0 nahi.

- \`isZero(0)\` → \`true\`
- \`isZero('')\` → \`false\`` }, starter: `function isZero(value) {
  return value == 0;
}`, solution: `function isZero(value) {
  return value === 0;
}`, test: `return jsx({"f":"isZero","args":["0","''","5"]},["true","false","false"]);` } },
    { quiz: [{ q: { en: `What is \`'5' === 5\`?`, hi: `\`'5' === 5\` kya hai?` }, options: ['`true`', '`false`'], answer: 1, why: { en: '`===` also looks at the type: text is not a number.', hi: '`===` type bhi dekhta hai: text number nahi.' } }, { q: { en: `Why is \`'100' < '20'\` true?`, hi: `\`'100' < '20'\` true kyun hai?` }, options: [{ en: 'JavaScript cannot count', hi: 'JavaScript gin nahi sakta' }, { en: 'Texts are compared sign by sign: `1` comes before `2`', hi: 'Texts sign-dar-sign compare hote hain: `1` `2` se pehle' }, { en: '100 is smaller', hi: '100 chhota hai' }], answer: 1, why: { en: 'Turn texts into numbers before you compare them as numbers.', hi: 'Number ki tarah compare karna ho toh pehle number banao.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(0 == '', 0 === '', null == undefined);`, out: true, answer: 'true false true', why: { en: '`==` converts first, `===` does not.', hi: '`==` pehle badalta hai, `===` nahi.' } }] },
  ],
};
