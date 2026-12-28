export default {
  id: 'js-arr-practice',
  title: { en: 'Practice: arrays', hi: 'Practice: arrays' },
  blocks: [
    { en: 'Thirty problems about lists. The first are quick, the last ones need a plan.', hi: 'Lists ke tees problems. Pehle jaldi, aakhri ke liye plan chahiye.' },
    { exercise: { task: { en: `Write the function \`countPositive\`. How many numbers are above 0?

- \`countPositive([1, -2, 3])\` → \`2\`
- \`countPositive([])\` → \`0\``, hi: `Function \`countPositive\` likho. Kitne numbers 0 se upar?

- \`countPositive([1, -2, 3])\` → \`2\`
- \`countPositive([])\` → \`0\`` }, starter: `function countPositive(list) {
  
}`, solution: `function countPositive(list) {
  return list.filter((n) => n > 0).length;
}`, test: 'return jsx({"f":"countPositive","args":["[1, -2, 3]","[]","[0, 0]"]},["2","0","0"]);' } },
    { exercise: { task: { en: `Write the function \`joinNames\`. Joins names with \`' & '\`.

- \`joinNames(['Asha', 'Dev'])\` → \`"Asha & Dev"\`
- \`joinNames(['X'])\` → \`"X"\``, hi: `Function \`joinNames\` likho. Naam \`' & '\` se jode.

- \`joinNames(['Asha', 'Dev'])\` → \`"Asha & Dev"\`
- \`joinNames(['X'])\` → \`"X"\`` }, starter: `function joinNames(names) {
  
}`, solution: `function joinNames(names) {
  return names.join(' & ');
}`, test: `return jsx({"f":"joinNames","args":["['Asha', 'Dev']","['X']","[]"]},["\\"Asha & Dev\\"","\\"X\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`secondSmallest\`. The second smallest different number, or null.

- \`secondSmallest([5, 1, 1, 3])\` → \`3\`
- \`secondSmallest([2, 2])\` → \`null\``, hi: `Function \`secondSmallest\` likho. Doosra sabse chhota alag number, ya null.

- \`secondSmallest([5, 1, 1, 3])\` → \`3\`
- \`secondSmallest([2, 2])\` → \`null\`` }, starter: `function secondSmallest(list) {
  
}`, solution: `function secondSmallest(list) {
  return [...new Set(list)].sort((a, b) => a - b)[1] ?? null;
}`, test: 'return jsx({"f":"secondSmallest","args":["[5, 1, 1, 3]","[2, 2]"]},["3","null"]);' } },
    { exercise: { task: { en: `Write the function \`missingNumber\`. The list holds 1 to n in any order, one number is missing. Which one?

- \`missingNumber([1, 2, 4, 5])\` → \`3\`
- \`missingNumber([2, 1])\` → \`3\``, hi: `Function \`missingNumber\` likho. List mein 1 se n tak kisi order mein, ek missing. Kaunsa?

- \`missingNumber([1, 2, 4, 5])\` → \`3\`
- \`missingNumber([2, 1])\` → \`3\`` }, starter: `function missingNumber(list) {
  
}`, solution: `function missingNumber(list) {
  const n = list.length + 1;
  return (n * (n + 1)) / 2 - list.reduce((a, b) => a + b, 0);
}`, test: 'return jsx({"f":"missingNumber","args":["[1, 2, 4, 5]","[2, 1]","[2]"]},["3","3","1"]);' } },
    { exercise: { task: { en: `Write the function \`mostCommon\`. The value that appears most often (the first one if equal).

- \`mostCommon(['a', 'b', 'b'])\` → \`"b"\`
- \`mostCommon([1, 2])\` → \`1\``, hi: `Function \`mostCommon\` likho. Sabse zyada baar aane wali value (barabar ho toh pehli).

- \`mostCommon(['a', 'b', 'b'])\` → \`"b"\`
- \`mostCommon([1, 2])\` → \`1\`` }, starter: `function mostCommon(list) {
  
}`, solution: `function mostCommon(list) {
  let best = null;
  let count = 0;
  for (const x of list) {
    const c = list.filter((y) => y === x).length;
    if (c > count) {
      count = c;
      best = x;
    }
  }
  return best;
}`, test: `return jsx({"f":"mostCommon","args":["['a', 'b', 'b']","[1, 2]","[7]"]},["\\"b\\"","1","7"]);` } },
    { exercise: { task: { en: `Write the function \`zipLists\`. \`['a', 'b']\` and \`[1, 2]\` become \`[['a', 1], ['b', 2]]\`; the shorter list decides.

- \`zipLists(['a', 'b'], [1, 2])\` → \`[["a", 1], ["b", 2]]\`
- \`zipLists(['a', 'b', 'c'], [1])\` → \`[["a", 1]]\``, hi: `Function \`zipLists\` likho. \`['a', 'b']\` aur \`[1, 2]\` se \`[['a', 1], ['b', 2]]\`; chhoti list tay kare.

- \`zipLists(['a', 'b'], [1, 2])\` → \`[["a", 1], ["b", 2]]\`
- \`zipLists(['a', 'b', 'c'], [1])\` → \`[["a", 1]]\`` }, starter: `function zipLists(a, b) {
  
}`, solution: `function zipLists(a, b) {
  return a.slice(0, b.length).map((x, i) => [x, b[i]]);
}`, test: `return jsx({"f":"zipLists","args":["['a', 'b'], [1, 2]","['a', 'b', 'c'], [1]"]},["[[\\"a\\", 1], [\\"b\\", 2]]","[[\\"a\\", 1]]"]);` } },
    { exercise: { task: { en: `Write the function \`interleave\`. Takes from both lists in turn; what is left comes at the end.

- \`interleave([1, 3], [2, 4, 5])\` → \`[1, 2, 3, 4, 5]\`
- \`interleave([], ['x'])\` → \`["x"]\``, hi: `Function \`interleave\` likho. Dono lists se baari-baari; jo bache ant mein.

- \`interleave([1, 3], [2, 4, 5])\` → \`[1, 2, 3, 4, 5]\`
- \`interleave([], ['x'])\` → \`["x"]\`` }, starter: `function interleave(a, b) {
  
}`, solution: `function interleave(a, b) {
  const result = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (i < a.length) result.push(a[i]);
    if (i < b.length) result.push(b[i]);
  }
  return result;
}`, test: `return jsx({"f":"interleave","args":["[1, 3], [2, 4, 5]","[], ['x']"]},["[1, 2, 3, 4, 5]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`rotateBy\`. Moves all elements \`k\` places to the right; what falls out comes back at the front.

- \`rotateBy([1, 2, 3, 4, 5], 2)\` → \`[4, 5, 1, 2, 3]\`
- \`rotateBy([1, 2], 5)\` → \`[2, 1]\``, hi: `Function \`rotateBy\` likho. Saare elements \`k\` jagah right; jo gire wo aage aaye.

- \`rotateBy([1, 2, 3, 4, 5], 2)\` → \`[4, 5, 1, 2, 3]\`
- \`rotateBy([1, 2], 5)\` → \`[2, 1]\`` }, starter: `function rotateBy(list, k) {
  
}`, solution: `function rotateBy(list, k) {
  const n = k % list.length;
  return n ? [...list.slice(-n), ...list.slice(0, -n)] : [...list];
}`, test: 'return jsx({"f":"rotateBy","args":["[1, 2, 3, 4, 5], 2","[1, 2], 5","[1], 0"]},["[4, 5, 1, 2, 3]","[2, 1]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`moveZeros\`. All zeros to the end, the order of the others stays.

- \`moveZeros([0, 1, 0, 3])\` → \`[1, 3, 0, 0]\`
- \`moveZeros([0])\` → \`[0]\``, hi: `Function \`moveZeros\` likho. Saare zero ant mein, baaki ka order wahi.

- \`moveZeros([0, 1, 0, 3])\` → \`[1, 3, 0, 0]\`
- \`moveZeros([0])\` → \`[0]\`` }, starter: `function moveZeros(list) {
  
}`, solution: `function moveZeros(list) {
  const rest = list.filter((n) => n !== 0);
  return [...rest, ...new Array(list.length - rest.length).fill(0)];
}`, test: 'return jsx({"f":"moveZeros","args":["[0, 1, 0, 3]","[0]","[1, 2]"]},["[1, 3, 0, 0]","[0]","[1, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`mergeSorted\`. Two sorted lists become one sorted list, without \`sort\`.

- \`mergeSorted([1, 4, 9], [2, 3])\` → \`[1, 2, 3, 4, 9]\`
- \`mergeSorted([], [1])\` → \`[1]\``, hi: `Function \`mergeSorted\` likho. Do sorted lists ek sorted list, bina \`sort\`.

- \`mergeSorted([1, 4, 9], [2, 3])\` → \`[1, 2, 3, 4, 9]\`
- \`mergeSorted([], [1])\` → \`[1]\`` }, starter: `function mergeSorted(a, b) {
  
}`, solution: `function mergeSorted(a, b) {
  const result = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (j >= b.length || (i < a.length && a[i] <= b[j]))
      result.push(a[i++]);
    else result.push(b[j++]);
  }
  return result;
}`, test: 'return jsx({"f":"mergeSorted","args":["[1, 4, 9], [2, 3]","[], [1]"],"src":[["!/\\\\.sort\\\\(|toSorted/","Without sort","Bina sort"]]},["[1, 2, 3, 4, 9]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`transpose\`. Rows become columns: \`[[1, 2], [3, 4]]\` gives \`[[1, 3], [2, 4]]\`.

