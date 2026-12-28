export default {
  id: 'js-mh-dp',
  title: { en: 'Dynamic programming: best of all possibilities', hi: 'Dynamic programming: saari sambhavnaon mein sabse achha' },
  blocks: [
    { exercise: { task: { en: `Write the function \`waysToSum\`. In how many ways can the coins give exactly \`amount\` (the order does not matter)?

- \`waysToSum([1, 2, 5], 5)\` → \`4\`
- \`waysToSum([2], 3)\` → \`0\``, hi: `Function \`waysToSum\` likho. Coins se theek \`amount\` kitne tareekon se (order matter nahi)?

- \`waysToSum([1, 2, 5], 5)\` → \`4\`
- \`waysToSum([2], 3)\` → \`0\`` }, starter: `function waysToSum(coins, amount) {
  
}`, solution: `function waysToSum(coins, amount) {
  const ways = [1, ...Array(amount).fill(0)];
  for (const c of coins)
    for (let a = c; a <= amount; a++) ways[a] += ways[a - c];
  return ways[amount];
}`, test: 'return jsx({"f":"waysToSum","args":["[1, 2, 5], 5","[2], 3","[10, 5], 0"]},["4","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`stockTwice\`. Prices of the days; you may buy and sell at most \`k\` times (first sell, then buy again). Biggest profit.

- \`stockTwice([3, 2, 6, 5, 0, 3], 2)\` → \`7\`
- \`stockTwice([1, 2, 3], 1)\` → \`2\``, hi: `Function \`stockTwice\` likho. Dino ke prices; zyada se zyada \`k\` baar kharid-bech (pehle becho, phir kharido). Sabse bada profit.

- \`stockTwice([3, 2, 6, 5, 0, 3], 2)\` → \`7\`
- \`stockTwice([1, 2, 3], 1)\` → \`2\`` }, starter: `function stockTwice(prices, k) {
  
}`, solution: `function stockTwice(prices, k) {
  const cash = Array(k + 1).fill(0);
  const share = Array(k + 1).fill(-Infinity);
  for (const p of prices) {
    for (let i = k; i > 0; i--) {
      cash[i] = Math.max(cash[i], share[i] + p);
      share[i] = Math.max(share[i], cash[i - 1] - p);
    }
  }
  return cash[k];
}`, test: 'return jsx({"f":"stockTwice","args":["[3, 2, 6, 5, 0, 3], 2","[1, 2, 3], 1","[5, 4], 3"]},["7","2","0"]);' } },
    { exercise: { task: { en: `Write the function \`stockWithRest\`. Buy and sell as often as you like, but after selling you must rest for one day. Biggest profit.

- \`stockWithRest([1, 2, 3, 0, 2])\` → \`3\`
- \`stockWithRest([1])\` → \`0\``, hi: `Function \`stockWithRest\` likho. Jitni baar chaaho, par bechne ke baad ek din aaram. Sabse bada profit.

- \`stockWithRest([1, 2, 3, 0, 2])\` → \`3\`
- \`stockWithRest([1])\` → \`0\`` }, starter: `function stockWithRest(prices) {
  
}`, solution: `function stockWithRest(prices) {
  let holding = -Infinity;
  let sold = -Infinity;
  let free = 0;
  for (const p of prices) {
    const newSold = holding + p;
    holding = Math.max(holding, free - p);
    free = Math.max(free, sold);
    sold = newSold;
  }
  return Math.max(free, sold, 0);
}`, test: 'return jsx({"f":"stockWithRest","args":["[1, 2, 3, 0, 2]","[1]","[4, 3, 1]"]},["3","0","0"]);' } },
    { exercise: { task: { en: `Write the function \`matrixOrder\`. Matrices with sizes \`[10, 30, 5, 60]\` (10×30, 30×5, 5×60) are to be multiplied: with the best brackets, how few multiplications?

- \`matrixOrder([10, 30, 5, 60])\` → \`4500\`
- \`matrixOrder([5, 6])\` → \`0\``, hi: `Function \`matrixOrder\` likho. Sizes \`[10, 30, 5, 60]\` (10×30, 30×5, 5×60) ki matrices guna karni: best brackets se kam se kam kitne multiplications?

- \`matrixOrder([10, 30, 5, 60])\` → \`4500\`
- \`matrixOrder([5, 6])\` → \`0\`` }, starter: `function matrixOrder(sizes) {
  
}`, solution: `function matrixOrder(sizes) {
  const n = sizes.length - 1;
  const cost = Array.from({ length: n }, () => Array(n).fill(0));
  for (let length = 2; length <= n; length++) {
    for (let a = 0; a + length <= n; a++) {
      const b = a + length - 1;
      cost[a][b] = Infinity;
      for (let cut = a; cut < b; cut++) {
        cost[a][b] = Math.min(
          cost[a][b],
          cost[a][cut] +
            cost[cut + 1][b] +
            sizes[a] * sizes[cut + 1] * sizes[b + 1],
        );
      }
    }
  }
  return cost[0][n - 1];
}`, test: 'return jsx({"f":"matrixOrder","args":["[10, 30, 5, 60]","[5, 6]","[40, 20, 30, 10, 30]"]},["4500","0","26000"]);' } },
    { exercise: { task: { en: `Write the function \`burstBalloons\`. Pop balloons: popping one gives left · own · right (edge counts as 1). Most points in the best order? Think of the balloon that is popped **last** between two borders.

- \`burstBalloons([3, 1, 5, 8])\` → \`167\`
- \`burstBalloons([5])\` → \`5\``, hi: `Function \`burstBalloons\` likho. Balloons phodo: ek phodne par left · khud · right (kinaara 1). Best order mein max points? Do borders ke beech **aakhri** phoota balloon socho.

- \`burstBalloons([3, 1, 5, 8])\` → \`167\`
- \`burstBalloons([5])\` → \`5\`` }, starter: `function burstBalloons(list) {
  
}`, solution: `function burstBalloons(list) {
  const b = [1, ...list, 1];
  const best = b.map(() => Array(b.length).fill(0));
  for (let gap = 2; gap < b.length; gap++) {
    for (let l = 0; l + gap < b.length; l++) {
      const r = l + gap;
      for (let last = l + 1; last < r; last++)
        best[l][r] = Math.max(
          best[l][r],
          best[l][last] + b[l] * b[last] * b[r] + best[last][r],
        );
    }
  }
  return best[0].at(-1);
}`, test: 'return jsx({"f":"burstBalloons","args":["[3, 1, 5, 8]","[5]","[]"]},["167","5","0"]);' } },
    { exercise: { task: { en: `Write the function \`eggFloors\`. You have \`eggs\` eggs and \`floors\` floors. How many tries are needed at most to find the floor from which an egg breaks? (With \`t\` tries and \`e\` eggs you can test \`f(t-1, e-1) + f(t-1, e) + 1\` floors.)

- \`eggFloors(2, 100)\` → \`14\`
- \`eggFloors(1, 7)\` → \`7\``, hi: `Function \`eggFloors\` likho. \`eggs\` ande, \`floors\` manzil. Kis manzil se anda tootta hai, zyada se zyada kitni koshish? (\`t\` tries, \`e\` eggs se \`f(t-1, e-1) + f(t-1, e) + 1\` manzil.)

- \`eggFloors(2, 100)\` → \`14\`
- \`eggFloors(1, 7)\` → \`7\`` }, starter: `function eggFloors(eggs, floors) {
  
}`, solution: `function eggFloors(eggs, floors) {
  const reach = Array(eggs + 1).fill(0);
  let tries = 0;
  while (reach[eggs] < floors) {
    tries++;
    for (let e = eggs; e > 0; e--) reach[e] += reach[e - 1] + 1;
  }
  return tries;
}`, test: 'return jsx({"f":"eggFloors","args":["2, 100","1, 7","3, 14"]},["14","7","4"]);' } },
    { exercise: { task: { en: `Write the function \`fairHalves\`. Can the list be divided into two parts with the same sum?

- \`fairHalves([1, 5, 11, 5])\` → \`true\`
- \`fairHalves([1, 2, 5])\` → \`false\``, hi: `Function \`fairHalves\` likho. Kya list do hisson mein bant sakti hai jinka jod same?

- \`fairHalves([1, 5, 11, 5])\` → \`true\`
- \`fairHalves([1, 2, 5])\` → \`false\`` }, starter: `function fairHalves(list) {
  
}`, solution: `function fairHalves(list) {
  const total = list.reduce((a, b) => a + b, 0);
  if (total % 2) return false;
  let sums = new Set([0]);
  for (const x of list)
    sums = new Set([...sums, ...[...sums].map((s) => s + x)]);
  return sums.has(total / 2);
}`, test: 'return jsx({"f":"fairHalves","args":["[1, 5, 11, 5]","[1, 2, 5]","[]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`signWays\`. Put \`+\` or \`-\` in front of each number: how many ways give \`target\`?

- \`signWays([1, 1, 1, 1, 1], 3)\` → \`5\`
- \`signWays([2], 2)\` → \`1\``, hi: `Function \`signWays\` likho. Har number ke aage \`+\` ya \`-\`: kitne tareeke \`target\` dete hain?

- \`signWays([1, 1, 1, 1, 1], 3)\` → \`5\`
- \`signWays([2], 2)\` → \`1\`` }, starter: `function signWays(list, target) {
  
}`, solution: `function signWays(list, target) {
  let ways = new Map([[0, 1]]);
  for (const x of list) {
    const next = new Map();
    for (const [sum, n] of ways)
      for (const s of [sum + x, sum - x])
        next.set(s, (next.get(s) ?? 0) + n);
    ways = next;
  }
  return ways.get(target) ?? 0;
}`, test: 'return jsx({"f":"signWays","args":["[1, 1, 1, 1, 1], 3","[2], 2","[0], 0"]},["5","1","2"]);' } },
    { exercise: { task: { en: `Write the function \`printerTurns\`. A strange printer prints a run of one letter per turn and may print over it. The fewest turns for the text?

- \`printerTurns('aba')\` → \`2\`
- \`printerTurns('aaabbb')\` → \`2\``, hi: `Function \`printerTurns\` likho. Ajeeb printer ek baar mein ek hi letter ki patti, upar se bhi print karta hai. Text ke liye kam se kam turns?

- \`printerTurns('aba')\` → \`2\`
- \`printerTurns('aaabbb')\` → \`2\`` }, starter: `function printerTurns(text) {
  
}`, solution: `function printerTurns(text) {
  const s = text.replace(/(.)\\1+/g, '$1');
  const n = s.length;
  if (!n) return 0;
  const t = Array.from({ length: n }, () => Array(n).fill(0));
  for (let a = n - 1; a >= 0; a--) {
    t[a][a] = 1;
    for (let b = a + 1; b < n; b++) {
      t[a][b] = t[a][b - 1] + 1;
      for (let k = a; k < b; k++) {
        if (s[k] === s[b])
          t[a][b] = Math.min(
            t[a][b],
            t[a][k] + (k + 1 <= b - 1 ? t[k + 1][b - 1] : 0),
          );
      }
    }
  }
  return t[0][n - 1];
}`, test: `return jsx({"f":"printerTurns","args":["'aba'","'aaabbb'","'abcba'"]},["2","2","3"]);` } },
    { exercise: { task: { en: `Write the function \`cherryPath\`. Walk through a grid from top left to bottom right (only right and down) and collect the most; \`-1\` is a wall. No way: \`null\`.

- \`cherryPath([[1, 3], [5, 2]])\` → \`8\`
- \`cherryPath([[0, -1], [-1, 9]])\` → \`null\``, hi: `Function \`cherryPath\` likho. Grid mein upar-baayein se neeche-daayein (sirf right, down), zyada se zyada jama; \`-1\` deewar. Raasta nahi: \`null\`.

- \`cherryPath([[1, 3], [5, 2]])\` → \`8\`
- \`cherryPath([[0, -1], [-1, 9]])\` → \`null\`` }, starter: `function cherryPath(grid) {
  
}`, solution: `function cherryPath(grid) {
  const best = grid.map((r) => r.map(() => -Infinity));
  grid.forEach((row, y) =>
    row.forEach((x, c) => {
      if (x === -1) return;
      const before =
        y + c === 0
          ? 0
          : Math.max(
              best[y - 1]?.[c] ?? -Infinity,
              best[y][c - 1] ?? -Infinity,
            );
      best[y][c] = before + x;
    }),
  );
  const result = best.at(-1).at(-1);
  return result === -Infinity ? null : result;
}`, test: 'return jsx({"f":"cherryPath","args":["[[1, 3], [5, 2]]","[[0, -1], [-1, 9]]","[[1, -1, 1], [2, 2, -1], [0, 1, 4]]"]},["8","null","10"]);' } },
    { exercise: { task: { en: `Write the function \`biggestSquare\`. The side of the biggest square that consists only of \`1\`.

- \`biggestSquare([[1, 1, 0], [1, 1, 1], [0, 1, 1]])\` → \`2\`
- \`biggestSquare([[0]])\` → \`0\``, hi: `Function \`biggestSquare\` likho. Sirf \`1\` wale sabse bade square ki side.

- \`biggestSquare([[1, 1, 0], [1, 1, 1], [0, 1, 1]])\` → \`2\`
- \`biggestSquare([[0]])\` → \`0\`` }, starter: `function biggestSquare(grid) {
  
}`, solution: `function biggestSquare(grid) {
  let best = 0;
  const side = grid.map((r) => [...r]);
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (y && x && side[y][x])
        side[y][x] =
          1 + Math.min(side[y - 1][x], side[y][x - 1], side[y - 1][x - 1]);
      best = Math.max(best, side[y][x]);
    }
  }
  return best;
}`, test: 'return jsx({"f":"biggestSquare","args":["[[1, 1, 0], [1, 1, 1], [0, 1, 1]]","[[0]]","[[1, 1, 1], [1, 1, 1], [1, 1, 1]]"]},["2","0","3"]);' } },
    { exercise: { task: { en: `Write the function \`jobsPay\`. Jobs \`[from, to, pay]\` that may touch but not overlap. The highest possible pay.

- \`jobsPay([[1, 3, 50], [2, 4, 10], [3, 5, 40], [3, 6, 70]])\` → \`120\`
- \`jobsPay([[0, 9, 5], [1, 2, 3], [2, 3, 3]])\` → \`6\``, hi: `Function \`jobsPay\` likho. Kaam \`[from, to, pay]\`, chhoo sakte hain par overlap nahi. Sabse zyada kamai.

- \`jobsPay([[1, 3, 50], [2, 4, 10], [3, 5, 40], [3, 6, 70]])\` → \`120\`
- \`jobsPay([[0, 9, 5], [1, 2, 3], [2, 3, 3]])\` → \`6\`` }, starter: `function jobsPay(jobs) {
  
}`, solution: `function jobsPay(jobs) {
  const sorted = jobs.toSorted((a, b) => a[1] - b[1]);
  const best = [0];
  sorted.forEach(([from, , pay], i) => {
    let k = i;
    while (k > 0 && sorted[k - 1][1] > from) k--;
    best.push(Math.max(best[i], best[k] + pay));
  });
  return best.at(-1);
}`, test: 'return jsx({"f":"jobsPay","args":["[[1, 3, 50], [2, 4, 10], [3, 5, 40], [3, 6, 70]]","[[0, 9, 5], [1, 2, 3], [2, 3, 3]]","[]"]},["120","6","0"]);' } },
    { exercise: { task: { en: `Write the function \`smsWords\`. Old phones: 2 = abc, 3 = def, 4 = ghi, 5 = jkl, 6 = mno, 7 = pqrs, 8 = tuv, 9 = wxyz. Which words of the list can be typed with \`digits\`?

- \`smsWords('832', ['tea', 'tee', 'cup', 'vda'])\` → \`["tea", "vda"]\`
- \`smsWords('287', ['cup', 'bus'])\` → \`["cup", "bus"]\``, hi: `Function \`smsWords\` likho. Purane phones: 2 = abc … 9 = wxyz (7 = pqrs). List ke kaunse words \`digits\` se type honge?

- \`smsWords('832', ['tea', 'tee', 'cup', 'vda'])\` → \`["tea", "vda"]\`
- \`smsWords('287', ['cup', 'bus'])\` → \`["cup", "bus"]\`` }, starter: `function smsWords(digits, words) {
  
}`, solution: `function smsWords(digits, words) {
  return words.filter(
    (w) =>
      [...w]
        .map((c) => '22233344455566677778889999'[c.charCodeAt(0) - 97])
        .join('') === digits,
  );
}`, test: `return jsx({"f":"smsWords","args":["'832', ['tea', 'tee', 'cup', 'vda']","'287', ['cup', 'bus']"]},["[\\"tea\\", \\"vda\\"]","[\\"cup\\", \\"bus\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`shipDays\`. Parcels must be sent in this order within \`days\` days. How much must the truck be able to carry at least each day? (Halve the answer!)

- \`shipDays([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5)\` → \`15\`
- \`shipDays([3, 2, 2, 4, 1, 4], 3)\` → \`6\``, hi: `Function \`shipDays\` likho. Parcels isi order mein \`days\` din mein bhejne. Truck roz kam se kam kitna utha sake? (Jawab ko halve karo!)

- \`shipDays([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5)\` → \`15\`
- \`shipDays([3, 2, 2, 4, 1, 4], 3)\` → \`6\`` }, starter: `function shipDays(weights, days) {
  
}`, solution: `function shipDays(weights, days) {
  let low = Math.max(...weights);
  let high = weights.reduce((a, b) => a + b, 0);
  const needed = (carry) => {
    let n = 1;
    let load = 0;
    for (const w of weights) {
      if (load + w > carry) {
        n++;
        load = 0;
      }
      load += w;
    }
    return n;
  };
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (needed(middle) <= days) high = middle;
    else low = middle + 1;
  }
  return low;
}`, test: 'return jsx({"f":"shipDays","args":["[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5","[3, 2, 2, 4, 1, 4], 3","[7], 1"]},["15","6","7"]);' } },
  ],
};
