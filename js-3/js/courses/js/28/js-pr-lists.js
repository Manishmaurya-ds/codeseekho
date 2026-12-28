export default {
  id: 'js-pr-lists',
  title: { en: 'Lists of numbers', hi: 'Numbers ki lists' },
  blocks: [
    { exercise: { task: { en: `Write the function \`evensDoubled\`. Even numbers doubled, odd ones removed.

- \`evensDoubled([1, 2, 3, 4])\` → \`[4, 8]\`
- \`evensDoubled([5])\` → \`[]\``, hi: `Function \`evensDoubled\` likho. Even numbers double, odd hatao.

- \`evensDoubled([1, 2, 3, 4])\` → \`[4, 8]\`
- \`evensDoubled([5])\` → \`[]\`` }, starter: `function evensDoubled(list) {
  
}`, solution: `function evensDoubled(list) {
  return list.filter((x) => x % 2 === 0).map((x) => x * 2);
}`, test: 'return jsx({"f":"evensDoubled","args":["[1, 2, 3, 4]","[5]","[]"]},["[4, 8]","[]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`sumBetween\`. The sum of all entries from \`a\` to \`b\` (values, both included).

- \`sumBetween([1, 5, 10, 20], 5, 10)\` → \`15\`
- \`sumBetween([1], 2, 3)\` → \`0\``, hi: `Function \`sumBetween\` likho. \`a\` se \`b\` tak ki values (dono shaamil) ka jod.

- \`sumBetween([1, 5, 10, 20], 5, 10)\` → \`15\`
- \`sumBetween([1], 2, 3)\` → \`0\`` }, starter: `function sumBetween(list, a, b) {
  
}`, solution: `function sumBetween(list, a, b) {
  return list.filter((x) => x >= a && x <= b).reduce((s, x) => s + x, 0);
}`, test: 'return jsx({"f":"sumBetween","args":["[1, 5, 10, 20], 5, 10","[1], 2, 3"]},["15","0"]);' } },
    { exercise: { task: { en: `Write the function \`signsCount\`. How many are negative, zero, positive? \`[n, z, p]\`

- \`signsCount([-1, 0, 5, 7])\` → \`[1, 1, 2]\`
- \`signsCount([])\` → \`[0, 0, 0]\``, hi: `Function \`signsCount\` likho. Kitne negative, zero, positive? \`[n, z, p]\`

- \`signsCount([-1, 0, 5, 7])\` → \`[1, 1, 2]\`
- \`signsCount([])\` → \`[0, 0, 0]\`` }, starter: `function signsCount(list) {
  
}`, solution: `function signsCount(list) {
  return [
    list.filter((x) => x < 0).length,
    list.filter((x) => x === 0).length,
    list.filter((x) => x > 0).length,
  ];
}`, test: 'return jsx({"f":"signsCount","args":["[-1, 0, 5, 7]","[]"]},["[1, 1, 2]","[0, 0, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`stepsOf\`. Differences between neighbours.

- \`stepsOf([1, 4, 9])\` → \`[3, 5]\`
- \`stepsOf([5])\` → \`[]\``, hi: `Function \`stepsOf\` likho. Padosiyon ke fark.

- \`stepsOf([1, 4, 9])\` → \`[3, 5]\`
- \`stepsOf([5])\` → \`[]\`` }, starter: `function stepsOf(list) {
  
}`, solution: `function stepsOf(list) {
  return list.slice(1).map((x, i) => x - list[i]);
}`, test: 'return jsx({"f":"stepsOf","args":["[1, 4, 9]","[5]","[3, 3]"]},["[3, 5]","[]","[0]"]);' } },
    { exercise: { task: { en: `Write the function \`biggestJump\`. The biggest difference between two neighbours (without sign).

- \`biggestJump([1, 9, 4, 5])\` → \`8\`
- \`biggestJump([2, 2])\` → \`0\``, hi: `Function \`biggestJump\` likho. Do padosiyon ka sabse bada fark (bina sign).

- \`biggestJump([1, 9, 4, 5])\` → \`8\`
- \`biggestJump([2, 2])\` → \`0\`` }, starter: `function biggestJump(list) {
  
}`, solution: `function biggestJump(list) {
  return Math.max(...list.slice(1).map((x, i) => Math.abs(x - list[i])));
}`, test: 'return jsx({"f":"biggestJump","args":["[1, 9, 4, 5]","[2, 2]"]},["8","0"]);' } },
    { exercise: { task: { en: `Write the function \`isArithmetic\`. Do neighbours always have the same distance?

- \`isArithmetic([2, 5, 8])\` → \`true\`
- \`isArithmetic([1, 2, 4])\` → \`false\``, hi: `Function \`isArithmetic\` likho. Kya padosiyon ki doori hamesha same?

- \`isArithmetic([2, 5, 8])\` → \`true\`
- \`isArithmetic([1, 2, 4])\` → \`false\`` }, starter: `function isArithmetic(list) {
  
}`, solution: `function isArithmetic(list) {
  return list
    .slice(2)
    .every((x, i) => x - list[i + 1] === list[1] - list[0]);
}`, test: 'return jsx({"f":"isArithmetic","args":["[2, 5, 8]","[1, 2, 4]","[7, 7, 7]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`isGeometric\`. Is each one the one before times the same factor?

- \`isGeometric([2, 6, 18])\` → \`true\`
- \`isGeometric([1, 2, 3])\` → \`false\``, hi: `Function \`isGeometric\` likho. Kya har ek pichhle ka same guna?

- \`isGeometric([2, 6, 18])\` → \`true\`
- \`isGeometric([1, 2, 3])\` → \`false\`` }, starter: `function isGeometric(list) {
  
}`, solution: `function isGeometric(list) {
  return list
    .slice(2)
    .every((x, i) => x * list[0] === list[i + 1] * list[1]);
}`, test: 'return jsx({"f":"isGeometric","args":["[2, 6, 18]","[1, 2, 3]","[5, 5, 5]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`smoothed\`. The average of each value with its direct neighbours, one digit.

- \`smoothed([1, 2, 6])\` → \`[1.5, 3, 4]\`
- \`smoothed([10])\` → \`[10]\``, hi: `Function \`smoothed\` likho. Har value ka seedhe padosiyon ke saath average, ek digit.

- \`smoothed([1, 2, 6])\` → \`[1.5, 3, 4]\`
- \`smoothed([10])\` → \`[10]\`` }, starter: `function smoothed(list) {
  
}`, solution: `function smoothed(list) {
  return list.map((_, i) => {
    const p = list.slice(Math.max(0, i - 1), i + 2);
    return Math.round((p.reduce((a, b) => a + b) / p.length) * 10) / 10;
  });
}`, test: 'return jsx({"f":"smoothed","args":["[1, 2, 6]","[10]"]},["[1.5, 3, 4]","[10]"]);' } },
    { exercise: { task: { en: `Write the function \`movingAverage\`. The average of the last \`k\` values from the k-th on, two digits.

- \`movingAverage([1, 2, 3, 4], 2)\` → \`[1.5, 2.5, 3.5]\`
- \`movingAverage([5, 5], 2)\` → \`[5]\``, hi: `Function \`movingAverage\` likho. k-ve se aage aakhri \`k\` values ka average, do digits.

- \`movingAverage([1, 2, 3, 4], 2)\` → \`[1.5, 2.5, 3.5]\`
- \`movingAverage([5, 5], 2)\` → \`[5]\`` }, starter: `function movingAverage(list, k) {
  
}`, solution: `function movingAverage(list, k) {
  return list
    .slice(k - 1)
    .map(
      (_, i) =>
        Math.round(
          (list.slice(i, i + k).reduce((a, b) => a + b) / k) * 100,
        ) / 100,
    );
}`, test: 'return jsx({"f":"movingAverage","args":["[1, 2, 3, 4], 2","[5, 5], 2","[1], 3"]},["[1.5, 2.5, 3.5]","[5]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`normalized\`. Stretch the values so that the smallest is 0 and the biggest 1 (two digits); all equal: only zeros.

- \`normalized([10, 20, 15])\` → \`[0, 1, 0.5]\`
- \`normalized([3, 3])\` → \`[0, 0]\``, hi: `Function \`normalized\` likho. Values ko aise ki sabse chhoti 0, sabse badi 1 (do digits); sab barabar: sirf zero.

- \`normalized([10, 20, 15])\` → \`[0, 1, 0.5]\`
- \`normalized([3, 3])\` → \`[0, 0]\`` }, starter: `function normalized(list) {
  
}`, solution: `function normalized(list) {
  const a = Math.min(...list);
  const d = Math.max(...list) - a;
  return list.map((x) => (d ? Math.round(((x - a) / d) * 100) / 100 : 0));
}`, test: 'return jsx({"f":"normalized","args":["[10, 20, 15]","[3, 3]"]},["[0, 1, 0.5]","[0, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`ranks\`. The rank of each value: the biggest is 1, equal ones share a rank.

- \`ranks([50, 90, 90, 10])\` → \`[3, 1, 1, 4]\`
- \`ranks([1])\` → \`[1]\``, hi: `Function \`ranks\` likho. Har value ka rank: sabse badi 1, barabar same rank.

- \`ranks([50, 90, 90, 10])\` → \`[3, 1, 1, 4]\`
- \`ranks([1])\` → \`[1]\`` }, starter: `function ranks(list) {
  
}`, solution: `function ranks(list) {
  return list.map((x) => 1 + list.filter((y) => y > x).length);
}`, test: 'return jsx({"f":"ranks","args":["[50, 90, 90, 10]","[1]"]},["[3, 1, 1, 4]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`modesOf\`. All values that appear most often, ascending.

