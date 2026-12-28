export default {
  id: 'js-al-dp',
  title: { en: 'Dynamic programming and greedy', hi: 'Dynamic programming aur greedy' },
  blocks: [
    { en: `**Dynamic programming**: divide a problem into smaller ones of the same kind and **remember** each answer. Two forms:

- from above: recursion with a memory (\`Map\`)
- from below: fill a table from the smallest case on

Recipe: 1. What does \`dp[i]\` mean? (one sentence!) 2. How does it follow from smaller ones? 3. What is the start? 4. Where is the answer?

**Greedy**: always take what is best at the moment. Fast, but only right for some problems: prove it, or test it against all cases.`, hi: `**Dynamic programming**: problem ko same tarah ke chhote mein baanto aur har jawab **yaad** rakho. Do form:

- upar se: recursion + memory (\`Map\`)
- neeche se: sabse chhote case se table bharo

Recipe: 1. \`dp[i]\` ka matlab? (ek vaakya!) 2. Chhote se kaise nikalta hai? 3. Shuruaat? 4. Jawab kahan?

**Greedy**: hamesha abhi ka best lo. Tez, par kuch hi problems mein sahi: saabit karo ya saare cases se test.` },
    { title: { en: 'Stairs: one or two steps at a time', hi: 'Seedhiyan: ek ya do step' }, code: `// dp[i] = number of ways to reach step i
const dp = [1, 1];
for (let i = 2; i <= 10; i++) dp[i] = dp[i - 1] + dp[i - 2];
console.log(dp.join(' '));` },
    { exercise: { task: { en: `Write the function \`fewestCoins\`. The fewest coins for this sum (each kind as often as you like); impossible: −1.

- \`fewestCoins([1, 2, 5], 11)\` → \`3\`
- \`fewestCoins([2], 3)\` → \`-1\``, hi: `Function \`fewestCoins\` likho. Is sum ke liye kam se kam sikke (har kind jitni baar chaho); namumkin: −1.

- \`fewestCoins([1, 2, 5], 11)\` → \`3\`
- \`fewestCoins([2], 3)\` → \`-1\`` }, starter: `function fewestCoins(coins, sum) {
  
}`, solution: `function fewestCoins(coins, sum) {
  const dp = [0];
  for (let s = 1; s <= sum; s++) {
    dp[s] = Infinity;
    for (const c of coins)
      if (c <= s) dp[s] = Math.min(dp[s], dp[s - c] + 1);
  }
  return dp[sum] === Infinity ? -1 : dp[sum];
}`, test: 'return jsx({"f":"fewestCoins","args":["[1, 2, 5], 11","[2], 3","[1, 3, 4], 6"]},["3","-1","2"]);' } },
    { exercise: { task: { en: `Write the function \`coinWays\`. In how many ways can you pay the sum (order does not matter)?

- \`coinWays([1, 2, 5], 5)\` → \`4\`
- \`coinWays([2], 3)\` → \`0\``, hi: `Function \`coinWays\` likho. Sum kitne tareekon se de sakte ho (order se fark nahi)?

- \`coinWays([1, 2, 5], 5)\` → \`4\`
- \`coinWays([2], 3)\` → \`0\`` }, starter: `function coinWays(coins, sum) {
  
}`, solution: `function coinWays(coins, sum) {
  const dp = [1, ...Array(sum).fill(0)];
  for (const c of coins) for (let s = c; s <= sum; s++) dp[s] += dp[s - c];
  return dp[sum];
}`, test: 'return jsx({"f":"coinWays","args":["[1, 2, 5], 5","[2], 3","[10], 10"]},["4","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`robber\`. You may never take from two neighbours. The biggest sum?

- \`robber([2, 7, 9, 3, 1])\` → \`12\`
- \`robber([5])\` → \`5\``, hi: `Function \`robber\` likho. Do padosi se kabhi nahi le sakte. Sabse bada jod?

- \`robber([2, 7, 9, 3, 1])\` → \`12\`
- \`robber([5])\` → \`5\`` }, starter: `function robber(list) {
  
}`, solution: `function robber(list) {
  let a = 0;
  let b = 0;
  for (const x of list) [a, b] = [b, Math.max(b, a + x)];
  return b;
}`, test: 'return jsx({"f":"robber","args":["[2, 7, 9, 3, 1]","[5]","[]"]},["12","5","0"]);' } },
    { exercise: { task: { en: `Write the function \`canSplit\`. Can the numbers be divided into two groups with the same sum? (Which sums can be reached?)

- \`canSplit([1, 5, 11, 5])\` → \`true\`
- \`canSplit([1, 2, 3, 5])\` → \`false\``, hi: `Function \`canSplit\` likho. Kya numbers do barabar jod wale groups mein bant sakte hain? (Kaunse sums ban sakte hain?)

- \`canSplit([1, 5, 11, 5])\` → \`true\`
- \`canSplit([1, 2, 3, 5])\` → \`false\`` }, starter: `function canSplit(list) {
  
}`, solution: `function canSplit(list) {
  const sum = list.reduce((a, b) => a + b, 0);
  if (sum % 2) return false;
  const can = new Set([0]);
  for (const x of list) for (const s of [...can]) can.add(s + x);
  return can.has(sum / 2);
}`, test: 'return jsx({"f":"canSplit","args":["[1, 5, 11, 5]","[1, 2, 3, 5]","[2, 2]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`longestIncreasing\`. The length of the longest increasing row (not necessarily neighbours).

- \`longestIncreasing([10, 9, 2, 5, 3, 7, 101, 18])\` → \`4\`
- \`longestIncreasing([3, 2, 1])\` → \`1\``, hi: `Function \`longestIncreasing\` likho. Sabse lambi badhti qatar ki length (padosi hona zaroori nahi).

- \`longestIncreasing([10, 9, 2, 5, 3, 7, 101, 18])\` → \`4\`
- \`longestIncreasing([3, 2, 1])\` → \`1\`` }, starter: `function longestIncreasing(list) {
  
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
    { exercise: { task: { en: `Write the function \`commonSubsequence\`. The longest text that is contained in both (in order, not necessarily connected). Its length.

- \`commonSubsequence('abcde', 'ace')\` → \`3\`
- \`commonSubsequence('abc', 'xyz')\` → \`0\``, hi: `Function \`commonSubsequence\` likho. Dono mein maujood sabse lamba text (order mein, juda zaroori nahi). Length do.

- \`commonSubsequence('abcde', 'ace')\` → \`3\`
- \`commonSubsequence('abc', 'xyz')\` → \`0\`` }, starter: `function commonSubsequence(a, b) {
  
}`, solution: `function commonSubsequence(a, b) {
  let row = Array(b.length + 1).fill(0);
  for (const x of a) {
    const next = [0];
    for (let j = 1; j <= b.length; j++)
      next[j] =
        x === b[j - 1] ? row[j - 1] + 1 : Math.max(row[j], next[j - 1]);
    row = next;
  }
  return row[b.length];
}`, test: `return jsx({"f":"commonSubsequence","args":["'abcde', 'ace'","'abc', 'xyz'","'aggtab', 'gxtxayb'"]},["3","0","4"]);` } },
    { exercise: { task: { en: `Write the function \`toPalindrome\`. The fewest signs that must be deleted so that the text reads the same backwards.

- \`toPalindrome('abca')\` → \`1\`
- \`toPalindrome('racecar')\` → \`0\``, hi: `Function \`toPalindrome\` likho. Kam se kam kitne signs hatane se text ulta bhi same?

- \`toPalindrome('abca')\` → \`1\`
- \`toPalindrome('racecar')\` → \`0\`` }, starter: `function toPalindrome(s) {
  
}`, solution: `function toPalindrome(s) {
  let row = Array(s.length + 1).fill(0);
  for (const c of s) {
    const next = [0];
    [...s]
      .reverse()
      .forEach((d, j) =>
        next.push(c === d ? row[j] + 1 : Math.max(row[j + 1], next[j])),
      );
    row = next;
  }
  return s.length - row.at(-1);
}`, test: `return jsx({"f":"toPalindrome","args":["'abca'","'racecar'","'abcd'"]},["1","0","3"]);` } },
    { exercise: { task: { en: `Write the function \`triangleMin\`. A triangle of numbers: from the top to the bottom, each time to one of the two below. The smallest sum.

- \`triangleMin([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]])\` → \`11\`
- \`triangleMin([[5]])\` → \`5\``, hi: `Function \`triangleMin\` likho. Numbers ka triangle: upar se neeche, har baar neeche ke do mein se ek. Sabse chhota jod.

- \`triangleMin([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]])\` → \`11\`
- \`triangleMin([[5]])\` → \`5\`` }, starter: `function triangleMin(t) {
  
}`, solution: `function triangleMin(t) {
  const dp = [...t.at(-1)];
  for (let y = t.length - 2; y >= 0; y--)
    t[y].forEach((v, x) => {
      dp[x] = v + Math.min(dp[x], dp[x + 1]);
    });
  return dp[0];
}`, test: 'return jsx({"f":"triangleMin","args":["[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]","[[5]]","[[1], [9, 2]]"]},["11","5","3"]);' } },
    { exercise: { task: { en: `Write the function \`cheapestPath\`. The cheapest way through a grid of costs, only right and down (start and end count).

- \`cheapestPath([[1, 3, 1], [1, 5, 1], [4, 2, 1]])\` → \`7\`
- \`cheapestPath([[5]])\` → \`5\``, hi: `Function \`cheapestPath\` likho. Costs ke grid mein sabse sasta raasta, sirf daayein aur neeche (shuru aur ant bhi).

- \`cheapestPath([[1, 3, 1], [1, 5, 1], [4, 2, 1]])\` → \`7\`
- \`cheapestPath([[5]])\` → \`5\`` }, starter: `function cheapestPath(grid) {
  
}`, solution: `function cheapestPath(grid) {
  const dp = Array(grid[0].length).fill(Infinity);
  dp[0] = 0;
  for (const line of grid)
    line.forEach((c, x) => {
      dp[x] = Math.min(dp[x], x ? dp[x - 1] : Infinity) + c;
    });
  return dp.at(-1);
}`, test: 'return jsx({"f":"cheapestPath","args":["[[1, 3, 1], [1, 5, 1], [4, 2, 1]]","[[5]]"]},["7","5"]);' } },
    { exercise: { task: { en: `Write the function \`bestProfit\`. Prices per day: buy once, sell once later. The biggest profit, or 0.

- \`bestProfit([7, 1, 5, 3, 6, 4])\` → \`5\`
- \`bestProfit([5, 4, 3])\` → \`0\``, hi: `Function \`bestProfit\` likho. Har din ki price: ek baar kharido, baad mein ek baar becho. Sabse bada profit, ya 0.

- \`bestProfit([7, 1, 5, 3, 6, 4])\` → \`5\`
- \`bestProfit([5, 4, 3])\` → \`0\`` }, starter: `function bestProfit(prices) {
  
}`, solution: `function bestProfit(prices) {
  let min = Infinity;
  let best = 0;
  for (const p of prices) {
    min = Math.min(min, p);
    best = Math.max(best, p - min);
  }
  return best;
}`, test: 'return jsx({"f":"bestProfit","args":["[7, 1, 5, 3, 6, 4]","[5, 4, 3]","[1]"]},["5","0","0"]);' } },
    { exercise: { task: { en: `Write the function \`bestSection\`. The biggest sum of a connected section (at least one number). Kadane's algorithm.

- \`bestSection([-2, 1, -3, 4, -1, 2, 1, -5, 4])\` → \`6\`
- \`bestSection([-3, -1])\` → \`-1\``, hi: `Function \`bestSection\` likho. Jude hue hisse ka sabse bada jod (kam se kam ek number). Kadane ka algorithm.

- \`bestSection([-2, 1, -3, 4, -1, 2, 1, -5, 4])\` → \`6\`
- \`bestSection([-3, -1])\` → \`-1\`` }, starter: `function bestSection(list) {
  
}`, solution: `function bestSection(list) {
  let now = -Infinity;
  let best = -Infinity;
  for (const x of list) {
    now = Math.max(x, now + x);
    best = Math.max(best, now);
  }
  return best;
}`, test: 'return jsx({"f":"bestSection","args":["[-2, 1, -3, 4, -1, 2, 1, -5, 4]","[-3, -1]","[5]"]},["6","-1","5"]);' } },
    { exercise: { task: { en: `Write the function \`mostMeetings\`. Greedy: the greatest number of meetings \`[from, to]\` in one room (one may begin when another ends).

- \`mostMeetings([[1, 3], [2, 4], [3, 5], [0, 7]])\` → \`2\`
- \`mostMeetings([])\` → \`0\``, hi: `Function \`mostMeetings\` likho. Greedy: ek room mein sabse zyada meetings \`[from, to]\` (ek khatam ho tab doosri shuru).

- \`mostMeetings([[1, 3], [2, 4], [3, 5], [0, 7]])\` → \`2\`
- \`mostMeetings([])\` → \`0\`` }, starter: `function mostMeetings(list) {
  
}`, solution: `function mostMeetings(list) {
  let end = -Infinity;
  let n = 0;
  for (const [a, b] of list.toSorted((x, y) => x[1] - y[1]))
    if (a >= end) {
      n++;
      end = b;
    }
  return n;
}`, test: 'return jsx({"f":"mostMeetings","args":["[[1, 3], [2, 4], [3, 5], [0, 7]]","[]","[[1, 2], [1, 2]]"]},["2","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`fuelStops\`. A full tank is enough for \`range\` km. Petrol stations stand at the sorted places \`stops\`, the goal at \`goal\`. The fewest stops (greedy: drive as far as possible), or −1.

- \`fuelStops([100, 200, 300], 400, 250)\` → \`1\`
- \`fuelStops([100, 500], 600, 200)\` → \`-1\``, hi: `Function \`fuelStops\` likho. Full tank \`range\` km chalta hai. Petrol pumps sorted jagah \`stops\`, manzil \`goal\`. Kam se kam stops (greedy: jitna door ho sake), ya −1.

- \`fuelStops([100, 200, 300], 400, 250)\` → \`1\`
- \`fuelStops([100, 500], 600, 200)\` → \`-1\`` }, starter: `function fuelStops(stops, goal, range) {
  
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
    { exercise: { task: { en: `Write the function \`canReach\`. From field \`i\` you may jump up to \`list[i]\` fields. Can you reach the end?

- \`canReach([2, 3, 1, 1, 4])\` → \`true\`
- \`canReach([3, 2, 1, 0, 4])\` → \`false\``, hi: `Function \`canReach\` likho. Field \`i\` se \`list[i]\` tak kood sakte ho. Ant tak pahunchoge?

- \`canReach([2, 3, 1, 1, 4])\` → \`true\`
- \`canReach([3, 2, 1, 0, 4])\` → \`false\`` }, starter: `function canReach(list) {
  
}`, solution: `function canReach(list) {
  let far = 0;
  for (let i = 0; i < list.length; i++) {
    if (i > far) return false;
    far = Math.max(far, i + list[i]);
  }
  return true;
}`, test: 'return jsx({"f":"canReach","args":["[2, 3, 1, 1, 4]","[3, 2, 1, 0, 4]","[0]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`splitWords\`. Can the text be divided completely into words of the list?

