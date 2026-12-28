export default {
  id: 'js-pr-games',
  title: { en: 'Dice, cards, games', hi: 'Dice, cards, games' },
  blocks: [
    { exercise: { task: { en: `Write the function \`diceName\`. Two equal dice: \`'double 3'\`, sum 7: \`'lucky seven'\`, otherwise the sum as text.

- \`diceName(3, 3)\` → \`"double 3"\`
- \`diceName(2, 5)\` → \`"lucky seven"\``, hi: `Function \`diceName\` likho. Do same dice: \`'double 3'\`, jod 7: \`'lucky seven'\`, warna jod text mein.

- \`diceName(3, 3)\` → \`"double 3"\`
- \`diceName(2, 5)\` → \`"lucky seven"\`` }, starter: `function diceName(a, b) {
  
}`, solution: `function diceName(a, b) {
  return a === b
    ? \`double \${a}\`
    : a + b === 7
      ? 'lucky seven'
      : String(a + b);
}`, test: 'return jsx({"f":"diceName","args":["3, 3","2, 5","6, 1","1, 2"]},["\\"double 3\\"","\\"lucky seven\\"","\\"lucky seven\\"","\\"3\\""]);' } },
    { exercise: { task: { en: `Write the function \`diceWays\`. In how many ways do \`n\` dice give the sum \`s\`?

- \`diceWays(2, 7)\` → \`6\`
- \`diceWays(1, 9)\` → \`0\``, hi: `Function \`diceWays\` likho. \`n\` dice se jod \`s\` kitne tareekon se?

- \`diceWays(2, 7)\` → \`6\`
- \`diceWays(1, 9)\` → \`0\`` }, starter: `function diceWays(n, s) {
  
}`, solution: `function diceWays(n, s) {
  return n === 0
    ? s === 0
      ? 1
      : 0
    : [1, 2, 3, 4, 5, 6].reduce(
        (w, d) => w + (d <= s ? diceWays(n - 1, s - d) : 0),
        0,
      );
}`, test: 'return jsx({"f":"diceWays","args":["2, 7","1, 9","3, 10"]},["6","0","27"]);' } },
    { exercise: { task: { en: `Write the function \`rps\`. Rock, paper, scissors: \`'first'\`, \`'second'\` or \`'draw'\`.

- \`rps('rock', 'scissors')\` → \`"first"\`
- \`rps('rock', 'paper')\` → \`"second"\``, hi: `Function \`rps\` likho. Rock, paper, scissors: \`'first'\`, \`'second'\` ya \`'draw'\`.

- \`rps('rock', 'scissors')\` → \`"first"\`
- \`rps('rock', 'paper')\` → \`"second"\`` }, starter: `function rps(a, b) {
  
}`, solution: `function rps(a, b) {
  return a === b
    ? 'draw'
    : { rock: 'scissors', paper: 'rock', scissors: 'paper' }[a] === b
      ? 'first'
      : 'second';
}`, test: `return jsx({"f":"rps","args":["'rock', 'scissors'","'rock', 'paper'","'paper', 'paper'"]},["\\"first\\"","\\"second\\"","\\"draw\\""]);` } },
    { exercise: { task: { en: `Write the function \`deck\`. A new deck: \`'A♠'\`, \`'2♠'\` … \`'K♠'\`, then ♥, ♦, ♣. Give the first \`n\` cards.

- \`deck(3)\` → \`["A♠", "2♠", "3♠"]\`
- \`deck(15)\` → \`["A♠", "2♠", "3♠", "4♠", "5♠", "6♠", "7♠", "8♠", "9♠", "10♠", "J♠", "Q♠", "K♠", "A♥", "2♥"]\``, hi: `Function \`deck\` likho. Naya deck: \`'A♠'\`, \`'2♠'\` … \`'K♠'\`, phir ♥, ♦, ♣. Pehle \`n\` cards.

- \`deck(3)\` → \`["A♠", "2♠", "3♠"]\`
- \`deck(15)\` → \`["A♠", "2♠", "3♠", "4♠", "5♠", "6♠", "7♠", "8♠", "9♠", "10♠", "J♠", "Q♠", "K♠", "A♥", "2♥"]\`` }, starter: `function deck(n) {
  
}`, solution: `function deck(n) {
  return ['♠', '♥', '♦', '♣']
    .flatMap((s) =>
      [
        'A',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        '10',
        'J',
        'Q',
        'K',
      ].map((r) => r + s),
    )
    .slice(0, n);
}`, test: 'return jsx({"f":"deck","args":["3","15"]},["[\\"A♠\\", \\"2♠\\", \\"3♠\\"]","[\\"A♠\\", \\"2♠\\", \\"3♠\\", \\"4♠\\", \\"5♠\\", \\"6♠\\", \\"7♠\\", \\"8♠\\", \\"9♠\\", \\"10♠\\", \\"J♠\\", \\"Q♠\\", \\"K♠\\", \\"A♥\\", \\"2♥\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`blackjack\`. Value of a hand: J, Q, K count 10, an ace 11 or 1, whatever is better (not over 21).

- \`blackjack(['A', 'K'])\` → \`21\`
- \`blackjack(['A', '9', '5'])\` → \`15\``, hi: `Function \`blackjack\` likho. Hand ki value: J, Q, K 10, ace 11 ya 1, jo behtar (21 se upar nahi).

- \`blackjack(['A', 'K'])\` → \`21\`
- \`blackjack(['A', '9', '5'])\` → \`15\`` }, starter: `function blackjack(cards) {
  
}`, solution: `function blackjack(cards) {
  let s = cards.reduce(
    (a, c) => a + (c === 'A' ? 11 : 'JQK'.includes(c) ? 10 : Number(c)),
    0,
  );
  let aces = cards.filter((c) => c === 'A').length;
  while (s > 21 && aces--) s -= 10;
  return s;
}`, test: `return jsx({"f":"blackjack","args":["['A', 'K']","['A', '9', '5']","['A', 'A', '9']"]},["21","15","21"]);` } },
    { exercise: { task: { en: `Write the function \`pokerPairs\`. How many pairs, and is there a three or four of a kind? \`{ pairs, best }\` with the biggest number of equal ranks.

- \`pokerPairs(['K', 'K', '3', '3', '9'])\` → \`{ pairs: 2, best: 2 }\`
- \`pokerPairs(['A', 'A', 'A', 'A', '2'])\` → \`{ pairs: 0, best: 4 }\``, hi: `Function \`pokerPairs\` likho. Kitne pairs, aur sabse zyada same rank? \`{ pairs, best }\`.

- \`pokerPairs(['K', 'K', '3', '3', '9'])\` → \`{ pairs: 2, best: 2 }\`
- \`pokerPairs(['A', 'A', 'A', 'A', '2'])\` → \`{ pairs: 0, best: 4 }\`` }, starter: `function pokerPairs(ranks) {
  
}`, solution: `function pokerPairs(ranks) {
  const n = Object.values(
    ranks.reduce((o, r) => ({ ...o, [r]: (o[r] ?? 0) + 1 }), {}),
  );
  return { pairs: n.filter((x) => x === 2).length, best: Math.max(...n) };
}`, test: `return jsx({"f":"pokerPairs","args":["['K', 'K', '3', '3', '9']","['A', 'A', 'A', 'A', '2']","['1', '2', '3']"]},[["{ pairs: 2, best: 2 }","{ best: 2, pairs: 2 }"],["{ pairs: 0, best: 4 }","{ best: 4, pairs: 0 }"],["{ pairs: 0, best: 1 }","{ best: 1, pairs: 0 }"]]);` } },
    { exercise: { task: { en: `Write the function \`isStraight\`. Do five ranks (2 to 14) form a row (any order)?

- \`isStraight([5, 3, 4, 7, 6])\` → \`true\`
- \`isStraight([2, 2, 3, 4, 5])\` → \`false\``, hi: `Function \`isStraight\` likho. Kya paanch ranks (2 se 14) ek qatar (kisi bhi order)?

- \`isStraight([5, 3, 4, 7, 6])\` → \`true\`
- \`isStraight([2, 2, 3, 4, 5])\` → \`false\`` }, starter: `function isStraight(r) {
  
}`, solution: `function isStraight(r) {
  const s = r.toSorted((a, b) => a - b);
  return s.every((x, i) => i === 0 || x === s[i - 1] + 1);
}`, test: 'return jsx({"f":"isStraight","args":["[5, 3, 4, 7, 6]","[2, 2, 3, 4, 5]","[10, 11, 12, 13, 14]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`bowling\`. Points of a bowling game (rolls without marks): strike 10 + the next two, spare 10 + the next one, ten frames.

- \`bowling(Array(12).fill(10))\` → \`300\`
- \`bowling(Array(20).fill(3))\` → \`60\``, hi: `Function \`bowling\` likho. Bowling ke points (rolls): strike 10 + agle do, spare 10 + agla ek, das frames.

- \`bowling(Array(12).fill(10))\` → \`300\`
- \`bowling(Array(20).fill(3))\` → \`60\`` }, starter: `function bowling(r) {
  
}`, solution: `function bowling(r) {
  let s = 0;
  let i = 0;
  for (let f = 0; f < 10; f++) {
    if (r[i] === 10) {
      s += 10 + r[i + 1] + r[i + 2];
      i++;
    } else {
      const two = r[i] + r[i + 1];
      s += two === 10 ? 10 + r[i + 2] : two;
      i += 2;
    }
  }
  return s;
}`, test: 'return jsx({"f":"bowling","args":["Array(12).fill(10)","Array(20).fill(3)","[5, 5, 3, ...Array(17).fill(0)]"]},["300","60","16"]);' } },
    { exercise: { task: { en: `Write the function \`tennisScore\`. Points of a game as spoken: \`'30-15'\`, both 40: \`'Deuce'\`, one more: \`'Advantage A'\`, two more (from 4 points): \`'Game A'\`.

- \`tennisScore(2, 1)\` → \`"30-15"\`
- \`tennisScore(3, 3)\` → \`"Deuce"\``, hi: `Function \`tennisScore\` likho. Game ke points bolne mein: \`'30-15'\`, dono 40: \`'Deuce'\`, ek zyada: \`'Advantage A'\`, do zyada (4 points se): \`'Game A'\`.

- \`tennisScore(2, 1)\` → \`"30-15"\`
- \`tennisScore(3, 3)\` → \`"Deuce"\`` }, starter: `function tennisScore(a, b) {
  
}`, solution: `function tennisScore(a, b) {
  const n = [0, 15, 30, 40];
  if ((a >= 4 || b >= 4) && Math.abs(a - b) >= 2)
    return a > b ? 'Game A' : 'Game B';
  if (a >= 3 && b >= 3)
    return a === b ? 'Deuce' : a > b ? 'Advantage A' : 'Advantage B';
  return \`\${n[a]}-\${n[b]}\`;
}`, test: 'return jsx({"f":"tennisScore","args":["2, 1","3, 3","5, 4","4, 1","6, 8"]},["\\"30-15\\"","\\"Deuce\\"","\\"Advantage A\\"","\\"Game A\\"","\\"Game B\\""]);' } },
    { exercise: { task: { en: `Write the function \`snakesLadders\`. A board with jumps \`{ from: to }\`: follow the dice from 0 to 100; whoever would go beyond 100 stays. Position at the end.

- \`snakesLadders([4, 6, 3], { 4: 14, 20: 5 })\` → \`8\`
- \`snakesLadders([6], { 6: 60 })\` → \`60\``, hi: `Function \`snakesLadders\` likho. Jumps \`{ from: to }\` wala board: 0 se 100 tak dice; 100 se aage jaaye toh wahin. Ant ki position.

- \`snakesLadders([4, 6, 3], { 4: 14, 20: 5 })\` → \`8\`
- \`snakesLadders([6], { 6: 60 })\` → \`60\`` }, starter: `function snakesLadders(dice, jumps) {
  
}`, solution: `function snakesLadders(dice, jumps) {
  return dice.reduce((p, d) => {
    const n = p + d > 100 ? p : p + d;
    return jumps[n] ?? n;
  }, 0);
}`, test: 'return jsx({"f":"snakesLadders","args":["[4, 6, 3], { 4: 14, 20: 5 }","[6], { 6: 60 }","[5, 6], {}"]},["8","60","11"]);' } },
    { exercise: { task: { en: `Write the function \`ludoSteps\`. A token needs a 6 to come out (it is then at 0), afterwards it runs. Position after these dice, −1 = still inside.

- \`ludoSteps([3, 6, 4, 2])\` → \`6\`
- \`ludoSteps([1, 2])\` → \`-1\``, hi: `Function \`ludoSteps\` likho. Token nikalne ko 6 chahiye (phir 0 par), uske baad chalta hai. In dice ke baad position, −1 = abhi andar.

- \`ludoSteps([3, 6, 4, 2])\` → \`6\`
- \`ludoSteps([1, 2])\` → \`-1\`` }, starter: `function ludoSteps(dice) {
  
}`, solution: `function ludoSteps(dice) {
  return dice.reduce((p, d) => (p < 0 ? (d === 6 ? 0 : -1) : p + d), -1);
}`, test: 'return jsx({"f":"ludoSteps","args":["[3, 6, 4, 2]","[1, 2]","[6]"]},["6","-1","0"]);' } },
    { exercise: { task: { en: `Write the function \`nimMove\`. Nim with one heap: take 1 to 3, whoever takes the last one wins. The winning move, or 1 if there is none.

- \`nimMove(5)\` → \`1\`
- \`nimMove(8)\` → \`1\``, hi: `Function \`nimMove\` likho. Nim ek dher: 1 se 3 lo, aakhri lene wala jeeta. Jeetne wali move, na ho toh 1.

- \`nimMove(5)\` → \`1\`
- \`nimMove(8)\` → \`1\`` }, starter: `function nimMove(n) {
  
}`, solution: `function nimMove(n) {
  return n % 4 || 1;
}`, test: 'return jsx({"f":"nimMove","args":["5","8","3"]},["1","1","3"]);' } },
    { exercise: { task: { en: `Write the function \`nimWins\`. Nim with several heaps: does the player who begins win (XOR of all heaps is not 0)?

- \`nimWins([3, 4, 5])\` → \`true\`
- \`nimWins([1, 1])\` → \`false\``, hi: `Function \`nimWins\` likho. Kai dheron wala Nim: shuru karne wala jeetega (sab dheron ka XOR 0 nahi)?

- \`nimWins([3, 4, 5])\` → \`true\`
- \`nimWins([1, 1])\` → \`false\`` }, starter: `function nimWins(heaps) {
  
}`, solution: `function nimWins(heaps) {
  return heaps.reduce((a, b) => a ^ b, 0) !== 0;
}`, test: 'return jsx({"f":"nimWins","args":["[3, 4, 5]","[1, 1]","[7]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`bullsCows\`. Secret and guess with different digits: \`[right place, only right digit]\`.

- \`bullsCows('1807', '7810')\` → \`[1, 3]\`
- \`bullsCows('1234', '1234')\` → \`[4, 0]\``, hi: `Function \`bullsCows\` likho. Secret aur guess, alag digits: \`[sahi jagah, sirf sahi digit]\`.

- \`bullsCows('1807', '7810')\` → \`[1, 3]\`
- \`bullsCows('1234', '1234')\` → \`[4, 0]\`` }, starter: `function bullsCows(secret, guess) {
  
}`, solution: `function bullsCows(secret, guess) {
  const bulls = [...guess].filter((c, i) => c === secret[i]).length;
  return [
    bulls,
    [...guess].filter((c) => secret.includes(c)).length - bulls,
  ];
}`, test: `return jsx({"f":"bullsCows","args":["'1807', '7810'","'1234', '1234'","'12', '34'"]},["[1, 3]","[4, 0]","[0, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`queenAttacks\`. Does a queen on \`'d4'\` attack the other field?

- \`queenAttacks('d4', 'g7')\` → \`true\`
- \`queenAttacks('d4', 'e6')\` → \`false\``, hi: `Function \`queenAttacks\` likho. Kya \`'d4'\` ki queen doosre field par hamla karti hai?

- \`queenAttacks('d4', 'g7')\` → \`true\`
- \`queenAttacks('d4', 'e6')\` → \`false\`` }, starter: `function queenAttacks(a, b) {
  
}`, solution: `function queenAttacks(a, b) {
  const x = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
  const y = Math.abs(a[1] - b[1]);
  return x === 0 || y === 0 || x === y;
}`, test: `return jsx({"f":"queenAttacks","args":["'d4', 'g7'","'d4', 'e6'","'a1', 'a8'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`knightTargets\`. All fields that a knight reaches from here, sorted.

- \`knightTargets('a1')\` → \`["b3", "c2"]\`
- \`knightTargets('d4')\` → \`["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"]\``, hi: `Function \`knightTargets\` likho. Knight yahan se jin fields tak, sorted.

- \`knightTargets('a1')\` → \`["b3", "c2"]\`
- \`knightTargets('d4')\` → \`["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"]\`` }, starter: `function knightTargets(f) {
  
}`, solution: `function knightTargets(f) {
  const x = f.charCodeAt(0) - 97;
  const y = f[1] - 1;
  return [
    [1, 2],
    [2, 1],
    [-1, 2],
    [-2, 1],
    [1, -2],
    [2, -1],
    [-1, -2],
    [-2, -1],
  ]
    .map(([a, b]) => [x + a, y + b])
    .filter((p) => p.every((v) => v >= 0 && v < 8))
    .map(([a, b]) => String.fromCharCode(97 + a) + (b + 1))
    .sort();
}`, test: `return jsx({"f":"knightTargets","args":["'a1'","'d4'"]},["[\\"b3\\", \\"c2\\"]","[\\"b3\\", \\"b5\\", \\"c2\\", \\"c6\\", \\"e2\\", \\"e6\\", \\"f3\\", \\"f5\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`fenRow\`. A row in chess notation: \`'r2k3p'\` → \`'r..k...p'\` (digits are empty fields).

- \`fenRow('r2k3p')\` → \`"r..k...p"\`
- \`fenRow('8')\` → \`"........"\``, hi: `Function \`fenRow\` likho. Chess notation ki row: \`'r2k3p'\` → \`'r..k...p'\` (digits khaali fields).

- \`fenRow('r2k3p')\` → \`"r..k...p"\`
- \`fenRow('8')\` → \`"........"\`` }, starter: `function fenRow(row) {
  
}`, solution: `function fenRow(row) {
  return row.replace(/\\d/g, (d) => '.'.repeat(d));
}`, test: `return jsx({"f":"fenRow","args":["'r2k3p'","'8'","'pppppppp'"]},["\\"r..k...p\\"","\\"........\\"","\\"pppppppp\\""]);` } },
    { exercise: { task: { en: `Write the function \`minesLeft\`. Minesweeper: how many mines are still hidden near a number? \`(number, flags, hiddenFields)\`: \`'open the rest'\` if all are flagged, \`'all are mines'\` if the hidden ones equal the rest, otherwise \`'unsure'\`.

- \`minesLeft(2, 2, 3)\` → \`"open the rest"\`
- \`minesLeft(3, 1, 2)\` → \`"all are mines"\``, hi: `Function \`minesLeft\` likho. Minesweeper: \`(number, flags, hiddenFields)\`: sab flag ho gaye toh \`'open the rest'\`, chhupe = bache toh \`'all are mines'\`, warna \`'unsure'\`.

- \`minesLeft(2, 2, 3)\` → \`"open the rest"\`
- \`minesLeft(3, 1, 2)\` → \`"all are mines"\`` }, starter: `function minesLeft(n, flags, hidden) {
  
}`, solution: `function minesLeft(n, flags, hidden) {
  return n === flags
    ? 'open the rest'
    : n - flags === hidden
      ? 'all are mines'
      : 'unsure';
}`, test: 'return jsx({"f":"minesLeft","args":["2, 2, 3","3, 1, 2","2, 0, 5"]},["\\"open the rest\\"","\\"all are mines\\"","\\"unsure\\""]);' } },
    { exercise: { task: { en: `Write the function \`memoryTurns\`. Memory: turns are pairs of cards \`['A', 'B']\`. How many pairs were found, how many turns failed?

- \`memoryTurns([['A', 'B'], ['A', 'A'], ['B', 'B']])\` → \`{ found: 2, failed: 1 }\`
- \`memoryTurns([])\` → \`{ found: 0, failed: 0 }\``, hi: `Function \`memoryTurns\` likho. Memory: turns cards ke pairs \`['A', 'B']\`. Kitne pairs mile, kitne turns fail?

- \`memoryTurns([['A', 'B'], ['A', 'A'], ['B', 'B']])\` → \`{ found: 2, failed: 1 }\`
- \`memoryTurns([])\` → \`{ found: 0, failed: 0 }\`` }, starter: `function memoryTurns(turns) {
  
}`, solution: `function memoryTurns(turns) {
  const hit = turns.filter(([a, b]) => a === b).length;
  return { found: hit, failed: turns.length - hit };
}`, test: `return jsx({"f":"memoryTurns","args":["[['A', 'B'], ['A', 'A'], ['B', 'B']]","[]"]},[["{ found: 2, failed: 1 }","{ failed: 1, found: 2 }"],["{ found: 0, failed: 0 }","{ failed: 0, found: 0 }"]]);` } },
    { exercise: { task: { en: `Write the function \`eloUpdate\`. New rating after a game: expected value \`1 / (1 + 10 ** ((b - a) / 400))\`, change \`32 * (result - expected)\`, rounded.

- \`eloUpdate(1500, 1500, 1)\` → \`1516\`
- \`eloUpdate(1600, 1400, 0)\` → \`1576\``, hi: `Function \`eloUpdate\` likho. Game ke baad naya rating: expected \`1 / (1 + 10 ** ((b - a) / 400))\`, badlaav \`32 * (result - expected)\`, rounded.

- \`eloUpdate(1500, 1500, 1)\` → \`1516\`
- \`eloUpdate(1600, 1400, 0)\` → \`1576\`` }, starter: `function eloUpdate(a, b, result) {
  
}`, solution: `function eloUpdate(a, b, result) {
  return Math.round(a + 32 * (result - 1 / (1 + 10 ** ((b - a) / 400))));
}`, test: 'return jsx({"f":"eloUpdate","args":["1500, 1500, 1","1600, 1400, 0","1200, 1800, 0.5"]},["1516","1576","1215"]);' } },
    { exercise: { task: { en: `Write the function \`levelFromXp\`. Level 1 needs 100 points, each next one 50 more than the last. Which level with these points (0 at the start)?

- \`levelFromXp(99)\` → \`0\`
- \`levelFromXp(100)\` → \`1\``, hi: `Function \`levelFromXp\` likho. Level 1 ke liye 100 points, har agla pichhle se 50 zyada. In points par kaunsa level (shuru 0)?

- \`levelFromXp(99)\` → \`0\`
- \`levelFromXp(100)\` → \`1\`` }, starter: `function levelFromXp(xp) {
  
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
    { exercise: { task: { en: `Write the function \`snakeStep\`. One step of Snake: body as list of \`[x, y]\` (head first), direction \`[dx, dy]\`, \`eats\` true: it grows.

- \`snakeStep([[2, 0], [1, 0], [0, 0]], [0, 1], false)\` → \`[[2, 1], [2, 0], [1, 0]]\`
- \`snakeStep([[0, 0]], [1, 0], true)\` → \`[[1, 0], [0, 0]]\``, hi: `Function \`snakeStep\` likho. Snake ka ek step: body \`[x, y]\` ki list (head pehle), direction \`[dx, dy]\`, \`eats\` true: badhta hai.

- \`snakeStep([[2, 0], [1, 0], [0, 0]], [0, 1], false)\` → \`[[2, 1], [2, 0], [1, 0]]\`
- \`snakeStep([[0, 0]], [1, 0], true)\` → \`[[1, 0], [0, 0]]\`` }, starter: `function snakeStep(body, [dx, dy], eats) {
  
}`, solution: `function snakeStep(body, [dx, dy], eats) {
  const next = [[body[0][0] + dx, body[0][1] + dy], ...body];
  if (!eats) next.pop();
  return next;
}`, test: 'return jsx({"f":"snakeStep","args":["[[2, 0], [1, 0], [0, 0]], [0, 1], false","[[0, 0]], [1, 0], true"]},["[[2, 1], [2, 0], [1, 0]]","[[1, 0], [0, 0]]"]);' } },
    { exercise: { task: { en: `Write the function \`snakeDead\`. Is the head outside of the \`w\` × \`h\` field or on the own body?

- \`snakeDead([[5, 0], [4, 0]], 5, 5)\` → \`true\`
- \`snakeDead([[1, 1], [1, 2], [2, 2], [2, 1], [1, 1]], 5, 5)\` → \`true\``, hi: `Function \`snakeDead\` likho. Kya head \`w\` × \`h\` field ke bahar ya apne body par?

- \`snakeDead([[5, 0], [4, 0]], 5, 5)\` → \`true\`
- \`snakeDead([[1, 1], [1, 2], [2, 2], [2, 1], [1, 1]], 5, 5)\` → \`true\`` }, starter: `function snakeDead([[x, y], ...tail], w, h) {
  
}`, solution: `function snakeDead([[x, y], ...tail], w, h) {
  return (
    x < 0 ||
    y < 0 ||
    x >= w ||
    y >= h ||
    tail.some(([a, b]) => a === x && b === y)
  );
}`, test: 'return jsx({"f":"snakeDead","args":["[[5, 0], [4, 0]], 5, 5","[[1, 1], [1, 2], [2, 2], [2, 1], [1, 1]], 5, 5","[[1, 1], [0, 1]], 5, 5"]},["true","true","false"]);' } },
  ],
};
