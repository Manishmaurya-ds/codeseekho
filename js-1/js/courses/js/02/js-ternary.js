export default {
  id: 'js-ternary',
  title: { en: 'One question, two values: ? :', hi: 'Ek sawaal, do values: ? :' },
  blocks: [
    { en: `\`question ? valueIfYes : valueIfNo\` chooses one of two values. It is an expression, so you can write it wherever a value is needed: after \`=\`, after \`return\`, inside of \`\${ }\`.

You can chain several (\`a ? 1 : b ? 2 : 3\`), read from top to bottom. More than two in a row are hard to read, then an \`if\` (next section) is better.`, hi: `\`sawaal ? haanWaliValue : naWaliValue\` do values mein se ek chunta hai. Ye expression hai, isliye jahan value chahiye wahan likh sakte ho: \`=\` ke baad, \`return\` ke baad, \`\${ }\` ke andar.

Kai jod sakte ho (\`a ? 1 : b ? 2 : 3\`), upar se neeche padho. Do se zyada mushkil ho jaata hai, tab \`if\` (agla section) behtar.` },
    { title: { en: 'Small decisions inside of a line', hi: 'Line ke andar chhote faisle' }, code: `const count = 1;
console.log(\`\${count} item\${count === 1 ? '' : 's'}\`);

const temperature = 38;
const advice = temperature > 35 ? 'Stay inside' : 'Go out and play';
console.log(advice);

const marks = 72;
const grade = marks >= 90 ? 'A' : marks >= 60 ? 'B' : 'C';
console.log(grade);` },
    { exercise: { task: { en: `Write the function \`plural\`. It gives \`'1 apple'\`, but \`'2 apples'\` and \`'0 apples'\`.

- \`plural(1)\` → \`"1 apple"\`
- \`plural(2)\` → \`"2 apples"\``, hi: `Function \`plural\` likho. \`'1 apple'\` de, par \`'2 apples'\` aur \`'0 apples'\`.

- \`plural(1)\` → \`"1 apple"\`
- \`plural(2)\` → \`"2 apples"\`` }, starter: `function plural(n) {
  
}`, solution: `function plural(n) {
  return \`\${n} apple\${n === 1 ? '' : 's'}\`;
}`, test: 'return jsx({"f":"plural","args":["1","2","0"]},["\\"1 apple\\"","\\"2 apples\\"","\\"0 apples\\""]);' } },
    { exercise: { task: { en: `Write the function \`bigger\`. It gives the bigger one of two numbers, without \`Math.max\`.

- \`bigger(3, 9)\` → \`9\`
- \`bigger(9, 3)\` → \`9\``, hi: `Function \`bigger\` likho. Do numbers mein bada de, bina \`Math.max\`.

- \`bigger(3, 9)\` → \`9\`
- \`bigger(9, 3)\` → \`9\`` }, starter: `function bigger(a, b) {
  
}`, solution: `function bigger(a, b) {
  return a > b ? a : b;
}`, test: 'return jsx({"f":"bigger","args":["3, 9","9, 3","-1, -5"]},["9","9","-1"]);' } },
    { exercise: { task: { en: `Write the function \`absolute\`. It gives the number without its minus sign, without \`Math.abs\`.

- \`absolute(-5)\` → \`5\`
- \`absolute(5)\` → \`5\``, hi: `Function \`absolute\` likho. Number bina minus ke de, bina \`Math.abs\`.

- \`absolute(-5)\` → \`5\`
- \`absolute(5)\` → \`5\`` }, starter: `function absolute(n) {
  
}`, solution: `function absolute(n) {
  return n < 0 ? -n : n;
}`, test: 'return jsx({"f":"absolute","args":["-5","5","0"]},["5","5","0"]);' } },
    { exercise: { task: { en: `Write the function \`oddOrEven\`. It gives the text \`'odd'\` or \`'even'\`.

- \`oddOrEven(3)\` → \`"odd"\`
- \`oddOrEven(8)\` → \`"even"\``, hi: `Function \`oddOrEven\` likho. Text \`'odd'\` ya \`'even'\` de.

- \`oddOrEven(3)\` → \`"odd"\`
- \`oddOrEven(8)\` → \`"even"\`` }, starter: `function oddOrEven(n) {
  
}`, solution: `function oddOrEven(n) {
  return n % 2 === 0 ? 'even' : 'odd';
}`, test: 'return jsx({"f":"oddOrEven","args":["3","8","0"]},["\\"odd\\"","\\"even\\"","\\"even\\""]);' } },
    { exercise: { task: { en: `Write the function \`ticketPrice\`. Children under 12 pay 50, all others 120.

- \`ticketPrice(8)\` → \`50\`
- \`ticketPrice(12)\` → \`120\``, hi: `Function \`ticketPrice\` likho. 12 se chhote bachche 50 dete hain, baaki 120.

- \`ticketPrice(8)\` → \`50\`
- \`ticketPrice(12)\` → \`120\`` }, starter: `function ticketPrice(age) {
  
}`, solution: `function ticketPrice(age) {
  return age < 12 ? 50 : 120;
}`, test: 'return jsx({"f":"ticketPrice","args":["8","12","45"]},["50","120","120"]);' } },
    { exercise: { task: { en: `Write the function \`greetingByHour\`. Before 12 \`'Good morning'\`, before 18 \`'Good afternoon'\`, then \`'Good evening'\`.

- \`greetingByHour(9)\` → \`"Good morning"\`
- \`greetingByHour(15)\` → \`"Good afternoon"\``, hi: `Function \`greetingByHour\` likho. 12 se pehle \`'Good morning'\`, 18 se pehle \`'Good afternoon'\`, phir \`'Good evening'\`.

- \`greetingByHour(9)\` → \`"Good morning"\`
- \`greetingByHour(15)\` → \`"Good afternoon"\`` }, starter: `function greetingByHour(hour) {
  
}`, solution: `function greetingByHour(hour) {
  return hour < 12
    ? 'Good morning'
    : hour < 18
      ? 'Good afternoon'
      : 'Good evening';
}`, test: 'return jsx({"f":"greetingByHour","args":["9","15","21","12"]},["\\"Good morning\\"","\\"Good afternoon\\"","\\"Good evening\\"","\\"Good afternoon\\""]);' } },
    { exercise: { task: { en: `Write the function \`signOf\`. It gives 1 for positive numbers, -1 for negative ones and 0 for zero.

- \`signOf(12)\` → \`1\`
- \`signOf(-7)\` → \`-1\``, hi: `Function \`signOf\` likho. Positive ke liye 1, negative ke liye -1, zero ke liye 0.

- \`signOf(12)\` → \`1\`
- \`signOf(-7)\` → \`-1\`` }, starter: `function signOf(n) {
  
}`, solution: `function signOf(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}`, test: 'return jsx({"f":"signOf","args":["12","-7","0"]},["1","-1","0"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`shipping\`: costs nothing from 999 on, otherwise 49.

- \`shipping(999)\` → \`0\`
- \`shipping(500)\` → \`49\``, hi: `**Galti dhoondho.** \`shipping\`: 999 se free, warna 49.

- \`shipping(999)\` → \`0\`
- \`shipping(500)\` → \`49\`` }, starter: `function shipping(total) {
  return total >= 999 ? 49 : 0;
}`, solution: `function shipping(total) {
  return total >= 999 ? 0 : 49;
}`, test: 'return jsx({"f":"shipping","args":["999","500","1500"]},["0","49","0"]);' } },
    { quiz: [{ q: { en: `What is \`x\` after \`const x = 5 > 3 ? 'yes' : 'no';\`?`, hi: `\`const x = 5 > 3 ? 'yes' : 'no';\` ke baad \`x\`?` }, options: [`\`'yes'\``, `\`'no'\``, '`true`'], answer: 0, why: { en: 'The question is true, so the first value is taken.', hi: 'Sawaal true hai, isliye pehli value.' } }] },
  ],
};