- \`splitWords('applepenapple', ['apple', 'pen'])\` → \`true\`
- \`splitWords('catsandog', ['cats', 'dog', 'sand', 'and', 'cat'])\` → \`false\``, hi: `Function \`splitWords\` likho. Kya text poora list ke words mein bant sakta hai?

- \`splitWords('applepenapple', ['apple', 'pen'])\` → \`true\`
- \`splitWords('catsandog', ['cats', 'dog', 'sand', 'and', 'cat'])\` → \`false\`` }, starter: `function splitWords(text, words) {
  
}`, solution: `function splitWords(text, words) {
  const ok = [true];
  for (let i = 1; i <= text.length; i++)
    ok[i] = words.some(
      (w) => ok[i - w.length] && text.slice(i - w.length, i) === w,
    );
  return ok[text.length];
}`, test: `return jsx({"f":"splitWords","args":["'applepenapple', ['apple', 'pen']","'catsandog', ['cats', 'dog', 'sand', 'and', 'cat']"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`longestPalindrome\`. The longest part of the text that reads the same backwards (the first of equals).

- \`longestPalindrome('babad')\` → \`"bab"\`
- \`longestPalindrome('cbbd')\` → \`"bb"\``, hi: `Function \`longestPalindrome\` likho. Text ka sabse lamba hissa jo ulta bhi same (barabar mein pehla).

- \`longestPalindrome('babad')\` → \`"bab"\`
- \`longestPalindrome('cbbd')\` → \`"bb"\`` }, starter: `function longestPalindrome(s) {
  
}`, solution: `function longestPalindrome(s) {
  let best = '';
  for (let i = 0; i < s.length; i++)
    for (const w of [0, 1]) {
      let a = i;
      let b = i + w;
      while (a >= 0 && b < s.length && s[a] === s[b]) {
        a--;
        b++;
      }
      if (b - a - 1 > best.length) best = s.slice(a + 1, b);
    }
  return best;
}`, test: `return jsx({"f":"longestPalindrome","args":["'babad'","'cbbd'","'a'","''"]},["\\"bab\\"","\\"bb\\"","\\"a\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`fewestSquares\`. The fewest square numbers with the sum \`n\` (12 = 4 + 4 + 4 → 3).

- \`fewestSquares(12)\` → \`3\`
- \`fewestSquares(13)\` → \`2\``, hi: `Function \`fewestSquares\` likho. \`n\` ke jod ke liye kam se kam square numbers (12 = 4 + 4 + 4 → 3).

- \`fewestSquares(12)\` → \`3\`
- \`fewestSquares(13)\` → \`2\`` }, starter: `function fewestSquares(n) {
  
}`, solution: `function fewestSquares(n) {
  const dp = [0];
  for (let i = 1; i <= n; i++) {
    dp[i] = Infinity;
    for (let k = 1; k * k <= i; k++)
      dp[i] = Math.min(dp[i], dp[i - k * k] + 1);
  }
  return dp[n];
}`, test: 'return jsx({"f":"fewestSquares","args":["12","13","1"]},["3","2","1"]);' } },
    { exercise: { task: { en: `Write the function \`decodeWays\`. \`'1'\` = A … \`'26'\` = Z. In how many ways can the digits be read? (A 0 alone is not allowed.)

- \`decodeWays('12')\` → \`2\`
- \`decodeWays('226')\` → \`3\``, hi: `Function \`decodeWays\` likho. \`'1'\` = A … \`'26'\` = Z. Digits kitne tareekon se padhe ja sakte hain? (Akela 0 nahi.)

- \`decodeWays('12')\` → \`2\`
- \`decodeWays('226')\` → \`3\`` }, starter: `function decodeWays(s) {
  
}`, solution: `function decodeWays(s) {
  let a = 1;
  let b = s[0] === '0' ? 0 : 1;
  for (let i = 1; i < s.length; i++) {
    const two = Number(s.slice(i - 1, i + 1));
    [a, b] = [b, (s[i] !== '0' ? b : 0) + (two >= 10 && two <= 26 ? a : 0)];
  }
  return b;
}`, test: `return jsx({"f":"decodeWays","args":["'12'","'226'","'06'","'10'"]},["2","3","0","1"]);` } },
  ],
};
