export default {
  id: 'js-for',
  title: { en: 'for: a counted loop', hi: 'for: ginti wala loop' },
  blocks: [
    { en: `When you know how often something should be repeated, \`for\` puts start, question and step in one line:

\`for (let i = 0; i < 5; i++) { … }\`

Read it as: "begin with i = 0; as long as i is smaller than 5; after each round i plus 1". It runs with 0, 1, 2, 3, 4: five rounds.

Why start at 0? Because the first element of a list has the number 0. You get used to it quickly. The step can be anything: \`i += 2\`, \`i--\`, \`i *= 10\`.`, hi: `Jab pata ho kitni baar dohrana hai, \`for\` shuruaat, sawaal aur kadam ek line mein rakhta hai:

\`for (let i = 0; i < 5; i++) { … }\`

Padho: "i = 0 se shuru; jab tak i 5 se chhota; har round ke baad i plus 1". 0, 1, 2, 3, 4 ke saath chalta hai: paanch round.

0 se kyun? Kyunki list ke pehle element ka number 0 hota hai. Jaldi aadat ho jaati hai. Kadam kuch bhi ho sakta hai: \`i += 2\`, \`i--\`, \`i *= 10\`.` },
    { title: { en: 'Four loops', hi: 'Chaar loops' }, code: `for (let i = 1; i <= 3; i++) console.log('Round', i);

for (let i = 10; i >= 0; i -= 5) console.log(i);

let line = '';
for (let i = 0; i < 5; i++) line += '*';
console.log(line);

let table = '';
for (let i = 1; i <= 10; i++) table += 7 * i + ' ';
console.log(table);` },
    { exercise: { task: { en: 'Print the numbers 2, 4, 6, 8, 10 with a loop, each in its own line.', hi: 'Loop se 2, 4, 6, 8, 10 print karo, har ek alag line mein.' }, starter: '', solution: `for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}`, test: 'return jsx({"do":[["out",""]],"src":[["/for\\\\s*\\\\(|while/","Use a loop","Loop use karo"]]},["\\"2\\\\n4\\\\n6\\\\n8\\\\n10\\""]);' } },
    { exercise: { task: { en: 'Print the table of 6 like this: `6 x 1 = 6` up to `6 x 5 = 30`.', hi: '6 ka table aise print karo: `6 x 1 = 6` se `6 x 5 = 30` tak.' }, starter: '', solution: `for (let i = 1; i <= 5; i++) {
  console.log(\`6 x \${i} = \${6 * i}\`);
}`, test: 'return jsx({"do":[["out",""]],"src":[["/for\\\\s*\\\\(/","Use a for loop","for loop use karo"]]},["\\"6 x 1 = 6\\\\n6 x 2 = 12\\\\n6 x 3 = 18\\\\n6 x 4 = 24\\\\n6 x 5 = 30\\""]);' } },
    { exercise: { task: { en: `Write the function \`factorial\`. 5! = 5 × 4 × 3 × 2 × 1. And 0! is 1.

- \`factorial(5)\` → \`120\`
- \`factorial(1)\` → \`1\``, hi: `Function \`factorial\` likho. 5! = 5 × 4 × 3 × 2 × 1. Aur 0! 1 hai.

- \`factorial(5)\` → \`120\`
- \`factorial(1)\` → \`1\`` }, starter: `function factorial(n) {
  
}`, solution: `function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}`, test: 'return jsx({"f":"factorial","args":["5","1","0","10"]},["120","1","1","3628800"]);' } },
    { exercise: { task: { en: `Write the function \`stars\`. It gives a text with \`n\` stars, built in a loop.

- \`stars(3)\` → \`"***"\`
- \`stars(0)\` → \`""\``, hi: `Function \`stars\` likho. Loop se bana \`n\` stars ka text de.

- \`stars(3)\` → \`"***"\`
- \`stars(0)\` → \`""\`` }, starter: `function stars(n) {
  
}`, solution: `function stars(n) {
  let text = '';
  for (let i = 0; i < n; i++) {
    text += '*';
  }
  return text;
}`, test: 'return jsx({"f":"stars","args":["3","0","7"]},["\\"***\\"","\\"\\"","\\"*******\\""]);' } },
    { exercise: { task: { en: `Write the function \`sumOfEven\`. It adds the even numbers from 1 to \`n\`.

- \`sumOfEven(10)\` → \`30\`
- \`sumOfEven(1)\` → \`0\``, hi: `Function \`sumOfEven\` likho. 1 se \`n\` tak ke even numbers jode.

- \`sumOfEven(10)\` → \`30\`
- \`sumOfEven(1)\` → \`0\`` }, starter: `function sumOfEven(n) {
  
}`, solution: `function sumOfEven(n) {
  let sum = 0;
  for (let i = 2; i <= n; i += 2) {
    sum += i;
  }
  return sum;
}`, test: 'return jsx({"f":"sumOfEven","args":["10","1","7"]},["30","0","12"]);' } },
    { exercise: { task: { en: `Write the function \`powerLoop\`. It gives \`base\` to the power of \`exp\` without \`**\` and without \`Math.pow\`.

- \`powerLoop(2, 10)\` → \`1024\`
- \`powerLoop(5, 0)\` → \`1\``, hi: `Function \`powerLoop\` likho. \`base\` ki power \`exp\`, bina \`**\` aur \`Math.pow\`.

- \`powerLoop(2, 10)\` → \`1024\`
- \`powerLoop(5, 0)\` → \`1\`` }, starter: `function powerLoop(base, exp) {
  
}`, solution: `function powerLoop(base, exp) {
  let result = 1;
  for (let i = 0; i < exp; i++) {
    result *= base;
  }
  return result;
}`, test: 'return jsx({"f":"powerLoop","args":["2, 10","5, 0","3, 3"],"src":[["!/\\\\*\\\\*|Math\\\\.pow/","Use a loop, not ** or Math.pow","Loop use karo, ** ya Math.pow nahi"]]},["1024","1","27"]);' } },
    { exercise: { task: { en: `Write the function \`numberLine\`. It gives \`'1-2-3-4'\` for 4.

- \`numberLine(4)\` → \`"1-2-3-4"\`
- \`numberLine(1)\` → \`"1"\``, hi: `Function \`numberLine\` likho. 4 ke liye \`'1-2-3-4'\` de.

- \`numberLine(4)\` → \`"1-2-3-4"\`
- \`numberLine(1)\` → \`"1"\`` }, starter: `function numberLine(n) {
  
}`, solution: `function numberLine(n) {
  let text = '1';
  for (let i = 2; i <= n; i++) {
    text += \`-\${i}\`;
  }
  return text;
}`, test: 'return jsx({"f":"numberLine","args":["4","1","6"]},["\\"1-2-3-4\\"","\\"1\\"","\\"1-2-3-4-5-6\\""]);' } },
    { exercise: { task: { en: `Write the function \`countDivisors\`. How many numbers from 1 to \`n\` divide \`n\` without a rest?

- \`countDivisors(12)\` → \`6\`
- \`countDivisors(7)\` → \`2\``, hi: `Function \`countDivisors\` likho. 1 se \`n\` tak kitne numbers \`n\` ko poora bhaag dete hain?

- \`countDivisors(12)\` → \`6\`
- \`countDivisors(7)\` → \`2\`` }, starter: `function countDivisors(n) {
  
}`, solution: `function countDivisors(n) {
  let count = 0;
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) count++;
  }
  return count;
}`, test: 'return jsx({"f":"countDivisors","args":["12","7","1"]},["6","2","1"]);' } },
    { exercise: { task: { en: `Write the function \`isPrime\`. A prime number has exactly two divisors: 1 and itself.

- \`isPrime(7)\` → \`true\`
- \`isPrime(1)\` → \`false\``, hi: `Function \`isPrime\` likho. Prime number ke theek do divisors: 1 aur khud.

- \`isPrime(7)\` → \`true\`
- \`isPrime(1)\` → \`false\`` }, starter: `function isPrime(n) {
  
}`, solution: `function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}`, test: 'return jsx({"f":"isPrime","args":["7","1","12","97","2"]},["true","false","false","true","true"]);' } },
    { exercise: { task: { en: `Write the function \`fibonacci\`. 0, 1, 1, 2, 3, 5, 8 … each number is the sum of the two before. It gives number \`n\` (counted from 0).

- \`fibonacci(0)\` → \`0\`
- \`fibonacci(1)\` → \`1\``, hi: `Function \`fibonacci\` likho. 0, 1, 1, 2, 3, 5, 8 … har number pichhle do ka jod. Number \`n\` de (0 se ginti).

- \`fibonacci(0)\` → \`0\`
- \`fibonacci(1)\` → \`1\`` }, starter: `function fibonacci(n) {
  
}`, solution: `function fibonacci(n) {
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i++) {
    [a, b] = [b, a + b];
  }
  return a;
}`, test: 'return jsx({"f":"fibonacci","args":["0","1","6","20"]},["0","1","8","6765"]);' } },
    { exercise: { task: { en: `Write the function \`savings\`. You start with \`amount\` and get \`rate\` percent each year. How much after \`years\` years? Rounded to whole rupees.

- \`savings(1000, 10, 2)\` → \`1210\`
- \`savings(500, 7, 10)\` → \`984\``, hi: `Function \`savings\` likho. \`amount\` se shuru, har saal \`rate\` percent. \`years\` saal baad kitna? Poore rupaye mein round.

- \`savings(1000, 10, 2)\` → \`1210\`
- \`savings(500, 7, 10)\` → \`984\`` }, starter: `function savings(amount, rate, years) {
  
}`, solution: `function savings(amount, rate, years) {
  for (let i = 0; i < years; i++) {
    amount += (amount * rate) / 100;
  }
  return Math.round(amount);
}`, test: 'return jsx({"f":"savings","args":["1000, 10, 2","500, 7, 10","100, 5, 0"]},["1210","984","100"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`countUp\`: adds 1 to \`n\`: 1 + 2 + … + n.

- \`countUp(4)\` → \`10\`
- \`countUp(10)\` → \`55\``, hi: `**Galti dhoondho.** \`countUp\`: 1 se \`n\` tak jode: 1 + 2 + … + n.

- \`countUp(4)\` → \`10\`
- \`countUp(10)\` → \`55\`` }, starter: `function countUp(n) {
  let sum = 0;
  for (let i = 1; i < n; i++) {
    sum += i;
  }
  return sum;
}`, solution: `function countUp(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}`, test: 'return jsx({"f":"countUp","args":["4","10"]},["10","55"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`productTo\`: multiplies 1 × 2 × … × n.

- \`productTo(4)\` → \`24\`
- \`productTo(1)\` → \`1\``, hi: `**Galti dhoondho.** \`productTo\`: 1 × 2 × … × n guna kare.

- \`productTo(4)\` → \`24\`
- \`productTo(1)\` → \`1\`` }, starter: `function productTo(n) {
  let p = 0;
  for (let i = 1; i <= n; i++) {
    p *= i;
  }
  return p;
}`, solution: `function productTo(n) {
  let p = 1;
  for (let i = 1; i <= n; i++) {
    p *= i;
  }
  return p;
}`, test: 'return jsx({"f":"productTo","args":["4","1","6"]},["24","1","720"]);' } },
    { quiz: [{ q: { en: 'How many rounds has `for (let i = 0; i < 10; i++)`?', hi: '`for (let i = 0; i < 10; i++)` mein kitne rounds?' }, options: ['9', '10', '11'], answer: 1, why: { en: '0 to 9 are ten numbers.', hi: '0 se 9 das numbers hain.' } }, { q: { en: 'How many rounds has `for (let i = 1; i <= 10; i += 3)`?', hi: '`for (let i = 1; i <= 10; i += 3)` mein kitne rounds?' }, options: ['3', '4', '10'], answer: 1, why: { en: '1, 4, 7, 10.', hi: '1, 4, 7, 10.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let s = '';
for (let i = 3; i > 0; i--) s += i;
console.log(s);`, out: true, answer: '321', why: { en: 'i takes the values 3, 2, 1.', hi: 'i ki values 3, 2, 1.' } }] },
  ],
};
