export default {
  id: 'js-fn-parameters',
  title: { en: 'Parameters: defaults, too many, too few', hi: 'Parameters: default, zyada, kam' },
  blocks: [
    { en: `JavaScript is relaxed with parameters. Too few? The missing ones are \`undefined\`. Too many? The extra ones are ignored. There is no error, so you have to take care yourself.

- **Default value**: \`function greet(name = 'Guest')\`. It is used when the parameter is missing or \`undefined\` (not for \`null\`).
- A default may use the parameters before it: \`(width, height = width)\`.
- **Rest parameter**: \`(...numbers)\` collects everything that comes into a real list. It must stand at the end.
- Many parameters? From three on, an **object** is better: \`create({ name, age, city })\`. Then the order doesn't matter and every value has a name.`, hi: `JavaScript parameters mein dheela hai. Kam? Missing wale \`undefined\`. Zyada? Extra chhod diye. Error nahi aata, isliye khud dhyaan rakho.

- **Default value**: \`function greet(name = 'Guest')\`. Parameter na ho ya \`undefined\` ho tab (null par nahi).
- Default apne se pehle ke parameters use kar sakta hai: \`(width, height = width)\`.
- **Rest parameter**: \`(...numbers)\` jo bhi aaye asli list mein ikattha. Sabse aakhir mein ho.
- Bahut parameters? Teen se **object** behtar: \`create({ name, age, city })\`. Order ki chinta nahi, har value ka naam.` },
    { title: { en: 'Four kinds of parameters', hi: 'Chaar tarah ke parameters' }, code: `function greet(name = 'Guest', sign = '!') {
  return \`Hello \${name}\${sign}\`;
}
console.log(greet(), greet('Asha'), greet('Asha', '?'), greet(undefined, '.'));

function sum(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}
console.log(sum(1, 2), sum(1, 2, 3, 4), sum());

function book({ from, to, seats = 1 }) {
  return \`\${seats} x \${from} - \${to}\`;
}
console.log(book({ to: 'Goa', from: 'Pune' }));` },
    { exercise: { task: { en: `Write the function \`makeTea\`. \`makeTea('green', 2)\` gives \`'green tea, 2 spoons of sugar'\`. Without values: black, 1 spoon (\`'black tea, 1 spoons of sugar'\`).

- \`makeTea('green', 2)\` → \`"green tea, 2 spoons of sugar"\`
- \`makeTea()\` → \`"black tea, 1 spoons of sugar"\``, hi: `Function \`makeTea\` likho. \`makeTea('green', 2)\` se \`'green tea, 2 spoons of sugar'\`. Bina values: black, 1 spoon (\`'black tea, 1 spoons of sugar'\`).

- \`makeTea('green', 2)\` → \`"green tea, 2 spoons of sugar"\`
- \`makeTea()\` → \`"black tea, 1 spoons of sugar"\`` }, starter: 'function makeTea() {}', solution: `function makeTea(kind = 'black', sugar = 1) {
  return \`\${kind} tea, \${sugar} spoons of sugar\`;
}`, test: `return jsx({"f":"makeTea","args":["'green', 2","","'herbal'"]},["\\"green tea, 2 spoons of sugar\\"","\\"black tea, 1 spoons of sugar\\"","\\"herbal tea, 1 spoons of sugar\\""]);` } },
    { exercise: { task: { en: `Write the function \`boxArea\`. With one value it is a square, with two a rectangle.

- \`boxArea(5)\` → \`25\`
- \`boxArea(3, 4)\` → \`12\``, hi: `Function \`boxArea\` likho. Ek value se square, do se rectangle.

- \`boxArea(5)\` → \`25\`
- \`boxArea(3, 4)\` → \`12\`` }, starter: 'function boxArea(width, height) {}', solution: `function boxArea(width, height = width) {
  return width * height;
}`, test: 'return jsx({"f":"boxArea","args":["5","3, 4","0"]},["25","12","0"]);' } },
    { exercise: { task: { en: `Write the function \`biggestOf\`. It takes any number of numbers and gives the biggest one. No numbers: null.

- \`biggestOf(3, 9, 2)\` → \`9\`
- \`biggestOf()\` → \`null\``, hi: `Function \`biggestOf\` likho. Kitne bhi numbers le, sabse bada de. Koi number nahi: null.

- \`biggestOf(3, 9, 2)\` → \`9\`
- \`biggestOf()\` → \`null\`` }, starter: `function biggestOf(...numbers) {
  
}`, solution: `function biggestOf(...numbers) {
  let big = null;
  for (const n of numbers) {
    if (big === null || n > big) big = n;
  }
  return big;
}`, test: 'return jsx({"f":"biggestOf","args":["3, 9, 2","","-5","1, 1"]},["9","null","-5","1"]);' } },
    { exercise: { task: { en: `Write the function \`joinWith\`. The first parameter is the separator, all others are joined with it.

- \`joinWith('-', 'a', 'b', 'c')\` → \`"a-b-c"\`
- \`joinWith(', ', 'x')\` → \`"x"\``, hi: `Function \`joinWith\` likho. Pehla parameter separator, baaki sab usse jude.

- \`joinWith('-', 'a', 'b', 'c')\` → \`"a-b-c"\`
- \`joinWith(', ', 'x')\` → \`"x"\`` }, starter: `function joinWith(separator, ...parts) {
  
}`, solution: `function joinWith(separator, ...parts) {
  return parts.join(separator);
}`, test: `return jsx({"f":"joinWith","args":["'-', 'a', 'b', 'c'","', ', 'x'","'+', 1, 2"]},["\\"a-b-c\\"","\\"x\\"","\\"1+2\\""]);` } },
    { exercise: { task: { en: `Write the function \`countArguments\`. How many values were given?

- \`countArguments(1, 2, 3)\` → \`3\`
- \`countArguments()\` → \`0\``, hi: `Function \`countArguments\` likho. Kitni values di gayi?

- \`countArguments(1, 2, 3)\` → \`3\`
- \`countArguments()\` → \`0\`` }, starter: `function countArguments(...values) {
  
}`, solution: `function countArguments(...values) {
  return values.length;
}`, test: 'return jsx({"f":"countArguments","args":["1, 2, 3","","undefined, null"]},["3","0","2"]);' } },
    { exercise: { task: { en: `Write the function \`userCard\`. It takes an object with \`name\`, \`city\` (default \`'India'\`) and \`age\`. Result like \`'Dev (30), India'\`.

- \`userCard({ name: 'Dev', age: 30 })\` → \`"Dev (30), India"\`
- \`userCard({ age: 9, name: 'Mia', city: 'Pune' })\` → \`"Mia (9), Pune"\``, hi: `Function \`userCard\` likho. Object le: \`name\`, \`city\` (default \`'India'\`), \`age\`. Result \`'Dev (30), India'\` jaisa.

- \`userCard({ name: 'Dev', age: 30 })\` → \`"Dev (30), India"\`
- \`userCard({ age: 9, name: 'Mia', city: 'Pune' })\` → \`"Mia (9), Pune"\`` }, starter: 'function userCard() {}', solution: `function userCard({ name, city = 'India', age }) {
  return \`\${name} (\${age}), \${city}\`;
}`, test: `return jsx({"f":"userCard","args":["{ name: 'Dev', age: 30 }","{ age: 9, name: 'Mia', city: 'Pune' }"]},["\\"Dev (30), India\\"","\\"Mia (9), Pune\\""]);` } },
    { exercise: { task: { en: `Write the function \`repeatWord\`. It repeats the word \`times\` times (default 2) with \`between\` (default a space) between.

- \`repeatWord('ha')\` → \`"ha ha"\`
- \`repeatWord('ho', 3, '-')\` → \`"ho-ho-ho"\``, hi: `Function \`repeatWord\` likho. Shabd ko \`times\` baar (default 2) dohraye, beech mein \`between\` (default space).

- \`repeatWord('ha')\` → \`"ha ha"\`
- \`repeatWord('ho', 3, '-')\` → \`"ho-ho-ho"\`` }, starter: `function repeatWord(word, times = 2, between = ' ') {
  
}`, solution: `function repeatWord(word, times = 2, between = ' ') {
  const list = [];
  for (let i = 0; i < times; i++) list.push(word);
  return list.join(between);
}`, test: `return jsx({"f":"repeatWord","args":["'ha'","'ho', 3, '-'","'a', 1"]},["\\"ha ha\\"","\\"ho-ho-ho\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`total\`: adds the price and the tip. Without a tip it is 0.

- \`total(100, 20)\` → \`120\`
- \`total(100)\` → \`100\``, hi: `**Galti dhoondho.** \`total\`: price aur tip jode. Tip na ho toh 0.

- \`total(100, 20)\` → \`120\`
- \`total(100)\` → \`100\`` }, starter: `function total(price, tip) {
  return price + tip;
}`, solution: `function total(price, tip = 0) {
  return price + tip;
}`, test: 'return jsx({"f":"total","args":["100, 20","100","50, 0"]},["120","100","50"]);' } },
    { quiz: [{ q: { en: '`function f(a, b = 5) { return a + b }` What does `f(1, null)` give?', hi: '`function f(a, b = 5) { return a + b }` `f(1, null)` kya dega?' }, options: ['1', '6', 'NaN'], answer: 0, why: { en: 'The default is only for `undefined`. null stays null, and 1 + null is 1.', hi: 'Default sirf `undefined` ke liye. null null rehta hai, 1 + null 1.' } }, { q: { en: 'Where must a rest parameter stand?', hi: 'Rest parameter kahan hona chahiye?' }, options: [{ en: 'At the end', hi: 'Ant mein' }, { en: 'At the beginning', hi: 'Shuru mein' }, { en: 'Anywhere', hi: 'Kahin bhi' }], answer: 0, why: { en: 'It collects "all the rest". Nothing can come after that.', hi: 'Wo "baaki sab" ikattha karta hai. Uske baad kuch nahi aa sakta.' } }] },
  ],
};
