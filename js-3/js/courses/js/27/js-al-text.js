export default {
  id: 'js-al-text',
  title: { en: 'Text algorithms, numbers, matrices', hi: 'Text algorithms, numbers, matrices' },
  blocks: [
    { en: 'The last box of tools: finding patterns in texts, prime numbers, big powers, and grids that turn.', hi: 'Tools ka aakhri dabba: text mein pattern, prime numbers, badi powers, aur ghoomte grids.' },
    { exercise: { task: { en: `Write the function \`findAll\`. All positions at which \`part\` begins in the text, also overlapping (without \`indexOf\`: compare yourself).

- \`findAll('ababa', 'aba')\` → \`[0, 2]\`
- \`findAll('aaa', 'a')\` → \`[0, 1, 2]\``, hi: `Function \`findAll\` likho. Text mein \`part\` jahan shuru, overlap bhi (bina \`indexOf\`: khud milao).

- \`findAll('ababa', 'aba')\` → \`[0, 2]\`
- \`findAll('aaa', 'a')\` → \`[0, 1, 2]\`` }, starter: `function findAll(text, part) {
  
}`, solution: `function findAll(text, part) {
  const out = [];
  for (let i = 0; i + part.length <= text.length; i++) {
    let k = 0;
    while (k < part.length && text[i + k] === part[k]) k++;
    if (k === part.length) out.push(i);
  }
  return out;
}`, test: `return jsx({"f":"findAll","args":["'ababa', 'aba'","'aaa', 'a'","'abc', 'x'"],"src":[["!/indexOf|includes/","Compare yourself","Khud milao"]]},["[0, 2]","[0, 1, 2]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`prefixTable\`. The table of the KMP algorithm: for each position the length of the longest real prefix that is also the end there.

- \`prefixTable('ababaca')\` → \`[0, 0, 1, 2, 3, 0, 1]\`
- \`prefixTable('aaaa')\` → \`[0, 1, 2, 3]\``, hi: `Function \`prefixTable\` likho. KMP algorithm ki table: har position par sabse lamba asli prefix jo wahan ant bhi ho, uski length.

- \`prefixTable('ababaca')\` → \`[0, 0, 1, 2, 3, 0, 1]\`
- \`prefixTable('aaaa')\` → \`[0, 1, 2, 3]\`` }, starter: `function prefixTable(p) {
  
}`, solution: `function prefixTable(p) {
  const t = [0];
  let k = 0;
  for (let i = 1; i < p.length; i++) {
    while (k && p[i] !== p[k]) k = t[k - 1];
    if (p[i] === p[k]) k++;
    t[i] = k;
  }
  return t;
}`, test: `return jsx({"f":"prefixTable","args":["'ababaca'","'aaaa'","'abc'"]},["[0, 0, 1, 2, 3, 0, 1]","[0, 1, 2, 3]","[0, 0, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`sieve\`. All prime numbers up to \`n\` with the sieve of Eratosthenes.

- \`sieve(30)\` → \`[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]\`
- \`sieve(2)\` → \`[2]\``, hi: `Function \`sieve\` likho. \`n\` tak saare prime numbers, Eratosthenes ki chhalni se.

- \`sieve(30)\` → \`[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]\`
- \`sieve(2)\` → \`[2]\`` }, starter: `function sieve(n) {
  
}`, solution: `function sieve(n) {
  const no = Array(n + 1).fill(false);
  const out = [];
  for (let i = 2; i <= n; i++) {
    if (no[i]) continue;
    out.push(i);
    for (let j = i * i; j <= n; j += i) no[j] = true;
  }
  return out;
}`, test: 'return jsx({"f":"sieve","args":["30","2","1"]},["[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]","[2]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`powMod\`. \`a ** b % m\` for very big \`b\`: square again and again, all as BigInt, result as a number.

- \`powMod(3, 200, 13)\` → \`9\`
- \`powMod(2, 1000000, 1000007)\` → \`21861\``, hi: `Function \`powMod\` likho. Bahut bade \`b\` ke liye \`a ** b % m\`: baar baar square, sab BigInt, result number.

- \`powMod(3, 200, 13)\` → \`9\`
- \`powMod(2, 1000000, 1000007)\` → \`21861\`` }, starter: `function powMod(a, b, m) {
  
}`, solution: `function powMod(a, b, m) {
  let r = 1n;
  let x = BigInt(a) % BigInt(m);
  let e = BigInt(b);
  const M = BigInt(m);
  while (e > 0n) {
    if (e & 1n) r = (r * x) % M;
    x = (x * x) % M;
    e >>= 1n;
  }
  return Number(r);
}`, test: 'return jsx({"f":"powMod","args":["3, 200, 13","2, 1000000, 1000007","5, 0, 7"]},["9","21861","1"]);' } },
    { exercise: { task: { en: `Write the function \`rotateGrid\`. Turn a square grid by 90° clockwise (new grid).

- \`rotateGrid([[1, 2], [3, 4]])\` → \`[[3, 1], [4, 2]]\`
- \`rotateGrid([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` → \`[[7, 4, 1], [8, 5, 2], [9, 6, 3]]\``, hi: `Function \`rotateGrid\` likho. Square grid ko 90° clockwise ghumao (naya grid).

- \`rotateGrid([[1, 2], [3, 4]])\` → \`[[3, 1], [4, 2]]\`
- \`rotateGrid([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` → \`[[7, 4, 1], [8, 5, 2], [9, 6, 3]]\`` }, starter: `function rotateGrid(g) {
  
}`, solution: `function rotateGrid(g) {
  return g[0].map((_, x) => g.map((row) => row[x]).reverse());
}`, test: 'return jsx({"f":"rotateGrid","args":["[[1, 2], [3, 4]]","[[1, 2, 3], [4, 5, 6], [7, 8, 9]]"]},["[[3, 1], [4, 2]]","[[7, 4, 1], [8, 5, 2], [9, 6, 3]]"]);' } },
    { exercise: { task: { en: `Write the function \`matrixMul\`. Multiply two matrices.

- \`matrixMul([[1, 2], [3, 4]], [[5, 6], [7, 8]])\` → \`[[19, 22], [43, 50]]\`
- \`matrixMul([[2]], [[3]])\` → \`[[6]]\``, hi: `Function \`matrixMul\` likho. Do matrices guna.

- \`matrixMul([[1, 2], [3, 4]], [[5, 6], [7, 8]])\` → \`[[19, 22], [43, 50]]\`
- \`matrixMul([[2]], [[3]])\` → \`[[6]]\`` }, starter: `function matrixMul(a, b) {
  
}`, solution: `function matrixMul(a, b) {
  return a.map((row) =>
    b[0].map((_, j) => row.reduce((s, x, k) => s + x * b[k][j], 0)),
  );
}`, test: 'return jsx({"f":"matrixMul","args":["[[1, 2], [3, 4]], [[5, 6], [7, 8]]","[[2]], [[3]]"]},["[[19, 22], [43, 50]]","[[6]]"]);' } },
    { exercise: { task: { en: `Write the function \`diagonals\`. The two diagonals of a square grid: \`[[from top left], [from top right]]\`.

- \`diagonals([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` → \`[[1, 5, 9], [3, 5, 7]]\`
- \`diagonals([[5]])\` → \`[[5], [5]]\``, hi: `Function \`diagonals\` likho. Square grid ke do diagonals: \`[[upar baayein se], [upar daayein se]]\`.

- \`diagonals([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\` → \`[[1, 5, 9], [3, 5, 7]]\`
- \`diagonals([[5]])\` → \`[[5], [5]]\`` }, starter: `function diagonals(g) {
  
}`, solution: `function diagonals(g) {
  return [g.map((r, i) => r[i]), g.map((r, i) => r[r.length - 1 - i])];
}`, test: 'return jsx({"f":"diagonals","args":["[[1, 2, 3], [4, 5, 6], [7, 8, 9]]","[[5]]"]},["[[1, 5, 9], [3, 5, 7]]","[[5], [5]]"]);' } },
    { exercise: { task: { en: `Write the function \`saddlePoints\`. All fields that are the smallest of their row and the biggest of their column, as \`[row, column]\`.

- \`saddlePoints([[9, 8, 7], [5, 3, 2], [6, 6, 7]])\` → \`[[0, 2]]\`
- \`saddlePoints([[1, 2], [3, 4]])\` → \`[[1, 0]]\``, hi: `Function \`saddlePoints\` likho. Saare fields jo apni row mein sabse chhote aur column mein sabse bade, \`[row, column]\`.

- \`saddlePoints([[9, 8, 7], [5, 3, 2], [6, 6, 7]])\` → \`[[0, 2]]\`
- \`saddlePoints([[1, 2], [3, 4]])\` → \`[[1, 0]]\`` }, starter: `function saddlePoints(g) {
  
}`, solution: `function saddlePoints(g) {
  return g.flatMap((row, y) =>
    row.flatMap((v, x) =>
      v === Math.min(...row) && v === Math.max(...g.map((r) => r[x]))
        ? [[y, x]]
        : [],
    ),
  );
}`, test: 'return jsx({"f":"saddlePoints","args":["[[9, 8, 7], [5, 3, 2], [6, 6, 7]]","[[1, 2], [3, 4]]","[[5]]"]},["[[0, 2]]","[[1, 0]]","[[0, 0]]"]);' } },
    { exercise: { task: { en: `Write the function \`zigzag\`. Write the text in a zigzag over \`rows\` rows and read it row by row.

- \`zigzag('PAYPALISHIRING', 3)\` → \`"PAHNAPLSIIGYIR"\`
- \`zigzag('AB', 1)\` → \`"AB"\``, hi: `Function \`zigzag\` likho. Text ko \`rows\` rows mein zigzag likho, row by row padho.

- \`zigzag('PAYPALISHIRING', 3)\` → \`"PAHNAPLSIIGYIR"\`
- \`zigzag('AB', 1)\` → \`"AB"\`` }, starter: `function zigzag(text, rows) {
  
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
    { exercise: { task: { en: `Write the function \`lookAndSay\`. 1, 11, 21, 1211 …: each line describes the one before ("one 1", "two 1s"). Give the n-th.

- \`lookAndSay(1)\` → \`"1"\`
- \`lookAndSay(4)\` → \`"1211"\``, hi: `Function \`lookAndSay\` likho. 1, 11, 21, 1211 …: har line pichhli ko batati hai ("ek 1", "do 1"). n-vi do.

- \`lookAndSay(1)\` → \`"1"\`
- \`lookAndSay(4)\` → \`"1211"\`` }, starter: `function lookAndSay(n) {
  
}`, solution: `function lookAndSay(n) {
  let s = '1';
  for (let i = 1; i < n; i++)
    s = s.replace(/(.)\\1*/g, (m) => m.length + m[0]);
  return s;
}`, test: 'return jsx({"f":"lookAndSay","args":["1","4","6"]},["\\"1\\"","\\"1211\\"","\\"312211\\""]);' } },
    { exercise: { task: { en: `Write the function \`perfectShuffles\`. A perfect shuffle: halves are interleaved, the first card stays on top. After how many shuffles is a deck of \`n\` (even) cards as before?

- \`perfectShuffles(2)\` → \`1\`
- \`perfectShuffles(8)\` → \`3\``, hi: `Function \`perfectShuffles\` likho. Perfect shuffle: aadhe hisse baari baari, pehla card upar hi. \`n\` (even) cards kitne shuffles baad pehle jaise?

- \`perfectShuffles(2)\` → \`1\`
- \`perfectShuffles(8)\` → \`3\`` }, starter: `function perfectShuffles(n) {
  
}`, solution: `function perfectShuffles(n) {
  const start = Array.from({ length: n }, (_, i) => i);
  let d = start;
  let k = 0;
  do {
    d = d.slice(0, n / 2).flatMap((c, i) => [c, d[n / 2 + i]]);
    k++;
  } while (d.some((c, i) => c !== i));
  return k;
}`, test: 'return jsx({"f":"perfectShuffles","args":["2","8","52"]},["1","3","8"]);' } },
    { exercise: { task: { en: `Write the function \`josephus\`. \`n\` people in a circle, every \`k\`-th leaves. Which number (from 1) is left at the end?

- \`josephus(7, 3)\` → \`4\`
- \`josephus(5, 2)\` → \`3\``, hi: `Function \`josephus\` likho. \`n\` log circle mein, har \`k\`-va jaata hai. Ant mein kaunsa number (1 se)?

- \`josephus(7, 3)\` → \`4\`
- \`josephus(5, 2)\` → \`3\`` }, starter: `function josephus(n, k) {
  
}`, solution: `function josephus(n, k) {
  let r = 0;
  for (let i = 2; i <= n; i++) r = (r + k) % i;
  return r + 1;
}`, test: 'return jsx({"f":"josephus","args":["7, 3","5, 2","1, 5"]},["4","3","1"]);' } },
    { exercise: { task: { en: `Write the function \`nextPermutation\`. The next bigger arrangement of the numbers; after the biggest comes the smallest.

- \`nextPermutation([1, 2, 3])\` → \`[1, 3, 2]\`
- \`nextPermutation([3, 2, 1])\` → \`[1, 2, 3]\``, hi: `Function \`nextPermutation\` likho. Numbers ka agla bada arrangement; sabse bade ke baad sabse chhota.

- \`nextPermutation([1, 2, 3])\` → \`[1, 3, 2]\`
- \`nextPermutation([3, 2, 1])\` → \`[1, 2, 3]\`` }, starter: `function nextPermutation(list) {
  
}`, solution: `function nextPermutation(list) {
  const l = [...list];
  let i = l.length - 2;
  while (i >= 0 && l[i] >= l[i + 1]) i--;
  if (i >= 0) {
    let j = l.length - 1;
    while (l[j] <= l[i]) j--;
    [l[i], l[j]] = [l[j], l[i]];
  }
  return [...l.slice(0, i + 1), ...l.slice(i + 1).reverse()];
}`, test: 'return jsx({"f":"nextPermutation","args":["[1, 2, 3]","[3, 2, 1]","[1, 3, 2]"]},["[1, 3, 2]","[1, 2, 3]","[2, 1, 3]"]);' } },
    { exercise: { task: { en: `Write the function \`majority\`. One entry stands in more than half of the places. Find it with only one counter (Boyer–Moore).

- \`majority([2, 2, 1, 1, 2])\` → \`2\`
- \`majority([7])\` → \`7\``, hi: `Function \`majority\` likho. Ek entry aadhe se zyada jagah hai. Sirf ek counter se dhoondho (Boyer–Moore).

- \`majority([2, 2, 1, 1, 2])\` → \`2\`
- \`majority([7])\` → \`7\`` }, starter: `function majority(list) {
  
}`, solution: `function majority(list) {
  let x;
  let n = 0;
  for (const y of list) {
    if (n === 0) x = y;
    n += x === y ? 1 : -1;
  }
  return x;
}`, test: `return jsx({"f":"majority","args":["[2, 2, 1, 1, 2]","[7]","['a', 'b', 'a']"]},["2","7","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`singleOne\`. Each number appears twice, one only once. Find it with XOR (\`^\`).

- \`singleOne([4, 1, 2, 1, 2])\` → \`4\`
- \`singleOne([7])\` → \`7\``, hi: `Function \`singleOne\` likho. Har number do baar, ek sirf ek baar. XOR (\`^\`) se dhoondho.

- \`singleOne([4, 1, 2, 1, 2])\` → \`4\`
- \`singleOne([7])\` → \`7\`` }, starter: `function singleOne(list) {
  
}`, solution: `function singleOne(list) {
  return list.reduce((a, b) => a ^ b, 0);
}`, test: 'return jsx({"f":"singleOne","args":["[4, 1, 2, 1, 2]","[7]"]},["4","7"]);' } },
    { exercise: { task: { en: `Write the function \`bitCount\`. How many ones has the number in binary? With \`n & (n - 1)\`.

- \`bitCount(0)\` → \`0\`
- \`bitCount(7)\` → \`3\``, hi: `Function \`bitCount\` likho. Binary mein kitne ek? \`n & (n - 1)\` se.

- \`bitCount(0)\` → \`0\`
- \`bitCount(7)\` → \`3\`` }, starter: `function bitCount(n) {
  
}`, solution: `function bitCount(n) {
  let k = 0;
  while (n) {
    n &= n - 1;
    k++;
  }
  return k;
}`, test: 'return jsx({"f":"bitCount","args":["0","7","1023","16"]},["0","3","10","1"]);' } },
  ],
};
