export default {
  id: 'js-nested',
  title: { en: 'Loops inside of loops', hi: 'Loop ke andar loop' },
  blocks: [
    { en: `A loop in a loop is like a clock: while the big hand goes one step, the small one goes round completely. For 3 rows with 4 seats the inner block runs 12 times.

You need it for tables, chess boards, pictures (rows and columns of dots), for comparing everything with everything. Name the variables so that you don't get lost: \`row\` and \`col\` instead of \`i\` and \`j\`.`, hi: `Loop ke andar loop ghadi jaisa: badi sui ek kadam, chhoti poora chakkar. 3 rows aur 4 seats ke liye andar ka block 12 baar.

Tables, chess board, pictures (rows aur columns ke dots), sab ko sab se compare karne ke liye chahiye. Naam aise rakho ki bhatko nahi: \`i\` aur \`j\` ki jagah \`row\` aur \`col\`.` },
    { title: { en: 'Patterns', hi: 'Patterns' }, code: `for (let row = 1; row <= 4; row++) {
  let line = '';
  for (let col = 1; col <= row; col++) line += '* ';
  console.log(line);
}

for (let a = 1; a <= 3; a++) {
  let line = '';
  for (let b = 1; b <= 5; b++) line += \`\${a * b}\\t\`;
  console.log(line);
}` },
    { how: { en: 'In the first pattern the inner loop goes up to `row`, so every line gets one star more.', hi: 'Pehle pattern mein andar ka loop `row` tak jaata hai, isliye har line mein ek star zyada.' } },
    { exercise: { task: { en: 'Print a square of 3 lines with 5 `#` each, with two loops.', hi: 'Do loops se 3 lines ka square, har ek mein 5 `#`.' }, starter: '', solution: `for (let row = 0; row < 3; row++) {
  let line = '';
  for (let col = 0; col < 5; col++) {
    line += '#';
  }
  console.log(line);
}`, test: 'return jsx({"do":[["out",""]],"src":[["/for[\\\\s\\\\S]*for/","Use two loops","Do loops use karo"]]},["\\"#####\\\\n#####\\\\n#####\\""]);' } },
    { exercise: { task: { en: `Write the function \`stairs\`. It gives the lines of a staircase as a list: 3 gives \`['#', '##', '###']\`.

- \`stairs(3)\` → \`["#", "##", "###"]\`
- \`stairs(1)\` → \`["#"]\``, hi: `Function \`stairs\` likho. Seedhi ki lines list mein: 3 par \`['#', '##', '###']\`.

- \`stairs(3)\` → \`["#", "##", "###"]\`
- \`stairs(1)\` → \`["#"]\`` }, starter: `function stairs(n) {
  
}`, solution: `function stairs(n) {
  const lines = [];
  for (let row = 1; row <= n; row++) {
    let line = '';
    for (let col = 0; col < row; col++) {
      line += '#';
    }
    lines.push(line);
  }
  return lines;
}`, test: 'return jsx({"f":"stairs","args":["3","1","0"]},["[\\"#\\", \\"##\\", \\"###\\"]","[\\"#\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`pyramid\`. A pyramid as a list of lines, with spaces in front: 3 gives \`['  *', ' ***', '*****']\`.

- \`pyramid(3)\` → \`["  *", " ***", "*****"]\`
- \`pyramid(1)\` → \`["*"]\``, hi: `Function \`pyramid\` likho. Pyramid lines ki list, aage spaces: 3 par \`['  *', ' ***', '*****']\`.

- \`pyramid(3)\` → \`["  *", " ***", "*****"]\`
- \`pyramid(1)\` → \`["*"]\`` }, starter: `function pyramid(n) {
  
}`, solution: `function pyramid(n) {
  const lines = [];
  for (let row = 1; row <= n; row++) {
    let line = '';
    for (let i = 0; i < n - row; i++) line += ' ';
    for (let i = 0; i < 2 * row - 1; i++) line += '*';
    lines.push(line);
  }
  return lines;
}`, test: 'return jsx({"f":"pyramid","args":["3","1","2"]},["[\\"  *\\", \\" ***\\", \\"*****\\"]","[\\"*\\"]","[\\" *\\", \\"***\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`timesTable\`. A table as a list of lists: \`timesTable(2, 3)\` gives \`[[1, 2, 3], [2, 4, 6]]\`.

- \`timesTable(2, 3)\` → \`[[1, 2, 3], [2, 4, 6]]\`
- \`timesTable(1, 1)\` → \`[[1]]\``, hi: `Function \`timesTable\` likho. Table lists ki list: \`timesTable(2, 3)\` se \`[[1, 2, 3], [2, 4, 6]]\`.

- \`timesTable(2, 3)\` → \`[[1, 2, 3], [2, 4, 6]]\`
- \`timesTable(1, 1)\` → \`[[1]]\`` }, starter: `function timesTable(rows, cols) {
  
}`, solution: `function timesTable(rows, cols) {
  const table = [];
  for (let r = 1; r <= rows; r++) {
    const line = [];
    for (let c = 1; c <= cols; c++) {
      line.push(r * c);
    }
    table.push(line);
  }
  return table;
}`, test: 'return jsx({"f":"timesTable","args":["2, 3","1, 1","3, 2"]},["[[1, 2, 3], [2, 4, 6]]","[[1]]","[[1, 2], [2, 4], [3, 6]]"]);' } },
    { exercise: { task: { en: `Write the function \`sumGrid\`. It adds all numbers of a grid (a list of lists).

- \`sumGrid([[1, 2], [3, 4]])\` → \`10\`
- \`sumGrid([[5]])\` → \`5\``, hi: `Function \`sumGrid\` likho. Grid (lists ki list) ke saare numbers jode.

- \`sumGrid([[1, 2], [3, 4]])\` → \`10\`
- \`sumGrid([[5]])\` → \`5\`` }, starter: `function sumGrid(grid) {
  
}`, solution: `function sumGrid(grid) {
  let sum = 0;
  for (const row of grid) {
    for (const n of row) {
      sum += n;
    }
  }
  return sum;
}`, test: 'return jsx({"f":"sumGrid","args":["[[1, 2], [3, 4]]","[[5]]","[]"]},["10","5","0"]);' } },
    { exercise: { task: { en: `Write the function \`chessBoard\`. A board of \`n\` × \`n\` fields as lines: fields change between \`'.'\` and \`'#'\`, the first one is \`'.'\`.

- \`chessBoard(3)\` → \`[".#.", "#.#", ".#."]\`
- \`chessBoard(1)\` → \`["."]\``, hi: `Function \`chessBoard\` likho. \`n\` × \`n\` board lines mein: \`'.'\` aur \`'#'\` baari-baari, pehla \`'.'\`.

- \`chessBoard(3)\` → \`[".#.", "#.#", ".#."]\`
- \`chessBoard(1)\` → \`["."]\`` }, starter: `function chessBoard(n) {
  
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
    { exercise: { task: { en: `Write the function \`countPairs\`. How many pairs of positions in the list have equal values? \`[1, 1, 1]\` has 3 pairs.

- \`countPairs([1, 1, 1])\` → \`3\`
- \`countPairs([1, 2, 3])\` → \`0\``, hi: `Function \`countPairs\` likho. List mein kitne position pairs ki values barabar? \`[1, 1, 1]\` mein 3 pairs.

- \`countPairs([1, 1, 1])\` → \`3\`
- \`countPairs([1, 2, 3])\` → \`0\`` }, starter: `function countPairs(list) {
  
}`, solution: `function countPairs(list) {
  let count = 0;
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] === list[j]) count++;
    }
  }
  return count;
}`, test: 'return jsx({"f":"countPairs","args":["[1, 1, 1]","[1, 2, 3]","[4, 4, 5, 5]"]},["3","0","2"]);' } },
    { exercise: { task: { en: `Write the function \`primesUpTo\`. It gives all prime numbers up to \`n\` as a list.

- \`primesUpTo(10)\` → \`[2, 3, 5, 7]\`
- \`primesUpTo(2)\` → \`[2]\``, hi: `Function \`primesUpTo\` likho. \`n\` tak ke saare prime numbers list mein.

- \`primesUpTo(10)\` → \`[2, 3, 5, 7]\`
- \`primesUpTo(2)\` → \`[2]\`` }, starter: `function primesUpTo(n) {
  
}`, solution: `function primesUpTo(n) {
  const primes = [];
  for (let i = 2; i <= n; i++) {
    let prime = true;
    for (let j = 2; j * j <= i; j++) {
      if (i % j === 0) {
        prime = false;
        break;
      }
    }
    if (prime) primes.push(i);
  }
  return primes;
}`, test: 'return jsx({"f":"primesUpTo","args":["10","2","1","30"]},["[2, 3, 5, 7]","[2]","[]","[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]"]);' } },
    { exercise: { task: { en: `Write the function \`diagonalSum\`. It adds the numbers on the diagonal of a square grid (from top left to bottom right). One loop is enough.

- \`diagonalSum([[1, 2], [3, 4]])\` → \`5\`
- \`diagonalSum([[5, 0, 0], [0, 5, 0], [0, 0, 5]])\` → \`15\``, hi: `Function \`diagonalSum\` likho. Square grid ki diagonal ke numbers jode (upar left se neeche right). Ek loop kaafi.

- \`diagonalSum([[1, 2], [3, 4]])\` → \`5\`
- \`diagonalSum([[5, 0, 0], [0, 5, 0], [0, 0, 5]])\` → \`15\`` }, starter: `function diagonalSum(grid) {
  
}`, solution: `function diagonalSum(grid) {
  let sum = 0;
  for (let i = 0; i < grid.length; i++) {
    sum += grid[i][i];
  }
  return sum;
}`, test: 'return jsx({"f":"diagonalSum","args":["[[1, 2], [3, 4]]","[[5, 0, 0], [0, 5, 0], [0, 0, 5]]"]},["5","15"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`numberTriangle\`: gives \`['1', '12', '123']\` for 3.

- \`numberTriangle(3)\` → \`["1", "12", "123"]\`
- \`numberTriangle(1)\` → \`["1"]\``, hi: `**Galti dhoondho.** \`numberTriangle\`: 3 ke liye \`['1', '12', '123']\` de.

- \`numberTriangle(3)\` → \`["1", "12", "123"]\`
- \`numberTriangle(1)\` → \`["1"]\`` }, starter: `function numberTriangle(n) {
  const lines = [];
  for (let r = 1; r <= n; r++) {
    let line = '';
    for (let c = 1; c <= n; c++) {
      line += r;
    }
    lines.push(line);
  }
  return lines;
}`, solution: `function numberTriangle(n) {
  const lines = [];
  for (let r = 1; r <= n; r++) {
    let line = '';
    for (let c = 1; c <= r; c++) {
      line += c;
    }
    lines.push(line);
  }
  return lines;
}`, test: 'return jsx({"f":"numberTriangle","args":["3","1","5"]},["[\\"1\\", \\"12\\", \\"123\\"]","[\\"1\\"]","[\\"1\\", \\"12\\", \\"123\\", \\"1234\\", \\"12345\\"]"]);' } },
    { quiz: [{ q: { en: 'An outer loop with 10 rounds and an inner one with 20: how often does the inner block run?', hi: 'Bahar ka loop 10 rounds, andar ka 20: andar ka block kitni baar?' }, options: ['30', '200', '20'], answer: 1, why: { en: '10 × 20. This is why nested loops over long lists become slow.', hi: '10 × 20. Isiliye lambi lists par nested loops slow hote hain.' } }] },
  ],
};
