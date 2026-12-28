export default {
  id: 'js-ft-1',
  title: { en: 'Test 1: first steps', hi: 'Test 1: pehle kadam' },
  blocks: [
    { en: 'Rules for all tests: put the phone away, no looking things up, 60 minutes. 12 of 15 solved = passed. If it is fewer, do the matching chapter again and repeat the test in a week. The results are saved in your browser.', hi: 'Saare tests ke rules: phone door, kuch dekhna nahi, 60 minutes. 15 mein 12 = pass. Kam ho toh woh chapter dobara, ek hafte baad test phir. Results browser mein save hote hain.' },
    { exercise: { task: { en: `Write the function \`sum3\`. The sum of three numbers.

- \`sum3(1, 2, 3)\` → \`6\`
- \`sum3(-1, 1, 0)\` → \`0\``, hi: `Function \`sum3\` likho. Teen numbers ka jod.

- \`sum3(1, 2, 3)\` → \`6\`
- \`sum3(-1, 1, 0)\` → \`0\`` }, starter: `function sum3(a, b, c) {
  
}`, solution: `function sum3(a, b, c) {
  return a + b + c;
}`, test: 'return jsx({"f":"sum3","args":["1, 2, 3","-1, 1, 0"]},["6","0"]);' } },
    { exercise: { task: { en: `Write the function \`morningGreeting\`. \`'Good morning, Mia!'\` for a name.

- \`morningGreeting('Mia')\` → \`"Good morning, Mia!"\`
- \`morningGreeting('Dev')\` → \`"Good morning, Dev!"\``, hi: `Function \`morningGreeting\` likho. Naam ke liye \`'Good morning, Mia!'\`.

- \`morningGreeting('Mia')\` → \`"Good morning, Mia!"\`
- \`morningGreeting('Dev')\` → \`"Good morning, Dev!"\`` }, starter: `function morningGreeting(name) {
  
}`, solution: `function morningGreeting(name) {
  return \`Good morning, \${name}!\`;
}`, test: `return jsx({"f":"morningGreeting","args":["'Mia'","'Dev'"]},["\\"Good morning, Mia!\\"","\\"Good morning, Dev!\\""]);` } },
    { exercise: { task: { en: `Write the function \`inSeconds\`. Hours and minutes in seconds.

- \`inSeconds(1, 30)\` → \`5400\`
- \`inSeconds(0, 1)\` → \`60\``, hi: `Function \`inSeconds\` likho. Ghante aur minutes, seconds mein.

- \`inSeconds(1, 30)\` → \`5400\`
- \`inSeconds(0, 1)\` → \`60\`` }, starter: `function inSeconds(h, m) {
  
}`, solution: `function inSeconds(h, m) {
  return h * 3600 + m * 60;
}`, test: 'return jsx({"f":"inSeconds","args":["1, 30","0, 1"]},["5400","60"]);' } },
    { exercise: { task: { en: `Write the function \`isHot\`. Is it hotter than 35 degrees?

- \`isHot(36)\` → \`true\`
- \`isHot(35)\` → \`false\``, hi: `Function \`isHot\` likho. Kya 35 degree se zyada garmi hai?

- \`isHot(36)\` → \`true\`
- \`isHot(35)\` → \`false\`` }, starter: `function isHot(t) {
  
}`, solution: `function isHot(t) {
  return t > 35;
}`, test: 'return jsx({"f":"isHot","args":["36","35"]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`smallest\`. The smaller of two numbers, without \`Math\`.

- \`smallest(3, 5)\` → \`3\`
- \`smallest(9, 2)\` → \`2\``, hi: `Function \`smallest\` likho. Do numbers mein chhota, bina \`Math\`.

- \`smallest(3, 5)\` → \`3\`
- \`smallest(9, 2)\` → \`2\`` }, starter: `function smallest(a, b) {
  
}`, solution: `function smallest(a, b) {
  return a < b ? a : b;
}`, test: 'return jsx({"f":"smallest","args":["3, 5","9, 2"],"src":[["!/Math/","Without `Math`","Bina `Math`"]]},["3","2"]);' } },
    { exercise: { task: { en: `Write the function \`entryPrice\`. Entry: under 6 free (0), under 18 for 50, others 100.

- \`entryPrice(5)\` → \`0\`
- \`entryPrice(6)\` → \`50\``, hi: `Function \`entryPrice\` likho. Entry: 6 se kam free (0), 18 se kam 50, baaki 100.

- \`entryPrice(5)\` → \`0\`
- \`entryPrice(6)\` → \`50\`` }, starter: `function entryPrice(age) {
  
}`, solution: `function entryPrice(age) {
  return age < 6 ? 0 : age < 18 ? 50 : 100;
}`, test: 'return jsx({"f":"entryPrice","args":["5","6","18"]},["0","50","100"]);' } },
    { exercise: { task: { en: `Write the function \`firstLast\`. The first and the last letter of a word together.

- \`firstLast('Jaipur')\` → \`"Jr"\`
- \`firstLast('a')\` → \`"aa"\``, hi: `Function \`firstLast\` likho. Word ka pehla aur aakhri letter saath.

- \`firstLast('Jaipur')\` → \`"Jr"\`
- \`firstLast('a')\` → \`"aa"\`` }, starter: `function firstLast(w) {
  
}`, solution: `function firstLast(w) {
  return w[0] + w[w.length - 1];
}`, test: `return jsx({"f":"firstLast","args":["'Jaipur'","'a'"]},["\\"Jr\\"","\\"aa\\""]);` } },
    { exercise: { task: { en: `Write the function \`repeatDash\`. \`n\` dashes: \`'-----'\`. With a loop.

- \`repeatDash(5)\` → \`"-----"\`
- \`repeatDash(0)\` → \`""\``, hi: `Function \`repeatDash\` likho. \`n\` dashes: \`'-----'\`. Loop se.

- \`repeatDash(5)\` → \`"-----"\`
- \`repeatDash(0)\` → \`""\`` }, starter: `function repeatDash(n) {
  
}`, solution: `function repeatDash(n) {
  let s = '';
  for (let i = 0; i < n; i++) s += '-';
  return s;
}`, test: 'return jsx({"f":"repeatDash","args":["5","0"]},["\\"-----\\"","\\"\\""]);' } },
    { exercise: { task: { en: `Write the function \`countDownText\`. From \`n\` down to 1 as text with spaces: \`'3 2 1'\`.

- \`countDownText(3)\` → \`"3 2 1"\`
- \`countDownText(1)\` → \`"1"\``, hi: `Function \`countDownText\` likho. \`n\` se 1 tak text, spaces ke saath: \`'3 2 1'\`.

- \`countDownText(3)\` → \`"3 2 1"\`
- \`countDownText(1)\` → \`"1"\`` }, starter: `function countDownText(n) {
  
}`, solution: `function countDownText(n) {
  const out = [];
  for (let i = n; i > 0; i--) out.push(i);
  return out.join(' ');
}`, test: 'return jsx({"f":"countDownText","args":["3","1"]},["\\"3 2 1\\"","\\"1\\""]);' } },
    { exercise: { task: { en: `Write the function \`evenSum\`. The sum of all even numbers up to \`n\`.

- \`evenSum(6)\` → \`12\`
- \`evenSum(7)\` → \`12\``, hi: `Function \`evenSum\` likho. \`n\` tak ke saare even numbers ka jod.

- \`evenSum(6)\` → \`12\`
- \`evenSum(7)\` → \`12\`` }, starter: `function evenSum(n) {
  
}`, solution: `function evenSum(n) {
  let s = 0;
  for (let i = 2; i <= n; i += 2) s += i;
  return s;
}`, test: 'return jsx({"f":"evenSum","args":["6","7","1"]},["12","12","0"]);' } },
    { exercise: { task: { en: `Write the function \`leapYear\`. Leap year? Divisible by 4, but not by 100, except by 400.

- \`leapYear(2024)\` → \`true\`
- \`leapYear(1900)\` → \`false\``, hi: `Function \`leapYear\` likho. Leap year? 4 se bhaag, 100 se nahi, 400 se haan.

- \`leapYear(2024)\` → \`true\`
- \`leapYear(1900)\` → \`false\`` }, starter: `function leapYear(y) {
  
}`, solution: `function leapYear(y) {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}`, test: 'return jsx({"f":"leapYear","args":["2024","1900","2000"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`digitsIn\`. How many digits has a whole number (≥ 0)?

- \`digitsIn(0)\` → \`1\`
- \`digitsIn(42)\` → \`2\``, hi: `Function \`digitsIn\` likho. Poore number (≥ 0) mein kitne digits?

- \`digitsIn(0)\` → \`1\`
- \`digitsIn(42)\` → \`2\`` }, starter: `function digitsIn(n) {
  
}`, solution: `function digitsIn(n) {
  return String(n).length;
}`, test: 'return jsx({"f":"digitsIn","args":["0","42","12345"]},["1","2","5"]);' } },
    { exercise: { task: { en: `Write the function \`swappedPair\`. Two values in an array, swapped.

- \`swappedPair(1, 'a')\` → \`["a", 1]\`
- \`swappedPair(true, false)\` → \`[false, true]\``, hi: `Function \`swappedPair\` likho. Do values array mein, ulta karke.

- \`swappedPair(1, 'a')\` → \`["a", 1]\`
- \`swappedPair(true, false)\` → \`[false, true]\`` }, starter: `function swappedPair(a, b) {
  
}`, solution: `function swappedPair(a, b) {
  return [b, a];
}`, test: `return jsx({"f":"swappedPair","args":["1, 'a'","true, false"]},["[\\"a\\", 1]","[false, true]"]);` } },
    { exercise: { task: { en: `Write the function \`yesNo\`. \`'yes'\` in any spelling (\`'YES'\`, \`' Yes '\`) gives true.

- \`yesNo(' Yes ')\` → \`true\`
- \`yesNo('no')\` → \`false\``, hi: `Function \`yesNo\` likho. \`'yes'\` kisi bhi tarah (\`'YES'\`, \`' Yes '\`) true.

- \`yesNo(' Yes ')\` → \`true\`
- \`yesNo('no')\` → \`false\`` }, starter: `function yesNo(t) {
  
}`, solution: `function yesNo(t) {
  return t.trim().toLowerCase() === 'yes';
}`, test: `return jsx({"f":"yesNo","args":["' Yes '","'no'","'YES'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`tableRow\`. The row of the times table of \`n\`: \`[n, 2n, … 10n]\`.

- \`tableRow(7)\` → \`[7, 14, 21, 28, 35, 42, 49, 56, 63, 70]\`
- \`tableRow(1)\` → \`[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\``, hi: `Function \`tableRow\` likho. \`n\` ka pahaada: \`[n, 2n, … 10n]\`.

- \`tableRow(7)\` → \`[7, 14, 21, 28, 35, 42, 49, 56, 63, 70]\`
- \`tableRow(1)\` → \`[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\`` }, starter: `function tableRow(n) {
  
}`, solution: `function tableRow(n) {
  return Array.from({ length: 10 }, (_, i) => n * (i + 1));
}`, test: 'return jsx({"f":"tableRow","args":["7","1"]},["[7, 14, 21, 28, 35, 42, 49, 56, 63, 70]","[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]"]);' } },
  ],
};
