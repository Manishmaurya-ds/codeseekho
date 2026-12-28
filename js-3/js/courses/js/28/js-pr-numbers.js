export default {
  id: 'js-pr-numbers',
  title: { en: 'Numbers every day', hi: 'Roz ke numbers' },
  blocks: [
    { en: 'Here you only practise. The tasks of a lesson become harder from top to bottom. If you are stuck for ten minutes, look at the answer, close it, and write it again on your own: that also counts.', hi: 'Yahan sirf practice hai. Har lesson ke tasks upar se neeche mushkil hote jaate hain. Das minute atak jao toh jawab dekho, band karo, khud phir likho: ye bhi ginta hai.' },
    { exercise: { task: { en: `Write the function \`lastTwo\`. The last two digits of a whole number, as a number.

- \`lastTwo(12345)\` → \`45\`
- \`lastTwo(7)\` → \`7\``, hi: `Function \`lastTwo\` likho. Poore number ke aakhri do digits, number mein.

- \`lastTwo(12345)\` → \`45\`
- \`lastTwo(7)\` → \`7\`` }, starter: `function lastTwo(n) {
  
}`, solution: `function lastTwo(n) {
  return Math.abs(n) % 100;
}`, test: 'return jsx({"f":"lastTwo","args":["12345","7","100"]},["45","7","0"]);' } },
    { exercise: { task: { en: `Write the function \`roundUpTo\`. Round up to the next multiple of \`step\` (17, 5 → 20).

- \`roundUpTo(17, 5)\` → \`20\`
- \`roundUpTo(20, 5)\` → \`20\``, hi: `Function \`roundUpTo\` likho. \`step\` ke agle multiple tak upar round (17, 5 → 20).

- \`roundUpTo(17, 5)\` → \`20\`
- \`roundUpTo(20, 5)\` → \`20\`` }, starter: `function roundUpTo(n, step) {
  
}`, solution: `function roundUpTo(n, step) {
  return Math.ceil(n / step) * step;
}`, test: 'return jsx({"f":"roundUpTo","args":["17, 5","20, 5","1, 100"]},["20","20","100"]);' } },
    { exercise: { task: { en: `Write the function \`nearestTen\`. Round to the nearest ten; 5 goes up.

- \`nearestTen(44)\` → \`40\`
- \`nearestTen(45)\` → \`50\``, hi: `Function \`nearestTen\` likho. Sabse paas ke das tak round; 5 upar.

- \`nearestTen(44)\` → \`40\`
- \`nearestTen(45)\` → \`50\`` }, starter: `function nearestTen(n) {
  
}`, solution: `function nearestTen(n) {
  return Math.round(n / 10) * 10;
}`, test: 'return jsx({"f":"nearestTen","args":["44","45","3"]},["40","50","0"]);' } },
    { exercise: { task: { en: `Write the function \`isMultiple\`. Is \`a\` a multiple of \`b\`? (\`b\` can be 0: then false.)

- \`isMultiple(12, 4)\` → \`true\`
- \`isMultiple(12, 5)\` → \`false\``, hi: `Function \`isMultiple\` likho. Kya \`a\` \`b\` ka multiple? (\`b\` 0 ho toh false.)

- \`isMultiple(12, 4)\` → \`true\`
- \`isMultiple(12, 5)\` → \`false\`` }, starter: `function isMultiple(a, b) {
  
}`, solution: `function isMultiple(a, b) {
  return b !== 0 && a % b === 0;
}`, test: 'return jsx({"f":"isMultiple","args":["12, 4","12, 5","3, 0"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`middleOfTwo\`. The number exactly between two numbers.

- \`middleOfTwo(2, 10)\` → \`6\`
- \`middleOfTwo(-4, 4)\` → \`0\``, hi: `Function \`middleOfTwo\` likho. Do numbers ke theek beech ka number.

- \`middleOfTwo(2, 10)\` → \`6\`
- \`middleOfTwo(-4, 4)\` → \`0\`` }, starter: `function middleOfTwo(a, b) {
  
}`, solution: `function middleOfTwo(a, b) {
  return (a + b) / 2;
}`, test: 'return jsx({"f":"middleOfTwo","args":["2, 10","-4, 4","1, 2"]},["6","0","1.5"]);' } },
    { exercise: { task: { en: `Write the function \`digitAt\`. The digit at place \`i\` from the right (0 = ones).

- \`digitAt(5432, 0)\` → \`2\`
- \`digitAt(5432, 2)\` → \`4\``, hi: `Function \`digitAt\` likho. Daayein se \`i\` jagah ka digit (0 = ones).

- \`digitAt(5432, 0)\` → \`2\`
- \`digitAt(5432, 2)\` → \`4\`` }, starter: `function digitAt(n, i) {
  
}`, solution: `function digitAt(n, i) {
  return Math.floor(n / 10 ** i) % 10;
}`, test: 'return jsx({"f":"digitAt","args":["5432, 0","5432, 2","5432, 9"]},["2","4","0"]);' } },
    { exercise: { task: { en: `Write the function \`sameLastDigit\`. Do three numbers have the same last digit?

- \`sameLastDigit(13, 23, 103)\` → \`true\`
- \`sameLastDigit(13, 24, 103)\` → \`false\``, hi: `Function \`sameLastDigit\` likho. Kya teen numbers ka aakhri digit same?

- \`sameLastDigit(13, 23, 103)\` → \`true\`
- \`sameLastDigit(13, 24, 103)\` → \`false\`` }, starter: `function sameLastDigit(a, b, c) {
  
}`, solution: `function sameLastDigit(a, b, c) {
  return a % 10 === b % 10 && b % 10 === c % 10;
}`, test: 'return jsx({"f":"sameLastDigit","args":["13, 23, 103","13, 24, 103","10, 20, 5"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`percentChange\`. By how many percent did a value change (one digit)? From 0 on: null.

- \`percentChange(200, 250)\` → \`25\`
- \`percentChange(80, 60)\` → \`-25\``, hi: `Function \`percentChange\` likho. Value kitne percent badli (ek digit)? 0 se: null.

- \`percentChange(200, 250)\` → \`25\`
- \`percentChange(80, 60)\` → \`-25\`` }, starter: `function percentChange(before, after) {
  
}`, solution: `function percentChange(before, after) {
  return before === 0
    ? null
    : Math.round(((after - before) / before) * 1000) / 10;
}`, test: 'return jsx({"f":"percentChange","args":["200, 250","80, 60","0, 5"]},["25","-25","null"]);' } },
    { exercise: { task: { en: `Write the function \`shareEvenly\`. Share \`n\` things among \`k\` people as evenly as possible; the first ones get one more.

- \`shareEvenly(10, 3)\` → \`[4, 3, 3]\`
- \`shareEvenly(4, 4)\` → \`[1, 1, 1, 1]\``, hi: `Function \`shareEvenly\` likho. \`n\` cheezein \`k\` logon mein jitna ho barabar; pehle walon ko ek zyada.

- \`shareEvenly(10, 3)\` → \`[4, 3, 3]\`
- \`shareEvenly(4, 4)\` → \`[1, 1, 1, 1]\`` }, starter: `function shareEvenly(n, k) {
  
}`, solution: `function shareEvenly(n, k) {
  return Array.from(
    { length: k },
    (_, i) => Math.floor(n / k) + (i < n % k ? 1 : 0),
  );
}`, test: 'return jsx({"f":"shareEvenly","args":["10, 3","4, 4","2, 3"]},["[4, 3, 3]","[1, 1, 1, 1]","[1, 1, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`countMultiples\`. How many multiples of \`k\` lie between \`a\` and \`b\` (both included, a ≥ 1)? Without a loop.

- \`countMultiples(1, 10, 3)\` → \`3\`
- \`countMultiples(5, 5, 5)\` → \`1\``, hi: `Function \`countMultiples\` likho. \`a\` aur \`b\` ke beech (dono shaamil, a ≥ 1) \`k\` ke kitne multiples? Bina loop.

- \`countMultiples(1, 10, 3)\` → \`3\`
- \`countMultiples(5, 5, 5)\` → \`1\`` }, starter: `function countMultiples(a, b, k) {
  
}`, solution: `function countMultiples(a, b, k) {
  return Math.floor(b / k) - Math.floor((a - 1) / k);
}`, test: 'return jsx({"f":"countMultiples","args":["1, 10, 3","5, 5, 5","7, 8, 5"],"src":[["!/for|while/","No loop is needed","Loop ki zaroorat nahi"]]},["3","1","0"]);' } },
    { exercise: { task: { en: `Write the function \`sumOfOdds\`. The sum of the first \`n\` odd numbers.

- \`sumOfOdds(1)\` → \`1\`
- \`sumOfOdds(4)\` → \`16\``, hi: `Function \`sumOfOdds\` likho. Pehle \`n\` odd numbers ka jod.

- \`sumOfOdds(1)\` → \`1\`
- \`sumOfOdds(4)\` → \`16\`` }, starter: `function sumOfOdds(n) {
  
}`, solution: `function sumOfOdds(n) {
  return n * n;
}`, test: 'return jsx({"f":"sumOfOdds","args":["1","4","10"]},["1","16","100"]);' } },
    { exercise: { task: { en: `Write the function \`alternatingSum\`. 1 − 2 + 3 − 4 … up to \`n\`.

- \`alternatingSum(4)\` → \`-2\`
- \`alternatingSum(5)\` → \`3\``, hi: `Function \`alternatingSum\` likho. 1 − 2 + 3 − 4 … \`n\` tak.

- \`alternatingSum(4)\` → \`-2\`
- \`alternatingSum(5)\` → \`3\`` }, starter: `function alternatingSum(n) {
  
}`, solution: `function alternatingSum(n) {
  let s = 0;
  for (let i = 1; i <= n; i++) s += i % 2 ? i : -i;
  return s;
}`, test: 'return jsx({"f":"alternatingSum","args":["4","5","1"]},["-2","3","1"]);' } },
    { exercise: { task: { en: `Write the function \`harmonic\`. 1 + 1/2 + 1/3 … up to 1/n, three digits.

- \`harmonic(1)\` → \`1\`
- \`harmonic(4)\` → \`2.083\``, hi: `Function \`harmonic\` likho. 1 + 1/2 + 1/3 … 1/n tak, teen digits.

- \`harmonic(1)\` → \`1\`
- \`harmonic(4)\` → \`2.083\`` }, starter: `function harmonic(n) {
  
}`, solution: `function harmonic(n) {
  let s = 0;
  for (let i = 1; i <= n; i++) s += 1 / i;
  return Math.round(s * 1000) / 1000;
}`, test: 'return jsx({"f":"harmonic","args":["1","4","10"]},["1","2.083","2.929"]);' } },
    { exercise: { task: { en: `Write the function \`lcm\`. The least common multiple of two numbers.

- \`lcm(4, 6)\` → \`12\`
- \`lcm(5, 7)\` → \`35\``, hi: `Function \`lcm\` likho. Do numbers ka least common multiple.

- \`lcm(4, 6)\` → \`12\`
- \`lcm(5, 7)\` → \`35\`` }, starter: `function lcm(a, b) {
  
}`, solution: `function lcm(a, b) {
  let x = a;
  let y = b;
  while (y) [x, y] = [y, x % y];
  return (a * b) / x;
}`, test: 'return jsx({"f":"lcm","args":["4, 6","5, 7","3, 9"]},["12","35","9"]);' } },
    { exercise: { task: { en: `Write the function \`lcmOfAll\`. The least common multiple of a whole list.

- \`lcmOfAll([2, 3, 4])\` → \`12\`
- \`lcmOfAll([5])\` → \`5\``, hi: `Function \`lcmOfAll\` likho. Poori list ka least common multiple.

- \`lcmOfAll([2, 3, 4])\` → \`12\`
- \`lcmOfAll([5])\` → \`5\`` }, starter: `function lcmOfAll(list) {
  
}`, solution: `function lcmOfAll(list) {
  const g = (a, b) => (b ? g(b, a % b) : a);
  return list.reduce((a, b) => (a * b) / g(a, b));
}`, test: 'return jsx({"f":"lcmOfAll","args":["[2, 3, 4]","[5]","[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]"]},["12","5","2520"]);' } },
    { exercise: { task: { en: `Write the function \`divisorsOf\`. All divisors of \`n\`, ascending, only searching up to the root.

- \`divisorsOf(12)\` → \`[1, 2, 3, 4, 6, 12]\`
- \`divisorsOf(7)\` → \`[1, 7]\``, hi: `Function \`divisorsOf\` likho. \`n\` ke saare divisors, badhte, sirf root tak dhoondho.

- \`divisorsOf(12)\` → \`[1, 2, 3, 4, 6, 12]\`
- \`divisorsOf(7)\` → \`[1, 7]\`` }, starter: `function divisorsOf(n) {
  
}`, solution: `function divisorsOf(n) {
  const a = [];
  const b = [];
  for (let i = 1; i * i <= n; i++)
    if (n % i === 0) {
      a.push(i);
      if (i !== n / i) b.unshift(n / i);
    }
  return [...a, ...b];
}`, test: 'return jsx({"f":"divisorsOf","args":["12","7","36"]},["[1, 2, 3, 4, 6, 12]","[1, 7]","[1, 2, 3, 4, 6, 9, 12, 18, 36]"]);' } },
    { exercise: { task: { en: `Write the function \`nextPrime\`. The first prime number that is bigger than \`n\`.

- \`nextPrime(10)\` → \`11\`
- \`nextPrime(13)\` → \`17\``, hi: `Function \`nextPrime\` likho. \`n\` se bada pehla prime number.

- \`nextPrime(10)\` → \`11\`
- \`nextPrime(13)\` → \`17\`` }, starter: `function nextPrime(n) {
  
}`, solution: `function nextPrime(n) {
  for (let p = Math.max(2, n + 1); ; p++) {
    let ok = true;
    for (let d = 2; d * d <= p; d++)
      if (p % d === 0) {
        ok = false;
        break;
      }
    if (ok) return p;
  }
}`, test: 'return jsx({"f":"nextPrime","args":["10","13","0"]},["11","17","2"]);' } },
    { exercise: { task: { en: `Write the function \`primePairs\`. All pairs of primes with the distance 2 up to \`n\` (3–5, 5–7 …).

- \`primePairs(20)\` → \`[[3, 5], [5, 7], [11, 13], [17, 19]]\`
- \`primePairs(4)\` → \`[]\``, hi: `Function \`primePairs\` likho. \`n\` tak 2 ke fark wale saare prime pairs (3–5, 5–7 …).

- \`primePairs(20)\` → \`[[3, 5], [5, 7], [11, 13], [17, 19]]\`
- \`primePairs(4)\` → \`[]\`` }, starter: `function primePairs(n) {
  
}`, solution: `function primePairs(n) {
  const prime = (x) => {
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return x > 1;
  };
  const out = [];
  for (let p = 3; p + 2 <= n; p += 2)
    if (prime(p) && prime(p + 2)) out.push([p, p + 2]);
  return out;
}`, test: 'return jsx({"f":"primePairs","args":["20","4","8"]},["[[3, 5], [5, 7], [11, 13], [17, 19]]","[]","[[3, 5], [5, 7]]"]);' } },
    { exercise: { task: { en: `Write the function \`abundance\`. Sum of the real divisors of \`n\` (without itself) minus \`n\`: below 0 deficient, 0 perfect, above abundant.

- \`abundance(6)\` → \`0\`
- \`abundance(12)\` → \`4\``, hi: `Function \`abundance\` likho. \`n\` ke asli divisors (khud nahi) ka jod minus \`n\`: 0 se kam deficient, 0 perfect, zyada abundant.

- \`abundance(6)\` → \`0\`
- \`abundance(12)\` → \`4\`` }, starter: `function abundance(n) {
  
}`, solution: `function abundance(n) {
  let s = 0;
  for (let d = 1; d <= n / 2; d++) if (n % d === 0) s += d;
  return s - n;
}`, test: 'return jsx({"f":"abundance","args":["6","12","8"]},["0","4","-1"]);' } },
    { exercise: { task: { en: `Write the function \`continuedFraction\`. Write a / b as a chain: 7/3 → [2, 3] (7 = 2·3 + 1, 3 = 3·1 + 0).

- \`continuedFraction(7, 3)\` → \`[2, 3]\`
- \`continuedFraction(415, 93)\` → \`[4, 2, 6, 7]\``, hi: `Function \`continuedFraction\` likho. a / b chain mein: 7/3 → [2, 3] (7 = 2·3 + 1, 3 = 3·1 + 0).

- \`continuedFraction(7, 3)\` → \`[2, 3]\`
- \`continuedFraction(415, 93)\` → \`[4, 2, 6, 7]\`` }, starter: `function continuedFraction(a, b) {
  
}`, solution: `function continuedFraction(a, b) {
  const out = [];
  while (b) {
    out.push(Math.floor(a / b));
    [a, b] = [b, a % b];
  }
  return out;
}`, test: 'return jsx({"f":"continuedFraction","args":["7, 3","415, 93","4, 2"]},["[2, 3]","[4, 2, 6, 7]","[2]"]);' } },
    { exercise: { task: { en: `Write the function \`simplestFraction\`. A decimal such as 0.75 as \`[3, 4]\` (at most 4 digits after the point).

- \`simplestFraction(0.75)\` → \`[3, 4]\`
- \`simplestFraction(2.5)\` → \`[5, 2]\``, hi: `Function \`simplestFraction\` likho. Decimal 0.75 ko \`[3, 4]\` mein (point ke baad zyada se zyada 4 digits).

- \`simplestFraction(0.75)\` → \`[3, 4]\`
- \`simplestFraction(2.5)\` → \`[5, 2]\`` }, starter: `function simplestFraction(x) {
  
}`, solution: `function simplestFraction(x) {
  const g = (a, b) => (b ? g(b, a % b) : a);
  const n = Math.round(x * 10000);
  const d = g(n, 10000);
  return [n / d, 10000 / d];
}`, test: 'return jsx({"f":"simplestFraction","args":["0.75","2.5","0.125"]},["[3, 4]","[5, 2]","[1, 8]"]);' } },
    { exercise: { task: { en: `Write the function \`sumOfDigitsPower\`. Is the number the sum of its digits, each to the power of its position (89 = 8¹ + 9²)?

- \`sumOfDigitsPower(89)\` → \`true\`
- \`sumOfDigitsPower(90)\` → \`false\``, hi: `Function \`sumOfDigitsPower\` likho. Kya number apne digits ki position-power ka jod hai (89 = 8¹ + 9²)?

- \`sumOfDigitsPower(89)\` → \`true\`
- \`sumOfDigitsPower(90)\` → \`false\`` }, starter: `function sumOfDigitsPower(n) {
  
}`, solution: `function sumOfDigitsPower(n) {
  return (
    [...String(n)].reduce((s, d, i) => s + Number(d) ** (i + 1), 0) === n
  );
}`, test: 'return jsx({"f":"sumOfDigitsPower","args":["89","90","135","7"]},["true","false","true","true"]);' } },
    { exercise: { task: { en: `Write the function \`digitalPattern\`. Multiply the digits again and again until only one is left. How many rounds (39 → 27 → 14 → 4: 3)?

- \`digitalPattern(39)\` → \`3\`
- \`digitalPattern(4)\` → \`0\``, hi: `Function \`digitalPattern\` likho. Digits ko guna karte raho jab tak ek bache. Kitne rounds (39 → 27 → 14 → 4: 3)?

- \`digitalPattern(39)\` → \`3\`
- \`digitalPattern(4)\` → \`0\`` }, starter: `function digitalPattern(n) {
  
}`, solution: `function digitalPattern(n) {
  let r = 0;
  while (n > 9) {
    n = [...String(n)].reduce((a, b) => a * b, 1);
    r++;
  }
  return r;
}`, test: 'return jsx({"f":"digitalPattern","args":["39","4","999"]},["3","0","4"]);' } },
    { exercise: { task: { en: `Write the function \`egyptian\`. Write a fraction a/b (< 1) as a sum of different 1/x: always take the biggest that fits. Give the x values.

- \`egyptian(2, 3)\` → \`[2, 6]\`
- \`egyptian(7, 15)\` → \`[3, 8, 120]\``, hi: `Function \`egyptian\` likho. Fraction a/b (< 1) ko alag 1/x ke jod mein: hamesha sabse bada jo fit ho. x values do.

- \`egyptian(2, 3)\` → \`[2, 6]\`
- \`egyptian(7, 15)\` → \`[3, 8, 120]\`` }, starter: `function egyptian(a, b) {
  
}`, solution: `function egyptian(a, b) {
  const out = [];
  while (a) {
    const x = Math.ceil(b / a);
    out.push(x);
    [a, b] = [a * x - b, b * x];
  }
  return out;
}`, test: 'return jsx({"f":"egyptian","args":["2, 3","7, 15","1, 5"]},["[2, 6]","[3, 8, 120]","[5]"]);' } },
  ],
};
