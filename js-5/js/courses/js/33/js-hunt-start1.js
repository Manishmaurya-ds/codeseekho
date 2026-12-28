export default {
  id: 'js-hunt-start1',
  title: { en: 'Bug hunt: wrong start value (1)', hi: 'Bug hunt: Galat shuruaati value (1)' },
  blocks: [
    { en: 'A sum begins with 0, a product with 1, the search for the smallest value with `Infinity`. A wrong start value often shows only for unusual data, for example if **all** numbers are negative.', hi: 'Jod 0 se, guna 1 se, sabse chhota dhoondhna `Infinity` se. Galat start aksar ajeeb data par hi dikhta hai, jaise **saare** numbers negative.' },
    { exercise: { task: { en: `**Bug report.** \`zeros\`: A list with \`n\` zeros.

\`zeros(3)\` gives \`[1, 1, 1]\`. It should give \`[0, 0, 0]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`zeros\`: \`n\` zeros ki list.

\`zeros(3)\` \`[1, 1, 1]\` deta hai. Hona chahiye \`[0, 0, 0]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function zeros(n) {
  return new Array(n).fill(1);
}`, solution: `function zeros(n) {
  return new Array(n).fill(0);
}`, test: 'return jsx({"f":"zeros","args":["3","0"]},["[0, 0, 0]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`nestedMax\`: The biggest number anywhere in nested lists.

\`nestedMax([1, [5, [9, 2]], 3])\` gives \`NaN\`. It should give \`9\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nestedMax\`: Nested lists mein kahin bhi sabse bada number.

\`nestedMax([1, [5, [9, 2]], 3])\` \`NaN\` deta hai. Hona chahiye \`9\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nestedMax(list) {
  return Math.max(...list.flat(0));
}`, solution: `function nestedMax(list) {
  return Math.max(...list.flat(Infinity));
}`, test: 'return jsx({"f":"nestedMax","args":["[1, [5, [9, 2]], 3]","[[-4]]"]},["9","-4"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fromPy29\`: \`list(itertools.accumulate(xs))\`

\`fromPy29([1, 2, 3])\` gives \`[0, 2, 5]\`. It should give \`[1, 3, 6]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy29\`: \`list(itertools.accumulate(xs))\`

\`fromPy29([1, 2, 3])\` \`[0, 2, 5]\` deta hai. Hona chahiye \`[1, 3, 6]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy29(xs) {
  let sum = -1;
  return xs.map((x) => (sum += x));
}`, solution: `function fromPy29(xs) {
  let sum = 0;
  return xs.map((x) => (sum += x));
}`, test: 'return jsx({"f":"fromPy29","args":["[1, 2, 3]","[]","[5, -5]"]},["[1, 3, 6]","[]","[5, 0]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`runningTotal\`: After each number the sum so far: \`[1, 2, 3]\` gives \`[1, 3, 6]\`.

\`runningTotal([1, 2, 3])\` gives \`[0, 2, 5]\`. It should give \`[1, 3, 6]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`runningTotal\`: Har number ke baad ab tak ka jod: \`[1, 2, 3]\` se \`[1, 3, 6]\`.

\`runningTotal([1, 2, 3])\` \`[0, 2, 5]\` deta hai. Hona chahiye \`[1, 3, 6]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function runningTotal(list) {
  let sum = -1;
  return list.map((n) => (sum += n));
}`, solution: `function runningTotal(list) {
  let sum = 0;
  return list.map((n) => (sum += n));
}`, test: 'return jsx({"f":"runningTotal","args":["[1, 2, 3]","[]","[5, -5, 1]"]},["[1, 3, 6]","[]","[5, 0, 1]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`classesNeeded\`: You were present \`p\` of \`n\` times. How many classes in a row must you attend to reach 75 %?

\`classesNeeded(9, 10)\` gives \`-1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`classesNeeded\`: \`n\` mein se \`p\` baar present. 75 % ke liye lagataar kitni classes?

\`classesNeeded(9, 10)\` \`-1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function classesNeeded(p, n) {
  let k = -1;
  while ((p + k) / (n + k) < 0.75) k++;
  return k;
}`, solution: `function classesNeeded(p, n) {
  let k = 0;
  while ((p + k) / (n + k) < 0.75) k++;
  return k;
}`, test: 'return jsx({"f":"classesNeeded","args":["5, 10","9, 10","0, 1"]},["10","0","3"]);' } },
    { exercise: { task: { en: `**Bug report.** \`batterySim\`: A home battery of \`size\` kWh: surplus loads, need empties it. Level after each hour for \`made − used\` values.

\`batterySim(10, [4, 8, -5, -9])\` gives \`[3, 10, 5, 0]\`. It should give \`[4, 10, 5, 0]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`batterySim\`: \`size\` kWh ki ghar ki battery: zyada bijli bharti, zaroorat khaali karti. \`made − used\` values par har ghante level.

\`batterySim(10, [4, 8, -5, -9])\` \`[3, 10, 5, 0]\` deta hai. Hona chahiye \`[4, 10, 5, 0]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function batterySim(size, diff) {
  let b = -1;
  return diff.map((d) => (b = Math.min(size, Math.max(0, b + d))));
}`, solution: `function batterySim(size, diff) {
  let b = 0;
  return diff.map((d) => (b = Math.min(size, Math.max(0, b + d))));
}`, test: 'return jsx({"f":"batterySim","args":["10, [4, 8, -5, -9]","5, []"]},["[4, 10, 5, 0]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`robber\`: You may never take from two neighbours. The biggest sum?

\`robber([])\` gives \`-1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`robber\`: Do padosi se kabhi nahi le sakte. Sabse bada jod?

\`robber([])\` \`-1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function robber(list) {
  let a = 0;
  let b = -1;
  for (const x of list) [a, b] = [b, Math.max(b, a + x)];
  return b;
}`, solution: `function robber(list) {
  let a = 0;
  let b = 0;
  for (const x of list) [a, b] = [b, Math.max(b, a + x)];
  return b;
}`, test: 'return jsx({"f":"robber","args":["[2, 7, 9, 3, 1]","[5]","[]"]},["12","5","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isPerfect\`: A perfect number equals the sum of its smaller divisors: 6 = 1 + 2 + 3.

\`isPerfect(6)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isPerfect\`: Perfect number apne chhote divisors ke jod ke barabar: 6 = 1 + 2 + 3.

\`isPerfect(6)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isPerfect(n) {
  let sum = -1;
  for (let i = 1; i < n; i++) {
    if (n % i === 0) sum += i;
  }
  return n > 0 && sum === n;
}`, solution: `function isPerfect(n) {
  let sum = 0;
  for (let i = 1; i < n; i++) {
    if (n % i === 0) sum += i;
  }
  return n > 0 && sum === n;
}`, test: 'return jsx({"f":"isPerfect","args":["6","28","12","1"]},["true","true","false","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`moveZeros\`: All zeros to the end, the order of the others stays.

\`moveZeros([0, 1, 0, 3])\` gives \`[1, 3, 1, 1]\`. It should give \`[1, 3, 0, 0]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`moveZeros\`: Saare zero ant mein, baaki ka order wahi.

\`moveZeros([0, 1, 0, 3])\` \`[1, 3, 1, 1]\` deta hai. Hona chahiye \`[1, 3, 0, 0]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function moveZeros(list) {
  const rest = list.filter((n) => n !== 0);
  return [...rest, ...new Array(list.length - rest.length).fill(1)];
}`, solution: `function moveZeros(list) {
  const rest = list.filter((n) => n !== 0);
  return [...rest, ...new Array(list.length - rest.length).fill(0)];
}`, test: 'return jsx({"f":"moveZeros","args":["[0, 1, 0, 3]","[0]","[1, 2]"]},["[1, 3, 0, 0]","[0]","[1, 2]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`digitSumDeep\`: It adds the digits again and again until one digit is left: 987 → 24 → 6.

\`digitSumDeep(987)\` gives \`4\`. It should give \`6\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`digitSumDeep\`: Digits baar-baar jode jab tak ek digit na bache: 987 → 24 → 6.

\`digitSumDeep(987)\` \`4\` deta hai. Hona chahiye \`6\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function digitSumDeep(n) {
  if (n < 10) return n;
  let sum = -1;
  for (const d of String(n)) sum += Number(d);
  return digitSumDeep(sum);
}`, solution: `function digitSumDeep(n) {
  if (n < 10) return n;
  let sum = 0;
  for (const d of String(n)) sum += Number(d);
  return digitSumDeep(sum);
}`, test: 'return jsx({"f":"digitSumDeep","args":["987","5","99999"]},["6","5","9"]);' } },
    { exercise: { task: { en: `**Bug report.** \`longestWord\`: It gives the longest word of a sentence (the first one if equal).

\`longestWord('x')\` gives \`" "\`. It should give \`"x"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`longestWord\`: Vaakya ka sabse lamba word (barabar ho toh pehla).

\`longestWord('x')\` \`" "\` deta hai. Hona chahiye \`"x"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function longestWord(text) {
  let best = ' ';
  for (const w of text.split(' ')) {
    if (w.length > best.length) best = w;
  }
  return best;
}`, solution: `function longestWord(text) {
  let best = '';
  for (const w of text.split(' ')) {
    if (w.length > best.length) best = w;
  }
  return best;
}`, test: `return jsx({"f":"longestWord","args":["'I like mangoes'","'aa bb'","'x'"]},["\\"mangoes\\"","\\"aa\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`isArmstrong\`: 153 = 1³ + 5³ + 3³. It says whether a number equals the sum of its digits, each to the power of the number of digits.

\`isArmstrong(153)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isArmstrong\`: 153 = 1³ + 5³ + 3³. Kya number apne digits (har ek ki power = digits ki ginti) ke jod ke barabar hai?

\`isArmstrong(153)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isArmstrong(n) {
  const digits = String(n);
  let sum = -1;
  for (const d of digits) {
    sum += Number(d) ** digits.length;
  }
  return sum === n;
}`, solution: `function isArmstrong(n) {
  const digits = String(n);
  let sum = 0;
  for (const d of digits) {
    sum += Number(d) ** digits.length;
  }
  return sum === n;
}`, test: 'return jsx({"f":"isArmstrong","args":["153","9474","123","5"]},["true","true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sqlRunning\`: \`SELECT id, SUM(amount) OVER (ORDER BY id) AS total FROM orders\`

\`sqlRunning([{ id: 2, amount: 5 }, { id: 1, amount: 10 }, { id: 3, amount: 1 }])\` gives \`[{ id: 1, total: 9 }, { id: 2, total: 14 }, { id: 3, total: 15 }]\`. It should give \`[{ id: 1, total: 10 }, { id: 2, total: 15 }, { id: 3, total: 16 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sqlRunning\`: \`SELECT id, SUM(amount) OVER (ORDER BY id) AS total FROM orders\`

\`sqlRunning([{ id: 2, amount: 5 }, { id: 1, amount: 10 }, { id: 3, amount: 1 }])\` \`[{ id: 1, total: 9 }, { id: 2, total: 14 }, { id: 3, total: 15 }]\` deta hai. Hona chahiye \`[{ id: 1, total: 10 }, { id: 2, total: 15 }, { id: 3, total: 16 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sqlRunning(orders) {
  let total = -1;
  return orders
    .toSorted((a, b) => a.id - b.id)
    .map(({ id, amount }) => ({ id, total: (total += amount) }));
}`, solution: `function sqlRunning(orders) {
  let total = 0;
  return orders
    .toSorted((a, b) => a.id - b.id)
    .map(({ id, amount }) => ({ id, total: (total += amount) }));
}`, test: 'return jsx({"f":"sqlRunning","args":["[{ id: 2, amount: 5 }, { id: 1, amount: 10 }, { id: 3, amount: 1 }]","[]"]},["[{ id: 1, total: 10 }, { id: 2, total: 15 }, { id: 3, total: 16 }]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cheapestPerShop\`: Offers \`{ shop, price }\`: for each shop the lowest price, as an object.

\`cheapestPerShop([{ shop: 'A', price: 50 }, { shop: 'B', price: 20 }, { shop: 'A', price: 30 }])\` gives \`{ A: 0, B: 0 }\`. It should give \`{ A: 30, B: 20 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cheapestPerShop\`: Offers \`{ shop, price }\`: har shop ka sabse kam price, object mein.

\`cheapestPerShop([{ shop: 'A', price: 50 }, { shop: 'B', price: 20 }, { shop: 'A', price: 30 }])\` \`{ A: 0, B: 0 }\` deta hai. Hona chahiye \`{ A: 30, B: 20 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cheapestPerShop(offers) {
  return offers.reduce(
    (o, { shop, price }) => ({
      ...o,
      [shop]: Math.min(o[shop] ?? 0, price),
    }),
    {},
  );
}`, solution: `function cheapestPerShop(offers) {
  return offers.reduce(
    (o, { shop, price }) => ({
      ...o,
      [shop]: Math.min(o[shop] ?? Infinity, price),
    }),
    {},
  );
}`, test: `return jsx({"f":"cheapestPerShop","args":["[{ shop: 'A', price: 50 }, { shop: 'B', price: 20 }, { shop: 'A', price: 30 }]","[]"]},["{ A: 30, B: 20 }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`bestSum\`: The biggest sum of neighbours in a list (at least one element): \`[-2, 1, -3, 4, -1, 2, 1, -5]\` gives 6.

\`bestSum([-3, -1])\` gives \`0\`. It should give \`-1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bestSum\`: Padosi elements ka sabse bada jod (kam se kam ek): \`[-2, 1, -3, 4, -1, 2, 1, -5]\` se 6.

\`bestSum([-3, -1])\` \`0\` deta hai. Hona chahiye \`-1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bestSum(list) {
  let best = 0;
  let here = 0;
  for (const n of list) {
    here = Math.max(n, here + n);
    best = Math.max(best, here);
  }
  return best;
}`, solution: `function bestSum(list) {
  let best = -Infinity;
  let here = 0;
  for (const n of list) {
    here = Math.max(n, here + n);
    best = Math.max(best, here);
  }
  return best;
}`, test: 'return jsx({"f":"bestSum","args":["[-2, 1, -3, 4, -1, 2, 1, -5]","[-3, -1]","[5]"]},["6","-1","5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`buyOrRent\`: After how many years is buying cheaper: price vs. rent per year that rises by \`p\` %? (at most 100, then null)

\`buyOrRent(1000000, 100000, 0)\` gives \`11\`. It should give \`10\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`buyOrRent\`: Kitne saal baad kharidna sasta: price vs. saal ka rent jo \`p\` % badhta? (zyada se zyada 100, phir null)

\`buyOrRent(1000000, 100000, 0)\` \`11\` deta hai. Hona chahiye \`10\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function buyOrRent(price, rent, p) {
  let sum = -1;
  for (let y = 1; y <= 100; y++) {
    sum += rent;
    if (sum >= price) return y;
    rent *= 1 + p / 100;
  }
  return null;
}`, solution: `function buyOrRent(price, rent, p) {
  let sum = 0;
  for (let y = 1; y <= 100; y++) {
    sum += rent;
    if (sum >= price) return y;
    rent *= 1 + p / 100;
  }
  return null;
}`, test: 'return jsx({"f":"buyOrRent","args":["1000000, 100000, 0","1000000, 100000, 10","1000000, 1, 0"]},["10","8","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`upDays\`: The longest section in which the values only rise (number of values).

\`upDays([])\` gives \`-1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`upDays\`: Sabse lamba hissa jisme values sirf badhti hain (values ki ginti).

\`upDays([])\` \`-1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function upDays(list) {
  let best = -1;
  let now = 0;
  list.forEach((x, i) => {
    now = i && x > list[i - 1] ? now + 1 : 1;
    best = Math.max(best, now);
  });
  return best;
}`, solution: `function upDays(list) {
  let best = 0;
  let now = 0;
  list.forEach((x, i) => {
    now = i && x > list[i - 1] ? now + 1 : 1;
    best = Math.max(best, now);
  });
  return best;
}`, test: 'return jsx({"f":"upDays","args":["[1, 2, 3, 2, 5]","[5, 4]","[]"]},["3","1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isPalindromeNumber\`: It says whether a number reads the same backwards.

\`isPalindromeNumber(121)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isPalindromeNumber\`: Kya number ulta padhne par same hai?

\`isPalindromeNumber(121)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isPalindromeNumber(n) {
  let rest = n;
  let back = -1;
  while (rest > 0) {
    back = back * 10 + (rest % 10);
    rest = Math.floor(rest / 10);
  }
  return back === n;
}`, solution: `function isPalindromeNumber(n) {
  let rest = n;
  let back = 0;
  while (rest > 0) {
    back = back * 10 + (rest % 10);
    rest = Math.floor(rest / 10);
  }
  return back === n;
}`, test: 'return jsx({"f":"isPalindromeNumber","args":["121","123","7","1221"]},["true","false","true","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bestSection\`: The biggest sum of a connected section (at least one number). Kadane's algorithm.

\`bestSection([-3, -1])\` gives \`0\`. It should give \`-1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bestSection\`: Jude hue hisse ka sabse bada jod (kam se kam ek number). Kadane ka algorithm.

\`bestSection([-3, -1])\` \`0\` deta hai. Hona chahiye \`-1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bestSection(list) {
  let now = -Infinity;
  let best = 0;
  for (const x of list) {
    now = Math.max(x, now + x);
    best = Math.max(best, now);
  }
  return best;
}`, solution: `function bestSection(list) {
  let now = -Infinity;
  let best = -Infinity;
  for (const x of list) {
    now = Math.max(x, now + x);
    best = Math.max(best, now);
  }
  return best;
}`, test: 'return jsx({"f":"bestSection","args":["[-2, 1, -3, 4, -1, 2, 1, -5, 4]","[-3, -1]","[5]"]},["6","-1","5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`longestRun\`: The length of the longest section of equal neighbours.

\`longestRun([])\` gives \`-1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`longestRun\`: Barabar padosiyon ka sabse lamba hissa.

\`longestRun([])\` \`-1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function longestRun(list) {
  let best = -1;
  let now = 0;
  list.forEach((x, i) => {
    now = i && x === list[i - 1] ? now + 1 : 1;
    best = Math.max(best, now);
  });
  return best;
}`, solution: `function longestRun(list) {
  let best = 0;
  let now = 0;
  list.forEach((x, i) => {
    now = i && x === list[i - 1] ? now + 1 : 1;
    best = Math.max(best, now);
  });
  return best;
}`, test: 'return jsx({"f":"longestRun","args":["[1, 1, 2, 2, 2, 1]","[]","[4]"]},["3","0","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`peakIndex\`: A list goes up and then down. Give the index of the top in O(log n).

\`peakIndex([5, 4, 1])\` gives \`-1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`peakIndex\`: List pehle upar phir neeche jaati hai. Choti ka index O(log n) mein.

\`peakIndex([5, 4, 1])\` \`-1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function peakIndex(list) {
  let a = -1;
  let b = list.length - 1;
  while (a < b) {
    const m = (a + b) >> 1;
    if (list[m] < list[m + 1]) a = m + 1;
    else b = m;
  }
  return a;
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
    { exercise: { task: { en: `**Bug report.** \`loanMonths\`: A loan: each month interest of \`percent\` % is added, then you pay \`rate\`. How many months until it is paid? Never: −1.

\`loanMonths(1000, 1, 200)\` gives \`5\`. It should give \`6\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`loanMonths\`: Loan: har mahine \`percent\` % byaaj judta hai, phir \`rate\` dete ho. Kitne mahine? Kabhi nahi: −1.

\`loanMonths(1000, 1, 200)\` \`5\` deta hai. Hona chahiye \`6\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function loanMonths(loan, percent, rate) {
  if (loan * (percent / 100) >= rate) return -1;
  let n = -1;
  while (loan > 0.005) {
    loan = loan * (1 + percent / 100) - rate;
    n++;
  }
  return n;
}`, solution: `function loanMonths(loan, percent, rate) {
  if (loan * (percent / 100) >= rate) return -1;
  let n = 0;
  while (loan > 0.005) {
    loan = loan * (1 + percent / 100) - rate;
    n++;
  }
  return n;
}`, test: 'return jsx({"f":"loanMonths","args":["1000, 1, 200","1000, 2, 20","500, 0, 100"]},["6","-1","5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`floorTrip\`: A lift starts at floor 0 and visits these floors: how many floors does it travel, and how many stops (same floor in a row counts once)?

\`floorTrip([3, 1, 1, 5])\` gives \`[10, 3]\`. It should give \`[9, 3]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`floorTrip\`: Lift floor 0 se in floors par: kul kitne floors chali, kitne stops (lagataar same floor ek baar)?

\`floorTrip([3, 1, 1, 5])\` \`[10, 3]\` deta hai. Hona chahiye \`[9, 3]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function floorTrip(f) {
  let at = -1;
  let way = 0;
  let stops = 0;
  for (const x of f) {
    if (x === at) continue;
    way += Math.abs(x - at);
    at = x;
    stops++;
  }
  return [way, stops];
}`, solution: `function floorTrip(f) {
  let at = 0;
  let way = 0;
  let stops = 0;
  for (const x of f) {
    if (x === at) continue;
    way += Math.abs(x - at);
    at = x;
    stops++;
  }
  return [way, stops];
}`, test: 'return jsx({"f":"floorTrip","args":["[3, 1, 1, 5]","[]"]},["[9, 3]","[0, 0]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`stepsGoal\`: Steps per day: on how many days was the \`goal\` reached, and what is the longest row of such days?

\`stepsGoal([], 5)\` gives \`[0, -1]\`. It should give \`[0, 0]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`stepsGoal\`: Har din steps: \`goal\` kitne din poora, aur aise dinon ki sabse lambi qatar?

\`stepsGoal([], 5)\` \`[0, -1]\` deta hai. Hona chahiye \`[0, 0]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function stepsGoal(l, goal) {
  let run = 0;
  let best = -1;
  for (const s of l) {
    run = s >= goal ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return [l.filter((s) => s >= goal).length, best];
}`, solution: `function stepsGoal(l, goal) {
  let run = 0;
  let best = 0;
  for (const s of l) {
    run = s >= goal ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return [l.filter((s) => s >= goal).length, best];
}`, test: 'return jsx({"f":"stepsGoal","args":["[9000, 11000, 12000, 5000, 10000], 10000","[], 5"]},["[3, 2]","[0, 0]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`lowerBound\`: The first index in the sorted list whose value is at least \`x\` (the length, if there is none). Binary search.

\`lowerBound([], 5)\` gives \`-1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lowerBound\`: Sorted list mein pehla index jiski value kam se kam \`x\` (na ho toh length). Binary search.

\`lowerBound([], 5)\` \`-1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lowerBound(list, x) {
  let low = -1;
  let high = list.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (list[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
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
    { exercise: { task: { en: `**Bug report.** \`stairs\`: It gives the lines of a staircase as a list: 3 gives \`['#', '##', '###']\`.

\`stairs(3)\` gives \`[" #", " ##", " ###"]\`. It should give \`["#", "##", "###"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`stairs\`: Seedhi ki lines list mein: 3 par \`['#', '##', '###']\`.

\`stairs(3)\` \`[" #", " ##", " ###"]\` deta hai. Hona chahiye \`["#", "##", "###"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function stairs(n) {
  const lines = [];
  for (let row = 1; row <= n; row++) {
    let line = ' ';
    for (let col = 0; col < row; col++) {
      line += '#';
    }
    lines.push(line);
  }
  return lines;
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
    { exercise: { task: { en: `**Bug report.** \`isSearchTree\`: Is it a correct binary search tree? (Everything on the left is smaller, everything on the right bigger, also deep down.)

\`isSearchTree({ value: 5, left: { value: 3 }, right: { value: 8 } })\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isSearchTree\`: Kya sahi binary search tree? (Baayein sab chhote, daayein sab bade, gehrai tak.)

\`isSearchTree({ value: 5, left: { value: 3 }, right: { value: 8 } })\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isSearchTree(t, min = -Infinity, max = 0) {
  return (
    !t ||
    (t.value > min &&
      t.value < max &&
      isSearchTree(t.left, min, t.value) &&
      isSearchTree(t.right, t.value, max))
  );
}`, solution: `function isSearchTree(t, min = -Infinity, max = Infinity) {
  return (
    !t ||
    (t.value > min &&
      t.value < max &&
      isSearchTree(t.left, min, t.value) &&
      isSearchTree(t.right, t.value, max))
  );
}`, test: 'return jsx({"f":"isSearchTree","args":["{ value: 5, left: { value: 3 }, right: { value: 8 } }","{ value: 5, left: { value: 3, right: { value: 6 } } }","null"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`balancePoint\`: The first index at which the sum on the left equals the sum on the right; −1 if there is none.

\`balancePoint([1, 7, 3, 6, 5, 6])\` gives \`-1\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`balancePoint\`: Pehla index jahan baayein ka jod daayein ke barabar; na ho toh −1.

\`balancePoint([1, 7, 3, 6, 5, 6])\` \`-1\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function balancePoint(list) {
  const all = list.reduce((a, b) => a + b, 0);
  let left = -1;
  for (let i = 0; i < list.length; i++) {
    if (left === all - left - list[i]) return i;
    left += list[i];
  }
  return -1;
}`, solution: `function balancePoint(list) {
  const all = list.reduce((a, b) => a + b, 0);
  let left = 0;
  for (let i = 0; i < list.length; i++) {
    if (left === all - left - list[i]) return i;
    left += list[i];
  }
  return -1;
}`, test: 'return jsx({"f":"balancePoint","args":["[1, 7, 3, 6, 5, 6]","[1, 2, 3]","[5]"]},["3","-1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`rsi\`: RSI of all changes: \`100 - 100 / (1 + average gain / average loss)\`, rounded; without losses 100.

\`rsi([10, 12, 11, 13, 14])\` gives \`80\`. It should give \`83\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`rsi\`: Saare badlaav ka RSI: \`100 - 100 / (1 + average gain / average loss)\`, rounded; loss nahi toh 100.

\`rsi([10, 12, 11, 13, 14])\` \`80\` deta hai. Hona chahiye \`83\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function rsi(p) {
  let up = -1;
  let down = 0;
  p.slice(1).forEach((x, i) => {
    const d = x - p[i];
    if (d > 0) up += d;
    else down -= d;
  });
  return down === 0 ? 100 : Math.round(100 - 100 / (1 + up / down));
}`, solution: `function rsi(p) {
  let up = 0;
  let down = 0;
  p.slice(1).forEach((x, i) => {
    const d = x - p[i];
    if (d > 0) up += d;
    else down -= d;
  });
  return down === 0 ? 100 : Math.round(100 - 100 / (1 + up / down));
}`, test: 'return jsx({"f":"rsi","args":["[10, 12, 11, 13, 14]","[1, 2, 3]","[5, 4, 5, 4]"]},["83","100","33"]);' } },
    { exercise: { task: { en: `**Bug report.** \`pairWithSum\`: The sorted list has two numbers with this sum? Give the pair (the outermost one), otherwise null.

\`pairWithSum([1, 2, 4, 7, 11], 9)\` gives \`null\`. It should give \`[2, 7]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pairWithSum\`: Sorted list mein is sum ke do numbers? Pair do (sabse bahar wala), warna null.

\`pairWithSum([1, 2, 4, 7, 11], 9)\` \`null\` deta hai. Hona chahiye \`[2, 7]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pairWithSum(list, sum) {
  let a = -1;
  let b = list.length - 1;
  while (a < b) {
    const s = list[a] + list[b];
    if (s === sum) return [list[a], list[b]];
    if (s < sum) a++;
    else b--;
  }
  return null;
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
  ],
};
