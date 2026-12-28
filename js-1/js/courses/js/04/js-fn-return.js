export default {
  id: 'js-fn-return',
  title: { en: 'return: one value, several values, nothing', hi: 'return: ek value, kai values, kuch nahi' },
  blocks: [
    { en: `A function gives back exactly **one** value. If you need several, pack them into a list or an object. The caller unpacks them at once: \`const [min, max] = range(list)\` or \`const { min, max } = range(list)\`.

- An object is better when the values have a meaning: names instead of positions.
- Without \`return\` the result is \`undefined\`.
- **Trap**: the value must begin in the same line as \`return\`. If only \`return\` stands in a line, JavaScript puts a \`;\` after it and gives \`undefined\`.

Good functions do **one** thing and have no surprises. A function that only calculates and always gives the same answer for the same input is called **pure**. It is easy to test, and you should prefer it.`, hi: `Function theek **ek** value wapas deta hai. Kai chahiye toh list ya object mein pack karo. Bulane wala turant kholta hai: \`const [min, max] = range(list)\` ya \`const { min, max } = range(list)\`.

- Object behtar jab values ka matlab ho: position ki jagah naam.
- Bina \`return\` result \`undefined\`.
- **Jaal**: value \`return\` wali hi line mein shuru ho. Line mein sirf \`return\` ho toh JavaScript uske baad \`;\` laga deta hai aur \`undefined\` deta hai.

Achhe functions **ek** kaam karte hain, bina surprise. Jo function sirf hisaab kare aur same input par hamesha same jawab de use **pure** kehte hain. Test karna aasaan, inhe pasand karo.` },
    { title: { en: 'Two values in one', hi: 'Ek mein do values' }, code: `function minMax(list) {
  let min = list[0], max = list[0];
  for (const n of list) {
    if (n < min) min = n;
    if (n > max) max = n;
  }
  return { min, max };
}

const { min, max } = minMax([4, 9, 2]);
console.log(min, max);

function broken() {
  return
  { ok: true }
}
console.log(broken());` },
    { exercise: { task: { en: `Write the function \`divideWithRest\`. It gives an object \`{ quotient, rest }\`: 17 and 5 give \`{ quotient: 3, rest: 2 }\`.

- \`divideWithRest(17, 5)\` → \`{ quotient: 3, rest: 2 }\`
- \`divideWithRest(10, 2)\` → \`{ quotient: 5, rest: 0 }\``, hi: `Function \`divideWithRest\` likho. Object \`{ quotient, rest }\` de: 17 aur 5 se \`{ quotient: 3, rest: 2 }\`.

- \`divideWithRest(17, 5)\` → \`{ quotient: 3, rest: 2 }\`
- \`divideWithRest(10, 2)\` → \`{ quotient: 5, rest: 0 }\`` }, starter: `function divideWithRest(a, b) {
  
}`, solution: `function divideWithRest(a, b) {
  return { quotient: Math.floor(a / b), rest: a % b };
}`, test: 'return jsx({"f":"divideWithRest","args":["17, 5","10, 2","3, 7"]},["{ quotient: 3, rest: 2 }","{ quotient: 5, rest: 0 }","{ quotient: 0, rest: 3 }"]);' } },
    { exercise: { task: { en: `Write the function \`splitName\`. \`'Meera Nair'\` gives \`{ first: 'Meera', last: 'Nair' }\`. Use \`text.split(' ')\`.

- \`splitName('Meera Nair')\` → \`{ first: "Meera", last: "Nair" }\`
- \`splitName('Om Das')\` → \`{ first: "Om", last: "Das" }\``, hi: `Function \`splitName\` likho. \`'Meera Nair'\` se \`{ first: 'Meera', last: 'Nair' }\`. \`text.split(' ')\` use karo.

- \`splitName('Meera Nair')\` → \`{ first: "Meera", last: "Nair" }\`
- \`splitName('Om Das')\` → \`{ first: "Om", last: "Das" }\`` }, starter: `function splitName(text) {
  
}`, solution: `function splitName(text) {
  const [first, last] = text.split(' ');
  return { first, last };
}`, test: `return jsx({"f":"splitName","args":["'Meera Nair'","'Om Das'"]},["{ first: \\"Meera\\", last: \\"Nair\\" }","{ first: \\"Om\\", last: \\"Das\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`evenAndOdd\`. It gives two lists in one: \`[evens, odds]\`.

- \`evenAndOdd([1, 2, 3, 4])\` → \`[[2, 4], [1, 3]]\`
- \`evenAndOdd([])\` → \`[[], []]\``, hi: `Function \`evenAndOdd\` likho. Ek mein do lists: \`[evens, odds]\`.

- \`evenAndOdd([1, 2, 3, 4])\` → \`[[2, 4], [1, 3]]\`
- \`evenAndOdd([])\` → \`[[], []]\`` }, starter: `function evenAndOdd(list) {
  
}`, solution: `function evenAndOdd(list) {
  const evens = [];
  const odds = [];
  for (const n of list) {
    (n % 2 === 0 ? evens : odds).push(n);
  }
  return [evens, odds];
}`, test: 'return jsx({"f":"evenAndOdd","args":["[1, 2, 3, 4]","[]","[7]"]},["[[2, 4], [1, 3]]","[[], []]","[[], [7]]"]);' } },
    { exercise: { task: { en: `Write the function \`circle\`. It gives \`{ area, around }\` of a circle, both rounded to whole numbers.

- \`circle(1)\` → \`{ area: 3, around: 6 }\`
- \`circle(10)\` → \`{ area: 314, around: 63 }\``, hi: `Function \`circle\` likho. Circle ka \`{ area, around }\` de, dono poore number mein round.

- \`circle(1)\` → \`{ area: 3, around: 6 }\`
- \`circle(10)\` → \`{ area: 314, around: 63 }\`` }, starter: `function circle(radius) {
  
}`, solution: `function circle(radius) {
  return {
    area: Math.round(Math.PI * radius ** 2),
    around: Math.round(2 * Math.PI * radius),
  };
}`, test: 'return jsx({"f":"circle","args":["1","10","0"]},["{ area: 3, around: 6 }","{ area: 314, around: 63 }","{ area: 0, around: 0 }"]);' } },
    { exercise: { task: { en: `Write the function \`timeParts\`. Seconds become \`{ hours, minutes, seconds }\`.

- \`timeParts(3725)\` → \`{ hours: 1, minutes: 2, seconds: 5 }\`
- \`timeParts(59)\` → \`{ hours: 0, minutes: 0, seconds: 59 }\``, hi: `Function \`timeParts\` likho. Seconds ko \`{ hours, minutes, seconds }\`.

- \`timeParts(3725)\` → \`{ hours: 1, minutes: 2, seconds: 5 }\`
- \`timeParts(59)\` → \`{ hours: 0, minutes: 0, seconds: 59 }\`` }, starter: `function timeParts(total) {
  
}`, solution: `function timeParts(total) {
  return {
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}`, test: 'return jsx({"f":"timeParts","args":["3725","59","7200"]},["{ hours: 1, minutes: 2, seconds: 5 }","{ hours: 0, minutes: 0, seconds: 59 }","{ hours: 2, minutes: 0, seconds: 0 }"]);' } },
    { exercise: { task: { en: `Write the function \`statistics\`. It gives \`{ count, sum, average }\` of a list. For an empty list the average is 0.

- \`statistics([2, 4, 9])\` → \`{ count: 3, sum: 15, average: 5 }\`
- \`statistics([])\` → \`{ count: 0, sum: 0, average: 0 }\``, hi: `Function \`statistics\` likho. List ka \`{ count, sum, average }\`. Khaali list par average 0.

- \`statistics([2, 4, 9])\` → \`{ count: 3, sum: 15, average: 5 }\`
- \`statistics([])\` → \`{ count: 0, sum: 0, average: 0 }\`` }, starter: `function statistics(list) {
  
}`, solution: `function statistics(list) {
  let sum = 0;
  for (const n of list) sum += n;
  return {
    count: list.length,
    sum,
    average: list.length ? sum / list.length : 0,
  };
}`, test: 'return jsx({"f":"statistics","args":["[2, 4, 9]","[]","[5]"]},[["{ count: 3, sum: 15, average: 5 }","{ average: 5, count: 3, sum: 15 }"],["{ count: 0, sum: 0, average: 0 }","{ average: 0, count: 0, sum: 0 }"],["{ count: 1, sum: 5, average: 5 }","{ average: 5, count: 1, sum: 5 }"]]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`settings\`: gives an object with the theme and the size.

- \`settings('dark', 16)\` → \`{ theme: "dark", size: 16 }\`
- \`settings('light', 12)\` → \`{ theme: "light", size: 12 }\``, hi: `**Galti dhoondho.** \`settings\`: theme aur size wala object de.

- \`settings('dark', 16)\` → \`{ theme: "dark", size: 16 }\`
- \`settings('light', 12)\` → \`{ theme: "light", size: 12 }\`` }, starter: `function settings(theme, size) {
  return;
  ({ theme: theme, size: size });
}`, solution: `function settings(theme, size) {
  return { theme: theme, size: size };
}`, test: `return jsx({"f":"settings","args":["'dark', 16","'light', 12"]},[["{ theme: \\"dark\\", size: 16 }","{ size: 16, theme: \\"dark\\" }"],["{ theme: \\"light\\", size: 12 }","{ size: 12, theme: \\"light\\" }"]]);` } },
    { quiz: [{ q: { en: 'Which function is pure?', hi: 'Pure function kaunsa hai?' }, options: ['`(a, b) => a * b`', '`() => Math.random()`', '`(x) => { count += x; }`'], answer: 0, why: { en: 'Same input, same answer, and nothing outside is changed.', hi: 'Same input, same jawab, aur bahar kuch nahi badla.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function hi(name) {
  const text = 'Hi ' + name;
}
console.log(hi('Asha'));`, out: true, answer: 'undefined', why: { en: 'A function without return gives undefined.', hi: 'Bina return function undefined deta hai.' } }] },
  ],
};
