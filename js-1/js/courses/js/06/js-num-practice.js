export default {
  id: 'js-num-practice',
  title: { en: 'Practice: numbers', hi: 'Practice: numbers' },
  blocks: [
    { en: 'Problems from mathematics, money and technology.', hi: 'Maths, paise aur technology ke problems.' },
    { exercise: { task: { en: `Write the function \`emi\`. The monthly rate of a loan: P × r × (1+r)^n / ((1+r)^n − 1), with the monthly rate r = yearly percent / 1200 and n months. Whole rupees.

- \`emi(100000, 12, 12)\` → \`8885\`
- \`emi(500000, 8.5, 60)\` → \`10258\``, hi: `Function \`emi\` likho. Loan ki monthly kisht: P × r × (1+r)^n / ((1+r)^n − 1), monthly rate r = saalana percent / 1200, n months. Poore rupaye.

- \`emi(100000, 12, 12)\` → \`8885\`
- \`emi(500000, 8.5, 60)\` → \`10258\`` }, starter: `function emi(amount, yearly, months) {
  
}`, solution: `function emi(amount, yearly, months) {
  const r = yearly / 1200;
  const f = (1 + r) ** months;
  return Math.round((amount * r * f) / (f - 1));
}`, test: 'return jsx({"f":"emi","args":["100000, 12, 12","500000, 8.5, 60"]},["8885","10258"]);' } },
    { exercise: { task: { en: `Write the function \`medianOf\`. The middle of the sorted list; with an even count the average of the two in the middle.

- \`medianOf([5, 1, 3])\` → \`3\`
- \`medianOf([4, 1, 3, 2])\` → \`2.5\``, hi: `Function \`medianOf\` likho. Sort ki hui list ka beech; even ginti par beech ke do ka average.

- \`medianOf([5, 1, 3])\` → \`3\`
- \`medianOf([4, 1, 3, 2])\` → \`2.5\`` }, starter: `function medianOf(list) {
  
}`, solution: `function medianOf(list) {
  const s = [...list].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}`, test: 'return jsx({"f":"medianOf","args":["[5, 1, 3]","[4, 1, 3, 2]","[7]"]},["3","2.5","7"]);' } },
    { exercise: { task: { en: `Write the function \`standardDeviation\`. How far do the values lie from the average? Root of the average of the squared differences, 2 digits.

- \`standardDeviation([2, 4, 4, 4, 5, 5, 7, 9])\` → \`2\`
- \`standardDeviation([5, 5])\` → \`0\``, hi: `Function \`standardDeviation\` likho. Values average se kitni door? Squared antar ke average ka root, 2 digits.

- \`standardDeviation([2, 4, 4, 4, 5, 5, 7, 9])\` → \`2\`
- \`standardDeviation([5, 5])\` → \`0\`` }, starter: `function standardDeviation(list) {
  
}`, solution: `function standardDeviation(list) {
  const avg = list.reduce((a, b) => a + b) / list.length;
  const v = list.reduce((s, x) => s + (x - avg) ** 2, 0) / list.length;
  return Number(Math.sqrt(v).toFixed(2));
}`, test: 'return jsx({"f":"standardDeviation","args":["[2, 4, 4, 4, 5, 5, 7, 9]","[5, 5]"]},["2","0"]);' } },
    { exercise: { task: { en: `Write the function \`luhnValid\`. Check a card number: from the right, double every second digit (minus 9 if above 9); the sum must be divisible by 10.

- \`luhnValid('4539578763621486')\` → \`true\`
- \`luhnValid('1234567812345678')\` → \`false\``, hi: `Function \`luhnValid\` likho. Card number jaancho: right se har doosra digit dugna (9 se upar ho toh minus 9); jod 10 se bhaag ho.

- \`luhnValid('4539578763621486')\` → \`true\`
- \`luhnValid('1234567812345678')\` → \`false\`` }, starter: `function luhnValid(number) {
  
}`, solution: `function luhnValid(number) {
  let sum = 0;
  const digits = [...number].reverse().map(Number);
  digits.forEach((d, i) => {
    if (i % 2) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  });
  return sum % 10 === 0;
}`, test: `return jsx({"f":"luhnValid","args":["'4539578763621486'","'1234567812345678'","'0'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`isbnValid\`. A 13-digit book number is valid when the digits, multiplied by 1, 3, 1, 3 …, have a sum divisible by 10.

- \`isbnValid('9780306406157')\` → \`true\`
- \`isbnValid('9780306406158')\` → \`false\``, hi: `Function \`isbnValid\` likho. 13 digit ka book number sahi jab digits guna 1, 3, 1, 3 … ka jod 10 se bhaag ho.

- \`isbnValid('9780306406157')\` → \`true\`
- \`isbnValid('9780306406158')\` → \`false\`` }, starter: `function isbnValid(isbn) {
  
}`, solution: `function isbnValid(isbn) {
  return (
    [...isbn].reduce((s, d, i) => s + d * (i % 2 ? 3 : 1), 0) % 10 === 0
  );
}`, test: `return jsx({"f":"isbnValid","args":["'9780306406157'","'9780306406158'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`moveWithin\`. A value moves by \`step\`, but in a ring from 0 to \`size - 1\`: after the last comes 0, before 0 the last.

- \`moveWithin(4, 1, 5)\` → \`0\`
- \`moveWithin(0, -1, 5)\` → \`4\``, hi: `Function \`moveWithin\` likho. Value \`step\` khiskti hai, par 0 se \`size - 1\` ki ring mein: aakhri ke baad 0, 0 se pehle aakhri.

- \`moveWithin(4, 1, 5)\` → \`0\`
- \`moveWithin(0, -1, 5)\` → \`4\`` }, starter: `function moveWithin(value, step, size) {
  
}`, solution: `function moveWithin(value, step, size) {
  return (((value + step) % size) + size) % size;
}`, test: 'return jsx({"f":"moveWithin","args":["4, 1, 5","0, -1, 5","2, 12, 5","0, -7, 5"]},["0","4","4","3"]);' } },
    { exercise: { task: { en: `Write the function \`mapRange\`. A value from one range into another: 5 of 0–10 becomes 50 of 0–100.

- \`mapRange(5, 0, 10, 0, 100)\` → \`50\`
- \`mapRange(0, -1, 1, 0, 255)\` → \`127.5\``, hi: `Function \`mapRange\` likho. Value ek range se doosri mein: 0–10 ka 5, 0–100 mein 50.

- \`mapRange(5, 0, 10, 0, 100)\` → \`50\`
- \`mapRange(0, -1, 1, 0, 255)\` → \`127.5\`` }, starter: `function mapRange(x, a, b, c, d) {
  
}`, solution: `function mapRange(x, a, b, c, d) {
  return c + ((x - a) / (b - a)) * (d - c);
}`, test: 'return jsx({"f":"mapRange","args":["5, 0, 10, 0, 100","0, -1, 1, 0, 255","15, 10, 20, 100, 200"]},["50","127.5","150"]);' } },
    { exercise: { task: { en: `Write the function \`mix\`. Between two numbers: t = 0 gives a, t = 1 gives b, 0.5 the middle.

- \`mix(10, 20, 0.5)\` → \`15\`
- \`mix(0, 100, 0.25)\` → \`25\``, hi: `Function \`mix\` likho. Do numbers ke beech: t = 0 par a, t = 1 par b, 0.5 par beech.

- \`mix(10, 20, 0.5)\` → \`15\`
- \`mix(0, 100, 0.25)\` → \`25\`` }, starter: `function mix(a, b, t) {
  
}`, solution: `function mix(a, b, t) {
  return a + (b - a) * t;
}`, test: 'return jsx({"f":"mix","args":["10, 20, 0.5","0, 100, 0.25","5, 5, 0.9"]},["15","25","5"]);' } },
    { exercise: { task: { en: `Write the function \`triangleArea\`. The area from three sides (s = half of the perimeter, root of s(s−a)(s−b)(s−c)), 2 digits.

- \`triangleArea(3, 4, 5)\` → \`6\`
- \`triangleArea(5, 5, 6)\` → \`12\``, hi: `Function \`triangleArea\` likho. Teen sides se area (s = aadha perimeter, s(s−a)(s−b)(s−c) ka root), 2 digits.

- \`triangleArea(3, 4, 5)\` → \`6\`
- \`triangleArea(5, 5, 6)\` → \`12\`` }, starter: `function triangleArea(a, b, c) {
  
}`, solution: `function triangleArea(a, b, c) {
  const s = (a + b + c) / 2;
  return Number(Math.sqrt(s * (s - a) * (s - b) * (s - c)).toFixed(2));
}`, test: 'return jsx({"f":"triangleArea","args":["3, 4, 5","5, 5, 6"]},["6","12"]);' } },
    { exercise: { task: { en: `Write the function \`quadratic\`. It solves a·x² + b·x + c = 0 and gives the solutions as a sorted list (two, one or none).

- \`quadratic(1, -3, 2)\` → \`[1, 2]\`
- \`quadratic(1, 2, 1)\` → \`[-1]\``, hi: `Function \`quadratic\` likho. a·x² + b·x + c = 0 hal kare, solutions sorted list mein (do, ek ya koi nahi).

- \`quadratic(1, -3, 2)\` → \`[1, 2]\`
- \`quadratic(1, 2, 1)\` → \`[-1]\`` }, starter: `function quadratic(a, b, c) {
  
}`, solution: `function quadratic(a, b, c) {
  const d = b * b - 4 * a * c;
  if (d < 0) return [];
  if (d === 0) return [-b / (2 * a)];
  const r = Math.sqrt(d);
  return [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort((x, y) => x - y);
}`, test: 'return jsx({"f":"quadratic","args":["1, -3, 2","1, 2, 1","1, 0, 1"]},["[1, 2]","[-1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`numberInWords\`. It writes 0 to 99 as English words: 42 gives \`'forty-two'\`.

- \`numberInWords(42)\` → \`"forty-two"\`
- \`numberInWords(7)\` → \`"seven"\``, hi: `Function \`numberInWords\` likho. 0 se 99 English words mein: 42 se \`'forty-two'\`.

- \`numberInWords(42)\` → \`"forty-two"\`
- \`numberInWords(7)\` → \`"seven"\`` }, starter: `function numberInWords(n) {
  
}`, solution: `function numberInWords(n) {
  const small =
    'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(
      ' ',
    );
  const tens =
    '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  if (n < 20) return small[n];
  return tens[Math.floor(n / 10)] + (n % 10 ? \`-\${small[n % 10]}\` : '');
}`, test: 'return jsx({"f":"numberInWords","args":["42","7","90","13"]},["\\"forty-two\\"","\\"seven\\"","\\"ninety\\"","\\"thirteen\\""]);' } },
    { exercise: { task: { en: `Write the function \`pascalRow\`. Row \`n\` of the triangle in which each number is the sum of the two above it: 0 gives \`[1]\`, 4 gives \`[1, 4, 6, 4, 1]\`.

- \`pascalRow(4)\` → \`[1, 4, 6, 4, 1]\`
- \`pascalRow(0)\` → \`[1]\``, hi: `Function \`pascalRow\` likho. Triangle ki row \`n\` jisme har number upar ke do ka jod: 0 se \`[1]\`, 4 se \`[1, 4, 6, 4, 1]\`.

- \`pascalRow(4)\` → \`[1, 4, 6, 4, 1]\`
- \`pascalRow(0)\` → \`[1]\`` }, starter: `function pascalRow(n) {
  
}`, solution: `function pascalRow(n) {
  let row = [1];
  for (let i = 0; i < n; i++)
    row = [1, ...row.slice(1).map((x, k) => x + row[k]), 1];
  return row;
}`, test: 'return jsx({"f":"pascalRow","args":["4","0","1","6"]},["[1, 4, 6, 4, 1]","[1]","[1, 1]","[1, 6, 15, 20, 15, 6, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`ageInDays\`. How many days old is somebody after \`years\` years, \`months\` months of 30 days and \`days\` days? A year has 365.25 days; whole number.

- \`ageInDays(20, 0, 0)\` → \`7305\`
- \`ageInDays(1, 2, 3)\` → \`428\``, hi: `Function \`ageInDays\` likho. \`years\` saal, 30 din ke \`months\` mahine aur \`days\` din baad kitne din ka? Saal 365.25 din; poora number.

- \`ageInDays(20, 0, 0)\` → \`7305\`
- \`ageInDays(1, 2, 3)\` → \`428\`` }, starter: `function ageInDays(years, months, days) {
  
}`, solution: `function ageInDays(years, months, days) {
  return Math.floor(years * 365.25 + months * 30 + days);
}`, test: 'return jsx({"f":"ageInDays","args":["20, 0, 0","1, 2, 3"]},["7305","428"]);' } },
    { exercise: { task: { en: `Write the function \`fuelCost\`. \`km\` kilometres, the car needs \`litres\` per 100 km, one litre costs \`price\`. 2 digits.

- \`fuelCost(250, 6, 100)\` → \`1500\`
- \`fuelCost(33, 5.5, 97.3)\` → \`176.6\``, hi: `Function \`fuelCost\` likho. \`km\` kilometre, car 100 km par \`litres\`, ek litre \`price\`. 2 digits.

- \`fuelCost(250, 6, 100)\` → \`1500\`
- \`fuelCost(33, 5.5, 97.3)\` → \`176.6\`` }, starter: `function fuelCost(km, litres, price) {
  
}`, solution: `function fuelCost(km, litres, price) {
  return Number(((km / 100) * litres * price).toFixed(2));
}`, test: 'return jsx({"f":"fuelCost","args":["250, 6, 100","33, 5.5, 97.3"]},["1500","176.6"]);' } },
    { exercise: { task: { en: `Write the function \`runPace\`. \`km\` in \`minutes\`: the time for one km as \`'5:30'\`.

- \`runPace(10, 55)\` → \`"5:30"\`
- \`runPace(5, 24)\` → \`"4:48"\``, hi: `Function \`runPace\` likho. \`km\` \`minutes\` mein: ek km ka time \`'5:30'\` jaisa.

- \`runPace(10, 55)\` → \`"5:30"\`
- \`runPace(5, 24)\` → \`"4:48"\`` }, starter: `function runPace(km, minutes) {
  
}`, solution: `function runPace(km, minutes) {
  const s = Math.round((minutes * 60) / km);
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"runPace","args":["10, 55","5, 24","3, 20"]},["\\"5:30\\"","\\"4:48\\"","\\"6:40\\""]);' } },
  ],
};
