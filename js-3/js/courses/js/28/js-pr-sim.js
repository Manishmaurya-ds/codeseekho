export default {
  id: 'js-pr-sim',
  title: { en: 'Simulations and puzzles', hi: 'Simulations aur puzzles' },
  blocks: [
    { exercise: { task: { en: `Write the function \`collatzMax\`. n → n/2 (even) or 3n + 1 (odd), until 1: the biggest number on the way.

- \`collatzMax(6)\` → \`16\`
- \`collatzMax(1)\` → \`1\``, hi: `Function \`collatzMax\` likho. n → n/2 (even) ya 3n + 1 (odd), 1 tak: raaste ka sabse bada number.

- \`collatzMax(6)\` → \`16\`
- \`collatzMax(1)\` → \`1\`` }, starter: `function collatzMax(n) {
  
}`, solution: `function collatzMax(n) {
  let max = n;
  while (n > 1) {
    n = n % 2 ? 3 * n + 1 : n / 2;
    max = Math.max(max, n);
  }
  return max;
}`, test: 'return jsx({"f":"collatzMax","args":["6","1","27"]},["16","1","9232"]);' } },
    { exercise: { task: { en: `Write the function \`rabbits\`. Pairs of rabbits: each pair has a new pair every month from its second month on. Pairs after \`n\` months (start 1).

- \`rabbits(1)\` → \`1\`
- \`rabbits(5)\` → \`5\``, hi: `Function \`rabbits\` likho. Khargosh pairs: har pair doosre mahine se har mahine naya pair. \`n\` mahine baad pairs (shuru 1).

- \`rabbits(1)\` → \`1\`
- \`rabbits(5)\` → \`5\`` }, starter: `function rabbits(n) {
  
}`, solution: `function rabbits(n) {
  let a = 0;
  let b = 1;
  for (let i = 1; i < n; i++) [a, b] = [b, a + b];
  return b;
}`, test: 'return jsx({"f":"rabbits","args":["1","5","12"]},["1","5","144"]);' } },
    { exercise: { task: { en: `Write the function \`battery\`. A phone: \`'use'\` −10 %, \`'charge'\` +25 % (max. 100), \`'off'\` 0. At 0 only \`'charge'\` works. Level after the list, starting with \`start\`.

- \`battery(20, ['use', 'use', 'use', 'charge'])\` → \`25\`
- \`battery(90, ['charge', 'use'])\` → \`90\``, hi: `Function \`battery\` likho. Phone: \`'use'\` −10 %, \`'charge'\` +25 % (max. 100), \`'off'\` 0. 0 par sirf \`'charge'\`. \`start\` se list ke baad level.

- \`battery(20, ['use', 'use', 'use', 'charge'])\` → \`25\`
- \`battery(90, ['charge', 'use'])\` → \`90\`` }, starter: `function battery(start, l) {
  
}`, solution: `function battery(start, l) {
  return l.reduce(
    (b, a) =>
      a === 'charge'
        ? Math.min(100, b + 25)
        : a === 'use' && b > 0
          ? Math.max(0, b - 10)
          : a === 'off'
            ? 0
            : b,
    start,
  );
}`, test: `return jsx({"f":"battery","args":["20, ['use', 'use', 'use', 'charge']","90, ['charge', 'use']","50, ['off']"]},["25","90","0"]);` } },
    { exercise: { task: { en: `Write the function \`vending\`. A machine with coins 5, 10, 20: insert until the price is reached; give the change with as few coins as possible, or \`null\` if it is not enough.

- \`vending(25, [20, 10])\` → \`[5]\`
- \`vending(35, [20, 20, 20])\` → \`[5]\``, hi: `Function \`vending\` likho. Machine, coins 5, 10, 20: price tak daalo; bacha hua kam se kam coins mein, ya kam ho toh \`null\`.

- \`vending(25, [20, 10])\` → \`[5]\`
- \`vending(35, [20, 20, 20])\` → \`[5]\`` }, starter: `function vending(price, coins) {
  
}`, solution: `function vending(price, coins) {
  let sum = 0;
  for (const c of coins) {
    sum += c;
    if (sum >= price) break;
  }
  if (sum < price) return null;
  let rest = sum - price;
  const out = [];
  for (const c of [20, 10, 5])
    while (rest >= c) {
      out.push(c);
      rest -= c;
    }
  return out;
}`, test: 'return jsx({"f":"vending","args":["25, [20, 10]","35, [20, 20, 20]","50, [10]"]},["[5]","[5]","null"]);' } },
    { exercise: { task: { en: `Write the function \`trafficSim\`. A light: 30 s green, 5 s yellow, 25 s red. What does it show at second \`t\`?

- \`trafficSim(0)\` → \`"green"\`
- \`trafficSim(32)\` → \`"yellow"\``, hi: `Function \`trafficSim\` likho. Light: 30 s green, 5 s yellow, 25 s red. Second \`t\` par kya?

- \`trafficSim(0)\` → \`"green"\`
- \`trafficSim(32)\` → \`"yellow"\`` }, starter: `function trafficSim(t) {
  
}`, solution: `function trafficSim(t) {
  const s = t % 60;
  return s < 30 ? 'green' : s < 35 ? 'yellow' : 'red';
}`, test: 'return jsx({"f":"trafficSim","args":["0","32","59","60"]},["\\"green\\"","\\"yellow\\"","\\"red\\"","\\"green\\""]);' } },
    { exercise: { task: { en: `Write the function \`lightSwitches\`. \`n\` lamps are off. In round k every k-th lamp is switched. Which are on after \`n\` rounds?

- \`lightSwitches(10)\` → \`[1, 4, 9]\`
- \`lightSwitches(1)\` → \`[1]\``, hi: `Function \`lightSwitches\` likho. \`n\` lamps band. Round k mein har k-va switch. \`n\` rounds baad kaunse on?

- \`lightSwitches(10)\` → \`[1, 4, 9]\`
- \`lightSwitches(1)\` → \`[1]\`` }, starter: `function lightSwitches(n) {
  
}`, solution: `function lightSwitches(n) {
  const on = Array(n + 1).fill(false);
  for (let k = 1; k <= n; k++)
    for (let i = k; i <= n; i += k) on[i] = !on[i];
  return on.flatMap((x, i) => (x ? [i] : []));
}`, test: 'return jsx({"f":"lightSwitches","args":["10","1","30"]},["[1, 4, 9]","[1]","[1, 4, 9, 16, 25]"]);' } },
    { exercise: { task: { en: `Write the function \`bouncing\`. A ball falls from \`h\` m and always jumps up to 60 %. How often does it touch the ground until it jumps less than 1 m?

- \`bouncing(10)\` → \`5\`
- \`bouncing(1)\` → \`1\``, hi: `Function \`bouncing\` likho. Ball \`h\` m se girti hai, hamesha 60 % tak uchhalti. 1 m se kam uchhalne tak kitni baar zameen?

- \`bouncing(10)\` → \`5\`
- \`bouncing(1)\` → \`1\`` }, starter: `function bouncing(h) {
  
}`, solution: `function bouncing(h) {
  let n = 0;
  do {
    n++;
    h *= 0.6;
  } while (h >= 1);
  return n;
}`, test: 'return jsx({"f":"bouncing","args":["10","1","100"]},["5","1","10"]);' } },
    { exercise: { task: { en: `Write the function \`population\`. A town of \`p\` people grows by 2.5 % (rounded down) per year and 50 move in. After how many years at least \`goal\`?

- \`population(1000, 1200)\` → \`3\`
- \`population(1500, 5000)\` → \`29\``, hi: `Function \`population\` likho. \`p\` log, har saal 2.5 % (neeche round) badhte hain aur 50 aate hain. Kitne saal mein kam se kam \`goal\`?

- \`population(1000, 1200)\` → \`3\`
- \`population(1500, 5000)\` → \`29\`` }, starter: `function population(p, goal) {
  
}`, solution: `function population(p, goal) {
  let y = 0;
  while (p < goal) {
    p += Math.floor(p * 0.025) + 50;
    y++;
  }
  return y;
}`, test: 'return jsx({"f":"population","args":["1000, 1200","1500, 5000"]},["3","29"]);' } },
    { exercise: { task: { en: `Write the function \`elevator\`. A lift at floor 0 takes calls in the order of the list, but on the way it also stops at later calls that lie in between. Order of the stops?

- \`elevator([5, 3, 8, 1])\` → \`[1, 3, 5, 8]\`
- \`elevator([4, 2])\` → \`[2, 4]\``, hi: `Function \`elevator\` likho. Lift floor 0 par, calls list ke order mein, par raaste mein baad ki calls ke floors par bhi rukti hai. Stops ka order?

- \`elevator([5, 3, 8, 1])\` → \`[1, 3, 5, 8]\`
- \`elevator([4, 2])\` → \`[2, 4]\`` }, starter: `function elevator(calls) {
  
}`, solution: `function elevator(calls) {
  let at = 0;
  const left = [...calls];
  const out = [];
  while (left.length) {
    const goal = left[0];
    const up = goal > at ? 1 : -1;
    const way = left
      .filter((f) => (f - at) * up > 0 && (goal - f) * up >= 0)
      .sort((a, b) => (a - b) * up);
    for (const f of way) {
      out.push(f);
      left.splice(left.indexOf(f), 1);
    }
    if (!way.length) left.shift();
    at = goal;
  }
  return out;
}`, test: 'return jsx({"f":"elevator","args":["[5, 3, 8, 1]","[4, 2]","[3, 6]"]},["[1, 3, 5, 8]","[2, 4]","[3, 6]"]);' } },
    { exercise: { task: { en: `Write the function \`robotClean\`. A robot in a room (\`'.'\` free, \`'#'\` wall) starts at top left looking right; if something is in front it turns right. How many fields has it cleaned after \`n\` moves (turning is no move)?

- \`robotClean(['...', '...', '...'], 8)\` → \`8\`
- \`robotClean(['..', '#.'], 1)\` → \`2\``, hi: `Function \`robotClean\` likho. Robot room (\`'.'\` khaali, \`'#'\` deewar) mein upar-baayein se daayein dekhta hai; saamne kuch ho toh daayein mudta hai. \`n\` moves baad kitne fields saaf (mudna move nahi)?

- \`robotClean(['...', '...', '...'], 8)\` → \`8\`
- \`robotClean(['..', '#.'], 1)\` → \`2\`` }, starter: `function robotClean(room, n) {
  
}`, solution: `function robotClean(room, n) {
  let y = 0;
  let x = 0;
  let [a, b] = [0, 1];
  const seen = new Set(['0,0']);
  for (let i = 0; i < n; i++) {
    for (let t = 0; t < 4 && room[y + a]?.[x + b] !== '.'; t++)
      [a, b] = [b, -a];
    if (room[y + a]?.[x + b] !== '.') break;
    y += a;
    x += b;
    seen.add(\`\${y},\${x}\`);
  }
  return seen.size;
}`, test: `return jsx({"f":"robotClean","args":["['...', '...', '...'], 8","['..', '#.'], 1"]},["8","2"]);` } },
    { exercise: { task: { en: `Write the function \`langton\`. Langton's ant on an endless white floor: on white turn right, on black left, change the colour, one step forward. Black fields after \`n\` steps?

- \`langton(1)\` → \`1\`
- \`langton(10)\` → \`6\``, hi: `Function \`langton\` likho. Langton ki cheenti endless safed floor par: safed par daayein, kaale par baayein, rang badlo, ek step. \`n\` steps baad kaale fields?

- \`langton(1)\` → \`1\`
- \`langton(10)\` → \`6\`` }, starter: `function langton(n) {
  
}`, solution: `function langton(n) {
  const black = new Set();
  let x = 0;
  let y = 0;
  let [a, b] = [0, -1];
  for (let i = 0; i < n; i++) {
    const k = \`\${x},\${y}\`;
    if (black.has(k)) {
      [a, b] = [b, -a];
      black.delete(k);
    } else {
      [a, b] = [-b, a];
      black.add(k);
    }
    x += a;
    y += b;
  }
  return black.size;
}`, test: 'return jsx({"f":"langton","args":["1","10","100"]},["1","6","20"]);' } },
    { exercise: { task: { en: `Write the function \`turtleRace\`. Two racers: speed \`a\` with a head start of \`start\` m, speed \`b\` (m/s). After how many whole seconds has the second one caught up? Never: −1.

- \`turtleRace(2, 5, 30)\` → \`10\`
- \`turtleRace(5, 5, 1)\` → \`-1\``, hi: `Function \`turtleRace\` likho. Do racers: speed \`a\` \`start\` m aage se, speed \`b\` (m/s). Kitne poore seconds mein doosra pakad lega? Kabhi nahi: −1.

- \`turtleRace(2, 5, 30)\` → \`10\`
- \`turtleRace(5, 5, 1)\` → \`-1\`` }, starter: `function turtleRace(a, b, start) {
  
}`, solution: `function turtleRace(a, b, start) {
  if (start <= 0) return 0;
  return b <= a ? -1 : Math.ceil(start / (b - a));
}`, test: 'return jsx({"f":"turtleRace","args":["2, 5, 30","5, 5, 1","1, 10, 0"]},["10","-1","0"]);' } },
    { exercise: { task: { en: `Write the function \`waterJugs\`. Two jugs of \`a\` and \`b\` litres: can exactly \`c\` litres be measured (gcd!)?

- \`waterJugs(3, 5, 4)\` → \`true\`
- \`waterJugs(2, 6, 5)\` → \`false\``, hi: `Function \`waterJugs\` likho. \`a\` aur \`b\` litre ke do jugs: theek \`c\` litre naap sakte hain (gcd!)?

- \`waterJugs(3, 5, 4)\` → \`true\`
- \`waterJugs(2, 6, 5)\` → \`false\`` }, starter: `function waterJugs(a, b, c) {
  
}`, solution: `function waterJugs(a, b, c) {
  let x = a;
  let y = b;
  while (y) [x, y] = [y, x % y];
  return c <= a + b && c % x === 0;
}`, test: 'return jsx({"f":"waterJugs","args":["3, 5, 4","2, 6, 5","1, 1, 3"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`bankQueue\`. Tickets A (needs 5 min) and B (2 min); one desk; at each change the longest waiting B goes first if there have been two As in a row. Order of the tickets?

- \`bankQueue(['A1', 'A2', 'A3', 'B1', 'A4', 'B2'])\` → \`["A1", "A2", "B1", "A3", "A4", "B2"]\`
- \`bankQueue(['B1', 'A1'])\` → \`["B1", "A1"]\``, hi: `Function \`bankQueue\` likho. Tickets A aur B; ek counter; lagataar do A ho gaye toh sabse purana B pehle. Tickets ka order?

- \`bankQueue(['A1', 'A2', 'A3', 'B1', 'A4', 'B2'])\` → \`["A1", "A2", "B1", "A3", "A4", "B2"]\`
- \`bankQueue(['B1', 'A1'])\` → \`["B1", "A1"]\`` }, starter: `function bankQueue(l) {
  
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
    { exercise: { task: { en: `Write the function \`sevenBoom\`. Count from 1 to \`n\`; numbers with a 7 or divisible by 7 are \`'boom'\`.

- \`sevenBoom(8)\` → \`"1 2 3 4 5 6 boom 8"\`
- \`sevenBoom(1)\` → \`"1"\``, hi: `Function \`sevenBoom\` likho. 1 se \`n\` tak gino; 7 wale ya 7 se divisible \`'boom'\`.

- \`sevenBoom(8)\` → \`"1 2 3 4 5 6 boom 8"\`
- \`sevenBoom(1)\` → \`"1"\`` }, starter: `function sevenBoom(n) {
  
}`, solution: `function sevenBoom(n) {
  return Array.from({ length: n }, (_, i) => i + 1)
    .map((x) => (x % 7 === 0 || String(x).includes('7') ? 'boom' : x))
    .join(' ');
}`, test: 'return jsx({"f":"sevenBoom","args":["8","1","17"]},["\\"1 2 3 4 5 6 boom 8\\"","\\"1\\"","\\"1 2 3 4 5 6 boom 8 9 10 11 12 13 boom 15 16 boom\\""]);' } },
    { exercise: { task: { en: `Write the function \`weighing\`. One of \`n\` coins is heavier. How many weighings on a balance are always enough?

- \`weighing(9)\` → \`2\`
- \`weighing(10)\` → \`3\``, hi: `Function \`weighing\` likho. \`n\` coins mein ek bhaari. Taraazu par kitni baar hamesha kaafi?

- \`weighing(9)\` → \`2\`
- \`weighing(10)\` → \`3\`` }, starter: `function weighing(n) {
  
}`, solution: `function weighing(n) {
  let k = 0;
  let p = 1;
  while (p < n) {
    p *= 3;
    k++;
  }
  return k;
}`, test: 'return jsx({"f":"weighing","args":["9","10","1"]},["2","3","0"]);' } },
    { exercise: { task: { en: `Write the function \`handshakes\`. \`n\` people, everybody shakes hands with everybody except with their partner (all are couples).

- \`handshakes(4)\` → \`4\`
- \`handshakes(2)\` → \`0\``, hi: `Function \`handshakes\` likho. \`n\` log, sab ek doosre se haath milate hain par apne partner se nahi (sab jode).

- \`handshakes(4)\` → \`4\`
- \`handshakes(2)\` → \`0\`` }, starter: `function handshakes(n) {
  
}`, solution: `function handshakes(n) {
  return (n * (n - 2)) / 2;
}`, test: 'return jsx({"f":"handshakes","args":["4","2","10"]},["4","0","40"]);' } },
    { exercise: { task: { en: `Write the function \`riverCrossing\`. A person crosses with a wolf, a goat and a cabbage. Is the state safe? \`(left, person)\`: what is on the left bank, where the person is (\`'left'\`/\`'right'\`). Wolf+goat or goat+cabbage may not be alone.

- \`riverCrossing(['wolf', 'goat'], 'right')\` → \`false\`
- \`riverCrossing(['wolf', 'cabbage'], 'right')\` → \`true\``, hi: `Function \`riverCrossing\` likho. Aadmi bhediya, bakri, gobhi ke saath nadi paar. Kya haalat safe? \`(left, person)\`: baayein kinare kya, aadmi kahan. Wolf+goat ya goat+cabbage akele nahi.

- \`riverCrossing(['wolf', 'goat'], 'right')\` → \`false\`
- \`riverCrossing(['wolf', 'cabbage'], 'right')\` → \`true\`` }, starter: `function riverCrossing(left, person) {
  
}`, solution: `function riverCrossing(left, person) {
  const all = ['wolf', 'goat', 'cabbage'];
  const alone =
    person === 'left' ? all.filter((x) => !left.includes(x)) : left;
  return !(
    alone.includes('goat') &&
    (alone.includes('wolf') || alone.includes('cabbage'))
  );
}`, test: `return jsx({"f":"riverCrossing","args":["['wolf', 'goat'], 'right'","['wolf', 'cabbage'], 'right'","['wolf', 'goat'], 'left'"]},["false","true","true"]);` } },
    { exercise: { task: { en: `Write the function \`pascalMod\`. Sierpinski: \`n\` rows of Pascal's triangle, odd numbers \`*\`, even ones a point.

- \`pascalMod(4)\` → \`"*\\n**\\n*.*\\n****"\`
- \`pascalMod(5)\` → \`"*\\n**\\n*.*\\n****\\n*...*"\``, hi: `Function \`pascalMod\` likho. Sierpinski: Pascal triangle ki \`n\` rows, odd \`*\`, even point.

- \`pascalMod(4)\` → \`"*\\n**\\n*.*\\n****"\`
- \`pascalMod(5)\` → \`"*\\n**\\n*.*\\n****\\n*...*"\`` }, starter: `function pascalMod(n) {
  
}`, solution: `function pascalMod(n) {
  let r = [1];
  const out = [];
  for (let i = 0; i < n; i++) {
    out.push(r.map((x) => (x % 2 ? '*' : '.')).join(''));
    r = [1, ...r.slice(1).map((x, k) => x + r[k]), 1];
  }
  return out.join('\\n');
}`, test: 'return jsx({"f":"pascalMod","args":["4","5"]},["\\"*\\\\n**\\\\n*.*\\\\n****\\"","\\"*\\\\n**\\\\n*.*\\\\n****\\\\n*...*\\""]);' } },
    { exercise: { task: { en: `Write the function \`sandpile\`. A field with 4 or more grains topples: it loses 4, each neighbour gets 1 (what falls off is gone). Continue until all are calm.

- \`sandpile([[4, 0], [0, 0]])\` → \`[[0, 1], [1, 0]]\`
- \`sandpile([[5, 3], [1, 2]])\` → \`[[2, 0], [2, 3]]\``, hi: `Function \`sandpile\` likho. 4 ya zyada daane wala field girta hai: 4 khota hai, har padosi 1 paata hai (bahar gira gaya). Sab shaant hone tak.

- \`sandpile([[4, 0], [0, 0]])\` → \`[[0, 1], [1, 0]]\`
- \`sandpile([[5, 3], [1, 2]])\` → \`[[2, 0], [2, 3]]\`` }, starter: `function sandpile(g) {
  
}`, solution: `function sandpile(g) {
  const a = g.map((r) => [...r]);
  for (;;) {
    let y = -1;
    let x = -1;
    a.forEach((r, i) =>
      r.forEach((v, j) => {
        if (v >= 4 && y < 0) {
          y = i;
          x = j;
        }
      }),
    );
    if (y < 0) return a;
    a[y][x] -= 4;
    for (const [p, q] of [
      [y - 1, x],
      [y + 1, x],
      [y, x - 1],
      [y, x + 1],
    ])
      if (a[p]?.[q] !== undefined) a[p][q]++;
  }
}`, test: 'return jsx({"f":"sandpile","args":["[[4, 0], [0, 0]]","[[5, 3], [1, 2]]","[[1]]"]},["[[0, 1], [1, 0]]","[[2, 0], [2, 3]]","[[1]]"]);' } },
  ],
};
