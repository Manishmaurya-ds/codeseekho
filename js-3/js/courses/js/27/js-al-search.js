export default {
  id: 'js-al-search',
  title: { en: 'How fast is it? Searching', hi: 'Kitna tez? Searching' },
  blocks: [
    { en: `The **Big O** says how the work grows when the list grows:

| | 1,000 entries | 1,000,000 entries | Example |
|---|---|---|---|
| O(1) | 1 | 1 | \`map.get\`, \`list[5]\`, \`push\` |
| O(log n) | 10 | 20 | binary search |
| O(n) | 1,000 | 1,000,000 | \`includes\`, one loop |
| O(n log n) | 10,000 | 20,000,000 | \`sort\` |
| O(n²) | 1,000,000 | 1,000,000,000,000 | loop in a loop |

\`shift\`, \`unshift\`, \`splice\`, \`includes\`, \`indexOf\` go through the list: inside of a loop they make O(n²).

**Binary search** in a sorted list: look at the middle, throw half away, again. 1,000,000 entries need 20 looks.`, hi: `**Big O** batata hai list badhne par kaam kaise badhta hai:

| | 1,000 entries | 1,000,000 entries | Example |
|---|---|---|---|
| O(1) | 1 | 1 | \`map.get\`, \`list[5]\`, \`push\` |
| O(log n) | 10 | 20 | binary search |
| O(n) | 1,000 | 1,000,000 | \`includes\`, ek loop |
| O(n log n) | 10,000 | 20,000,000 | \`sort\` |
| O(n²) | 1,000,000 | 1,000,000,000,000 | loop mein loop |

\`shift\`, \`unshift\`, \`splice\`, \`includes\`, \`indexOf\` list se guzarte hain: loop ke andar O(n²).

Sorted list mein **binary search**: beech dekho, aadha phenko, phir se. 1,000,000 entries mein 20 baar dekhna.` },
    { title: { en: 'Counting the looks', hi: 'Kitni baar dekha' }, code: `function search(list, x) {
  let low = 0, high = list.length - 1, looks = 0;
  while (low <= high) {
    const mid = (low + high) >> 1;
    looks++;
    if (list[mid] === x) return { index: mid, looks };
    if (list[mid] < x) low = mid + 1; else high = mid - 1;
  }
  return { index: -1, looks };
}
const big = Array.from({ length: 1_000_000 }, (_, i) => i * 2);
console.log(search(big, 777_776), search(big, 5));` },
    { exercise: { task: { en: `Write the function \`lowerBound\`. The first index in the sorted list whose value is at least \`x\` (the length, if there is none). Binary search.

- \`lowerBound([1, 3, 3, 7], 3)\` → \`1\`
- \`lowerBound([1, 3, 3, 7], 4)\` → \`3\``, hi: `Function \`lowerBound\` likho. Sorted list mein pehla index jiski value kam se kam \`x\` (na ho toh length). Binary search.

- \`lowerBound([1, 3, 3, 7], 3)\` → \`1\`
- \`lowerBound([1, 3, 3, 7], 4)\` → \`3\`` }, starter: `function lowerBound(list, x) {
  
}`, solution: `function lowerBound(list, x) {
  let low = 0;
  let high = list.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (list[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
}`, test: 'return jsx({"f":"lowerBound","args":["[1, 3, 3, 7], 3","[1, 3, 3, 7], 4","[], 5","[1], 9"]},["1","3","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`countInSorted\`. How often is \`x\` in the sorted list? Use binary search twice.

- \`countInSorted([1, 2, 2, 2, 5], 2)\` → \`3\`
- \`countInSorted([1, 5], 3)\` → \`0\``, hi: `Function \`countInSorted\` likho. Sorted list mein \`x\` kitni baar? Do baar binary search.

- \`countInSorted([1, 2, 2, 2, 5], 2)\` → \`3\`
- \`countInSorted([1, 5], 3)\` → \`0\`` }, starter: `function countInSorted(list, x) {
  
}`, solution: `function countInSorted(list, x) {
  const first = (v) => {
    let a = 0;
    let b = list.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (list[m] < v) a = m + 1;
      else b = m;
    }
    return a;
  };
  return first(x + 1) - first(x);
}`, test: 'return jsx({"f":"countInSorted","args":["[1, 2, 2, 2, 5], 2","[1, 5], 3","[], 1"]},["3","0","0"]);' } },
    { exercise: { task: { en: `Write the function \`searchRotated\`. A sorted list was cut and the parts swapped: \`[6, 7, 1, 2, 4]\`. Find the index of \`x\`, or −1, in O(log n).

- \`searchRotated([6, 7, 1, 2, 4], 2)\` → \`3\`
- \`searchRotated([6, 7, 1, 2, 4], 7)\` → \`1\``, hi: `Function \`searchRotated\` likho. Sorted list kaat kar hisse badle: \`[6, 7, 1, 2, 4]\`. \`x\` ka index, ya −1, O(log n) mein.

- \`searchRotated([6, 7, 1, 2, 4], 2)\` → \`3\`
- \`searchRotated([6, 7, 1, 2, 4], 7)\` → \`1\`` }, starter: `function searchRotated(list, x) {
  
}`, solution: `function searchRotated(list, x) {
  let a = 0;
  let b = list.length - 1;
  while (a <= b) {
    const m = (a + b) >> 1;
    if (list[m] === x) return m;
    if (list[a] <= list[m]) {
      if (list[a] <= x && x < list[m]) b = m - 1;
      else a = m + 1;
    } else if (list[m] < x && x <= list[b]) a = m + 1;
    else b = m - 1;
  }
  return -1;
}`, test: 'return jsx({"f":"searchRotated","args":["[6, 7, 1, 2, 4], 2","[6, 7, 1, 2, 4], 7","[3, 1], 1","[5], 9"]},["3","1","1","-1"]);' } },
    { exercise: { task: { en: `Write the function \`rootFloor\`. The whole part of the square root of \`n\`, only with binary search (no \`Math.sqrt\`).

- \`rootFloor(0)\` → \`0\`
- \`rootFloor(15)\` → \`3\``, hi: `Function \`rootFloor\` likho. \`n\` ke square root ka poora hissa, sirf binary search se (\`Math.sqrt\` nahi).

- \`rootFloor(0)\` → \`0\`
- \`rootFloor(15)\` → \`3\`` }, starter: `function rootFloor(n) {
  
}`, solution: `function rootFloor(n) {
  let a = 0;
  let b = n + 1;
  while (b - a > 1) {
    const m = Math.floor((a + b) / 2);
    if (m * m <= n) a = m;
    else b = m;
  }
  return a;
}`, test: 'return jsx({"f":"rootFloor","args":["0","15","16","1000000"]},["0","3","4","1000"]);' } },
    { exercise: { task: { en: `Write the function \`smallestSpeed\`. Piles of papers, \`hours\` hours. With speed \`k\` you do \`k\` papers per hour, but each hour only from one pile. The smallest \`k\` that is enough?

- \`smallestSpeed([3, 6, 7, 11], 8)\` → \`4\`
- \`smallestSpeed([30, 11, 23, 4, 20], 5)\` → \`30\``, hi: `Function \`smallestSpeed\` likho. Papers ke dher, \`hours\` ghante. Speed \`k\` = ghante mein \`k\` papers, par ek ghante mein ek hi dher. Sabse chhota \`k\` jo kaafi ho?

- \`smallestSpeed([3, 6, 7, 11], 8)\` → \`4\`
- \`smallestSpeed([30, 11, 23, 4, 20], 5)\` → \`30\`` }, starter: `function smallestSpeed(piles, hours) {
  
}`, solution: `function smallestSpeed(piles, hours) {
  let a = 1;
  let b = Math.max(...piles);
  while (a < b) {
    const m = (a + b) >> 1;
    const need = piles.reduce((s, p) => s + Math.ceil(p / m), 0);
    if (need <= hours) b = m;
    else a = m + 1;
  }
  return a;
}`, test: 'return jsx({"f":"smallestSpeed","args":["[3, 6, 7, 11], 8","[30, 11, 23, 4, 20], 5"]},["4","30"]);' } },
    { exercise: { task: { en: `Write the function \`peakIndex\`. A list goes up and then down. Give the index of the top in O(log n).

- \`peakIndex([1, 3, 8, 5, 2])\` → \`2\`
- \`peakIndex([1, 9])\` → \`1\``, hi: `Function \`peakIndex\` likho. List pehle upar phir neeche jaati hai. Choti ka index O(log n) mein.

- \`peakIndex([1, 3, 8, 5, 2])\` → \`2\`
- \`peakIndex([1, 9])\` → \`1\`` }, starter: `function peakIndex(list) {
  
}`, solution: `function peakIndex(list) {
  let a = 0;
  let b = list.length - 1;
  while (a < b) {
    const m = (a + b) >> 1;
    if (list[m] < list[m + 1]) a = m + 1;
    else b = m;
  }
  return a;
}`, test: 'return jsx({"f":"peakIndex","args":["[1, 3, 8, 5, 2]","[1, 9]","[5, 4, 1]"]},["2","1","0"]);' } },
    { quiz: [{ q: { en: '`for (const x of a) if (b.includes(x)) …` with two lists of 10,000 entries. How many steps?', hi: '`for (const x of a) if (b.includes(x)) …`, 10,000 entries ki do lists. Kitne steps?' }, options: ['20,000', { en: 'up to 100,000,000', hi: '100,000,000 tak' }, '10,000'], answer: 1, why: { en: 'Turn `b` into a Set: then it is 20,000.', hi: '`b` ko Set banao: tab 20,000.' } }] },
  ],
};
