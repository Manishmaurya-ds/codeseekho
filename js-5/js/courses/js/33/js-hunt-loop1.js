export default {
  id: 'js-hunt-loop1',
  title: { en: 'Bug hunt: loops that stop too early or too late (1)', hi: 'Bug hunt: Loops jo galat ruk jaate hain (1)' },
  blocks: [
    { en: '`return` inside a loop ends **everything**, `break` the loop, `continue` only this round. **Follow the variable on paper for three rounds.**', hi: 'Loop mein `return` **sab kuch** khatam karta hai, `break` loop, `continue` sirf ye round. **Variable ko kaagaz par teen rounds follow karo.**' },
    { exercise: { task: { en: `**Bug report.** \`fromPy28\`: \`math.gcd(a, b)\`

\`fromPy28(12, 18)\` gives \`18\`. It should give \`6\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy28\`: \`math.gcd(a, b)\`

\`fromPy28(12, 18)\` \`18\` deta hai. Hona chahiye \`6\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy28(a, b) {
  if (b) [a, b] = [b, a % b];
  return a;
}`, solution: `function fromPy28(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}`, test: 'return jsx({"f":"fromPy28","args":["12, 18","7, 5","0, 9"]},["6","1","9"]);' } },
    { exercise: { task: { en: `**Bug report.** \`countDigits\`: How many digits does a positive whole number have? Divide by 10 again and again.

\`countDigits(1234)\` gives \`1\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countDigits\`: Positive poore number mein kitne digits? Baar-baar 10 se bhaag do.

\`countDigits(1234)\` \`1\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countDigits(n) {
  let count = 0;
  if (n >= 1) {
    n /= 10;
    count++;
  }
  return count;
}`, solution: `function countDigits(n) {
  let count = 0;
  while (n >= 1) {
    n /= 10;
    count++;
  }
  return count;
}`, test: 'return jsx({"f":"countDigits","args":["7","1234","10"]},["1","4","2"]);' } },
    { exercise: { task: { en: `**Bug report.** \`leastCommon\`: The least common multiple of two numbers: 4 and 6 give 12.

\`leastCommon(4, 6)\` gives \`7\`. It should give \`12\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`leastCommon\`: Do numbers ka least common multiple: 4 aur 6 se 12.

\`leastCommon(4, 6)\` \`7\` deta hai. Hona chahiye \`12\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function leastCommon(a, b) {
  let m = Math.max(a, b);
  if (m % a !== 0 || m % b !== 0) {
    m++;
  }
  return m;
}`, solution: `function leastCommon(a, b) {
  let m = Math.max(a, b);
  while (m % a !== 0 || m % b !== 0) {
    m++;
  }
  return m;
}`, test: 'return jsx({"f":"leastCommon","args":["4, 6","5, 7","3, 9"]},["12","35","9"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fibonacci\`: 0, 1, 1, 2, 3, 5, 8 … each number is the sum of the two before. It gives number \`n\` (counted from 0).

\`fibonacci(6)\` gives \`2\`. It should give \`8\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fibonacci\`: 0, 1, 1, 2, 3, 5, 8 … har number pichhle do ka jod. Number \`n\` de (0 se ginti).

\`fibonacci(6)\` \`2\` deta hai. Hona chahiye \`8\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fibonacci(n) {
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i += 2) {
    [a, b] = [b, a + b];
  }
  return a;
}`, solution: `function fibonacci(n) {
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i++) {
    [a, b] = [b, a + b];
  }
  return a;
}`, test: 'return jsx({"f":"fibonacci","args":["0","1","6","20"]},["0","1","8","6765"]);' } },
    { exercise: { task: { en: `**Bug report.** \`reverseLinked\`: Turn a linked list round (give the new head).

\`reverseLinked({ value: 1, next: { value: 2, next: { value: 3, next: null } } })\` gives \`{ value: 1, next: null }\`. It should give \`{ value: 3, next: { value: 2, next: { value: 1, next: null } } }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`reverseLinked\`: Linked list palto (naya head do).

\`reverseLinked({ value: 1, next: { value: 2, next: { value: 3, next: null } } })\` \`{ value: 1, next: null }\` deta hai. Hona chahiye \`{ value: 3, next: { value: 2, next: { value: 1, next: null } } }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function reverseLinked(head) {
  let back = null;
  if (head) [head.next, back, head] = [back, head, head.next];
  return back;
}`, solution: `function reverseLinked(head) {
  let back = null;
  while (head) [head.next, back, head] = [back, head, head.next];
  return back;
}`, test: 'return jsx({"f":"reverseLinked","args":["{ value: 1, next: { value: 2, next: { value: 3, next: null } } }","null"]},[["{ value: 3, next: { value: 2, next: { value: 1, next: null } } }","{ next: { next: { next: null, value: 1 }, value: 2 }, value: 3 }"],"null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`digitalPattern\`: Multiply the digits again and again until only one is left. How many rounds (39 → 27 → 14 → 4: 3)?

\`digitalPattern(39)\` gives \`1\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`digitalPattern\`: Digits ko guna karte raho jab tak ek bache. Kitne rounds (39 → 27 → 14 → 4: 3)?

\`digitalPattern(39)\` \`1\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function digitalPattern(n) {
  let r = 0;
  if (n > 9) {
    n = [...String(n)].reduce((a, b) => a * b, 1);
    r++;
  }
  return r;
}`, solution: `function digitalPattern(n) {
  let r = 0;
  while (n > 9) {
    n = [...String(n)].reduce((a, b) => a * b, 1);
    r++;
  }
  return r;
}`, test: 'return jsx({"f":"digitalPattern","args":["39","4","999"]},["3","0","4"]);' } },
    { exercise: { task: { en: `**Bug report.** \`collatzSteps\`: Even: halve it. Odd: times 3 plus 1. How many steps until 1 is reached? (Nobody has proved yet that this always ends.)

\`collatzSteps(6)\` gives \`1\`. It should give \`8\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`collatzSteps\`: Even: aadha. Odd: guna 3 plus 1. 1 tak kitne steps? (Abhi tak kisi ne prove nahi kiya ki ye hamesha khatam hota hai.)

\`collatzSteps(6)\` \`1\` deta hai. Hona chahiye \`8\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function collatzSteps(n) {
  let steps = 0;
  if (n !== 1) {
    n = n % 2 === 0 ? n / 2 : n * 3 + 1;
    steps++;
  }
  return steps;
}`, solution: `function collatzSteps(n) {
  let steps = 0;
  while (n !== 1) {
    n = n % 2 === 0 ? n / 2 : n * 3 + 1;
    steps++;
  }
  return steps;
}`, test: 'return jsx({"f":"collatzSteps","args":["6","1","27"]},["8","0","111"]);' } },
    { exercise: { task: { en: `**Bug report.** \`levelFromXp\`: Level 1 needs 100 points, each next one 50 more than the last. Which level with these points (0 at the start)?

\`levelFromXp(250)\` gives \`1\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`levelFromXp\`: Level 1 ke liye 100 points, har agla pichhle se 50 zyada. In points par kaunsa level (shuru 0)?

\`levelFromXp(250)\` \`1\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function levelFromXp(xp) {
  let level = 0;
  let need = 100;
  if (xp >= need) {
    xp -= need;
    need += 50;
    level++;
  }
  return level;
}`, solution: `function levelFromXp(xp) {
  let level = 0;
  let need = 100;
  while (xp >= need) {
    xp -= need;
    need += 50;
    level++;
  }
  return level;
}`, test: 'return jsx({"f":"levelFromXp","args":["99","100","250","1000"]},["0","1","2","5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`reverseNumber\`: It turns the digits round, only with calculating: 123 gives 321.

\`reverseNumber(123)\` gives \`3\`. It should give \`321\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`reverseNumber\`: Digits ulte kare, sirf hisaab se: 123 se 321.

\`reverseNumber(123)\` \`3\` deta hai. Hona chahiye \`321\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function reverseNumber(n) {
  let result = 0;
  if (n > 0) {
    result = result * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  return result;
}`, solution: `function reverseNumber(n) {
  let result = 0;
  while (n > 0) {
    result = result * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  return result;
}`, test: 'return jsx({"f":"reverseNumber","args":["123","500","7"]},["321","5","7"]);' } },
    { exercise: { task: { en: `**Bug report.** \`diamondWord\`: It writes a word as a growing and shrinking staircase: \`'abc'\` gives \`['a', 'ab', 'abc', 'ab', 'a']\`.

\`diamondWord('abc')\` gives \`["a", "abc", "a"]\`. It should give \`["a", "ab", "abc", "ab", "a"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`diamondWord\`: Word badhti-ghatti seedhi mein: \`'abc'\` se \`['a', 'ab', 'abc', 'ab', 'a']\`.

\`diamondWord('abc')\` \`["a", "abc", "a"]\` deta hai. Hona chahiye \`["a", "ab", "abc", "ab", "a"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function diamondWord(word) {
  const up = [];
  for (let i = 1; i <= word.length; i += 2) up.push(word.slice(0, i));
  return [...up, ...up.slice(0, -1).reverse()];
}`, solution: `function diamondWord(word) {
  const up = [];
  for (let i = 1; i <= word.length; i++) up.push(word.slice(0, i));
  return [...up, ...up.slice(0, -1).reverse()];
}`, test: `return jsx({"f":"diamondWord","args":["'abc'","'x'"]},["[\\"a\\", \\"ab\\", \\"abc\\", \\"ab\\", \\"a\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`coinWays\`: In how many ways can you pay the sum (order does not matter)?

\`coinWays([1, 2, 5], 5)\` gives \`1\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`coinWays\`: Sum kitne tareekon se de sakte ho (order se fark nahi)?

\`coinWays([1, 2, 5], 5)\` \`1\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function coinWays(coins, sum) {
  const dp = [1, ...Array(sum).fill(0)];
  for (const c of coins)
    for (let s = c; s <= sum; s += 2) dp[s] += dp[s - c];
  return dp[sum];
}`, solution: `function coinWays(coins, sum) {
  const dp = [1, ...Array(sum).fill(0)];
  for (const c of coins) for (let s = c; s <= sum; s++) dp[s] += dp[s - c];
  return dp[sum];
}`, test: 'return jsx({"f":"coinWays","args":["[1, 2, 5], 5","[2], 3","[10], 10"]},["4","0","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`canReach\`: From field \`i\` you may jump up to \`list[i]\` fields. Can you reach the end?

\`canReach([2, 3, 1, 1, 4])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`canReach\`: Field \`i\` se \`list[i]\` tak kood sakte ho. Ant tak pahunchoge?

\`canReach([2, 3, 1, 1, 4])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function canReach(list) {
  let far = 0;
  for (let i = 0; i < list.length; i += 2) {
    if (i > far) return false;
    far = Math.max(far, i + list[i]);
  }
  return true;
}`, solution: `function canReach(list) {
  let far = 0;
  for (let i = 0; i < list.length; i++) {
    if (i > far) return false;
    far = Math.max(far, i + list[i]);
  }
  return true;
}`, test: 'return jsx({"f":"canReach","args":["[2, 3, 1, 1, 4]","[3, 2, 1, 0, 4]","[0]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`spiralSteps\`: A snail climbs a wall of \`height\` metres: by day 3 up, by night 2 down. On which day does it reach the top?

\`spiralSteps(5)\` gives \`undefined\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`spiralSteps\`: Ghongha \`height\` metre ki deewar chadhta hai: din mein 3 upar, raat mein 2 neeche. Kis din upar pahunchta hai?

\`spiralSteps(5)\` \`undefined\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function spiralSteps(height) {
  let day = 0;
  let position = 0;
  if (true) {
    day++;
    position += 3;
    if (position >= height) return day;
    position -= 2;
  }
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
    { exercise: { task: { en: `**Bug report.** \`changeMoney\`: It gives how many coins are needed at least for an amount, with coins of 10, 5, 2 and 1.

\`changeMoney(28)\` gives \`4\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`changeMoney\`: Amount ke liye kam se kam kitne coins, 10, 5, 2 aur 1 ke coins se.

\`changeMoney(28)\` \`4\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function changeMoney(amount) {
  let count = 0;
  for (const coin of [10, 5, 2, 1]) {
    if (amount >= coin) {
      amount -= coin;
      count++;
    }
  }
  return count;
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
    { exercise: { task: { en: `**Bug report.** \`nextWeekday\`: The next date (after \`from\`) with this weekday, 0 = Sunday.

\`nextWeekday('2026-01-15', 1)\` gives \`"2026-01-17"\`. It should give \`"2026-01-19"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nextWeekday\`: \`from\` ke baad is weekday ki agli date, 0 = Sunday.

\`nextWeekday('2026-01-15', 1)\` \`"2026-01-17"\` deta hai. Hona chahiye \`"2026-01-19"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nextWeekday(from, weekday) {
  let t = Date.parse(from) + 86400000;
  if (new Date(t).getUTCDay() !== weekday) t += 86400000;
  return new Date(t).toISOString().slice(0, 10);
}`, solution: `function nextWeekday(from, weekday) {
  let t = Date.parse(from) + 86400000;
  while (new Date(t).getUTCDay() !== weekday) t += 86400000;
  return new Date(t).toISOString().slice(0, 10);
}`, test: `return jsx({"f":"nextWeekday","args":["'2026-01-15', 1","'2026-01-12', 1","'2026-01-15', 5"]},["\\"2026-01-19\\"","\\"2026-01-19\\"","\\"2026-01-16\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`codons\`: Protein from RNA: three letters each by the table, stop at \`'stop'\`.

\`codons('AUGUUUUAAUUU', { AUG: 'M', UUU: 'F', UAA: 'stop' })\` gives \`"MFF"\`. It should give \`"MF"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`codons\`: RNA se protein: teen-teen letters table se, \`'stop'\` par ruko.

\`codons('AUGUUUUAAUUU', { AUG: 'M', UUU: 'F', UAA: 'stop' })\` \`"MFF"\` deta hai. Hona chahiye \`"MF"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function codons(rna, table) {
  let out = '';
  for (let i = 0; i + 3 <= rna.length; i += 3) {
    const a = table[rna.slice(i, i + 3)];
    if (a === 'stop') continue;
    out += a;
  }
  return out;
}`, solution: `function codons(rna, table) {
  let out = '';
  for (let i = 0; i + 3 <= rna.length; i += 3) {
    const a = table[rna.slice(i, i + 3)];
    if (a === 'stop') break;
    out += a;
  }
  return out;
}`, test: `return jsx({"f":"codons","args":["'AUGUUUUAAUUU', { AUG: 'M', UUU: 'F', UAA: 'stop' }","'AUG', { AUG: 'M' }"]},["\\"MF\\"","\\"M\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`equalSplit\`: The first index that divides the list into two parts with the same sum (left without the index place); −1.

\`equalSplit([1, 2, 3, 6])\` gives \`-1\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`equalSplit\`: Pehla index jo list ko barabar jod wale do hisson mein baante; −1.

\`equalSplit([1, 2, 3, 6])\` \`-1\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function equalSplit(list) {
  const all = list.reduce((a, b) => a + b, 0);
  let s = 0;
  for (let i = 0; i < list.length - 1; i += 2) {
    s += list[i];
    if (s * 2 === all) return i + 1;
  }
  return -1;
}`, solution: `function equalSplit(list) {
  const all = list.reduce((a, b) => a + b, 0);
  let s = 0;
  for (let i = 0; i < list.length - 1; i++) {
    s += list[i];
    if (s * 2 === all) return i + 1;
  }
  return -1;
}`, test: 'return jsx({"f":"equalSplit","args":["[1, 2, 3, 6]","[1, 1]","[1, 5]"]},["3","1","-1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`coveredArea\`: Area covered by several rectangles \`[x, y, w, h]\` with whole numbers; what lies double counts once.

\`coveredArea([[0, 0, 3, 3], [2, 2, 2, 2]])\` gives \`7\`. It should give \`12\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`coveredArea\`: Kai rectangles \`[x, y, w, h]\` (poore numbers) se dhaka area; double ek baar.

\`coveredArea([[0, 0, 3, 3], [2, 2, 2, 2]])\` \`7\` deta hai. Hona chahiye \`12\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function coveredArea(rects) {
  const set = new Set();
  for (const [x, y, w, h] of rects)
    for (let a = 0; a < w; a++)
      for (let b = 0; b < h; b += 2) set.add(\`\${x + a},\${y + b}\`);
  return set.size;
}`, solution: `function coveredArea(rects) {
  const set = new Set();
  for (const [x, y, w, h] of rects)
    for (let a = 0; a < w; a++)
      for (let b = 0; b < h; b++) set.add(\`\${x + a},\${y + b}\`);
  return set.size;
}`, test: 'return jsx({"f":"coveredArea","args":["[[0, 0, 3, 3], [2, 2, 2, 2]]","[]"]},["12","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fewestSquares\`: The fewest square numbers with the sum \`n\` (12 = 4 + 4 + 4 → 3).

\`fewestSquares(12)\` gives \`undefined\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fewestSquares\`: \`n\` ke jod ke liye kam se kam square numbers (12 = 4 + 4 + 4 → 3).

\`fewestSquares(12)\` \`undefined\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fewestSquares(n) {
  const dp = [0];
  for (let i = 1; i <= n; i += 2) {
    dp[i] = Infinity;
    for (let k = 1; k * k <= i; k++)
      dp[i] = Math.min(dp[i], dp[i - k * k] + 1);
  }
  return dp[n];
}`, solution: `function fewestSquares(n) {
  const dp = [0];
  for (let i = 1; i <= n; i++) {
    dp[i] = Infinity;
    for (let k = 1; k * k <= i; k++)
      dp[i] = Math.min(dp[i], dp[i - k * k] + 1);
  }
  return dp[n];
}`, test: 'return jsx({"f":"fewestSquares","args":["12","13","1"]},["3","2","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`interleave\`: Takes from both lists in turn; what is left comes at the end.

\`interleave([1, 3], [2, 4, 5])\` gives \`[1, 2, 5]\`. It should give \`[1, 2, 3, 4, 5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`interleave\`: Dono lists se baari-baari; jo bache ant mein.

\`interleave([1, 3], [2, 4, 5])\` \`[1, 2, 5]\` deta hai. Hona chahiye \`[1, 2, 3, 4, 5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function interleave(a, b) {
  const result = [];
  for (let i = 0; i < Math.max(a.length, b.length); i += 2) {
    if (i < a.length) result.push(a[i]);
    if (i < b.length) result.push(b[i]);
  }
  return result;
}`, solution: `function interleave(a, b) {
  const result = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (i < a.length) result.push(a[i]);
    if (i < b.length) result.push(b[i]);
  }
  return result;
}`, test: `return jsx({"f":"interleave","args":["[1, 3], [2, 4, 5]","[], ['x']"]},["[1, 2, 3, 4, 5]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`diamond\`: A diamond as lines; \`n\` is the number of lines of the upper half with the middle: 2 gives \`[' *', '***', ' *']\`.

\`diamond(2)\` gives \`[" *", " *"]\`. It should give \`[" *", "***", " *"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`diamond\`: Diamond lines mein; \`n\` upar ke hisse ki lines (beech ke saath): 2 se \`[' *', '***', ' *']\`.

\`diamond(2)\` \`[" *", " *"]\` deta hai. Hona chahiye \`[" *", "***", " *"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function diamond(n) {
  const lines = [];
  for (let row = 1; row < 2 * n; row += 2) {
    const size = row <= n ? row : 2 * n - row;
    lines.push(' '.repeat(n - size) + '*'.repeat(2 * size - 1));
  }
  return lines;
}`, solution: `function diamond(n) {
  const lines = [];
  for (let row = 1; row < 2 * n; row++) {
    const size = row <= n ? row : 2 * n - row;
    lines.push(' '.repeat(n - size) + '*'.repeat(2 * size - 1));
  }
  return lines;
}`, test: 'return jsx({"f":"diamond","args":["2","1","3"]},["[\\" *\\", \\"***\\", \\" *\\"]","[\\"*\\"]","[\\"  *\\", \\" ***\\", \\"*****\\", \\" ***\\", \\"  *\\"]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`chessBoard\`: A board of \`n\` × \`n\` fields as lines: fields change between \`'.'\` and \`'#'\`, the first one is \`'.'\`.

\`chessBoard(3)\` gives \`["..", "##", ".."]\`. It should give \`[".#.", "#.#", ".#."]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`chessBoard\`: \`n\` × \`n\` board lines mein: \`'.'\` aur \`'#'\` baari-baari, pehla \`'.'\`.

\`chessBoard(3)\` \`["..", "##", ".."]\` deta hai. Hona chahiye \`[".#.", "#.#", ".#."]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function chessBoard(n) {
  const lines = [];
  for (let r = 0; r < n; r++) {
    let line = '';
    for (let c = 0; c < n; c += 2) {
      line += (r + c) % 2 === 0 ? '.' : '#';
    }
    lines.push(line);
  }
  return lines;
}`, solution: `function chessBoard(n) {
  const lines = [];
  for (let r = 0; r < n; r++) {
    let line = '';
    for (let c = 0; c < n; c++) {
      line += (r + c) % 2 === 0 ? '.' : '#';
    }
    lines.push(line);
  }
  return lines;
}`, test: 'return jsx({"f":"chessBoard","args":["3","1","4"]},["[\\".#.\\", \\"#.#\\", \\".#.\\"]","[\\".\\"]","[\\".#.#\\", \\"#.#.\\", \\".#.#\\", \\"#.#.\\"]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`longestSequence\`: The longest row of numbers that follow each other, in any order: \`[100, 4, 200, 1, 3, 2]\` gives 4 (1, 2, 3, 4).

\`longestSequence([100, 4, 200, 1, 3, 2])\` gives \`2\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`longestSequence\`: Ek ke baad ek aane wale numbers ki sabse lambi line, kisi bhi order mein: \`[100, 4, 200, 1, 3, 2]\` se 4 (1, 2, 3, 4).

\`longestSequence([100, 4, 200, 1, 3, 2])\` \`2\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function longestSequence(list) {
  const s = new Set(list);
  let best = 0;
  for (const n of s) {
    if (s.has(n - 1)) continue;
    let k = 1;
    if (s.has(n + k)) k++;
    best = Math.max(best, k);
  }
  return best;
}`, solution: `function longestSequence(list) {
  const s = new Set(list);
  let best = 0;
  for (const n of s) {
    if (s.has(n - 1)) continue;
    let k = 1;
    while (s.has(n + k)) k++;
    best = Math.max(best, k);
  }
  return best;
}`, test: 'return jsx({"f":"longestSequence","args":["[100, 4, 200, 1, 3, 2]","[]","[5, 5]"]},["4","0","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`peakShave\`: Loads per hour: cut everything above \`max\` and put it into the hours with the least load (one unit at a time, the first of equals).

\`peakShave([2, 9, 3, 5], 6)\` gives \`[3, 6, 3, 5]\`. It should give \`[4, 6, 4, 5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`peakShave\`: Har ghante load: \`max\` se upar kaato aur sabse kam load wale ghanton mein (ek-ek unit, pehla) daalo.

\`peakShave([2, 9, 3, 5], 6)\` \`[3, 6, 3, 5]\` deta hai. Hona chahiye \`[4, 6, 4, 5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function peakShave(l, max) {
  const a = [...l];
  let over = 0;
  a.forEach((x, i) => {
    if (x > max) {
      over += x - max;
      a[i] = max;
    }
  });
  if (over-- > 0) a[a.indexOf(Math.min(...a))]++;
  return a;
}`, solution: `function peakShave(l, max) {
  const a = [...l];
  let over = 0;
  a.forEach((x, i) => {
    if (x > max) {
      over += x - max;
      a[i] = max;
    }
  });
  while (over-- > 0) a[a.indexOf(Math.min(...a))]++;
  return a;
}`, test: 'return jsx({"f":"peakShave","args":["[2, 9, 3, 5], 6","[1, 1], 5"]},["[4, 6, 4, 5]","[1, 1]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fewestCoins\`: The fewest coins for this sum (each kind as often as you like); impossible: −1.

\`fewestCoins([1, 2, 5], 11)\` gives \`NaN\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fewestCoins\`: Is sum ke liye kam se kam sikke (har kind jitni baar chaho); namumkin: −1.

\`fewestCoins([1, 2, 5], 11)\` \`NaN\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fewestCoins(coins, sum) {
  const dp = [0];
  for (let s = 1; s <= sum; s += 2) {
    dp[s] = Infinity;
    for (const c of coins)
      if (c <= s) dp[s] = Math.min(dp[s], dp[s - c] + 1);
  }
  return dp[sum] === Infinity ? -1 : dp[sum];
}`, solution: `function fewestCoins(coins, sum) {
  const dp = [0];
  for (let s = 1; s <= sum; s++) {
    dp[s] = Infinity;
    for (const c of coins)
      if (c <= s) dp[s] = Math.min(dp[s], dp[s - c] + 1);
  }
  return dp[sum] === Infinity ? -1 : dp[sum];
}`, test: 'return jsx({"f":"fewestCoins","args":["[1, 2, 5], 11","[2], 3","[1, 3, 4], 6"]},["3","-1","2"]);' } },
    { exercise: { task: { en: `**Bug report.** \`decodeWays\`: \`'1'\` = A … \`'26'\` = Z. In how many ways can the digits be read? (A 0 alone is not allowed.)

\`decodeWays('226')\` gives \`2\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`decodeWays\`: \`'1'\` = A … \`'26'\` = Z. Digits kitne tareekon se padhe ja sakte hain? (Akela 0 nahi.)

\`decodeWays('226')\` \`2\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function decodeWays(s) {
  let a = 1;
  let b = s[0] === '0' ? 0 : 1;
  for (let i = 1; i < s.length; i += 2) {
    const two = Number(s.slice(i - 1, i + 1));
    [a, b] = [b, (s[i] !== '0' ? b : 0) + (two >= 10 && two <= 26 ? a : 0)];
  }
  return b;
}`, solution: `function decodeWays(s) {
  let a = 1;
  let b = s[0] === '0' ? 0 : 1;
  for (let i = 1; i < s.length; i++) {
    const two = Number(s.slice(i - 1, i + 1));
    [a, b] = [b, (s[i] !== '0' ? b : 0) + (two >= 10 && two <= 26 ? a : 0)];
  }
  return b;
}`, test: `return jsx({"f":"decodeWays","args":["'12'","'226'","'06'","'10'"]},["2","3","0","1"]);` } },
    { exercise: { task: { en: `**Bug report.** \`solvable\`: Half of all mixtures of the 15-puzzle cannot be solved! For a width of 4: count the inversions (a greater number before a smaller one, without 0); with the empty field in row \`r\` counted from below (1 = lowest): solvable if \`inversions + r\` is odd.

\`solvable([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 13, 14, 15, 12])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`solvable\`: 15-puzzle ke aadhe mixtures solve ho hi nahi sakte! Width 4: inversions gino (bada number chhote se pehle, 0 ke bina); khaali field neeche se row \`r\` (1 = sabse neeche): solvable agar \`inversions + r\` odd.

\`solvable([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 13, 14, 15, 12])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function solvable(list) {
  let n = 0;
  const real = list.filter(Boolean);
  for (let i = 0; i < real.length; i++)
    for (let k = i + 1; k < real.length; k += 2) if (real[i] > real[k]) n++;
  const r = 4 - Math.floor(list.indexOf(0) / 4);
  return (n + r) % 2 === 1;
}`, solution: `function solvable(list) {
  let n = 0;
  const real = list.filter(Boolean);
  for (let i = 0; i < real.length; i++)
    for (let k = i + 1; k < real.length; k++) if (real[i] > real[k]) n++;
  const r = 4 - Math.floor(list.indexOf(0) / 4);
  return (n + r) % 2 === 1;
}`, test: 'return jsx({"f":"solvable","args":["[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0]","[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 0]","[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 13, 14, 15, 12]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`dayStreak\`: Days in a row with activity up to \`today\` (yesterday still counts if today is missing).

\`dayStreak(['2026-01-03', '2026-01-04', '2026-01-05'], '2026-01-05')\` gives \`1\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`dayStreak\`: \`today\` tak lagataar activity ke din (aaj na ho toh kal se bhi ginta).

\`dayStreak(['2026-01-03', '2026-01-04', '2026-01-05'], '2026-01-05')\` \`1\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function dayStreak(days, today) {
  const set = new Set(days);
  let t = Date.parse(today);
  const iso = () => new Date(t).toISOString().slice(0, 10);
  if (!set.has(iso())) t -= 864e5;
  let n = 0;
  if (set.has(iso())) {
    n++;
    t -= 864e5;
  }
  return n;
}`, solution: `function dayStreak(days, today) {
  const set = new Set(days);
  let t = Date.parse(today);
  const iso = () => new Date(t).toISOString().slice(0, 10);
  if (!set.has(iso())) t -= 864e5;
  let n = 0;
  while (set.has(iso())) {
    n++;
    t -= 864e5;
  }
  return n;
}`, test: `return jsx({"f":"dayStreak","args":["['2026-01-03', '2026-01-04', '2026-01-05'], '2026-01-05'","['2026-01-03', '2026-01-04'], '2026-01-05'","['2026-01-01'], '2026-01-05'"]},["3","2","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`longestIncreasing\`: The length of the longest increasing row (not necessarily neighbours).

\`longestIncreasing([10, 9, 2, 5, 3, 7, 101, 18])\` gives \`3\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`longestIncreasing\`: Sabse lambi badhti qatar ki length (padosi hona zaroori nahi).

\`longestIncreasing([10, 9, 2, 5, 3, 7, 101, 18])\` \`3\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function longestIncreasing(list) {
  const ends = [];
  for (const x of list) {
    let a = 0;
    let b = ends.length;
    if (a < b) {
      const m = (a + b) >> 1;
      if (ends[m] < x) a = m + 1;
      else b = m;
    }
    ends[a] = x;
  }
  return ends.length;
}`, solution: `function longestIncreasing(list) {
  const ends = [];
  for (const x of list) {
    let a = 0;
    let b = ends.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (ends[m] < x) a = m + 1;
      else b = m;
    }
    ends[a] = x;
  }
  return ends.length;
}`, test: 'return jsx({"f":"longestIncreasing","args":["[10, 9, 2, 5, 3, 7, 101, 18]","[3, 2, 1]","[]"]},["4","1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fuelStops\`: A full tank is enough for \`range\` km. Petrol stations stand at the sorted places \`stops\`, the goal at \`goal\`. The fewest stops (greedy: drive as far as possible), or −1.

\`fuelStops([100, 200, 300], 400, 250)\` gives \`2\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fuelStops\`: Full tank \`range\` km chalta hai. Petrol pumps sorted jagah \`stops\`, manzil \`goal\`. Kam se kam stops (greedy: jitna door ho sake), ya −1.

\`fuelStops([100, 200, 300], 400, 250)\` \`2\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fuelStops(stops, goal, range) {
  let at = 0;
  let n = 0;
  let i = 0;
  while (at + range < goal) {
    let far = at;
    if (i < stops.length && stops[i] <= at + range) far = stops[i++];
    if (far === at) return -1;
    at = far;
    n++;
  }
  return n;
}`, solution: `function fuelStops(stops, goal, range) {
  let at = 0;
  let n = 0;
  let i = 0;
  while (at + range < goal) {
    let far = at;
    while (i < stops.length && stops[i] <= at + range) far = stops[i++];
    if (far === at) return -1;
    at = far;
    n++;
  }
  return n;
}`, test: 'return jsx({"f":"fuelStops","args":["[100, 200, 300], 400, 250","[100, 500], 600, 200","[50], 80, 100"]},["1","-1","0"]);' } },
  ],
};