- \`transpose([[1, 2], [3, 4]])\` → \`[[1, 3], [2, 4]]\`
- \`transpose([[1, 2, 3]])\` → \`[[1], [2], [3]]\``, hi: `Function \`transpose\` likho. Rows columns bane: \`[[1, 2], [3, 4]]\` se \`[[1, 3], [2, 4]]\`.

- \`transpose([[1, 2], [3, 4]])\` → \`[[1, 3], [2, 4]]\`
- \`transpose([[1, 2, 3]])\` → \`[[1], [2], [3]]\`` }, starter: `function transpose(table) {
  
}`, solution: `function transpose(table) {
  return table[0].map((_, c) => table.map((row) => row[c]));
}`, test: 'return jsx({"f":"transpose","args":["[[1, 2], [3, 4]]","[[1, 2, 3]]"]},["[[1, 3], [2, 4]]","[[1], [2], [3]]"]);' } },
    { exercise: { task: { en: `Write the function \`rotateImage\`. Turns a square grid by 90 degrees to the right.

- \`rotateImage([[1, 2], [3, 4]])\` → \`[[3, 1], [4, 2]]\`
- \`rotateImage([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` → \`[[7, 4, 1], [8, 5, 2], [9, 6, 3]]\``, hi: `Function \`rotateImage\` likho. Square grid ko 90 degree right ghumaye.

- \`rotateImage([[1, 2], [3, 4]])\` → \`[[3, 1], [4, 2]]\`
- \`rotateImage([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` → \`[[7, 4, 1], [8, 5, 2], [9, 6, 3]]\`` }, starter: `function rotateImage(grid) {
  
}`, solution: `function rotateImage(grid) {
  return grid[0].map((_, c) => grid.map((row) => row[c]).reverse());
}`, test: 'return jsx({"f":"rotateImage","args":["[[1, 2], [3, 4]]","[[1, 2, 3], [4, 5, 6], [7, 8, 9]]"]},["[[3, 1], [4, 2]]","[[7, 4, 1], [8, 5, 2], [9, 6, 3]]"]);' } },
    { exercise: { task: { en: `Write the function \`bestSum\`. The biggest sum of neighbours in a list (at least one element): \`[-2, 1, -3, 4, -1, 2, 1, -5]\` gives 6.

- \`bestSum([-2, 1, -3, 4, -1, 2, 1, -5])\` → \`6\`
- \`bestSum([-3, -1])\` → \`-1\``, hi: `Function \`bestSum\` likho. Padosi elements ka sabse bada jod (kam se kam ek): \`[-2, 1, -3, 4, -1, 2, 1, -5]\` se 6.

- \`bestSum([-2, 1, -3, 4, -1, 2, 1, -5])\` → \`6\`
- \`bestSum([-3, -1])\` → \`-1\`` }, starter: `function bestSum(list) {
  
}`, solution: `function bestSum(list) {
  let best = -Infinity;
  let here = 0;
  for (const n of list) {
    here = Math.max(n, here + n);
    best = Math.max(best, here);
  }
  return best;
}`, test: 'return jsx({"f":"bestSum","args":["[-2, 1, -3, 4, -1, 2, 1, -5]","[-3, -1]","[5]"]},["6","-1","5"]);' } },
    { exercise: { task: { en: `Write the function \`bestTrade\`. Prices of a share for each day: the biggest profit when you buy once and sell later. No profit: 0.

- \`bestTrade([7, 1, 5, 3, 6, 4])\` → \`5\`
- \`bestTrade([5, 4, 3])\` → \`0\``, hi: `Function \`bestTrade\` likho. Share ki roz ki prices: ek baar kharid kar baad mein bechne par sabse bada profit. Nahi toh 0.

- \`bestTrade([7, 1, 5, 3, 6, 4])\` → \`5\`
- \`bestTrade([5, 4, 3])\` → \`0\`` }, starter: `function bestTrade(prices) {
  
}`, solution: `function bestTrade(prices) {
  let low = Infinity;
  let best = 0;
  for (const p of prices) {
    low = Math.min(low, p);
    best = Math.max(best, p - low);
  }
  return best;
}`, test: 'return jsx({"f":"bestTrade","args":["[7, 1, 5, 3, 6, 4]","[5, 4, 3]"]},["5","0"]);' } },
    { exercise: { task: { en: `Write the function \`productExceptSelf\`. For each position the product of all others, without dividing.

- \`productExceptSelf([1, 2, 3, 4])\` → \`[24, 12, 8, 6]\`
- \`productExceptSelf([5, 0, 2])\` → \`[0, 10, 0]\``, hi: `Function \`productExceptSelf\` likho. Har position par baaki sab ka guna, bina bhaag.

- \`productExceptSelf([1, 2, 3, 4])\` → \`[24, 12, 8, 6]\`
- \`productExceptSelf([5, 0, 2])\` → \`[0, 10, 0]\`` }, starter: `function productExceptSelf(list) {
  
}`, solution: `function productExceptSelf(list) {
  return list.map((_, i) =>
    list.reduce((p, n, j) => (i === j ? p : p * n), 1),
  );
}`, test: 'return jsx({"f":"productExceptSelf","args":["[1, 2, 3, 4]","[5, 0, 2]"],"src":[["!/[^/*]\\\\/[^/*]/","Without dividing","Bina bhaag"]]},["[24, 12, 8, 6]","[0, 10, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`leaders\`. An element is a leader when nothing to its right is bigger. All leaders in their order.

- \`leaders([16, 17, 4, 3, 5, 2])\` → \`[17, 5, 2]\`
- \`leaders([1, 2])\` → \`[2]\``, hi: `Function \`leaders\` likho. Element leader hai jab uske right mein koi bada nahi. Saare leaders order mein.

- \`leaders([16, 17, 4, 3, 5, 2])\` → \`[17, 5, 2]\`
- \`leaders([1, 2])\` → \`[2]\`` }, starter: `function leaders(list) {
  
}`, solution: `function leaders(list) {
  return list.filter((n, i) => list.slice(i + 1).every((x) => x <= n));
}`, test: 'return jsx({"f":"leaders","args":["[16, 17, 4, 3, 5, 2]","[1, 2]"]},["[17, 5, 2]","[2]"]);' } },
    { exercise: { task: { en: `Write the function \`waterLevels\`. Days are hours of rain. For each day the average of this day and up to two days before, one digit.

- \`waterLevels([3, 6, 9, 0])\` → \`[3, 4.5, 6, 5]\`
- \`waterLevels([5])\` → \`[5]\``, hi: `Function \`waterLevels\` likho. Har din ke rain ghante. Har din ke liye us din aur pichhle do din tak ka average, ek digit.

- \`waterLevels([3, 6, 9, 0])\` → \`[3, 4.5, 6, 5]\`
- \`waterLevels([5])\` → \`[5]\`` }, starter: `function waterLevels(rain) {
  
}`, solution: `function waterLevels(rain) {
  return rain.map((_, i) => {
    const part = rain.slice(Math.max(0, i - 2), i + 1);
    return Number((part.reduce((a, b) => a + b) / part.length).toFixed(1));
  });
}`, test: 'return jsx({"f":"waterLevels","args":["[3, 6, 9, 0]","[5]"]},["[3, 4.5, 6, 5]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`spiral\`. Reads a grid in a spiral from outside to inside: right, down, left, up …

- \`spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` → \`[1, 2, 3, 6, 9, 8, 7, 4, 5]\`
- \`spiral([[1, 2], [3, 4]])\` → \`[1, 2, 4, 3]\``, hi: `Function \`spiral\` likho. Grid ko spiral mein padhe, bahar se andar: right, neeche, left, upar …

- \`spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` → \`[1, 2, 3, 6, 9, 8, 7, 4, 5]\`
- \`spiral([[1, 2], [3, 4]])\` → \`[1, 2, 4, 3]\`` }, starter: `function spiral(grid) {
  
}`, solution: `function spiral(grid) {
  const g = grid.map((r) => [...r]);
  const result = [];
  while (g.length) {
    result.push(...g.shift());
    for (const row of g) if (row.length) result.push(row.pop());
    if (g.length) result.push(...g.pop().reverse());
    for (const row of [...g].reverse())
      if (row.length) result.push(row.shift());
  }
  return result;
}`, test: 'return jsx({"f":"spiral","args":["[[1, 2, 3], [4, 5, 6], [7, 8, 9]]","[[1, 2], [3, 4]]","[[1, 2, 3]]"]},["[1, 2, 3, 6, 9, 8, 7, 4, 5]","[1, 2, 4, 3]","[1, 2, 3]"]);' } },
    { exercise: { task: { en: `Write the function \`binarySearch\`. The position of \`x\` in a sorted list, or -1. Halve the range each time instead of looking at all.

- \`binarySearch([1, 3, 5, 7, 9], 7)\` → \`3\`
- \`binarySearch([1, 3], 2)\` → \`-1\``, hi: `Function \`binarySearch\` likho. Sorted list mein \`x\` ki position, ya -1. Sab dekhne ki jagah har baar range aadhi karo.

- \`binarySearch([1, 3, 5, 7, 9], 7)\` → \`3\`
- \`binarySearch([1, 3], 2)\` → \`-1\`` }, starter: `function binarySearch(list, x) {
  
}`, solution: `function binarySearch(list, x) {
  let low = 0;
  let high = list.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (list[mid] === x) return mid;
    if (list[mid] < x) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`, test: 'return jsx({"f":"binarySearch","args":["[1, 3, 5, 7, 9], 7","[1, 3], 2","[], 1"],"src":[["!/indexOf|findIndex/","Without indexOf and findIndex","Bina indexOf aur findIndex"]]},["3","-1","-1"]);' } },
    { exercise: { task: { en: `Write the function \`bubbleSort\`. Sort by hand: go through the list again and again and swap neighbours that stand wrong.

- \`bubbleSort([5, 1, 4, 2])\` → \`[1, 2, 4, 5]\`
- \`bubbleSort([])\` → \`[]\``, hi: `Function \`bubbleSort\` likho. Haath se sort: list mein baar-baar jao aur galat padosi badlo.

- \`bubbleSort([5, 1, 4, 2])\` → \`[1, 2, 4, 5]\`
- \`bubbleSort([])\` → \`[]\`` }, starter: `function bubbleSort(list) {
  
}`, solution: `function bubbleSort(list) {
  const a = [...list];
  for (let end = a.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      if (a[i] > a[i + 1]) [a[i], a[i + 1]] = [a[i + 1], a[i]];
    }
  }
  return a;
}`, test: 'return jsx({"f":"bubbleSort","args":["[5, 1, 4, 2]","[]","[3, 2, 1]"],"src":[["!/\\\\.sort\\\\(|toSorted/","Without sort","Bina sort"]]},["[1, 2, 4, 5]","[]","[1, 2, 3]"]);' } },
    { exercise: { task: { en: `Write the function \`mergeRanges\`. Meetings as \`[start, end]\`: overlapping ones become one. Result sorted.

- \`mergeRanges([[1, 3], [2, 6], [8, 10]])\` → \`[[1, 6], [8, 10]]\`
- \`mergeRanges([[1, 4], [4, 5]])\` → \`[[1, 5]]\``, hi: `Function \`mergeRanges\` likho. Meetings \`[start, end]\`: overlap wali ek bane. Result sorted.

- \`mergeRanges([[1, 3], [2, 6], [8, 10]])\` → \`[[1, 6], [8, 10]]\`
- \`mergeRanges([[1, 4], [4, 5]])\` → \`[[1, 5]]\`` }, starter: `function mergeRanges(ranges) {
  
}`, solution: `function mergeRanges(ranges) {
  const result = [];
  for (const [s, e] of ranges.toSorted((a, b) => a[0] - b[0])) {
    const last = result.at(-1);
    if (last && s <= last[1]) last[1] = Math.max(last[1], e);
    else result.push([s, e]);
  }
  return result;
}`, test: 'return jsx({"f":"mergeRanges","args":["[[1, 3], [2, 6], [8, 10]]","[[1, 4], [4, 5]]","[]"]},["[[1, 6], [8, 10]]","[[1, 5]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`roomsNeeded\`. How many rooms are needed at the same time for these meetings \`[start, end]\`? (End 5 and start 5 fit into one room.)

- \`roomsNeeded([[0, 30], [5, 10], [15, 20]])\` → \`2\`
- \`roomsNeeded([[1, 5], [5, 9]])\` → \`1\``, hi: `Function \`roomsNeeded\` likho. In meetings \`[start, end]\` ke liye ek saath kitne rooms? (End 5 aur start 5 ek room mein.)

- \`roomsNeeded([[0, 30], [5, 10], [15, 20]])\` → \`2\`
- \`roomsNeeded([[1, 5], [5, 9]])\` → \`1\`` }, starter: `function roomsNeeded(meetings) {
  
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
    { exercise: { task: { en: `Write the function \`gameOfLife\`. One step of the Game of Life: a living cell (1) survives with 2 or 3 living neighbours, a dead one (0) comes alive with exactly 3.

- \`gameOfLife([[0, 1, 0], [0, 1, 0], [0, 1, 0]])\` → \`[[0, 0, 0], [1, 1, 1], [0, 0, 0]]\`
- \`gameOfLife([[1]])\` → \`[[0]]\``, hi: `Function \`gameOfLife\` likho. Game of Life ka ek step: zinda cell (1) 2 ya 3 zinda padosi se bachta hai, mara (0) theek 3 se zinda hota hai.

- \`gameOfLife([[0, 1, 0], [0, 1, 0], [0, 1, 0]])\` → \`[[0, 0, 0], [1, 1, 1], [0, 0, 0]]\`
- \`gameOfLife([[1]])\` → \`[[0]]\`` }, starter: `function gameOfLife(grid) {
  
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
    { exercise: { task: { en: `Write the function \`ticTacToe\`. A board of 9 fields (\`'X'\`, \`'O'\`, \`''\`): who has won? \`'X'\`, \`'O'\` or null.

- \`ticTacToe(['X', 'X', 'X', '', 'O', 'O', '', '', ''])\` → \`"X"\`
- \`ticTacToe(['O', 'X', '', 'X', 'O', '', '', '', 'O'])\` → \`"O"\``, hi: `Function \`ticTacToe\` likho. 9 fields ka board (\`'X'\`, \`'O'\`, \`''\`): kaun jeeta? \`'X'\`, \`'O'\` ya null.

- \`ticTacToe(['X', 'X', 'X', '', 'O', 'O', '', '', ''])\` → \`"X"\`
- \`ticTacToe(['O', 'X', '', 'X', 'O', '', '', '', 'O'])\` → \`"O"\`` }, starter: `function ticTacToe(b) {
  
}`, solution: `function ticTacToe(b) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [x, y, z] of lines) {
    if (b[x] && b[x] === b[y] && b[x] === b[z]) return b[x];
  }
  return null;
}`, test: `return jsx({"f":"ticTacToe","args":["['X', 'X', 'X', '', 'O', 'O', '', '', '']","['O', 'X', '', 'X', 'O', '', '', '', 'O']","['', '', '', '', '', '', '', '', '']"]},["\\"X\\"","\\"O\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`knapsack\`. Things \`{ weight, value }\` and a bag for at most \`limit\` kilos: the highest total value. Each thing at most once.

- \`knapsack([{ weight: 1, value: 1 }, { weight: 3, value: 4 }, { weight: 4, value: 5 }], 7)\` → \`9\`
- \`knapsack([{ weight: 9, value: 9 }], 5)\` → \`0\``, hi: `Function \`knapsack\` likho. Cheezein \`{ weight, value }\` aur \`limit\` kilo ka bag: sabse zyada kul value. Har cheez zyada se zyada ek baar.

- \`knapsack([{ weight: 1, value: 1 }, { weight: 3, value: 4 }, { weight: 4, value: 5 }], 7)\` → \`9\`
- \`knapsack([{ weight: 9, value: 9 }], 5)\` → \`0\`` }, starter: `function knapsack(things, limit) {
  
}`, solution: `function knapsack(things, limit) {
  const best = new Array(limit + 1).fill(0);
  for (const { weight, value } of things) {
    for (let w = limit; w >= weight; w--)
      best[w] = Math.max(best[w], best[w - weight] + value);
  }
  return best[limit];
}`, test: 'return jsx({"f":"knapsack","args":["[{ weight: 1, value: 1 }, { weight: 3, value: 4 }, { weight: 4, value: 5 }], 7","[{ weight: 9, value: 9 }], 5"]},["9","0"]);' } },
  ],
};