- \`modesOf([1, 2, 2, 3, 3])\` → \`[2, 3]\`
- \`modesOf([5])\` → \`[5]\``, hi: `Function \`modesOf\` likho. Sabse zyada aane wali saari values, badhti.

- \`modesOf([1, 2, 2, 3, 3])\` → \`[2, 3]\`
- \`modesOf([5])\` → \`[5]\`` }, starter: `function modesOf(list) {
  
}`, solution: `function modesOf(list) {
  const m = new Map();
  for (const x of list) m.set(x, (m.get(x) ?? 0) + 1);
  const max = Math.max(...m.values());
  return [...m]
    .filter(([, n]) => n === max)
    .map(([x]) => x)
    .sort((a, b) => a - b);
}`, test: 'return jsx({"f":"modesOf","args":["[1, 2, 2, 3, 3]","[5]"]},["[2, 3]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`percentile\`. The value below which \`p\` percent lie: sort, take the entry at \`ceil(p / 100 * n)\` (from 1).

- \`percentile([15, 20, 35, 40, 50], 40)\` → \`20\`
- \`percentile([1, 2, 3, 4], 100)\` → \`4\``, hi: `Function \`percentile\` likho. Wo value jiske neeche \`p\` percent: sort, \`ceil(p / 100 * n)\` wali entry (1 se).

- \`percentile([15, 20, 35, 40, 50], 40)\` → \`20\`
- \`percentile([1, 2, 3, 4], 100)\` → \`4\`` }, starter: `function percentile(list, p) {
  
}`, solution: `function percentile(list, p) {
  return list.toSorted((a, b) => a - b)[
    Math.max(1, Math.ceil((p / 100) * list.length)) - 1
  ];
}`, test: 'return jsx({"f":"percentile","args":["[15, 20, 35, 40, 50], 40","[1, 2, 3, 4], 100","[7], 10"]},["20","4","7"]);' } },
    { exercise: { task: { en: `Write the function \`outliers\`. Values that lie more than \`k\` standard deviations from the average.

- \`outliers([10, 11, 9, 10, 50], 1.5)\` → \`[50]\`
- \`outliers([1, 1, 1], 1)\` → \`[]\``, hi: `Function \`outliers\` likho. Average se \`k\` standard deviations se zyada door ki values.

- \`outliers([10, 11, 9, 10, 50], 1.5)\` → \`[50]\`
- \`outliers([1, 1, 1], 1)\` → \`[]\`` }, starter: `function outliers(list, k) {
  
}`, solution: `function outliers(list, k) {
  const avg = list.reduce((a, b) => a + b) / list.length;
  const sd = Math.sqrt(
    list.reduce((s, x) => s + (x - avg) ** 2, 0) / list.length,
  );
  return list.filter((x) => Math.abs(x - avg) > k * sd);
}`, test: 'return jsx({"f":"outliers","args":["[10, 11, 9, 10, 50], 1.5","[1, 1, 1], 1"]},["[50]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`histogramText\`. Count in boxes of width \`w\`: \`{ '0-9': 2 }\`, ordered by the box.

- \`histogramText([1, 5, 12, 25], 10)\` → \`{ "0-9": 2, "10-19": 1, "20-29": 1 }\`
- \`histogramText([], 5)\` → \`{}\``, hi: `Function \`histogramText\` likho. \`w\` chaude dabbon mein gino: \`{ '0-9': 2 }\`, dabbon ke order mein.

- \`histogramText([1, 5, 12, 25], 10)\` → \`{ "0-9": 2, "10-19": 1, "20-29": 1 }\`
- \`histogramText([], 5)\` → \`{}\`` }, starter: `function histogramText(list, w) {
  
}`, solution: `function histogramText(list, w) {
  const out = {};
  for (const b of [...new Set(list.map((x) => Math.floor(x / w)))].sort(
    (x, y) => x - y,
  ))
    out[\`\${b * w}-\${b * w + w - 1}\`] = list.filter(
      (x) => Math.floor(x / w) === b,
    ).length;
  return out;
}`, test: 'return jsx({"f":"histogramText","args":["[1, 5, 12, 25], 10","[], 5"]},["{ \\"0-9\\": 2, \\"10-19\\": 1, \\"20-29\\": 1 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`longestRun\`. The length of the longest section of equal neighbours.

- \`longestRun([1, 1, 2, 2, 2, 1])\` → \`3\`
- \`longestRun([])\` → \`0\``, hi: `Function \`longestRun\` likho. Barabar padosiyon ka sabse lamba hissa.

- \`longestRun([1, 1, 2, 2, 2, 1])\` → \`3\`
- \`longestRun([])\` → \`0\`` }, starter: `function longestRun(list) {
  
}`, solution: `function longestRun(list) {
  let best = 0;
  let now = 0;
  list.forEach((x, i) => {
    now = i && x === list[i - 1] ? now + 1 : 1;
    best = Math.max(best, now);
  });
  return best;
}`, test: 'return jsx({"f":"longestRun","args":["[1, 1, 2, 2, 2, 1]","[]","[4]"]},["3","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`upDays\`. The longest section in which the values only rise (number of values).

