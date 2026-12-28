export default {
  id: 'js-flow-practice',
  title: { en: 'Practice: decisions and loops', hi: 'Practice: faisle aur loops' },
  blocks: [
    { en: 'Now everything together. Take paper for the harder ones: write down what the variables contain after each round.', hi: 'Ab sab ek saath. Mushkil walon ke liye kaagaz lo: har round ke baad variables mein kya hai, likho.' },
    { exercise: { task: { en: `Write the function \`fizzText\`. Numbers from 1 to \`n\` as a list, but multiples of 3 become \`'ping'\`, multiples of 5 \`'pong'\`, multiples of both \`'pingpong'\`.

- \`fizzText(5)\` → \`[1, 2, "ping", 4, "pong"]\`
- \`fizzText(15)\` → \`[1, 2, "ping", 4, "pong", "ping", 7, 8, "ping", "pong", 11, "ping", 13, 14, "pingpong"]\``, hi: `Function \`fizzText\` likho. 1 se \`n\` tak list, par 3 ke multiple \`'ping'\`, 5 ke \`'pong'\`, dono ke \`'pingpong'\`.

- \`fizzText(5)\` → \`[1, 2, "ping", 4, "pong"]\`
- \`fizzText(15)\` → \`[1, 2, "ping", 4, "pong", "ping", 7, 8, "ping", "pong", 11, "ping", 13, 14, "pingpong"]\`` }, starter: `function fizzText(n) {
  
}`, solution: `function fizzText(n) {
  const list = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) list.push('pingpong');
    else if (i % 3 === 0) list.push('ping');
    else if (i % 5 === 0) list.push('pong');
    else list.push(i);
  }
  return list;
}`, test: 'return jsx({"f":"fizzText","args":["5","15","1"]},["[1, 2, \\"ping\\", 4, \\"pong\\"]","[1, 2, \\"ping\\", 4, \\"pong\\", \\"ping\\", 7, 8, \\"ping\\", \\"pong\\", 11, \\"ping\\", 13, 14, \\"pingpong\\"]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`isPerfect\`. A perfect number equals the sum of its smaller divisors: 6 = 1 + 2 + 3.

- \`isPerfect(6)\` → \`true\`
- \`isPerfect(28)\` → \`true\``, hi: `Function \`isPerfect\` likho. Perfect number apne chhote divisors ke jod ke barabar: 6 = 1 + 2 + 3.

- \`isPerfect(6)\` → \`true\`
- \`isPerfect(28)\` → \`true\`` }, starter: `function isPerfect(n) {
  
}`, solution: `function isPerfect(n) {
  let sum = 0;
  for (let i = 1; i < n; i++) {
    if (n % i === 0) sum += i;
  }
  return n > 0 && sum === n;
}`, test: 'return jsx({"f":"isPerfect","args":["6","28","12","1"]},["true","true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`isArmstrong\`. 153 = 1³ + 5³ + 3³. It says whether a number equals the sum of its digits, each to the power of the number of digits.

- \`isArmstrong(153)\` → \`true\`
- \`isArmstrong(9474)\` → \`true\``, hi: `Function \`isArmstrong\` likho. 153 = 1³ + 5³ + 3³. Kya number apne digits (har ek ki power = digits ki ginti) ke jod ke barabar hai?

- \`isArmstrong(153)\` → \`true\`
- \`isArmstrong(9474)\` → \`true\`` }, starter: `function isArmstrong(n) {
  
}`, solution: `function isArmstrong(n) {
  const digits = String(n);
  let sum = 0;
  for (const d of digits) {
    sum += Number(d) ** digits.length;
  }
  return sum === n;
}`, test: 'return jsx({"f":"isArmstrong","args":["153","9474","123","5"]},["true","true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`isPalindromeNumber\`. It says whether a number reads the same backwards.

- \`isPalindromeNumber(121)\` → \`true\`
- \`isPalindromeNumber(123)\` → \`false\``, hi: `Function \`isPalindromeNumber\` likho. Kya number ulta padhne par same hai?

- \`isPalindromeNumber(121)\` → \`true\`
- \`isPalindromeNumber(123)\` → \`false\`` }, starter: `function isPalindromeNumber(n) {
  
}`, solution: `function isPalindromeNumber(n) {
  let rest = n;
  let back = 0;
  while (rest > 0) {
    back = back * 10 + (rest % 10);
    rest = Math.floor(rest / 10);
  }
  return back === n;
}`, test: 'return jsx({"f":"isPalindromeNumber","args":["121","123","7","1221"]},["true","false","true","true"]);' } },
    { exercise: { task: { en: `Write the function \`leastCommon\`. The least common multiple of two numbers: 4 and 6 give 12.

- \`leastCommon(4, 6)\` → \`12\`
- \`leastCommon(5, 7)\` → \`35\``, hi: `Function \`leastCommon\` likho. Do numbers ka least common multiple: 4 aur 6 se 12.

- \`leastCommon(4, 6)\` → \`12\`
- \`leastCommon(5, 7)\` → \`35\`` }, starter: `function leastCommon(a, b) {
  
}`, solution: `function leastCommon(a, b) {
  let m = Math.max(a, b);
  while (m % a !== 0 || m % b !== 0) {
    m++;
  }
  return m;
}`, test: 'return jsx({"f":"leastCommon","args":["4, 6","5, 7","3, 9"]},["12","35","9"]);' } },
    { exercise: { task: { en: `Write the function \`primeFactors\`. It gives the prime factors as a list: 12 gives \`[2, 2, 3]\`.

- \`primeFactors(12)\` → \`[2, 2, 3]\`
- \`primeFactors(7)\` → \`[7]\``, hi: `Function \`primeFactors\` likho. Prime factors list mein: 12 se \`[2, 2, 3]\`.

- \`primeFactors(12)\` → \`[2, 2, 3]\`
- \`primeFactors(7)\` → \`[7]\`` }, starter: `function primeFactors(n) {
  
}`, solution: `function primeFactors(n) {
  const factors = [];
  for (let p = 2; n > 1; p++) {
    while (n % p === 0) {
      factors.push(p);
      n /= p;
    }
  }
  return factors;
}`, test: 'return jsx({"f":"primeFactors","args":["12","7","100","1"]},["[2, 2, 3]","[7]","[2, 2, 5, 5]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`guessRounds\`. A robot guesses a number between 1 and 100: it always takes the middle and learns "higher" or "lower". How many guesses until it hits \`secret\`?

- \`guessRounds(50)\` → \`1\`
- \`guessRounds(1)\` → \`6\``, hi: `Function \`guessRounds\` likho. Robot 1 se 100 mein number guess karta hai: hamesha beech ka leta hai aur "bada" ya "chhota" jaanta hai. \`secret\` tak kitne guesses?

- \`guessRounds(50)\` → \`1\`
- \`guessRounds(1)\` → \`6\`` }, starter: `function guessRounds(secret) {
  
}`, solution: `function guessRounds(secret) {
  let low = 1;
  let high = 100;
  let guesses = 0;
  while (true) {
    guesses++;
    const middle = Math.floor((low + high) / 2);
    if (middle === secret) return guesses;
    if (middle < secret) low = middle + 1;
    else high = middle - 1;
  }
}`, test: 'return jsx({"f":"guessRounds","args":["50","1","100","75"]},["1","6","7","2"]);' } },
    { exercise: { task: { en: `Write the function \`secondBiggest\`. It gives the second biggest different number of a list, or null.

- \`secondBiggest([5, 9, 7])\` → \`7\`
- \`secondBiggest([4, 4])\` → \`null\``, hi: `Function \`secondBiggest\` likho. List ka doosra sabse bada alag number, ya null.

- \`secondBiggest([5, 9, 7])\` → \`7\`
- \`secondBiggest([4, 4])\` → \`null\`` }, starter: `function secondBiggest(list) {
  
}`, solution: `function secondBiggest(list) {
  let first = -Infinity;
  let second = -Infinity;
  for (const n of list) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n < first && n > second) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}`, test: 'return jsx({"f":"secondBiggest","args":["[5, 9, 7]","[4, 4]","[1, 2, 2]"]},["7","null","1"]);' } },
    { exercise: { task: { en: `Write the function \`bestRun\`. It gives the length of the longest run of equal neighbours: \`[1, 1, 2, 2, 2]\` gives 3.

- \`bestRun([1, 1, 2, 2, 2])\` → \`3\`
- \`bestRun([])\` → \`0\``, hi: `Function \`bestRun\` likho. Barabar padosiyon ki sabse lambi line ki length: \`[1, 1, 2, 2, 2]\` se 3.

- \`bestRun([1, 1, 2, 2, 2])\` → \`3\`
- \`bestRun([])\` → \`0\`` }, starter: `function bestRun(list) {
  
}`, solution: `function bestRun(list) {
  let best = 0;
  let run = 0;
  for (let i = 0; i < list.length; i++) {
    run = i > 0 && list[i] === list[i - 1] ? run + 1 : 1;
    if (run > best) best = run;
  }
  return best;
}`, test: 'return jsx({"f":"bestRun","args":["[1, 1, 2, 2, 2]","[]","[7, 8, 9]"]},["3","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`diamond\`. A diamond as lines; \`n\` is the number of lines of the upper half with the middle: 2 gives \`[' *', '***', ' *']\`.

- \`diamond(2)\` → \`[" *", "***", " *"]\`
- \`diamond(1)\` → \`["*"]\``, hi: `Function \`diamond\` likho. Diamond lines mein; \`n\` upar ke hisse ki lines (beech ke saath): 2 se \`[' *', '***', ' *']\`.

- \`diamond(2)\` → \`[" *", "***", " *"]\`
- \`diamond(1)\` → \`["*"]\`` }, starter: `function diamond(n) {
  
}`, solution: `function diamond(n) {
  const lines = [];
  for (let row = 1; row < 2 * n; row++) {
    const size = row <= n ? row : 2 * n - row;
    lines.push(' '.repeat(n - size) + '*'.repeat(2 * size - 1));
  }
  return lines;
}`, test: 'return jsx({"f":"diamond","args":["2","1","3"]},["[\\" *\\", \\"***\\", \\" *\\"]","[\\"*\\"]","[\\"  *\\", \\" ***\\", \\"*****\\", \\" ***\\", \\"  *\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`spiralSteps\`. A snail climbs a wall of \`height\` metres: by day 3 up, by night 2 down. On which day does it reach the top?

- \`spiralSteps(3)\` → \`1\`
- \`spiralSteps(5)\` → \`3\``, hi: `Function \`spiralSteps\` likho. Ghongha \`height\` metre ki deewar chadhta hai: din mein 3 upar, raat mein 2 neeche. Kis din upar pahunchta hai?

- \`spiralSteps(3)\` → \`1\`
- \`spiralSteps(5)\` → \`3\`` }, starter: `function spiralSteps(height) {
  
}`, solution: `function spiralSteps(height) {
  let day = 0;
  let position = 0;
  while (true) {
    day++;
    position += 3;
    if (position >= height) return day;
    position -= 2;
  }
}`, test: 'return jsx({"f":"spiralSteps","args":["3","5","10"]},["1","3","8"]);' } },
    { exercise: { task: { en: `Write the function \`changeMoney\`. It gives how many coins are needed at least for an amount, with coins of 10, 5, 2 and 1.

- \`changeMoney(28)\` → \`5\`
- \`changeMoney(0)\` → \`0\``, hi: `Function \`changeMoney\` likho. Amount ke liye kam se kam kitne coins, 10, 5, 2 aur 1 ke coins se.

- \`changeMoney(28)\` → \`5\`
- \`changeMoney(0)\` → \`0\`` }, starter: `function changeMoney(amount) {
  
}`, solution: `function changeMoney(amount) {
  let count = 0;
  for (const coin of [10, 5, 2, 1]) {
    while (amount >= coin) {
      amount -= coin;
      count++;
    }
  }
  return count;
}`, test: 'return jsx({"f":"changeMoney","args":["28","0","7","13"]},["5","0","2","3"]);' } },
    { exercise: { task: { en: `Write the function \`passwordTries\`. The list contains the typed passwords. It gives the number of the try (from 1) that was right, or \`'locked'\` when the first three are wrong.

- \`passwordTries(['a', 'key'], 'key')\` → \`2\`
- \`passwordTries(['x', 'y', 'z', 'key'], 'key')\` → \`"locked"\``, hi: `Function \`passwordTries\` likho. List mein likhe passwords. Kaunsi koshish (1 se) sahi thi, ya pehli teen galat ho toh \`'locked'\`.

- \`passwordTries(['a', 'key'], 'key')\` → \`2\`
- \`passwordTries(['x', 'y', 'z', 'key'], 'key')\` → \`"locked"\`` }, starter: `function passwordTries(typed, right) {
  
}`, solution: `function passwordTries(typed, right) {
  for (let i = 0; i < 3 && i < typed.length; i++) {
    if (typed[i] === right) return i + 1;
  }
  return 'locked';
}`, test: `return jsx({"f":"passwordTries","args":["['a', 'key'], 'key'","['x', 'y', 'z', 'key'], 'key'","['key'], 'key'"]},["2","\\"locked\\"","1"]);` } },
    { exercise: { task: { en: `Write the function \`binaryText\`. It gives the binary form of a number as text, without \`toString(2)\`: divide by 2 and collect the rests.

- \`binaryText(5)\` → \`"101"\`
- \`binaryText(0)\` → \`"0"\``, hi: `Function \`binaryText\` likho. Number ka binary text, bina \`toString(2)\`: 2 se bhaag do aur remainder jodo.

- \`binaryText(5)\` → \`"101"\`
- \`binaryText(0)\` → \`"0"\`` }, starter: `function binaryText(n) {
  
}`, solution: `function binaryText(n) {
  if (n === 0) return '0';
  let text = '';
  while (n > 0) {
    text = (n % 2) + text;
    n = Math.floor(n / 2);
  }
  return text;
}`, test: 'return jsx({"f":"binaryText","args":["5","0","10","255"],"src":[["!/toString/","Without toString","Bina toString"]]},["\\"101\\"","\\"0\\"","\\"1010\\"","\\"11111111\\""]);' } },
    { exercise: { task: { en: `Write the function \`romanOf\`. It writes a number (1 to 3999) with Roman digits. Go through the values 1000 M, 900 CM, 500 D, 400 CD, 100 C, 90 XC, 50 L, 40 XL, 10 X, 9 IX, 5 V, 4 IV, 1 I.

- \`romanOf(14)\` → \`"XIV"\`
- \`romanOf(1999)\` → \`"MCMXCIX"\``, hi: `Function \`romanOf\` likho. Number (1 se 3999) Roman digits mein. Values: 1000 M, 900 CM, 500 D, 400 CD, 100 C, 90 XC, 50 L, 40 XL, 10 X, 9 IX, 5 V, 4 IV, 1 I.

- \`romanOf(14)\` → \`"XIV"\`
- \`romanOf(1999)\` → \`"MCMXCIX"\`` }, starter: `function romanOf(n) {
  
}`, solution: `function romanOf(n) {
  const steps = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let text = '';
  for (const [value, letters] of steps) {
    while (n >= value) {
      text += letters;
      n -= value;
    }
  }
  return text;
}`, test: 'return jsx({"f":"romanOf","args":["14","1999","4","3000"]},["\\"XIV\\"","\\"MCMXCIX\\"","\\"IV\\"","\\"MMM\\""]);' } },
    { exercise: { task: { en: `Write the function \`happyNumber\`. Replace a number by the sum of the squares of its digits, again and again. If it reaches 1, it is happy; if it reaches 4, it never will.

- \`happyNumber(7)\` → \`true\`
- \`happyNumber(4)\` → \`false\``, hi: `Function \`happyNumber\` likho. Number ko uske digits ke squares ke jod se baar-baar badlo. 1 aaya toh happy; 4 aaya toh kabhi nahi.

- \`happyNumber(7)\` → \`true\`
- \`happyNumber(4)\` → \`false\`` }, starter: `function happyNumber(n) {
  
}`, solution: `function happyNumber(n) {
  while (n !== 1 && n !== 4) {
    let sum = 0;
    while (n > 0) {
      sum += (n % 10) ** 2;
      n = Math.floor(n / 10);
    }
    n = sum;
  }
  return n === 1;
}`, test: 'return jsx({"f":"happyNumber","args":["7","4","19","20"]},["true","false","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`lockerDoors\`. \`n\` closed lockers. Person 1 turns every door, person 2 every 2nd, person 3 every 3rd … How many are open at the end?

- \`lockerDoors(10)\` → \`3\`
- \`lockerDoors(1)\` → \`1\``, hi: `Function \`lockerDoors\` likho. \`n\` band lockers. Person 1 har darwaza badalta hai, person 2 har doosra, person 3 har teesra … Ant mein kitne khule?

- \`lockerDoors(10)\` → \`3\`
- \`lockerDoors(1)\` → \`1\`` }, starter: `function lockerDoors(n) {
  
}`, solution: `function lockerDoors(n) {
  let open = 0;
  for (let door = 1; door <= n; door++) {
    let turns = 0;
    for (let person = 1; person <= door; person++) {
      if (door % person === 0) turns++;
    }
    if (turns % 2 === 1) open++;
  }
  return open;
}`, test: 'return jsx({"f":"lockerDoors","args":["10","1","100"]},["3","1","10"]);' } },
  ],
};
