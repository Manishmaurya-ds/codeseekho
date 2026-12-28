export default {
  id: 'js-values-practice',
  title: { en: 'Practice: values and operators', hi: 'Practice: values aur operators' },
  blocks: [
    { en: 'Mixed problems, from easy to hard. Everything can be solved with what you know now.', hi: 'Mixed problems, easy se hard. Sab kuch ab tak seekhe hue se ho jaata hai.' },
    { exercise: { task: { en: `Write the function \`secondsIn\`. How many seconds are in \`h\` hours, \`m\` minutes and \`s\` seconds?

- \`secondsIn(1, 0, 0)\` → \`3600\`
- \`secondsIn(0, 2, 5)\` → \`125\``, hi: `Function \`secondsIn\` likho. \`h\` ghante, \`m\` minute, \`s\` second mein kitne seconds?

- \`secondsIn(1, 0, 0)\` → \`3600\`
- \`secondsIn(0, 2, 5)\` → \`125\`` }, starter: `function secondsIn(h, m, s) {
  
}`, solution: `function secondsIn(h, m, s) {
  return h * 3600 + m * 60 + s;
}`, test: 'return jsx({"f":"secondsIn","args":["1, 0, 0","0, 2, 5","2, 30, 15"]},["3600","125","9015"]);' } },
    { exercise: { task: { en: `Write the function \`bmi\`. Body mass index: weight in kg divided by the height in metres squared. One digit after the point, as number: \`Number(x.toFixed(1))\`.

- \`bmi(70, 1.75)\` → \`22.9\`
- \`bmi(50, 1.6)\` → \`19.5\``, hi: `Function \`bmi\` likho. BMI: kg weight bhaag (metre height ka square). Point ke baad ek digit, number mein: \`Number(x.toFixed(1))\`.

- \`bmi(70, 1.75)\` → \`22.9\`
- \`bmi(50, 1.6)\` → \`19.5\`` }, starter: `function bmi(kg, m) {
  
}`, solution: `function bmi(kg, m) {
  return Number((kg / m ** 2).toFixed(1));
}`, test: 'return jsx({"f":"bmi","args":["70, 1.75","50, 1.6"]},["22.9","19.5"]);' } },
    { exercise: { task: { en: `Write the function \`simpleInterest\`. Interest = amount × rate × years / 100.

- \`simpleInterest(10000, 7, 2)\` → \`1400\`
- \`simpleInterest(500, 10, 1)\` → \`50\``, hi: `Function \`simpleInterest\` likho. Interest = amount × rate × years / 100.

- \`simpleInterest(10000, 7, 2)\` → \`1400\`
- \`simpleInterest(500, 10, 1)\` → \`50\`` }, starter: `function simpleInterest(amount, rate, years) {
  
}`, solution: `function simpleInterest(amount, rate, years) {
  return (amount * rate * years) / 100;
}`, test: 'return jsx({"f":"simpleInterest","args":["10000, 7, 2","500, 10, 1"]},["1400","50"]);' } },
    { exercise: { task: { en: `Write the function \`splitBill\`. Each of \`n\` friends pays the same, plus 5 rupees tip.

- \`splitBill(1000, 4)\` → \`255\`
- \`splitBill(99, 3)\` → \`38\``, hi: `Function \`splitBill\` likho. \`n\` doston mein barabar, plus har ek 5 rupaye tip.

- \`splitBill(1000, 4)\` → \`255\`
- \`splitBill(99, 3)\` → \`38\`` }, starter: `function splitBill(bill, n) {
  
}`, solution: `function splitBill(bill, n) {
  return bill / n + 5;
}`, test: 'return jsx({"f":"splitBill","args":["1000, 4","99, 3"]},["255","38"]);' } },
    { exercise: { task: { en: `Write the function \`boxesNeeded\`. \`eggs\` are packed into boxes of 12. How many boxes are needed so that all fit?

- \`boxesNeeded(24)\` → \`2\`
- \`boxesNeeded(25)\` → \`3\``, hi: `Function \`boxesNeeded\` likho. \`eggs\` 12 ke boxes mein. Sab aa jaayein, kitne boxes chahiye?

- \`boxesNeeded(24)\` → \`2\`
- \`boxesNeeded(25)\` → \`3\`` }, starter: `function boxesNeeded(eggs) {
  
}`, solution: `function boxesNeeded(eggs) {
  return (eggs + ((12 - (eggs % 12)) % 12)) / 12;
}`, test: 'return jsx({"f":"boxesNeeded","args":["24","25","1","0"]},["2","3","1","0"]);' } },
    { exercise: { task: { en: `Write the function \`swapDigits\`. A number with two digits comes in. It gives the number with the digits swapped.

- \`swapDigits(27)\` → \`72\`
- \`swapDigits(80)\` → \`8\``, hi: `Function \`swapDigits\` likho. Do digit ka number aata hai. Digits badal kar number de.

- \`swapDigits(27)\` → \`72\`
- \`swapDigits(80)\` → \`8\`` }, starter: `function swapDigits(n) {
  
}`, solution: `function swapDigits(n) {
  return (n % 10) * 10 + (n - (n % 10)) / 10;
}`, test: 'return jsx({"f":"swapDigits","args":["27","80","11"]},["72","8","11"]);' } },
    { exercise: { task: { en: `Write the function \`isPerfectSquareRoot\`. It says whether \`r\` times \`r\` is exactly \`n\`.

- \`isPerfectSquareRoot(49, 7)\` → \`true\`
- \`isPerfectSquareRoot(50, 7)\` → \`false\``, hi: `Function \`isPerfectSquareRoot\` likho. Kya \`r\` guna \`r\` theek \`n\` hai?

- \`isPerfectSquareRoot(49, 7)\` → \`true\`
- \`isPerfectSquareRoot(50, 7)\` → \`false\`` }, starter: `function isPerfectSquareRoot(n, r) {
  
}`, solution: `function isPerfectSquareRoot(n, r) {
  return r * r === n;
}`, test: 'return jsx({"f":"isPerfectSquareRoot","args":["49, 7","50, 7","0, 0"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`minutesLate\`. Both times are minutes since midnight. It gives how many minutes the train is late, but never a negative number.

- \`minutesLate(600, 615)\` → \`15\`
- \`minutesLate(600, 590)\` → \`0\``, hi: `Function \`minutesLate\` likho. Dono time aadhi raat se minutes hain. Train kitne minute late, par negative kabhi nahi.

- \`minutesLate(600, 615)\` → \`15\`
- \`minutesLate(600, 590)\` → \`0\`` }, starter: `function minutesLate(planned, actual) {
  
}`, solution: `function minutesLate(planned, actual) {
  return actual > planned ? actual - planned : 0;
}`, test: 'return jsx({"f":"minutesLate","args":["600, 615","600, 590","0, 0"]},["15","0","0"]);' } },
    { exercise: { task: { en: `Write the function \`changeCoins\`. For an amount it gives the number of 10-rupee coins as a whole number (the rest is ignored).

- \`changeCoins(57)\` → \`5\`
- \`changeCoins(100)\` → \`10\``, hi: `Function \`changeCoins\` likho. Amount ke liye 10 rupaye ke kitne sikke (poora number, baaki chhodo).

- \`changeCoins(57)\` → \`5\`
- \`changeCoins(100)\` → \`10\`` }, starter: `function changeCoins(amount) {
  
}`, solution: `function changeCoins(amount) {
  return (amount - (amount % 10)) / 10;
}`, test: 'return jsx({"f":"changeCoins","args":["57","100","9"]},["5","10","0"]);' } },
    { exercise: { task: { en: `Write the function \`clockAngle\`. The hand for the minutes: which angle (0 to 360) does it have at minute \`m\`?

- \`clockAngle(15)\` → \`90\`
- \`clockAngle(0)\` → \`0\``, hi: `Function \`clockAngle\` likho. Minute wali sui: minute \`m\` par kya angle (0 se 360)?

- \`clockAngle(15)\` → \`90\`
- \`clockAngle(0)\` → \`0\`` }, starter: `function clockAngle(m) {
  
}`, solution: `function clockAngle(m) {
  return m * 6;
}`, test: 'return jsx({"f":"clockAngle","args":["15","0","45"]},["90","0","270"]);' } },
    { exercise: { task: { en: `Write the function \`sameParity\`. It says whether both numbers are even or both are odd.

- \`sameParity(2, 8)\` → \`true\`
- \`sameParity(3, 5)\` → \`true\``, hi: `Function \`sameParity\` likho. Kya dono even hain ya dono odd?

- \`sameParity(2, 8)\` → \`true\`
- \`sameParity(3, 5)\` → \`true\`` }, starter: `function sameParity(a, b) {
  
}`, solution: `function sameParity(a, b) {
  return a % 2 === b % 2;
}`, test: 'return jsx({"f":"sameParity","args":["2, 8","3, 5","2, 3"]},["true","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`middleOfThree\`. It gives the number in the middle of three (neither the smallest nor the biggest).

- \`middleOfThree(3, 1, 2)\` → \`2\`
- \`middleOfThree(10, 30, 20)\` → \`20\``, hi: `Function \`middleOfThree\` likho. Teen mein beech ka number de (na sabse chhota, na bada).

- \`middleOfThree(3, 1, 2)\` → \`2\`
- \`middleOfThree(10, 30, 20)\` → \`20\`` }, starter: `function middleOfThree(a, b, c) {
  
}`, solution: `function middleOfThree(a, b, c) {
  return (a >= b && a <= c) || (a >= c && a <= b)
    ? a
    : (b >= a && b <= c) || (b >= c && b <= a)
      ? b
      : c;
}`, test: 'return jsx({"f":"middleOfThree","args":["3, 1, 2","10, 30, 20","5, 5, 9"]},["2","20","5"]);' } },
    { exercise: { task: { en: `Write the function \`feeFor\`. School fee: 1000, minus 10 % for a second child, minus 25 % from the third child on.

- \`feeFor(1)\` → \`1000\`
- \`feeFor(2)\` → \`900\``, hi: `Function \`feeFor\` likho. School fee: 1000, doosre bachche par 10 % kam, teesre se 25 % kam.

- \`feeFor(1)\` → \`1000\`
- \`feeFor(2)\` → \`900\`` }, starter: `function feeFor(child) {
  
}`, solution: `function feeFor(child) {
  return child === 1 ? 1000 : child === 2 ? 900 : 750;
}`, test: 'return jsx({"f":"feeFor","args":["1","2","3","5"]},["1000","900","750","750"]);' } },
    { exercise: { task: { en: `Write the function \`hoursText\`. 90 minutes become \`'1h 30m'\`, 45 minutes \`'0h 45m'\`.

- \`hoursText(90)\` → \`"1h 30m"\`
- \`hoursText(45)\` → \`"0h 45m"\``, hi: `Function \`hoursText\` likho. 90 minute \`'1h 30m'\`, 45 minute \`'0h 45m'\`.

- \`hoursText(90)\` → \`"1h 30m"\`
- \`hoursText(45)\` → \`"0h 45m"\`` }, starter: `function hoursText(min) {
  
}`, solution: `function hoursText(min) {
  return \`\${(min - (min % 60)) / 60}h \${min % 60}m\`;
}`, test: 'return jsx({"f":"hoursText","args":["90","45","120"]},["\\"1h 30m\\"","\\"0h 45m\\"","\\"2h 0m\\""]);' } },
    { exercise: { task: { en: `Write the function \`isMagic\`. A number is magic when it can be divided by 3 or 5, but not by both.

- \`isMagic(9)\` → \`true\`
- \`isMagic(10)\` → \`true\``, hi: `Function \`isMagic\` likho. Number magic hai jab 3 ya 5 se bhaag ho, par dono se nahi.

- \`isMagic(9)\` → \`true\`
- \`isMagic(10)\` → \`true\`` }, starter: `function isMagic(n) {
  
}`, solution: `function isMagic(n) {
  return (n % 3 === 0) !== (n % 5 === 0);
}`, test: 'return jsx({"f":"isMagic","args":["9","10","15","7"]},["true","true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`triangleKind\`. It gives \`'equilateral'\` (three equal sides), \`'isosceles'\` (two) or \`'scalene'\` (none).

- \`triangleKind(3, 3, 3)\` → \`"equilateral"\`
- \`triangleKind(3, 4, 3)\` → \`"isosceles"\``, hi: `Function \`triangleKind\` likho. \`'equilateral'\` (teeno side barabar), \`'isosceles'\` (do), \`'scalene'\` (koi nahi).

- \`triangleKind(3, 3, 3)\` → \`"equilateral"\`
- \`triangleKind(3, 4, 3)\` → \`"isosceles"\`` }, starter: `function triangleKind(a, b, c) {
  
}`, solution: `function triangleKind(a, b, c) {
  return a === b && b === c
    ? 'equilateral'
    : a === b || b === c || a === c
      ? 'isosceles'
      : 'scalene';
}`, test: 'return jsx({"f":"triangleKind","args":["3, 3, 3","3, 4, 3","3, 4, 5"]},["\\"equilateral\\"","\\"isosceles\\"","\\"scalene\\""]);' } },
    { exercise: { task: { en: `Write the function \`roundTo5\`. It rounds a whole number to the next multiple of 5 **below**.

- \`roundTo5(23)\` → \`20\`
- \`roundTo5(25)\` → \`25\``, hi: `Function \`roundTo5\` likho. Poore number ko **neeche** wale 5 ke multiple par.

- \`roundTo5(23)\` → \`20\`
- \`roundTo5(25)\` → \`25\`` }, starter: `function roundTo5(n) {
  
}`, solution: `function roundTo5(n) {
  return n - (n % 5);
}`, test: 'return jsx({"f":"roundTo5","args":["23","25","4"]},["20","25","0"]);' } },
    { exercise: { task: { en: `Write the function \`compoundTwoYears\`. An amount grows by \`rate\` percent, two years in a row.

- \`compoundTwoYears(1000, 10)\` → \`1210\`
- \`compoundTwoYears(500, 0)\` → \`500\``, hi: `Function \`compoundTwoYears\` likho. Amount do saal lagataar \`rate\` percent badhta hai.

- \`compoundTwoYears(1000, 10)\` → \`1210\`
- \`compoundTwoYears(500, 0)\` → \`500\`` }, starter: `function compoundTwoYears(amount, rate) {
  
}`, solution: `function compoundTwoYears(amount, rate) {
  return amount * (1 + rate / 100) ** 2;
}`, test: 'return jsx({"f":"compoundTwoYears","args":["1000, 10","500, 0","200, 50"]},["1210","500","450"]);' } },
    { exercise: { task: { en: `Write the function \`timeLeft\`. It is \`h\` o'clock and \`m\` minutes. How many minutes until midnight?

- \`timeLeft(23, 30)\` → \`30\`
- \`timeLeft(0, 0)\` → \`1440\``, hi: `Function \`timeLeft\` likho. \`h\` baje \`m\` minute hue hain. Aadhi raat tak kitne minute?

- \`timeLeft(23, 30)\` → \`30\`
- \`timeLeft(0, 0)\` → \`1440\`` }, starter: `function timeLeft(h, m) {
  
}`, solution: `function timeLeft(h, m) {
  return 24 * 60 - (h * 60 + m);
}`, test: 'return jsx({"f":"timeLeft","args":["23, 30","0, 0","12, 15"]},["30","1440","705"]);' } },
    { exercise: { task: { en: `Write the function \`signsDiffer\`. It says whether one number is negative and the other one positive.

- \`signsDiffer(-1, 5)\` → \`true\`
- \`signsDiffer(2, 3)\` → \`false\``, hi: `Function \`signsDiffer\` likho. Kya ek negative aur doosra positive hai?

- \`signsDiffer(-1, 5)\` → \`true\`
- \`signsDiffer(2, 3)\` → \`false\`` }, starter: `function signsDiffer(a, b) {
  
}`, solution: `function signsDiffer(a, b) {
  return a * b < 0;
}`, test: 'return jsx({"f":"signsDiffer","args":["-1, 5","2, 3","-4, -9","0, -3"]},["true","false","false","false"]);' } },
  ],
};
