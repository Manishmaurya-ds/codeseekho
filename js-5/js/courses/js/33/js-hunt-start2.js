export default {
  id: 'js-hunt-start2',
  title: { en: 'Bug hunt: wrong start value (2)', hi: 'Bug hunt: Galat shuruaati value (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`fullRows\`: Tetris: remove all full rows, put empty ones on top: \`[number, grid]\`.

\`fullRows([[0, 1], [1, 1], [1, 1]])\` gives \`[2, [[1, 1], [1, 1], [0, 1]]]\`. It should give \`[2, [[0, 0], [0, 0], [0, 1]]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fullRows\`: Tetris: bhari rows hatao, upar khaali: \`[number, grid]\`.

\`fullRows([[0, 1], [1, 1], [1, 1]])\` \`[2, [[1, 1], [1, 1], [0, 1]]]\` deta hai. Hona chahiye \`[2, [[0, 0], [0, 0], [0, 1]]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fullRows(g) {
  const left = g.filter((r) => r.includes(0));
  const n = g.length - left.length;
  return [
    n,
    [
      ...Array.from({ length: n }, () => Array(g[0].length).fill(1)),
      ...left,
    ],
  ];
}`, solution: `function fullRows(g) {
  const left = g.filter((r) => r.includes(0));
  const n = g.length - left.length;
  return [
    n,
    [
      ...Array.from({ length: n }, () => Array(g[0].length).fill(0)),
      ...left,
    ],
  ];
}`, test: 'return jsx({"f":"fullRows","args":["[[0, 1], [1, 1], [1, 1]]","[[0, 0]]"]},["[2, [[0, 0], [0, 0], [0, 1]]]","[0, [[0, 0]]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sectionsWithSum\`: How many sections have exactly this sum? (Negative numbers are possible: use prefix sums and a Map.)

\`sectionsWithSum([1, -1, 0], 0)\` gives \`2\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sectionsWithSum\`: Kitne hisson ka jod theek itna? (Negative numbers ho sakte hain: prefix sums aur Map.)

\`sectionsWithSum([1, -1, 0], 0)\` \`2\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sectionsWithSum(list, k) {
  const seen = new Map([[0, 1]]);
  let sum = -1;
  let n = 0;
  for (const x of list) {
    sum += x;
    n += seen.get(sum - k) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return n;
}`, solution: `function sectionsWithSum(list, k) {
  const seen = new Map([[0, 1]]);
  let sum = 0;
  let n = 0;
  for (const x of list) {
    sum += x;
    n += seen.get(sum - k) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return n;
}`, test: 'return jsx({"f":"sectionsWithSum","args":["[1, 1, 1], 2","[1, -1, 0], 0","[3], 5"]},["2","3","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cheapestPath\`: The cheapest way through a grid of costs, only right and down (start and end count).

\`cheapestPath([[1, 3, 1], [1, 5, 1], [4, 2, 1]])\` gives \`3\`. It should give \`7\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cheapestPath\`: Costs ke grid mein sabse sasta raasta, sirf daayein aur neeche (shuru aur ant bhi).

\`cheapestPath([[1, 3, 1], [1, 5, 1], [4, 2, 1]])\` \`3\` deta hai. Hona chahiye \`7\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cheapestPath(grid) {
  const dp = Array(grid[0].length).fill(0);
  dp[0] = 0;
  for (const line of grid)
    line.forEach((c, x) => {
      dp[x] = Math.min(dp[x], x ? dp[x - 1] : Infinity) + c;
    });
  return dp.at(-1);
}`, solution: `function cheapestPath(grid) {
  const dp = Array(grid[0].length).fill(Infinity);
  dp[0] = 0;
  for (const line of grid)
    line.forEach((c, x) => {
      dp[x] = Math.min(dp[x], x ? dp[x - 1] : Infinity) + c;
    });
  return dp.at(-1);
}`, test: 'return jsx({"f":"cheapestPath","args":["[[1, 3, 1], [1, 5, 1], [4, 2, 1]]","[[5]]"]},["7","5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`longestOnes\`: A list of 0 and 1, and you may turn at most \`k\` zeros into ones. The length of the longest section of ones?

\`longestOnes([1, 1, 0, 0, 1, 1, 1, 0, 1], 1)\` gives \`7\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`longestOnes\`: 0 aur 1 ki list, zyada se zyada \`k\` zeros ko one bana sakte ho. Ones ka sabse lamba hissa?

\`longestOnes([1, 1, 0, 0, 1, 1, 1, 0, 1], 1)\` \`7\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function longestOnes(list, k) {
  let start = 0;
  let zeros = -1;
  let best = 0;
  list.forEach((x, i) => {
    if (!x) zeros++;
    while (zeros > k) if (!list[start++]) zeros--;
    best = Math.max(best, i - start + 1);
  });
  return best;
}`, solution: `function longestOnes(list, k) {
  let start = 0;
  let zeros = 0;
  let best = 0;
  list.forEach((x, i) => {
    if (!x) zeros++;
    while (zeros > k) if (!list[start++]) zeros--;
    best = Math.max(best, i - start + 1);
  });
  return best;
}`, test: 'return jsx({"f":"longestOnes","args":["[1, 1, 0, 0, 1, 1, 1, 0, 1], 1","[0, 0], 0","[0, 1, 0], 2"]},["5","0","3"]);' } },
    { exercise: { task: { en: `**Bug report.** \`zigzag\`: Write the text in a zigzag over \`rows\` rows and read it row by row.

\`zigzag('PAYPALISHIRING', 3)\` gives \`"ALIGYAIHRNPSI"\`. It should give \`"PAHNAPLSIIGYIR"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`zigzag\`: Text ko \`rows\` rows mein zigzag likho, row by row padho.

\`zigzag('PAYPALISHIRING', 3)\` \`"ALIGYAIHRNPSI"\` deta hai. Hona chahiye \`"PAHNAPLSIIGYIR"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function zigzag(text, rows) {
  if (rows === 1) return text;
  const out = Array(rows).fill('');
  let r = -1;
  let d = 1;
  for (const c of text) {
    out[r] += c;
    if (r === rows - 1) d = -1;
    else if (r === 0) d = 1;
    r += d;
  }
  return out.join('');
}`, solution: `function zigzag(text, rows) {
  if (rows === 1) return text;
  const out = Array(rows).fill('');
  let r = 0;
  let d = 1;
  for (const c of text) {
    out[r] += c;
    if (r === rows - 1) d = -1;
    else if (r === 0) d = 1;
    r += d;
  }
  return out.join('');
}`, test: `return jsx({"f":"zigzag","args":["'PAYPALISHIRING', 3","'AB', 1","'ABCD', 2"]},["\\"PAHNAPLSIIGYIR\\"","\\"AB\\"","\\"ACBD\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`filterProducts\`: Filter \`{ category, min, max, inStock }\`: fields that are missing in the filter don't count. Names.

\`filterProducts([{ name: 'Mug', category: 'home', price: 200, stock: 0 }], {})\` gives \`[]\`. It should give \`["Mug"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`filterProducts\`: Filter \`{ category, min, max, inStock }\`: jo field na ho wo nahi ginta. Naam do.

\`filterProducts([{ name: 'Mug', category: 'home', price: 200, stock: 0 }], {})\` \`[]\` deta hai. Hona chahiye \`["Mug"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function filterProducts(l, f) {
  return l
    .filter(
      (p) =>
        (!f.category || p.category === f.category) &&
        p.price >= (f.min ?? 0) &&
        p.price <= (f.max ?? 0) &&
        (!f.inStock || p.stock > 0),
    )
    .map((p) => p.name);
}`, solution: `function filterProducts(l, f) {
  return l
    .filter(
      (p) =>
        (!f.category || p.category === f.category) &&
        p.price >= (f.min ?? 0) &&
        p.price <= (f.max ?? Infinity) &&
        (!f.inStock || p.stock > 0),
    )
    .map((p) => p.name);
}`, test: `return jsx({"f":"filterProducts","args":["[{ name: 'Mug', category: 'home', price: 200, stock: 0 }, { name: 'Pen', category: 'office', price: 10, stock: 5 }], { max: 100 }","[{ name: 'Mug', category: 'home', price: 200, stock: 0 }], { category: 'home', inStock: true }","[{ name: 'Mug', category: 'home', price: 200, stock: 0 }], {}"]},["[\\"Pen\\"]","[]","[\\"Mug\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`longestWithoutRepeat\`: The length of the longest piece of a text without a repeated letter: \`'abcabcbb'\` gives 3.

\`longestWithoutRepeat('')\` gives \`-1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`longestWithoutRepeat\`: Bina repeat akshar ke text ke sabse lambe tukde ki length: \`'abcabcbb'\` se 3.

\`longestWithoutRepeat('')\` \`-1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function longestWithoutRepeat(text) {
  const seen = new Set();
  let start = 0;
  let best = -1;
  for (const c of text) {
    while (seen.has(c)) {
      seen.delete(text[start]);
      start++;
    }
    seen.add(c);
    best = Math.max(best, seen.size);
  }
  return best;
}`, solution: `function longestWithoutRepeat(text) {
  const seen = new Set();
  let start = 0;
  let best = 0;
  for (const c of text) {
    while (seen.has(c)) {
      seen.delete(text[start]);
      start++;
    }
    seen.add(c);
    best = Math.max(best, seen.size);
  }
  return best;
}`, test: `return jsx({"f":"longestWithoutRepeat","args":["'abcabcbb'","'bbbb'","''","'pwwkew'"]},["3","1","0","3"]);` } },
    { exercise: { task: { en: `**Bug report.** \`adaptiveLevel\`: Next level (1–10): two right ones in a row up, a wrong one down. Start 5; level after the answers.

\`adaptiveLevel([true, true, true, true])\` gives \`6\`. It should give \`7\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`adaptiveLevel\`: Agla level (1–10): lagataar do sahi upar, galat neeche. Shuru 5; answers ke baad level.

\`adaptiveLevel([true, true, true, true])\` \`6\` deta hai. Hona chahiye \`7\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function adaptiveLevel(l) {
  let level = 5;
  let run = -1;
  for (const ok of l) {
    if (ok) {
      if (++run === 2) {
        level = Math.min(10, level + 1);
        run = 0;
      }
    } else {
      level = Math.max(1, level - 1);
      run = 0;
    }
  }
  return level;
}`, solution: `function adaptiveLevel(l) {
  let level = 5;
  let run = 0;
  for (const ok of l) {
    if (ok) {
      if (++run === 2) {
        level = Math.min(10, level + 1);
        run = 0;
      }
    } else {
      level = Math.max(1, level - 1);
      run = 0;
    }
  }
  return level;
}`, test: 'return jsx({"f":"adaptiveLevel","args":["[true, true, true, true]","[false, true, false]","[]"]},["7","3","5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`secondBiggest\`: It gives the second biggest different number of a list, or null.

\`secondBiggest([4, 4])\` gives \`0\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`secondBiggest\`: List ka doosra sabse bada alag number, ya null.

\`secondBiggest([4, 4])\` \`0\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function secondBiggest(list) {
  let first = 0;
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
    { exercise: { task: { en: `**Bug report.** \`ticketTiers\`: Event tickets: \`{ early: [100 pieces, 500], normal: [300, 800] }\` in this order: price of the next \`n\` tickets if \`sold\` are gone; not enough left: null.

\`ticketTiers({ early: [100, 500], normal: [300, 800] }, 98, 4)\` gives \`2599\`. It should give \`2600\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`ticketTiers\`: Event tickets: \`{ early: [100 pieces, 500], normal: [300, 800] }\` isi order mein: \`sold\` bik chuke toh agle \`n\` ki price; kam bache: null.

\`ticketTiers({ early: [100, 500], normal: [300, 800] }, 98, 4)\` \`2599\` deta hai. Hona chahiye \`2600\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function ticketTiers(tiers, sold, n) {
  let sum = -1;
  for (const [count, price] of Object.values(tiers)) {
    const free = Math.max(0, count - sold);
    sold = Math.max(0, sold - count);
    const x = Math.min(free, n);
    sum += x * price;
    n -= x;
  }
  return n ? null : sum;
}`, solution: `function ticketTiers(tiers, sold, n) {
  let sum = 0;
  for (const [count, price] of Object.values(tiers)) {
    const free = Math.max(0, count - sold);
    sold = Math.max(0, sold - count);
    const x = Math.min(free, n);
    sum += x * price;
    n -= x;
  }
  return n ? null : sum;
}`, test: 'return jsx({"f":"ticketTiers","args":["{ early: [100, 500], normal: [300, 800] }, 98, 4","{ early: [2, 5] }, 2, 1","{ a: [5, 10] }, 0, 2"]},["2600","null","20"]);' } },
    { exercise: { task: { en: `**Bug report.** \`columnsText\`: Print a list in \`k\` columns, filled row by row, columns as wide as the longest word plus 2 (no spaces at the end).

\`columnsText(['tea', 'milk', 'rice', 'dal', 'oil'], 3)\` gives \`"\\nrice  dal   oil"\`. It should give \`"tea   milk  rice\\ndal   oil"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`columnsText\`: List \`k\` columns mein, row by row, column sabse lambe word plus 2 (end mein space nahi).

\`columnsText(['tea', 'milk', 'rice', 'dal', 'oil'], 3)\` \`"\\nrice  dal   oil"\` deta hai. Hona chahiye \`"tea   milk  rice\\ndal   oil"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function columnsText(l, k) {
  const w = Math.max(...l.map((x) => x.length)) + 2;
  const out = [];
  for (let i = -1; i < l.length; i += k)
    out.push(
      l
        .slice(i, i + k)
        .map((x) => x.padEnd(w))
        .join('')
        .trimEnd(),
    );
  return out.join('\\n');
}`, solution: `function columnsText(l, k) {
  const w = Math.max(...l.map((x) => x.length)) + 2;
  const out = [];
  for (let i = 0; i < l.length; i += k)
    out.push(
      l
        .slice(i, i + k)
        .map((x) => x.padEnd(w))
        .join('')
        .trimEnd(),
    );
  return out.join('\\n');
}`, test: `return jsx({"f":"columnsText","args":["['tea', 'milk', 'rice', 'dal', 'oil'], 3","['a'], 2"]},["\\"tea   milk  rice\\\\ndal   oil\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`trappedRain\`: Bars of width 1 with these heights: how much rain water stays between them?

\`trappedRain([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])\` gives \`17\`. It should give \`6\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`trappedRain\`: Width 1 ke bars, ye heights: beech mein kitna baarish ka paani rukta hai?

\`trappedRain([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])\` \`17\` deta hai. Hona chahiye \`6\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function trappedRain(h) {
  let a = -1;
  let b = h.length - 1;
  let l = 0;
  let r = 0;
  let sum = 0;
  while (a < b) {
    if (h[a] < h[b]) {
      l = Math.max(l, h[a]);
      sum += l - h[a++];
    } else {
      r = Math.max(r, h[b]);
      sum += r - h[b--];
    }
  }
  return sum;
}`, solution: `function trappedRain(h) {
  let a = 0;
  let b = h.length - 1;
  let l = 0;
  let r = 0;
  let sum = 0;
  while (a < b) {
    if (h[a] < h[b]) {
      l = Math.max(l, h[a]);
      sum += l - h[a++];
    } else {
      r = Math.max(r, h[b]);
      sum += r - h[b--];
    }
  }
  return sum;
}`, test: 'return jsx({"f":"trappedRain","args":["[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]","[3, 0, 3]","[1, 2, 3]"]},["6","3","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`nightsPrice\`: The price of a stay: \`(from, to, price)\` ISO dates; the night of the arrival counts, the day of leaving does not. Nights from Friday to Saturday and Saturday to Sunday cost 20 % more; from 7 nights on 10 % off everything. Rounded.

\`nightsPrice('2026-03-02', '2026-03-09', 1000)\` gives \`7400\`. It should give \`6660\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nightsPrice\`: Stay ki price: \`(from, to, price)\` ISO dates; aane ki raat ginti hai, jaane ka din nahi. Friday aur Saturday ki raat 20 % mehngi; 7 raat se sab par 10 % off. Round.

\`nightsPrice('2026-03-02', '2026-03-09', 1000)\` \`7400\` deta hai. Hona chahiye \`6660\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nightsPrice(from, to, price) {
  let sum = 0;
  let n = -1;
  for (
    let d = new Date(from);
    d < new Date(to);
    d.setUTCDate(d.getUTCDate() + 1)
  ) {
    sum += [5, 6].includes(d.getUTCDay()) ? price * 1.2 : price;
    n++;
  }
  return Math.round(n >= 7 ? sum * 0.9 : sum);
}`, solution: `function nightsPrice(from, to, price) {
  let sum = 0;
  let n = 0;
  for (
    let d = new Date(from);
    d < new Date(to);
    d.setUTCDate(d.getUTCDate() + 1)
  ) {
    sum += [5, 6].includes(d.getUTCDay()) ? price * 1.2 : price;
    n++;
  }
  return Math.round(n >= 7 ? sum * 0.9 : sum);
}`, test: `return jsx({"f":"nightsPrice","args":["'2026-03-05', '2026-03-07', 1000","'2026-03-02', '2026-03-09', 1000","'2026-03-02', '2026-03-03', 1500"]},["2200","6660","1500"]);` } },
    { exercise: { task: { en: `**Bug report.** \`commonSubsequence\`: The longest text that is contained in both (in order, not necessarily connected). Its length.

\`commonSubsequence('abcde', 'ace')\` gives \`4\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`commonSubsequence\`: Dono mein maujood sabse lamba text (order mein, juda zaroori nahi). Length do.

\`commonSubsequence('abcde', 'ace')\` \`4\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function commonSubsequence(a, b) {
  let row = Array(b.length + 1).fill(1);
  for (const x of a) {
    const next = [0];
    for (let j = 1; j <= b.length; j++)
      next[j] =
        x === b[j - 1] ? row[j - 1] + 1 : Math.max(row[j], next[j - 1]);
    row = next;
  }
  return row[b.length];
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
    { exercise: { task: { en: `**Bug report.** \`longestUniquePart\`: The length of the longest section of the text without a repeated sign.

\`longestUniquePart('')\` gives \`-1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`longestUniquePart\`: Text ke sabse lambe hisse ki length jisme koi sign dohraya nahi.

\`longestUniquePart('')\` \`-1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function longestUniquePart(s) {
  const last = new Map();
  let start = 0;
  let best = -1;
  for (let i = 0; i < s.length; i++) {
    if (last.has(s[i]) && last.get(s[i]) >= start)
      start = last.get(s[i]) + 1;
    last.set(s[i], i);
    best = Math.max(best, i - start + 1);
  }
  return best;
}`, solution: `function longestUniquePart(s) {
  const last = new Map();
  let start = 0;
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    if (last.has(s[i]) && last.get(s[i]) >= start)
      start = last.get(s[i]) + 1;
    last.set(s[i], i);
    best = Math.max(best, i - start + 1);
  }
  return best;
}`, test: `return jsx({"f":"longestUniquePart","args":["'abcabcbb'","'aaaa'","''","'pwwkew'"]},["3","1","0","3"]);` } },
    { exercise: { task: { en: `**Bug report.** \`roomsNeeded\`: How many rooms are needed at the same time for these meetings \`[start, end]\`? (End 5 and start 5 fit into one room.)

\`roomsNeeded([[0, 30], [5, 10], [15, 20]])\` gives \`1\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`roomsNeeded\`: In meetings \`[start, end]\` ke liye ek saath kitne rooms? (End 5 aur start 5 ek room mein.)

\`roomsNeeded([[0, 30], [5, 10], [15, 20]])\` \`1\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function roomsNeeded(meetings) {
  const events = meetings
    .flatMap(([s, e]) => [
      [s, 1],
      [e, -1],
    ])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let now = -1;
  let most = 0;
  for (const [, d] of events) {
    now += d;
    most = Math.max(most, now);
  }
  return most;
}`, solution: `function roomsNeeded(meetings) {
  const events = meetings
    .flatMap(([s, e]) => [
      [s, 1],
      [e, -1],
    ])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let now = 0;
  let most = 0;
  for (const [, d] of events) {
    now += d;
    most = Math.max(most, now);
  }
  return most;
}`, test: 'return jsx({"f":"roomsNeeded","args":["[[0, 30], [5, 10], [15, 20]]","[[1, 5], [5, 9]]","[]"]},["2","1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`warRounds\`: The game "war": both turn over a card (numbers 2–14); the higher one takes both (own card first, then the other, below the own pile). Equal cards: each keeps the own card and puts it below. How many rounds until somebody has no card? At most \`max\`.

\`warRounds([3, 9], [2, 4], 100)\` gives \`1\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`warRounds\`: "War" game: dono card kholein (numbers 2–14); bada dono le (pehle apna, phir doosra, apne dher ke neeche). Barabar: har ek apna card neeche. Kitne rounds jab tak kisi ke paas card na ho? Max \`max\`.

\`warRounds([3, 9], [2, 4], 100)\` \`1\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function warRounds(a, b, max) {
  const p = [...a];
  const q = [...b];
  let n = -1;
  while (p.length && q.length && n < max) {
    n++;
    const [x, y] = [p.shift(), q.shift()];
    if (x > y) p.push(x, y);
    else if (y > x) q.push(y, x);
    else {
      p.push(x);
      q.push(y);
    }
  }
  return n;
}`, solution: `function warRounds(a, b, max) {
  const p = [...a];
  const q = [...b];
  let n = 0;
  while (p.length && q.length && n < max) {
    n++;
    const [x, y] = [p.shift(), q.shift()];
    if (x > y) p.push(x, y);
    else if (y > x) q.push(y, x);
    else {
      p.push(x);
      q.push(y);
    }
  }
  return n;
}`, test: 'return jsx({"f":"warRounds","args":["[3, 9], [2, 4], 100","[5], [5], 10","[2, 14], [3, 4], 100"]},["2","10","4"]);' } },
    { exercise: { task: { en: `**Bug report.** \`gameOfLife\`: One step of the Game of Life: a living cell (1) survives with 2 or 3 living neighbours, a dead one (0) comes alive with exactly 3.

\`gameOfLife([[0, 1, 0], [0, 1, 0], [0, 1, 0]])\` gives \`[[0, 0, 0], [0, 0, 0], [0, 0, 0]]\`. It should give \`[[0, 0, 0], [1, 1, 1], [0, 0, 0]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`gameOfLife\`: Game of Life ka ek step: zinda cell (1) 2 ya 3 zinda padosi se bachta hai, mara (0) theek 3 se zinda hota hai.

\`gameOfLife([[0, 1, 0], [0, 1, 0], [0, 1, 0]])\` \`[[0, 0, 0], [0, 0, 0], [0, 0, 0]]\` deta hai. Hona chahiye \`[[0, 0, 0], [1, 1, 1], [0, 0, 0]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function gameOfLife(grid) {
  return grid.map((row, r) =>
    row.map((cell, c) => {
      let n = -1;
      for (let y = r - 1; y <= r + 1; y++)
        for (let x = c - 1; x <= c + 1; x++)
          if (y !== r || x !== c) n += grid[y]?.[x] ?? 0;
      return n === 3 || (cell && n === 2) ? 1 : 0;
    }),
  );
}`, solution: `function gameOfLife(grid) {
  return grid.map((row, r) =>
    row.map((cell, c) => {
      let n = 0;
      for (let y = r - 1; y <= r + 1; y++)
        for (let x = c - 1; x <= c + 1; x++)
          if (y !== r || x !== c) n += grid[y]?.[x] ?? 0;
      return n === 3 || (cell && n === 2) ? 1 : 0;
    }),
  );
}`, test: 'return jsx({"f":"gameOfLife","args":["[[0, 1, 0], [0, 1, 0], [0, 1, 0]]","[[1]]","[[1, 1], [1, 1]]"]},["[[0, 0, 0], [1, 1, 1], [0, 0, 0]]","[[0]]","[[1, 1], [1, 1]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bankQueue\`: Tickets A (needs 5 min) and B (2 min); one desk; at each change the longest waiting B goes first if there have been two As in a row. Order of the tickets?

\`bankQueue(['A1', 'A2', 'A3', 'B1', 'A4', 'B2'])\` gives \`["A1", "A2", "A3", "B1", "A4", "B2"]\`. It should give \`["A1", "A2", "B1", "A3", "A4", "B2"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bankQueue\`: Tickets A aur B; ek counter; lagataar do A ho gaye toh sabse purana B pehle. Tickets ka order?

\`bankQueue(['A1', 'A2', 'A3', 'B1', 'A4', 'B2'])\` \`["A1", "A2", "A3", "B1", "A4", "B2"]\` deta hai. Hona chahiye \`["A1", "A2", "B1", "A3", "A4", "B2"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bankQueue(l) {
  const q = [...l];
  const out = [];
  let as = -1;
  while (q.length) {
    let i = 0;
    if (as >= 2) {
      const b = q.findIndex((x) => x[0] === 'B');
      if (b >= 0) i = b;
    }
    const [x] = q.splice(i, 1);
    as = x[0] === 'A' ? as + 1 : 0;
    out.push(x);
  }
  return out;
}`, solution: `function bankQueue(l) {
  const q = [...l];
  const out = [];
  let as = 0;
  while (q.length) {
    let i = 0;
    if (as >= 2) {
      const b = q.findIndex((x) => x[0] === 'B');
      if (b >= 0) i = b;
    }
    const [x] = q.splice(i, 1);
    as = x[0] === 'A' ? as + 1 : 0;
    out.push(x);
  }
  return out;
}`, test: `return jsx({"f":"bankQueue","args":["['A1', 'A2', 'A3', 'B1', 'A4', 'B2']","['B1', 'A1']"]},["[\\"A1\\", \\"A2\\", \\"B1\\", \\"A3\\", \\"A4\\", \\"B2\\"]","[\\"B1\\", \\"A1\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`degree\`: "2nd", "3rd": how far is somebody away? \`links\` = \`{ me: ['a'], a: ['me', 'b'] … }\`. Breadth-first search from \`from\` to \`to\`: number of steps; no way: \`-1\`.

\`degree({ me: ['a', 'c'], a: ['me', 'b'], b: ['a', 'd'], c: ['me'], d: ['b'] }, 'me', 'd')\` gives \`2\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`degree\`: "2nd", "3rd": koi kitna door? \`links\` = \`{ me: ['a'], a: ['me', 'b'] … }\`. \`from\` se \`to\` tak breadth-first search: steps; raasta nahi: \`-1\`.

\`degree({ me: ['a', 'c'], a: ['me', 'b'], b: ['a', 'd'], c: ['me'], d: ['b'] }, 'me', 'd')\` \`2\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function degree(links, from, to) {
  let ring = [from];
  const seen = new Set(ring);
  for (let d = -1; ring.length; d++) {
    if (ring.includes(to)) return d;
    ring = [...new Set(ring.flatMap((p) => links[p] ?? []))].filter(
      (p) => !seen.has(p),
    );
    for (const p of ring) seen.add(p);
  }
  return -1;
}`, solution: `function degree(links, from, to) {
  let ring = [from];
  const seen = new Set(ring);
  for (let d = 0; ring.length; d++) {
    if (ring.includes(to)) return d;
    ring = [...new Set(ring.flatMap((p) => links[p] ?? []))].filter(
      (p) => !seen.has(p),
    );
    for (const p of ring) seen.add(p);
  }
  return -1;
}`, test: `return jsx({"f":"degree","args":["{ me: ['a', 'c'], a: ['me', 'b'], b: ['a', 'd'], c: ['me'], d: ['b'] }, 'me', 'd'","{ me: ['a'], a: ['me'] }, 'me', 'x'","{ me: [] }, 'me', 'me'"]},["3","-1","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`longestPalindrome\`: The longest part of the text that reads the same backwards (the first of equals).

\`longestPalindrome('a')\` gives \`" "\`. It should give \`"a"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`longestPalindrome\`: Text ka sabse lamba hissa jo ulta bhi same (barabar mein pehla).

\`longestPalindrome('a')\` \`" "\` deta hai. Hona chahiye \`"a"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function longestPalindrome(s) {
  let best = ' ';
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
    { exercise: { task: { en: `**Bug report.** \`runningMedian\`: Numbers come one after the other: give the median after each. (A sorted list with binary insertion is enough.)

\`runningMedian([5, 2, 8, 1])\` gives \`[5, 3.5, 5, 3]\`. It should give \`[5, 3.5, 5, 3.5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`runningMedian\`: Numbers ek ke baad ek: har baar median. (Binary insertion wali sorted list kaafi.)

\`runningMedian([5, 2, 8, 1])\` \`[5, 3.5, 5, 3]\` deta hai. Hona chahiye \`[5, 3.5, 5, 3.5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function runningMedian(stream) {
  const s = [];
  return stream.map((x) => {
    let a = -1;
    let b = s.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (s[m] < x) a = m + 1;
      else b = m;
    }
    s.splice(a, 0, x);
    const h = s.length >> 1;
    return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
  });
}`, solution: `function runningMedian(stream) {
  const s = [];
  return stream.map((x) => {
    let a = 0;
    let b = s.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (s[m] < x) a = m + 1;
      else b = m;
    }
    s.splice(a, 0, x);
    const h = s.length >> 1;
    return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
  });
}`, test: 'return jsx({"f":"runningMedian","args":["[5, 2, 8, 1]","[3]"]},["[5, 3.5, 5, 3.5]","[3]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`abcClass\`: ABC analysis: sort by turnover; goods that together make the first 80 % are \`A\`, up to 95 % \`B\`, the rest \`C\`.

\`abcClass({ pen: 800, mug: 150, clip: 50 })\` gives \`{ pen: "A", mug: "A", clip: "B" }\`. It should give \`{ pen: "A", mug: "B", clip: "C" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`abcClass\`: ABC analysis: turnover se sort; pehle 80 % wale \`A\`, 95 % tak \`B\`, baaki \`C\`.

\`abcClass({ pen: 800, mug: 150, clip: 50 })\` \`{ pen: "A", mug: "A", clip: "B" }\` deta hai. Hona chahiye \`{ pen: "A", mug: "B", clip: "C" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function abcClass(t) {
  const all = Object.values(t).reduce((a, b) => a + b, 0);
  let sum = -1;
  return Object.fromEntries(
    Object.entries(t)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => {
        const before = sum / all;
        sum += v;
        return [k, before < 0.8 ? 'A' : before < 0.95 ? 'B' : 'C'];
      }),
  );
}`, solution: `function abcClass(t) {
  const all = Object.values(t).reduce((a, b) => a + b, 0);
  let sum = 0;
  return Object.fromEntries(
    Object.entries(t)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => {
        const before = sum / all;
        sum += v;
        return [k, before < 0.8 ? 'A' : before < 0.95 ? 'B' : 'C'];
      }),
  );
}`, test: 'return jsx({"f":"abcClass","args":["{ pen: 800, mug: 150, clip: 50 }","{ x: 1 }"]},[["{ pen: \\"A\\", mug: \\"B\\", clip: \\"C\\" }","{ clip: \\"C\\", mug: \\"B\\", pen: \\"A\\" }"],"{ x: \\"A\\" }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`speaker\`: Who gets the big picture? \`volumes\` = \`[{ mia: 0.2, dev: 0.7 }, …]\`, one object per 100 ms. The big picture changes only if the same other person was the loudest (above 0.3) for 3 measurements in a row. Start: \`''\`. Give the final name.

\`speaker([{ a: 0.9 }, { a: 0.9 }])\` gives \`" "\`. It should give \`""\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`speaker\`: Badi tasveer kise? \`volumes\` = \`[{ mia: 0.2, dev: 0.7 }, …]\`, har 100 ms ka object. Badi tasveer tabhi badle jab koi aur lagataar 3 baar sabse zor (0.3 se upar). Shuru: \`''\`. Aakhri naam do.

\`speaker([{ a: 0.9 }, { a: 0.9 }])\` \`" "\` deta hai. Hona chahiye \`""\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function speaker(volumes) {
  let big = ' ';
  let last = '';
  let n = 0;
  for (const v of volumes) {
    const [name, loud] = Object.entries(v).sort((x, y) => y[1] - x[1])[0];
    if (loud <= 0.3) {
      n = 0;
      last = '';
      continue;
    }
    n = name === last ? n + 1 : 1;
    last = name;
    if (n >= 3) big = name;
  }
  return big;
}`, solution: `function speaker(volumes) {
  let big = '';
  let last = '';
  let n = 0;
  for (const v of volumes) {
    const [name, loud] = Object.entries(v).sort((x, y) => y[1] - x[1])[0];
    if (loud <= 0.3) {
      n = 0;
      last = '';
      continue;
    }
    n = name === last ? n + 1 : 1;
    last = name;
    if (n >= 3) big = name;
  }
  return big;
}`, test: 'return jsx({"f":"speaker","args":["[{ mia: 0.5 }, { mia: 0.6 }, { mia: 0.4 }, { dev: 0.9, mia: 0.1 }, { mia: 0.5 }]","[{ a: 0.9 }, { a: 0.9 }]","[{ a: 0.9 }, { a: 0.9 }, { a: 0.9 }, { b: 0.8 }, { b: 0.8 }, { b: 0.8 }]"]},["\\"mia\\"","\\"\\"","\\"b\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`bestSeats\`: "Give me the best \`n\` seats next to each other": \`rows\` = \`['__x__', '_____']\` (\`x\` taken), last row = best. Within a row the block nearest to the middle (equal: left). Give \`{ row, from }\` (from 0) or \`null\`.

\`bestSeats(['_____', 'x_x_x'], 2)\` gives \`{ row: 1, from: -1 }\`. It should give \`{ row: 0, from: 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bestSeats\`: "Mujhe best \`n\` seats saath do": \`rows\` = \`['__x__', '_____']\` (\`x\` li hui), aakhri row = best. Row mein beech ke sabse paas (barabar: baayein). \`{ row, from }\` (0 se) ya \`null\`.

\`bestSeats(['_____', 'x_x_x'], 2)\` \`{ row: 1, from: -1 }\` deta hai. Hona chahiye \`{ row: 0, from: 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bestSeats(rows, n) {
  for (let row = rows.length - 1; row >= 0; row--) {
    let best = null;
    for (let from = -1; from + n <= rows[row].length; from++) {
      if (rows[row].slice(from, from + n).includes('x')) continue;
      const far = Math.abs(from + n / 2 - rows[row].length / 2);
      if (!best || far < best.far) best = { row, from, far };
    }
    if (best) return { row: best.row, from: best.from };
  }
  return null;
}`, solution: `function bestSeats(rows, n) {
  for (let row = rows.length - 1; row >= 0; row--) {
    let best = null;
    for (let from = 0; from + n <= rows[row].length; from++) {
      if (rows[row].slice(from, from + n).includes('x')) continue;
      const far = Math.abs(from + n / 2 - rows[row].length / 2);
      if (!best || far < best.far) best = { row, from, far };
    }
    if (best) return { row: best.row, from: best.from };
  }
  return null;
}`, test: `return jsx({"f":"bestSeats","args":["['______', '_x____'], 3","['_____', 'x_x_x'], 2","['x_x'], 2"]},[["{ row: 1, from: 2 }","{ from: 2, row: 1 }"],["{ row: 0, from: 1 }","{ from: 1, row: 0 }"],"null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`pageRank\`: Links are votes. All pages begin with \`1 / n\`; in each round a page gets \`0.15 / n + 0.85 × sum(rank of the linking page / its number of links)\`. 20 rounds, three digits. \`links\` = \`{ a: ['b'], … }\`; each page has at least one link.

\`pageRank({ a: ['b'], b: ['a'], c: ['a'] })\` gives \`{ a: 0.492, b: 0.458, c: 0.05 }\`. It should give \`{ a: 0.481, b: 0.469, c: 0.05 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pageRank\`: Links votes hain. Sab pages \`1 / n\` se; har round page ko \`0.15 / n + 0.85 × jod(link karne wale page ka rank / uske links)\`. 20 rounds, teen digits. \`links\` = \`{ a: ['b'], … }\`; har page ka kam se kam ek link.

\`pageRank({ a: ['b'], b: ['a'], c: ['a'] })\` \`{ a: 0.492, b: 0.458, c: 0.05 }\` deta hai. Hona chahiye \`{ a: 0.481, b: 0.469, c: 0.05 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pageRank(links) {
  const names = Object.keys(links);
  const n = names.length;
  let rank = Object.fromEntries(names.map((p) => [p, 1 / n]));
  for (let i = -1; i < 20; i++) {
    const next = Object.fromEntries(names.map((p) => [p, 0.15 / n]));
    for (const p of names)
      for (const to of links[p])
        next[to] += (0.85 * rank[p]) / links[p].length;
    rank = next;
  }
  return Object.fromEntries(
    names.map((p) => [p, Number(rank[p].toFixed(3))]),
  );
}`, solution: `function pageRank(links) {
  const names = Object.keys(links);
  const n = names.length;
  let rank = Object.fromEntries(names.map((p) => [p, 1 / n]));
  for (let i = 0; i < 20; i++) {
    const next = Object.fromEntries(names.map((p) => [p, 0.15 / n]));
    for (const p of names)
      for (const to of links[p])
        next[to] += (0.85 * rank[p]) / links[p].length;
    rank = next;
  }
  return Object.fromEntries(
    names.map((p) => [p, Number(rank[p].toFixed(3))]),
  );
}`, test: `return jsx({"f":"pageRank","args":["{ a: ['b'], b: ['c'], c: ['a'] }","{ a: ['b'], b: ['a'], c: ['a'] }"]},["{ a: 0.333, b: 0.333, c: 0.333 }","{ a: 0.481, b: 0.469, c: 0.05 }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`editorState\`: A tiny text editor: commands \`['type', 'ab']\`, \`['left']\`, \`['right']\`, \`['back']\`, \`['undo']\` (takes the last type/back away). Give the text with \`|\` at the cursor.

\`editorState([['type', 'tea'], ['left'], ['type', 'x'], ['back'], ['back']])\` gives \`"|ea"\`. It should give \`"t|a"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`editorState\`: Chhota text editor: \`['type', 'ab']\`, \`['left']\`, \`['right']\`, \`['back']\`, \`['undo']\` (aakhri type/back hataye). Text do, cursor par \`|\`.

\`editorState([['type', 'tea'], ['left'], ['type', 'x'], ['back'], ['back']])\` \`"|ea"\` deta hai. Hona chahiye \`"t|a"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function editorState(cmds) {
  let t = '';
  let c = -1;
  const old = [];
  for (const [k, s] of cmds) {
    if (k === 'type') {
      old.push([t, c]);
      t = t.slice(0, c) + s + t.slice(c);
      c += s.length;
    } else if (k === 'back') {
      old.push([t, c]);
      if (c) {
        t = t.slice(0, c - 1) + t.slice(c);
        c--;
      }
    } else if (k === 'left') c = Math.max(0, c - 1);
    else if (k === 'right') c = Math.min(t.length, c + 1);
    else if (k === 'undo' && old.length) [t, c] = old.pop();
  }
  return \`\${t.slice(0, c)}|\${t.slice(c)}\`;
}`, solution: `function editorState(cmds) {
  let t = '';
  let c = 0;
  const old = [];
  for (const [k, s] of cmds) {
    if (k === 'type') {
      old.push([t, c]);
      t = t.slice(0, c) + s + t.slice(c);
      c += s.length;
    } else if (k === 'back') {
      old.push([t, c]);
      if (c) {
        t = t.slice(0, c - 1) + t.slice(c);
        c--;
      }
    } else if (k === 'left') c = Math.max(0, c - 1);
    else if (k === 'right') c = Math.min(t.length, c + 1);
    else if (k === 'undo' && old.length) [t, c] = old.pop();
  }
  return \`\${t.slice(0, c)}|\${t.slice(c)}\`;
}`, test: `return jsx({"f":"editorState","args":["[['type', 'tea'], ['left'], ['type', 'x'], ['back'], ['back']]","[['type', 'a'], ['type', 'b'], ['undo'], ['left']]"]},["\\"t|a\\"","\\"|a\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`didYouMean\`: "Did you mean …?": the known word with the smallest edit distance (insert, delete, replace), at most 2, equal: the first; the word itself or nothing near: \`''\`.

\`didYouMean('xylophone', ['tea'])\` gives \`" "\`. It should give \`""\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`didYouMean\`: "Kya matlab tha …?": sabse kam edit distance (insert, delete, replace) wala jaana hua word, max 2, barabar: pehla; wahi word ya kuch paas nahi: \`''\`.

\`didYouMean('xylophone', ['tea'])\` \`" "\` deta hai. Hona chahiye \`""\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function didYouMean(word, known) {
  if (known.includes(word)) return '';
  const far = (a, b) => {
    let row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++)
        next[j] = Math.min(
          row[j] + 1,
          next[j - 1] + 1,
          row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
      row = next;
    }
    return row[b.length];
  };
  let best = ' ';
  let least = 3;
  for (const k of known) {
    const d = far(word, k);
    if (d < least) {
      best = k;
      least = d;
    }
  }
  return best;
}`, solution: `function didYouMean(word, known) {
  if (known.includes(word)) return '';
  const far = (a, b) => {
    let row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++)
        next[j] = Math.min(
          row[j] + 1,
          next[j - 1] + 1,
          row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
      row = next;
    }
    return row[b.length];
  };
  let best = '';
  let least = 3;
  for (const k of known) {
    const d = far(word, k);
    if (d < least) {
      best = k;
      least = d;
    }
  }
  return best;
}`, test: `return jsx({"f":"didYouMean","args":["'javscript', ['java', 'javascript', 'json']","'tea', ['tea', 'sea']","'xylophone', ['tea']"]},["\\"javascript\\"","\\"\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`shortestWay\`: Dijkstra: \`roads\` = \`{ A: { B: 4, C: 1 }, … }\` (one-way with minutes). Give \`{ minutes, way: ['A', 'C', 'B'] }\` or \`null\`.

\`shortestWay({ A: { B: 4, C: 1 }, C: { B: 2, D: 7 }, B: { D: 1 } }, 'A', 'D')\` gives \`null\`. It should give \`{ minutes: 4, way: ["A", "C", "B", "D"] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`shortestWay\`: Dijkstra: \`roads\` = \`{ A: { B: 4, C: 1 }, … }\` (one-way, minutes). \`{ minutes, way: ['A', 'C', 'B'] }\` ya \`null\`.

\`shortestWay({ A: { B: 4, C: 1 }, C: { B: 2, D: 7 }, B: { D: 1 } }, 'A', 'D')\` \`null\` deta hai. Hona chahiye \`{ minutes: 4, way: ["A", "C", "B", "D"] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function shortestWay(roads, from, to) {
  const best = { [from]: 0 };
  const before = {};
  const done = new Set();
  for (;;) {
    const at = Object.keys(best)
      .filter((p) => !done.has(p))
      .sort((a, b) => best[a] - best[b])[0];
    if (at === undefined) return null;
    if (at === to) break;
    done.add(at);
    for (const [next, m] of Object.entries(roads[at] ?? {}))
      if (best[at] + m < (best[next] ?? 0)) {
        best[next] = best[at] + m;
        before[next] = at;
      }
  }
  const way = [to];
  while (way[0] !== from) way.unshift(before[way[0]]);
  return { minutes: best[to], way };
}`, solution: `function shortestWay(roads, from, to) {
  const best = { [from]: 0 };
  const before = {};
  const done = new Set();
  for (;;) {
    const at = Object.keys(best)
      .filter((p) => !done.has(p))
      .sort((a, b) => best[a] - best[b])[0];
    if (at === undefined) return null;
    if (at === to) break;
    done.add(at);
    for (const [next, m] of Object.entries(roads[at] ?? {}))
      if (best[at] + m < (best[next] ?? Infinity)) {
        best[next] = best[at] + m;
        before[next] = at;
      }
  }
  const way = [to];
  while (way[0] !== from) way.unshift(before[way[0]]);
  return { minutes: best[to], way };
}`, test: `return jsx({"f":"shortestWay","args":["{ A: { B: 4, C: 1 }, C: { B: 2, D: 7 }, B: { D: 1 } }, 'A', 'D'","{ A: { B: 1 } }, 'B', 'A'","{ A: {} }, 'A', 'A'"]},["{ minutes: 4, way: [\\"A\\", \\"C\\", \\"B\\", \\"D\\"] }","null","{ minutes: 0, way: [\\"A\\"] }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`mazeMake\`: Build a maze with depth-first search on \`n × n\` cells: \`random()\` is given as a list of numbers 0–1 that is read round and round. Start at cell 0; look at the unvisited neighbours in the order up, right, down, left; take number \`floor(r × count)\`, open the wall, go on; dead end: go back. Give the opened walls as texts \`'0-1'\` (smaller cell first) in the order.

\`mazeMake(3, [0.99, 0])\` gives \`["NaN-NaN", "0-3", "3-4", "4-7", "7-8", "5-8", "2-5", "1-2", "6-7"]\`. It should give \`["0-3", "3-4", "4-7", "7-8", "5-8", "2-5", "1-2", "6-7"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mazeMake\`: \`n × n\` cells par depth-first search se maze: \`random()\` 0–1 numbers ki list, baar baar padhi jaaye. Cell 0 se; unvisited padosi order upar, daayein, neeche, baayein; number \`floor(r × count)\` lo, deewar kholo, aage; band raasta: peeche. Khuli deewarein \`'0-1'\` (chhota pehle) order mein.

\`mazeMake(3, [0.99, 0])\` \`["NaN-NaN", "0-3", "3-4", "4-7", "7-8", "5-8", "2-5", "1-2", "6-7"]\` deta hai. Hona chahiye \`["0-3", "3-4", "4-7", "7-8", "5-8", "2-5", "1-2", "6-7"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mazeMake(n, rolls) {
  let k = -1;
  const seen = new Set([0]);
  const path = [0];
  const out = [];
  while (path.length) {
    const i = path.at(-1);
    const [x, y] = [i % n, Math.floor(i / n)];
    const near = [
      y > 0 && i - n,
      x < n - 1 && i + 1,
      y < n - 1 && i + n,
      x > 0 && i - 1,
    ].filter((v) => v !== false && !seen.has(v));
    if (!near.length) {
      path.pop();
      continue;
    }
    const next = near[Math.floor(rolls[k++ % rolls.length] * near.length)];
    out.push(\`\${Math.min(i, next)}-\${Math.max(i, next)}\`);
    seen.add(next);
    path.push(next);
  }
  return out;
}`, solution: `function mazeMake(n, rolls) {
  let k = 0;
  const seen = new Set([0]);
  const path = [0];
  const out = [];
  while (path.length) {
    const i = path.at(-1);
    const [x, y] = [i % n, Math.floor(i / n)];
    const near = [
      y > 0 && i - n,
      x < n - 1 && i + 1,
      y < n - 1 && i + n,
      x > 0 && i - 1,
    ].filter((v) => v !== false && !seen.has(v));
    if (!near.length) {
      path.pop();
      continue;
    }
    const next = near[Math.floor(rolls[k++ % rolls.length] * near.length)];
    out.push(\`\${Math.min(i, next)}-\${Math.max(i, next)}\`);
    seen.add(next);
    path.push(next);
  }
  return out;
}`, test: 'return jsx({"f":"mazeMake","args":["2, [0]","3, [0.99, 0]","1, [0]"]},["[\\"0-1\\", \\"1-3\\", \\"2-3\\"]","[\\"0-3\\", \\"3-4\\", \\"4-7\\", \\"7-8\\", \\"5-8\\", \\"2-5\\", \\"1-2\\", \\"6-7\\"]","[]"]);' } },
  ],
};