- \`upDays([1, 2, 3, 2, 5])\` → \`3\`
- \`upDays([5, 4])\` → \`1\``, hi: `Function \`upDays\` likho. Sabse lamba hissa jisme values sirf badhti hain (values ki ginti).

- \`upDays([1, 2, 3, 2, 5])\` → \`3\`
- \`upDays([5, 4])\` → \`1\`` }, starter: `function upDays(list) {
  
}`, solution: `function upDays(list) {
  let best = 0;
  let now = 0;
  list.forEach((x, i) => {
    now = i && x > list[i - 1] ? now + 1 : 1;
    best = Math.max(best, now);
  });
  return best;
}`, test: 'return jsx({"f":"upDays","args":["[1, 2, 3, 2, 5]","[5, 4]","[]"]},["3","1","0"]);' } },
    { exercise: { task: { en: `Write the function \`splitAtBiggest\`. Cut the list at the place where neighbours differ most.

- \`splitAtBiggest([1, 2, 9, 10])\` → \`[[1, 2], [9, 10]]\`
- \`splitAtBiggest([5, 1, 1])\` → \`[[5], [1, 1]]\``, hi: `Function \`splitAtBiggest\` likho. List wahan kaato jahan padosiyon ka fark sabse zyada.

- \`splitAtBiggest([1, 2, 9, 10])\` → \`[[1, 2], [9, 10]]\`
- \`splitAtBiggest([5, 1, 1])\` → \`[[5], [1, 1]]\`` }, starter: `function splitAtBiggest(list) {
  
}`, solution: `function splitAtBiggest(list) {
  let at = 1;
  for (let i = 1; i < list.length; i++)
    if (Math.abs(list[i] - list[i - 1]) > Math.abs(list[at] - list[at - 1]))
      at = i;
  return [list.slice(0, at), list.slice(at)];
}`, test: 'return jsx({"f":"splitAtBiggest","args":["[1, 2, 9, 10]","[5, 1, 1]"]},["[[1, 2], [9, 10]]","[[5], [1, 1]]"]);' } },
    { exercise: { task: { en: `Write the function \`pairSums\`. All sums of two different places, sorted and each once.

- \`pairSums([1, 2, 3])\` → \`[3, 4, 5]\`
- \`pairSums([5, 5])\` → \`[10]\``, hi: `Function \`pairSums\` likho. Do alag jagahon ke saare jod, sorted, har ek ek baar.

- \`pairSums([1, 2, 3])\` → \`[3, 4, 5]\`
- \`pairSums([5, 5])\` → \`[10]\`` }, starter: `function pairSums(list) {
  
}`, solution: `function pairSums(list) {
  return [
    ...new Set(list.flatMap((a, i) => list.slice(i + 1).map((b) => a + b))),
  ].sort((a, b) => a - b);
}`, test: 'return jsx({"f":"pairSums","args":["[1, 2, 3]","[5, 5]","[1]"]},["[3, 4, 5]","[10]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`closestPair\`. The two values with the smallest distance, as \`[small, big]\` (the first of equals after sorting).

- \`closestPair([10, 3, 7, 4])\` → \`[3, 4]\`
- \`closestPair([1, 1, 5])\` → \`[1, 1]\``, hi: `Function \`closestPair\` likho. Sabse kam doori wali do values, \`[chhoti, badi]\` (sort ke baad pehli).

- \`closestPair([10, 3, 7, 4])\` → \`[3, 4]\`
- \`closestPair([1, 1, 5])\` → \`[1, 1]\`` }, starter: `function closestPair(list) {
  
}`, solution: `function closestPair(list) {
  const s = list.toSorted((a, b) => a - b);
  let at = 0;
  for (let i = 1; i < s.length - 1; i++)
    if (s[i + 1] - s[i] < s[at + 1] - s[at]) at = i;
  return [s[at], s[at + 1]];
}`, test: 'return jsx({"f":"closestPair","args":["[10, 3, 7, 4]","[1, 1, 5]"]},["[3, 4]","[1, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`equalSplit\`. The first index that divides the list into two parts with the same sum (left without the index place); −1.

- \`equalSplit([1, 2, 3, 6])\` → \`3\`
- \`equalSplit([1, 1])\` → \`1\``, hi: `Function \`equalSplit\` likho. Pehla index jo list ko barabar jod wale do hisson mein baante; −1.

- \`equalSplit([1, 2, 3, 6])\` → \`3\`
- \`equalSplit([1, 1])\` → \`1\`` }, starter: `function equalSplit(list) {
  
}`, solution: `function equalSplit(list) {
  const all = list.reduce((a, b) => a + b, 0);
  let s = 0;
  for (let i = 0; i < list.length - 1; i++) {
    s += list[i];
    if (s * 2 === all) return i + 1;
  }
  return -1;
}`, test: 'return jsx({"f":"equalSplit","args":["[1, 2, 3, 6]","[1, 1]","[1, 5]"]},["3","1","-1"]);' } },
    { exercise: { task: { en: `Write the function \`weightedAverage\`. Marks with weights: \`[[mark, weight], …]\`, two digits.

- \`weightedAverage([[80, 2], [50, 1]])\` → \`70\`
- \`weightedAverage([[90, 5]])\` → \`90\``, hi: `Function \`weightedAverage\` likho. Weights wale marks: \`[[mark, weight], …]\`, do digits.

- \`weightedAverage([[80, 2], [50, 1]])\` → \`70\`
- \`weightedAverage([[90, 5]])\` → \`90\`` }, starter: `function weightedAverage(list) {
  
}`, solution: `function weightedAverage(list) {
  return (
    Math.round(
      (list.reduce((s, [m, w]) => s + m * w, 0) /
        list.reduce((s, [, w]) => s + w, 0)) *
        100,
    ) / 100
  );
}`, test: 'return jsx({"f":"weightedAverage","args":["[[80, 2], [50, 1]]","[[90, 5]]"]},["70","90"]);' } },
    { exercise: { task: { en: `Write the function \`correlation\`. How strongly do two rows go together? Pearson's r, two digits.

- \`correlation([1, 2, 3], [2, 4, 6])\` → \`1\`
- \`correlation([1, 2, 3], [3, 2, 1])\` → \`-1\``, hi: `Function \`correlation\` likho. Do qataarein kitni saath chalti hain? Pearson ka r, do digits.

- \`correlation([1, 2, 3], [2, 4, 6])\` → \`1\`
- \`correlation([1, 2, 3], [3, 2, 1])\` → \`-1\`` }, starter: `function correlation(x, y) {
  
}`, solution: `function correlation(x, y) {
  const avg = (l) => l.reduce((a, b) => a + b) / l.length;
  const [a, b] = [avg(x), avg(y)];
  const top = x.reduce((s, v, i) => s + (v - a) * (y[i] - b), 0);
  const d = (l, m) => Math.sqrt(l.reduce((s, v) => s + (v - m) ** 2, 0));
  return Math.round((top / (d(x, a) * d(y, b))) * 100) / 100;
}`, test: 'return jsx({"f":"correlation","args":["[1, 2, 3], [2, 4, 6]","[1, 2, 3], [3, 2, 1]","[1, 2, 3, 4], [1, 3, 2, 4]"]},["1","-1","0.8"]);' } },
    { exercise: { task: { en: `Write the function \`trendLine\`. The straight line through points \`[x, y]\` (least squares): \`[slope, start]\`, two digits.

- \`trendLine([[1, 3], [2, 5], [3, 7]])\` → \`[2, 1]\`
- \`trendLine([[0, 1], [1, 1], [2, 4]])\` → \`[1.5, 0.5]\``, hi: `Function \`trendLine\` likho. Points \`[x, y]\` ki seedhi line (least squares): \`[slope, start]\`, do digits.

- \`trendLine([[1, 3], [2, 5], [3, 7]])\` → \`[2, 1]\`
- \`trendLine([[0, 1], [1, 1], [2, 4]])\` → \`[1.5, 0.5]\`` }, starter: `function trendLine(points) {
  
}`, solution: `function trendLine(points) {
  const n = points.length;
  const sx = points.reduce((s, [x]) => s + x, 0);
  const sy = points.reduce((s, [, y]) => s + y, 0);
  const xy = points.reduce((s, [x, y]) => s + x * y, 0);
  const xx = points.reduce((s, [x]) => s + x * x, 0);
  const m = (n * xy - sx * sy) / (n * xx - sx * sx);
  const r = (v) => Math.round(v * 100) / 100;
  return [r(m), r((sy - m * sx) / n)];
}`, test: 'return jsx({"f":"trendLine","args":["[[1, 3], [2, 5], [3, 7]]","[[0, 1], [1, 1], [2, 4]]"]},["[2, 1]","[1.5, 0.5]"]);' } },
  ],
};
