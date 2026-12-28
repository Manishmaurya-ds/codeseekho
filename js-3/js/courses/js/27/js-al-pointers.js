export default {
  id: 'js-al-pointers',
  title: { en: 'Two pointers, sliding window, prefix sums', hi: 'Two pointers, sliding window, prefix sums' },
  blocks: [
    { en: `Three tricks that turn O(n²) into O(n):

- **Two pointers**: one from the left, one from the right, moving towards each other (sorted lists, palindromes)
- **Sliding window**: a section that moves on: what comes in is added, what goes out is subtracted. No new counting.
- **Prefix sums**: \`sum[i]\` = sum of the first i entries. Then each section from a to b costs one subtraction.`, hi: `Teen tricks jo O(n²) ko O(n) banate hain:

- **Two pointers**: ek baayein se, ek daayein se, ek doosre ki taraf (sorted lists, palindromes)
- **Sliding window**: aage khisakta hissa: jo andar aaya jodo, jo bahar gaya ghatao. Phir se ginna nahi.
- **Prefix sums**: \`sum[i]\` = pehli i entries ka jod. Phir a se b ka har hissa ek subtraction.` },
    { title: { en: 'A window that moves', hi: 'Khisakti window' }, code: `const sales = [3, 8, 2, 9, 4, 7];
const size = 3;
let sum = sales.slice(0, size).reduce((a, b) => a + b);
let best = sum;
for (let i = size; i < sales.length; i++) {
  sum += sales[i] - sales[i - size];
  best = Math.max(best, sum);
  console.log(\`days \${i - 1} to \${i + 1}: \${sum}\`);
}
console.log('best', best);` },
    { exercise: { task: { en: `Write the function \`pairWithSum\`. The sorted list has two numbers with this sum? Give the pair (the outermost one), otherwise null.

- \`pairWithSum([1, 2, 4, 7, 11], 9)\` → \`[2, 7]\`
- \`pairWithSum([1, 2], 9)\` → \`null\``, hi: `Function \`pairWithSum\` likho. Sorted list mein is sum ke do numbers? Pair do (sabse bahar wala), warna null.

- \`pairWithSum([1, 2, 4, 7, 11], 9)\` → \`[2, 7]\`
- \`pairWithSum([1, 2], 9)\` → \`null\`` }, starter: `function pairWithSum(list, sum) {
  
}`, solution: `function pairWithSum(list, sum) {
  let a = 0;
  let b = list.length - 1;
  while (a < b) {
    const s = list[a] + list[b];
    if (s === sum) return [list[a], list[b]];
    if (s < sum) a++;
    else b--;
  }
  return null;
}`, test: 'return jsx({"f":"pairWithSum","args":["[1, 2, 4, 7, 11], 9","[1, 2], 9","[1, 3, 4, 6], 7"]},["[2, 7]","null","[1, 6]"]);' } },
    { exercise: { task: { en: `Write the function \`maxWater\`. Walls with these heights stand 1 m apart. Between which two fits the most water (smaller height × distance)?

- \`maxWater([1, 8, 6, 2, 5, 4, 8, 3, 7])\` → \`49\`
- \`maxWater([1, 1])\` → \`1\``, hi: `Function \`maxWater\` likho. In heights ki deewarein 1 m door. Kin do ke beech sabse zyada paani (chhoti height × doori)?

- \`maxWater([1, 8, 6, 2, 5, 4, 8, 3, 7])\` → \`49\`
- \`maxWater([1, 1])\` → \`1\`` }, starter: `function maxWater(h) {
  
}`, solution: `function maxWater(h) {
  let a = 0;
  let b = h.length - 1;
  let best = 0;
  while (a < b) {
    best = Math.max(best, Math.min(h[a], h[b]) * (b - a));
    if (h[a] < h[b]) a++;
    else b--;
  }
  return best;
}`, test: 'return jsx({"f":"maxWater","args":["[1, 8, 6, 2, 5, 4, 8, 3, 7]","[1, 1]","[4, 3, 2, 1, 4]"]},["49","1","16"]);' } },
    { exercise: { task: { en: `Write the function \`trappedRain\`. Bars of width 1 with these heights: how much rain water stays between them?

- \`trappedRain([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])\` → \`6\`
- \`trappedRain([3, 0, 3])\` → \`3\``, hi: `Function \`trappedRain\` likho. Width 1 ke bars, ye heights: beech mein kitna baarish ka paani rukta hai?

- \`trappedRain([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])\` → \`6\`
- \`trappedRain([3, 0, 3])\` → \`3\`` }, starter: `function trappedRain(h) {
  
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
    { exercise: { task: { en: `Write the function \`longestUniquePart\`. The length of the longest section of the text without a repeated sign.

- \`longestUniquePart('abcabcbb')\` → \`3\`
- \`longestUniquePart('aaaa')\` → \`1\``, hi: `Function \`longestUniquePart\` likho. Text ke sabse lambe hisse ki length jisme koi sign dohraya nahi.

- \`longestUniquePart('abcabcbb')\` → \`3\`
- \`longestUniquePart('aaaa')\` → \`1\`` }, starter: `function longestUniquePart(s) {
  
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
    { exercise: { task: { en: `Write the function \`shortestSection\`. The length of the shortest section with a sum of at least \`goal\` (positive numbers), 0 if there is none.

- \`shortestSection([2, 3, 1, 2, 4, 3], 7)\` → \`2\`
- \`shortestSection([1, 1], 5)\` → \`0\``, hi: `Function \`shortestSection\` likho. Sabse chhota hissa jiska jod kam se kam \`goal\` (positive numbers), na ho toh 0.

- \`shortestSection([2, 3, 1, 2, 4, 3], 7)\` → \`2\`
- \`shortestSection([1, 1], 5)\` → \`0\`` }, starter: `function shortestSection(list, goal) {
  
}`, solution: `function shortestSection(list, goal) {
  let start = 0;
  let sum = 0;
  let best = Infinity;
  for (let i = 0; i < list.length; i++) {
    sum += list[i];
    while (sum >= goal) {
      best = Math.min(best, i - start + 1);
      sum -= list[start++];
    }
  }
  return best === Infinity ? 0 : best;
}`, test: 'return jsx({"f":"shortestSection","args":["[2, 3, 1, 2, 4, 3], 7","[1, 1], 5","[9], 5"]},["2","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`maxInWindows\`. The biggest number in each window of size \`k\`, in O(n) (keep a queue of candidates).

- \`maxInWindows([1, 3, -1, -3, 5, 3, 6, 7], 3)\` → \`[3, 3, 5, 5, 6, 7]\`
- \`maxInWindows([4, 2], 1)\` → \`[4, 2]\``, hi: `Function \`maxInWindows\` likho. Har size \`k\` window ka sabse bada number, O(n) mein (candidates ki queue).

- \`maxInWindows([1, 3, -1, -3, 5, 3, 6, 7], 3)\` → \`[3, 3, 5, 5, 6, 7]\`
- \`maxInWindows([4, 2], 1)\` → \`[4, 2]\`` }, starter: `function maxInWindows(list, k) {
  
}`, solution: `function maxInWindows(list, k) {
  const q = [];
  const out = [];
  for (let i = 0; i < list.length; i++) {
    while (q.length && list[q.at(-1)] <= list[i]) q.pop();
    q.push(i);
    if (q[0] <= i - k) q.shift();
    if (i >= k - 1) out.push(list[q[0]]);
  }
  return out;
}`, test: 'return jsx({"f":"maxInWindows","args":["[1, 3, -1, -3, 5, 3, 6, 7], 3","[4, 2], 1","[9, 8, 7], 2"]},["[3, 3, 5, 5, 6, 7]","[4, 2]","[9, 8]"]);' } },
    { exercise: { task: { en: `Write the function \`rangeSums\`. Many questions \`[a, b]\` (both included): give the sum of each section. Calculate the prefix sums only once.

- \`rangeSums([1, 2, 3, 4], [[0, 1], [1, 3], [2, 2]])\` → \`[3, 9, 3]\`
- \`rangeSums([5], [[0, 0]])\` → \`[5]\``, hi: `Function \`rangeSums\` likho. Bahut sawaal \`[a, b]\` (dono shaamil): har hisse ka jod. Prefix sums sirf ek baar.

- \`rangeSums([1, 2, 3, 4], [[0, 1], [1, 3], [2, 2]])\` → \`[3, 9, 3]\`
- \`rangeSums([5], [[0, 0]])\` → \`[5]\`` }, starter: `function rangeSums(list, asked) {
  
}`, solution: `function rangeSums(list, asked) {
  const p = [0];
  for (const x of list) p.push(p.at(-1) + x);
  return asked.map(([a, b]) => p[b + 1] - p[a]);
}`, test: 'return jsx({"f":"rangeSums","args":["[1, 2, 3, 4], [[0, 1], [1, 3], [2, 2]]","[5], [[0, 0]]"]},["[3, 9, 3]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`sectionsWithSum\`. How many sections have exactly this sum? (Negative numbers are possible: use prefix sums and a Map.)

- \`sectionsWithSum([1, 1, 1], 2)\` → \`2\`
- \`sectionsWithSum([1, -1, 0], 0)\` → \`3\``, hi: `Function \`sectionsWithSum\` likho. Kitne hisson ka jod theek itna? (Negative numbers ho sakte hain: prefix sums aur Map.)

- \`sectionsWithSum([1, 1, 1], 2)\` → \`2\`
- \`sectionsWithSum([1, -1, 0], 0)\` → \`3\`` }, starter: `function sectionsWithSum(list, k) {
  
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
    { exercise: { task: { en: `Write the function \`balancePoint\`. The first index at which the sum on the left equals the sum on the right; −1 if there is none.

- \`balancePoint([1, 7, 3, 6, 5, 6])\` → \`3\`
- \`balancePoint([1, 2, 3])\` → \`-1\``, hi: `Function \`balancePoint\` likho. Pehla index jahan baayein ka jod daayein ke barabar; na ho toh −1.

- \`balancePoint([1, 7, 3, 6, 5, 6])\` → \`3\`
- \`balancePoint([1, 2, 3])\` → \`-1\`` }, starter: `function balancePoint(list) {
  
}`, solution: `function balancePoint(list) {
  const all = list.reduce((a, b) => a + b, 0);
  let left = 0;
  for (let i = 0; i < list.length; i++) {
    if (left === all - left - list[i]) return i;
    left += list[i];
  }
  return -1;
}`, test: 'return jsx({"f":"balancePoint","args":["[1, 7, 3, 6, 5, 6]","[1, 2, 3]","[5]"]},["3","-1","0"]);' } },
    { exercise: { task: { en: `Write the function \`longestOnes\`. A list of 0 and 1, and you may turn at most \`k\` zeros into ones. The length of the longest section of ones?

- \`longestOnes([1, 1, 0, 0, 1, 1, 1, 0, 1], 1)\` → \`5\`
- \`longestOnes([0, 0], 0)\` → \`0\``, hi: `Function \`longestOnes\` likho. 0 aur 1 ki list, zyada se zyada \`k\` zeros ko one bana sakte ho. Ones ka sabse lamba hissa?

- \`longestOnes([1, 1, 0, 0, 1, 1, 1, 0, 1], 1)\` → \`5\`
- \`longestOnes([0, 0], 0)\` → \`0\`` }, starter: `function longestOnes(list, k) {
  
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
    { exercise: { task: { en: `Write the function \`threeSum\`. All different triples (sorted) with the sum 0.

- \`threeSum([-1, 0, 1, 2, -1, -4])\` → \`[[-1, -1, 2], [-1, 0, 1]]\`
- \`threeSum([0, 0, 0, 0])\` → \`[[0, 0, 0]]\``, hi: `Function \`threeSum\` likho. Jod 0 wale saare alag triples (sorted).

- \`threeSum([-1, 0, 1, 2, -1, -4])\` → \`[[-1, -1, 2], [-1, 0, 1]]\`
- \`threeSum([0, 0, 0, 0])\` → \`[[0, 0, 0]]\`` }, starter: `function threeSum(list) {
  
}`, solution: `function threeSum(list) {
  const l = list.toSorted((a, b) => a - b);
  const out = [];
  for (let i = 0; i < l.length - 2; i++) {
    if (i && l[i] === l[i - 1]) continue;
    let a = i + 1;
    let b = l.length - 1;
    while (a < b) {
      const s = l[i] + l[a] + l[b];
      if (s === 0) {
        out.push([l[i], l[a], l[b]]);
        while (l[a] === l[a + 1]) a++;
        a++;
        b--;
      } else if (s < 0) a++;
      else b--;
    }
  }
  return out;
}`, test: 'return jsx({"f":"threeSum","args":["[-1, 0, 1, 2, -1, -4]","[0, 0, 0, 0]","[1, 2]"]},["[[-1, -1, 2], [-1, 0, 1]]","[[0, 0, 0]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`difference\`. Many bookings \`[from, to, people]\` on days 0 to n−1 (both days included): people per day, in O(n + bookings) with a list of differences.

- \`difference(5, [[0, 2, 10], [1, 3, 5]])\` → \`[10, 15, 15, 5, 0]\`
- \`difference(2, [])\` → \`[0, 0]\``, hi: `Function \`difference\` likho. Kai bookings \`[from, to, people]\`, din 0 se n−1 (dono din shaamil): har din log, differences ki list se O(n + bookings).

- \`difference(5, [[0, 2, 10], [1, 3, 5]])\` → \`[10, 15, 15, 5, 0]\`
- \`difference(2, [])\` → \`[0, 0]\`` }, starter: `function difference(n, bookings) {
  
}`, solution: `function difference(n, bookings) {
  const d = Array(n + 1).fill(0);
  for (const [a, b, p] of bookings) {
    d[a] += p;
    d[b + 1] -= p;
  }
  let sum = 0;
  return d.slice(0, n).map((x) => (sum += x));
}`, test: 'return jsx({"f":"difference","args":["5, [[0, 2, 10], [1, 3, 5]]","2, []"]},["[10, 15, 15, 5, 0]","[0, 0]"]);' } },
  ],
};
